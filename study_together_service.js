(() => {
  'use strict';
  if (!window.KMA_CLOUD_CONFIG?.togetherEnabled || !window.KMA_ACCOUNT) return;
  const account=window.KMA_ACCOUNT;
  let members=[],invites=[],allowed=false,available=false,loading=null,refreshQueued=false,beatBusy=false,beatQueued=false;
  let retryAt=0,failures=0,lastBeat=-Infinity,lastPoll=-Infinity,lastSuccess=-Infinity,owner=null,hiddenTimer,clockOffset=null;
  let advertised=false;
  const received=new Set(),joined=new Set();
  const identity=()=>account.getLearningIdentity();
  const ready=()=>identity().access==='ready' && navigator.onLine;
  const emit=(type,detail)=>window.dispatchEvent(new CustomEvent(type,{detail}));
  const active=()=>available&&allowed?members.filter(m=>m.active&&Date.now()-m.lastSeen<120000):[];
  const lookup=id=>members.find(m=>m.id===id)||{id,nickname:'Bạn học',streak:0,ring:null};
  function clear(){members=[];invites=[];allowed=false;available=false;advertised=false;received.clear();joined.clear();emit('kma:together-updated');}
  async function refresh(force=false){
    const id=identity();
    if(id.user!==owner){owner=id.user;clear();retryAt=0;lastPoll=-Infinity;lastSuccess=-Infinity;clockOffset=null;}
    if(!ready()){if(available){available=false;emit('kma:together-updated');}return;}
    if(loading){refreshQueued ||= force;return loading;}
    const t=performance.now();if(!force&&(t<retryAt||t-lastPoll<15000))return;
    loading=(async()=>{do {
      refreshQueued=false;lastPoll=performance.now();const requestOwner=owner;
      try{
      const data=await account.togetherRequest('snapshot');if(identity().user!==requestOwner){refreshQueued=ready();continue;}
      // A stable clock offset keeps peer clocks/focus from jumping on every poll.
      if(clockOffset===null)clockOffset=Number(data.serverNow)-Date.now();
      const offset=Number.isFinite(clockOffset)?clockOffset:0;
      members=(Array.isArray(data.members)?data.members:[]).map(m=>({...m,
        startedAt:Number(m.startedAt)-offset,lastSeen:Number(m.lastSeen)-offset}));
      invites=(Array.isArray(data.invites)?data.invites:[]).map(i=>({...i,createdAt:Number(i.createdAt)-offset,expiresAt:Number(i.expiresAt)-offset}));allowed=data.allowed===true;available=true;failures=0;retryAt=0;lastSuccess=performance.now();
      emit('kma:together-updated');
      for(const i of invites){
        if(i.to===owner&&i.status==='pending'&&i.expiresAt>Date.now()&&!received.has(i.id)){
          received.add(i.id);emit('kma:together-invite',i);
        }
        if(i.from===owner&&i.status==='accepted'&&active().some(m=>m.id===i.to)&&!joined.has(i.id)){
          joined.add(i.id);emit('kma:together-joined',i);
        }
      }
      }catch(_){
        if(identity().user!==requestOwner){refreshQueued=ready();continue;}
        available=performance.now()-lastSuccess<120000;
        retryAt=performance.now()+Math.min(60000,5000*2**Math.min(failures++,4));
        refreshQueued=false;emit('kma:together-updated');
      }
    }while(refreshQueued&&ready());})().finally(()=>{loading=null;});
    return loading;
  }
  async function heartbeat(force=false){
    if(!ready()||document.visibilityState!=='visible')return;
    if(beatBusy){beatQueued ||= force;return;}
    const study=window.KMA_STUDY_ACTIVITY?.getState();if(!study?.clientId)return;
    const t=performance.now();if(t<retryAt||(!force&&t-lastBeat<30000)||(!study.active&&!advertised))return;
    beatBusy=true;lastBeat=t;
    try{
      const owned=await account.togetherRequest('heartbeat',{p_client:study.clientId,p_subject:study.subject,p_stop:!study.active||!study.owned});
      advertised=owned===true;
      if(!owned&&study.active&&study.owned)lastBeat=-Infinity;
      if(force)await refresh(true);
    }catch(_){}finally{beatBusy=false;if(beatQueued){beatQueued=false;heartbeat(true);}}
  }
  function leave(){const study=window.KMA_STUDY_ACTIVITY?.getState();if(study?.clientId)account.togetherLeave(study.clientId,study.subject);}
  const service={
    get uid(){return identity().user;},get members(){return members;},get invites(){return invites;},
    get online(){return available&&allowed&&ready();},get reconnecting(){return failures>0;},onlyActive:false,lookup,active,snapshot:active,
    setFilter(value){service.onlyActive=!!value;window.KMA_LEADERBOARD_PREVIEW?.refresh();},
    sent(to){return invites.filter(i=>i.from===service.uid&&i.to===to).at(-1);},refresh,
    async invite(from,to,subject){
      if(from!==service.uid)throw Error('Lời rủ phải thuộc tài khoản của bạn.');
      const result=await account.togetherRequest('invite',{p_to:to,p_subject:subject,p_request:crypto.randomUUID()});
      await refresh(true);return result;
    },
    async accept(requester,id){
      if(requester!==service.uid)throw Error('Lời rủ không thuộc tài khoản của bạn.');
      const result=await account.togetherRequest('accept',{p_invite:id});await refresh(true);return result;
    },
    start(requester){if(requester===service.uid)window.KMA_STUDY_ACTIVITY?.start();},
  };
  window.KMA_STUDY_TOGETHER=service;
  window.addEventListener('kma:cloud-updated',()=>{if(document.visibilityState==='visible')refresh();});
  // The timer RPC now records presence atomically; no second heartbeat per tick.
  window.addEventListener('kma:study-confirmed',()=>refresh(true));
  window.addEventListener('kma:study-state',()=>heartbeat(true));
  window.addEventListener('offline',()=>{available=false;emit('kma:together-updated');});
  window.addEventListener('online',()=>{retryAt=0;lastBeat=-Infinity;refresh(true).then(()=>heartbeat(true));});
  window.addEventListener('pagehide',leave);
  document.addEventListener('visibilitychange',()=>{
    clearTimeout(hiddenTimer);
    if(document.visibilityState==='visible'){retryAt=0;refresh(true).then(()=>heartbeat(true));}
    else hiddenTimer=setTimeout(leave,120000);
  });
  window.addEventListener('kma:study-subject',()=>refresh(true));
  setInterval(()=>{if(document.visibilityState==='visible')refresh();},5000);
  document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>refresh(),0));
})();
