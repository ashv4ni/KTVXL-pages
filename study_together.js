(() => {
  'use strict';
  const S=window.KMA_STUDY_TOGETHER;if(!S)return;
  const subjects={ktvxl:'Vi Xử Lý',tthcm:'Tư Tưởng HCM',vldc:'Vật Lý ĐC',xstk:'XS Thống Kê'};
  const E={},state={inline:false,inlineSubject:null,scope:'same',full:false,idleFull:false,signature:'',toast:null,toastTimer:null,lastTrigger:null,previousActive:null,fresh:new Set()};
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const button=(text,cls,fn)=>{const n=el('button',cls,text);n.type='button';if(fn)n.addEventListener('click',fn);return n;};
  const subject=()=>document.querySelector('.subject-toggle-btn.active')?.dataset.subject||'ktvxl';
  const live=()=>{const n=el('span','co-live');n.setAttribute('aria-hidden','true');return n;};
  function icon(type){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('co-icon');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
    const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',type==='chevron'?'M6 9l6 6 6-6':type==='check'?'M5 12l4 4L19 6':type==='bell'?'M18 8a6 6 0 0 0-12 0c0 6-3 6-3 9h18c0-3-3-3-3-9M10 21h4':'M13 2L4 14h7l-1 8 10-12h-7l1-8Z');
    svg.append(path);return svg;
  }
  const avatar=(m,size,active=false)=>{const wrap=el('span','co-avatar');wrap.append(window.KMA_AVATAR_RINGS.avatar({...m,color:window.KMA_LEADERBOARD_PREVIEW?.avatarColor(m.nickname)},size));if(active)wrap.append(el('span','co-avatar-live'));return wrap;};
  function flame(m){if(!m.streak)return null;const n=el('span','co-streak');n.setAttribute('aria-label',window.KMA_STREAK.label(m.streak));n.title=window.KMA_STREAK.label(m.streak);
    n.append(window.KMA_STREAK.flame(window.KMA_STREAK_MODEL.tierForDays(m.streak)),window.KMA_STREAK.number(m.streak),el('span','co-sr',' ngày'));return n;
  }
  function sorted(list){return list.slice().sort((a,b)=>b.streak-a.streak||a.startedAt-b.startedAt);}
  function stack(list,size){const n=el('span','co-stack');const rarity=m=>Number((m.ring||'r0').slice(1));
    sorted(list).sort((a,b)=>b.streak-a.streak||rarity(b)-rarity(a)).slice(0,3).forEach(m=>n.append(avatar(m,size)));return n;
  }
  function invitedStatus(member){const i=S.sent(member.id);if(!i)return null;const remaining=Math.max(0,1800000-(Date.now()-i.createdAt));return remaining?{invitation:i,minutes:Math.ceil(remaining/60000),fresh:Date.now()-i.createdAt<4000}:null;}
  const minutesText=n=>`${Math.floor(n/60)?Math.floor(n/60)+'h ':''}${n%60}p`;
  function inviteRow(m,forSubject){const row=el('div','co-row co-idle-row');row.append(avatar(m,34));const copy=el('div','co-person-copy');copy.append(el('strong','',m.nickname),el('small','',m.today?`Hôm nay học ${minutesText(m.today)} · đang nghỉ`:m.studiedToday?'Đã học hôm nay · đang nghỉ':m.yesterday?`Hôm qua học ${minutesText(m.yesterday)}`:'Chưa học hôm nay'));
    const b=button('','co-invite',async()=>{b.disabled=true;b.dataset.sending='true';try{await S.invite(S.uid,m.id,forSubject);toast(`Đã rủ ${m.nickname} học ${subjects[forSubject]}.`);}catch(e){toast(e.message||'Chưa gửi được lời rủ.');}finally{delete b.dataset.sending;delete b.dataset.stateLabel;updateInviteButton(b,m);}});
    b.dataset.inviteTo=m.id;b.dataset.coFocus='invite-'+m.id;b.setAttribute('aria-label',`Rủ ${m.nickname} học ${subjects[forSubject]}`);row.append(copy,b);updateInviteButton(b,m);return row;
  }
  function updateInviteButton(b,m){const status=invitedStatus(m),label=status?(status.fresh?'Đã rủ':`Rủ lại sau ${status.minutes} phút`):'Rủ học';
    if(b.dataset.sending)return;
    if(b.dataset.stateLabel===label)return;b.dataset.stateLabel=label;b.classList.toggle('co-invited',!!status?.fresh);b.disabled=!!status;
    b.replaceChildren(icon(status?.fresh?'check':'bell'),el('span','',label));
  }
  function activeRow(m){const own=m.id===S.uid,row=el('div','co-row co-active-row'+(own?' co-own-row':'')+(state.fresh.has(m.id)?' co-new-row':''));row.dataset.person=m.id;row.tabIndex=0;row.append(avatar(m,34,true));
    const copy=el('div','co-person-copy'),name=el('div','co-name');name.append(el('strong','',m.nickname));const f=flame(m);if(f)name.append(f);if(own)name.append(el('span','co-you','Bạn'));
    const sub=el('small','',subjects[m.subject]+' · '),clock=el('span','co-clock');clock.dataset.started=m.startedAt;clock.setAttribute('aria-hidden','true');sub.append(clock,el('span','co-sr',' đang học'));copy.append(name,sub);row.append(copy);return row;
  }
  function panel(target,forSubject){
    const focus=target.contains(document.activeElement)?document.activeElement.dataset.coFocus:null;
    const scrolls=['.co-list','.co-idle-list'].map(selector=>[selector,target.querySelector(selector)?.scrollTop||0]);
    const parent=target.closest('dialog'),top=parent?.scrollTop;
    const host=document.createDocumentFragment(),all=S.snapshot(),same=all.filter(m=>m.subject===forSubject),head=el('div','co-panel-head'),count=state.scope==='all'?all.length:same.length;
    const title=state.scope==='all'?(count?'Đang học cùng · Tất cả môn':'Học cùng bạn bè'):(count?`Đang học ${subjects[forSubject]}`:`Rủ bạn học ${subjects[forSubject]}`);
    head.append(count?live():icon('bell'),el('strong','',title),el('span','co-count',String(count)));host.append(head);
    host.append(el('small','co-group-total',`Nhóm ${S.members.length} người · ${all.length} đang học`));
    if(S.reconnecting)host.append(el('small','co-sync-note','Kết nối chậm, đang thử lại…'));
    const tabs=el('div','co-tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Lọc người đang học');
    for(const [id,name] of [['same',`Cùng môn · ${same.length}`],['all',`Tất cả · ${all.length}`]]){const b=button(name,'co-tab',()=>{state.scope=id;state.full=false;render(true);});b.dataset.coFocus='scope-'+id;b.setAttribute('aria-pressed',String(state.scope===id));tabs.append(b);}host.append(tabs);
    const source=state.scope==='same'?same:all,others=sorted(source.filter(m=>m.id!==S.uid)),mine=source.find(m=>m.id===S.uid);
    const list=el('div','co-list');const visible=state.full?others:others.slice(0,mine?4:5);visible.forEach(m=>list.append(activeRow(m)));if(mine)list.append(activeRow(mine));host.append(list);
    if(!source.length){const empty=el('div','co-empty');empty.append(el('strong','',state.scope==='same'?`Chưa ai học ${subjects[forSubject]} lúc này.`:'Chưa ai đang học lúc này.'),el('p','','Bắt đầu học hoặc rủ một người bạn.'),button('Bắt đầu phiên','co-invite co-primary',()=>beginStudy(forSubject)));host.append(empty);}
    if(!state.full&&source.length>5)host.append(button(`Xem cả ${source.length} người`,'co-view-all',()=>{state.full=true;render(true);}));
    const activeIds=new Set(all.map(m=>m.id)),idle=S.members.filter(m=>m.id!==S.uid&&!activeIds.has(m.id)).sort((a,b)=>Number(a.studiedToday)-Number(b.studiedToday)||a.nickname.localeCompare(b.nickname,'vi'));
    if(idle.length){host.append(el('h4','co-idle-heading',`BẠN ĐANG NGHỈ · ${idle.length}`));const group=el('div','co-idle-list');(state.idleFull?idle:idle.slice(0,3)).forEach(m=>group.append(inviteRow(m,forSubject)));host.append(group);
      if(idle.length>3){const more=button(state.idleFull?'Thu gọn danh sách':`Xem tất cả ${idle.length} bạn đang nghỉ`,'co-view-all',()=>{state.idleFull=!state.idleFull;render(true);});more.dataset.coFocus='idle-all';more.setAttribute('aria-expanded',String(state.idleFull));host.append(more);}
    }
    target.replaceChildren(host);
    for(const [selector,value] of scrolls){const list=target.querySelector(selector);if(list)list.scrollTop=value;}
    if(parent)parent.scrollTop=top;
    if(focus)target.querySelector(`[data-co-focus="${CSS.escape(focus)}"]`)?.focus({preventScroll:true});
    tick();
  }
  function line(forSubject,size,label,fn){const peers=S.active().filter(m=>m.subject===forSubject),b=button('','co-inline-trigger',fn);b.setAttribute('aria-expanded',String(state.inline&&state.inlineSubject===forSubject));
    if(peers.length)b.append(live(),stack(peers,size),el('span','',`${peers.length} ${label}`));else b.append(icon('bell'),el('span','','Rủ bạn học'));b.append(icon('chevron'));return b;
  }
  function toggleInline(forSubject){state.inline=!(state.inline&&state.inlineSubject===forSubject);state.inlineSubject=forSubject;state.scope='same';state.full=false;state.idleFull=false;render(true);}
  function beginStudy(forSubject){changeSubject(forSubject);document.getElementById('btn-tab-practice')?.click();S.start(S.uid);}
  function decorateBoard(){const active=new Set(S.active().map(m=>m.id));const board=document.getElementById('leaderboard-dialog');if(!board)return;
    for(const row of board.querySelectorAll('[data-member]'))row.classList.toggle('co-member-active',active.has(row.dataset.member));
    // Presence stays in the study group panels; leaderboard avatars keep a clear streak badge.
    board.querySelectorAll('.co-avatar-live,.co-board-status').forEach(n=>n.remove());
  }
  function notifications(){const container=document.getElementById('site-updates-list');if(!container)return;container.querySelector('.co-notifications')?.remove();
    if(!S.online)return;
    const pending=S.invites.filter(i=>i.to===S.uid&&i.status==='pending'&&i.expiresAt>Date.now());if(!pending.length)return;
    const list=el('section','co-notifications co-widget');list.append(el('h3','','Lời rủ học'));for(const i of pending){const n=el('div','co-notification-row');n.append(el('strong','',`${S.lookup(i.from).nickname} rủ bạn học ${subjects[i.subject]}`),button('Vào học','co-invite co-primary',()=>accept(i)),el('small','','Hết hạn sau '+Math.ceil((i.expiresAt-Date.now())/60000)+' phút'));list.append(n);}container.prepend(list);
  }
  function render(force=false){if(!E.chip)return;const all=S.active(),current=subject(),same=all.filter(m=>m.subject===current);
    const signature=JSON.stringify([current,S.uid,S.online,S.reconnecting,all.map(m=>[m.id,m.nickname,m.ring,m.streak,m.subject,m.startedAt]),S.members.map(m=>[m.id,m.nickname,m.ring,m.streak,m.studiedToday,m.today,m.yesterday]),S.invites.map(i=>[i.id,i.status]),state.inline,state.inlineSubject,state.scope,state.full,state.idleFull]);if(!force&&signature===state.signature)return;state.signature=signature;
    state.fresh=new Set(state.previousActive?all.filter(m=>!state.previousActive.has(m.id)).map(m=>m.id):[]);state.previousActive=new Set(all.map(m=>m.id));
    const peers=same.length?same:all,label=same.length?`${same.length} người đang học ${subjects[current]}`:all.length?`${all.length} người đang học · Xem nhóm`:'Rủ bạn học';
    E.chip.hidden=!S.online;E.chip.replaceChildren(stack(peers,26),peers.length?live():icon('bell'),el('span','co-chip-text',label),el('span','co-chip-short',peers.length?String(peers.length):'Rủ học'),icon('chevron'));E.chip.setAttribute('aria-label',label);
    for(const spacer of document.querySelectorAll('.co-spacer'))spacer.hidden=E.chip.hidden;
    E.side.hidden=!S.online;E.side.replaceChildren(line(current,28,'người cùng môn',()=>toggleInline(current)));
    E.inline.hidden=!S.online||!state.inline||state.inlineSubject!==current;
    if(!E.inline.hidden)panel(E.inline,current);
    for(const card of document.querySelectorAll('.compact-drawer-card')){const sid=card.querySelector('[data-subject]')?.dataset.subject;if(!subjects[sid])continue;
      card.querySelector('.co-schedule')?.remove();const count=all.filter(m=>m.subject===sid).length;if(!count||!S.online)continue;
      const slot=el('div','co-schedule co-widget');slot.append(line(sid,24,'người đang ôn môn này',()=>toggleInline(sid)));if(state.inline&&state.inlineSubject===sid){const p=el('div','co-panel');panel(p,sid);slot.append(p);}card.querySelector('.btn-jump-subject-pomo')?.parentElement.before(slot);
    }
    const dock=document.querySelector('#leaderboard-trigger .leaderboard-trigger-text strong');if(dock)dock.textContent='Top 10';
    E.filter.hidden=!S.online;E.filter.setAttribute('aria-pressed',String(S.onlyActive));decorateBoard();notifications();
    if(S.onlyActive&&document.querySelector('#leaderboard-dialog[open]'))window.KMA_LEADERBOARD_PREVIEW?.refresh();
    if(E.pop.open){if(!S.online){E.pop.close();}else{panel(E.popBody,current);position();}}
    if(!S.online){state.inline=false;E.toast.hidden=true;}tick();
  }
  function position(){const box=E.chip.getBoundingClientRect(),width=Math.min(380,innerWidth-24);E.pop.style.width=width+'px';E.pop.style.left=Math.max(12,Math.min(innerWidth-width-12,box.left+box.width/2-width/2))+'px';E.pop.style.top=Math.min(innerHeight-150,box.bottom+10)+'px';E.pop.style.maxHeight=Math.max(120,innerHeight-box.bottom-24)+'px';}
  function open(){state.inlineSubject=null;state.scope='same';state.full=false;state.idleFull=false;state.lastTrigger=E.chip;panel(E.popBody,subject());position();if(!E.pop.open)E.pop.show();E.chip.setAttribute('aria-expanded','true');E.pop.querySelector('.co-active-row,.co-tab')?.focus({preventScroll:true});S.refresh(true);}
  function toast(text,invitation){clearTimeout(state.toastTimer);state.toast=invitation||null;E.toast.replaceChildren();E.toast.hidden=false;
    const art=el('span','co-toast-icon');art.append(icon('bolt'));const copy=el('div','co-toast-copy');copy.append(el('strong','',text));E.toast.append(art,copy);
    if(invitation){const actions=el('div','co-toast-actions');actions.append(button('Vào học','co-invite co-primary',()=>accept(invitation)),button('Để sau','co-invite',()=>{E.toast.hidden=true;}));copy.append(actions);}
    E.toast.style.top=(document.querySelector('.app-header').getBoundingClientRect().bottom+12)+'px';state.toastTimer=setTimeout(()=>{E.toast.hidden=true;},invitation?15000:5000);
  }
  function changeSubject(sid){document.getElementById('btn-subj-'+sid)?.click();}
  async function accept(i){if(state.accepting)return;state.accepting=true;try{await S.accept(S.uid,i.id);E.toast.hidden=true;E.pop.close();document.getElementById('site-updates-dialog')?.close();changeSubject(i.subject);document.getElementById('btn-tab-practice')?.click();S.start(S.uid);window.KMA_SCHEDULE_POMODORO.toggleSideDrawer(true);document.querySelector('[data-drawer-tab="side-tab-pomo"]')?.click();state.inline=true;state.inlineSubject=i.subject;render(true);}catch(e){toast(e.message||'Chưa nhận được lời rủ.');}finally{state.accepting=false;}}
  function tick(){if(document.visibilityState!=='visible'||!S.online)return;
    for(const n of document.querySelectorAll('.co-clock')){const seconds=Math.max(0,Math.floor((Date.now()-Number(n.dataset.started))/1000));const text=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;if(n.textContent!==text)n.textContent=text;}
    for(const b of document.querySelectorAll('[data-invite-to]'))updateInviteButton(b,S.lookup(b.dataset.inviteTo));
  }
  function init(){const header=document.querySelector('.header-bottom-row'),stats=header.querySelector('.stats-bar');
    E.chip=button('','co-chip co-widget',()=>E.pop.open?E.pop.close():open());E.chip.hidden=true;E.chip.id='co-study-chip';E.chip.setAttribute('aria-haspopup','dialog');E.chip.setAttribute('aria-expanded','false');E.chip.setAttribute('aria-controls','co-study-popover');header.insertBefore(el('span','co-spacer'),stats);header.insertBefore(E.chip,stats);header.insertBefore(el('span','co-spacer'),stats);
    E.pop=el('dialog','co-popover co-widget');E.pop.id='co-study-popover';E.pop.setAttribute('aria-label','Người đang học cùng');E.popBody=el('div','co-panel');E.pop.append(E.popBody);document.body.append(E.pop);
    E.pop.addEventListener('close',()=>{E.chip.setAttribute('aria-expanded','false');if(!E.chip.hidden)E.chip.focus({preventScroll:true});});
    E.pop.addEventListener('click',event=>{if(event.target!==E.pop)return;const b=E.pop.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)E.pop.close();});
    E.side=el('section','co-side co-widget');E.side.hidden=true;document.querySelector('#side-tab-pomo .auto-study-display').append(E.side);
    E.inline=el('section','co-panel co-inline-panel co-widget');E.inline.hidden=true;document.querySelector('#side-tab-pomo .auto-study-display').after(E.inline);
    E.filter=button('Đang học','lb-period co-live-filter',()=>{S.setFilter(!S.onlyActive);E.filter.setAttribute('aria-pressed',String(S.onlyActive));});E.filter.hidden=true;document.querySelector('.lb-filters').insertBefore(E.filter,document.querySelector('.lb-subject-label'));
    E.toast=el('aside','co-toast co-widget');E.toast.hidden=true;E.toast.setAttribute('role','status');E.toast.setAttribute('aria-live','polite');document.body.append(E.toast);
    E.sr=el('div','co-sr');E.sr.setAttribute('aria-live','polite');document.body.append(E.sr);
    document.addEventListener('pointerdown',e=>{if(E.pop.open&&!E.pop.contains(e.target)&&!E.chip.contains(e.target))E.pop.close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(E.pop.open){E.pop.close();e.preventDefault();}if(!E.toast.hidden)E.toast.hidden=true;if(state.inline){state.inline=false;render(true);E.side.querySelector('button')?.focus();}}});
    window.addEventListener('kma:together-updated',()=>render());
    window.addEventListener('kma:ranking-updated',decorateBoard);window.addEventListener('kma:cloud-updated',()=>{render();decorateBoard();});
    window.addEventListener('kma:study-subject',()=>requestAnimationFrame(()=>{state.inlineSubject=subject();render(true);}));
    new MutationObserver(decorateBoard).observe(document.querySelector('.lb-podium'),{childList:true});
    new MutationObserver(decorateBoard).observe(document.querySelector('.lb-list'),{childList:true});
    document.querySelector('#btn-site-updates').addEventListener('click',notifications);
    window.addEventListener('kma:together-invite',event=>{notifications();toast(`${S.lookup(event.detail.from).nickname} rủ bạn học ${subjects[event.detail.subject]}`,event.detail);});
    window.addEventListener('kma:together-joined',event=>{if(event.detail.from===S.uid)toast(`${S.lookup(event.detail.to).nickname} đã vào học`);});
    window.addEventListener('resize',()=>{if(E.pop.open)position();});
    setInterval(()=>{if(document.visibilityState==='visible'){render();tick();}},1000);
    setInterval(()=>{if(document.visibilityState==='visible'&&S.online)E.sr.textContent=S.active().length+' người đang học trong nhóm.';},30000);
    // Invitations survive opening/marking the feature-announcement list.
    new MutationObserver(()=>{if(S.online&&S.invites.some(i=>i.to===S.uid&&i.status==='pending'&&i.expiresAt>Date.now())&&!document.querySelector('#site-updates-list .co-notifications'))notifications();}).observe(document.getElementById('site-updates-list'),{childList:true});
    render(true);
    const pending=S.invites.find(i=>i.to===S.uid&&i.status==='pending'&&i.expiresAt>Date.now());if(pending)toast(`${S.lookup(pending.from).nickname} rủ bạn học ${subjects[pending.subject]}`,pending);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,0));else setTimeout(init,0);
})();
