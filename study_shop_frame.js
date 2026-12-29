(() => {
  'use strict';
  const $=id=>document.getElementById(id),C=window.KMA_NAME_STYLE_CONFIG,Q=window.KMA_SHOP_CONFIG;
  let host,API;
  try{host=window.parent;API=host!==window?host.KMA_SHOP:null;}catch{}
  if(!API){document.body.replaceChildren(Object.assign(document.createElement('p'),{textContent:'Mở cửa hàng từ website học tập sau khi đăng nhập.'}));return;}
  const node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const icon=id=>{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('ico');svg.setAttribute('aria-hidden','true');const use=document.createElementNS(svg.namespaceURI,'use');use.setAttribute('href','#i-'+id);svg.append(use);return svg;};
  const fmt=n=>Math.max(0,Number(n)||0).toLocaleString('vi-VN'),hex=v=>/^#[\da-f]{6}$/i.test(v||'');
  const base={...Q.defaultStyle};let data=null,draft={...base,ring:null},loadedRevision=-1,draftConflict=false,view='custom',category='ring',rarity='all',busy=false,paused=false,quote=null,raf;
  const find=(type,id)=>C[type].find(x=>x.id===id);
  const check=()=>{const s=node('span','choice-check');s.append(icon('check'));s.setAttribute('aria-hidden','true');return s;};
  const styleOnly=()=>({font:draft.font,effect:draft.effect,c1:draft.c1,c2:draft.c2});
  const dirty=()=>!!data&&['font','effect','c1','c2'].some(key=>draft[key]!==data.nameStyle[key]);
  const owns=(kind,id)=>id===null||id==='none'||!!data&&((data.catalog||[]).find(i=>i.kind===kind&&i.id===id)?.basePrice===0||(data[{ring:'ownedRings',font:'ownedFonts',effect:'ownedEffects'}[kind]]||[]).includes(id));
  const missing=()=>['font','effect'].filter(kind=>!owns(kind,draft[kind])).map(kind=>({kind,id:draft[kind]}));
  const name=()=>host.KMA_ACCOUNT?.getState().nickname||'Người học';
  const motion=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('shop-offscreen',!e.isIntersecting)),{rootMargin:'60px'});
  function styleName(el,style,size,text=name()){
    text=String(text).normalize('NFC');const font=C.fontFor(style.font,text,{compact:size<=24}),effect=style.effect||'solid';
    const offscreen=el.classList.contains('shop-offscreen');el.className='fx f-'+effect+(['grad','metal','fire','ice','aurora','rainbow'].includes(effect)?' clip':'')+(offscreen?' shop-offscreen':'');el.textContent=text;el.dataset.text=text;el.title=text;
    el.style.fontFamily=font.family?`"${font.family}","Be Vietnam Pro",sans-serif`:'"Be Vietnam Pro",sans-serif';
    el.style.fontWeight=font.id==='default'?'inherit':font.weight;el.dataset.customFont=String(font.id!=='default');el.dataset.baseSize=String(size);el.style.setProperty('--name-scale',String(font.factor));el.style.setProperty('--name-tracking',font.tracking+'em');el.style.setProperty('--name-line',(size*1.5)+'px');el.style.fontSize=(size*font.factor)+'px';
    C.paint(el,style);
  }
  function fit(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>document.querySelectorAll('.name-slot>.fx,.preset-sample>.fx,.art-name>.fx').forEach(el=>{if(!el.offsetParent)return;el.classList.toggle('is-truncated',el.scrollWidth>el.parentElement.clientWidth+1);}));}
  for(const font of C.fonts){const b=node('button','font-choice');b.type='button';b.dataset.font=font.id;b.setAttribute('aria-label',font.name);const sample=node('span','sample','Aa'),metrics=C.fontFor(font.id,'Aa',{compact:true});sample.style.fontFamily=metrics.family?`"${metrics.family}","Be Vietnam Pro",sans-serif`:'"Be Vietnam Pro",sans-serif';sample.style.fontWeight=metrics.weight;sample.style.fontSize=(24*metrics.factor)+'px';sample.style.letterSpacing=metrics.tracking+'em';sample.setAttribute('aria-hidden','true');b.append(sample,node('span','font-title',font.id==='default'?'Mặc định':font.name),check());b.onclick=()=>{draft.font=font.id;render();};$('font-grid').append(b);}
  for(const effect of C.effects){const b=node('button','effect-choice');b.type='button';b.dataset.effect=effect.id;b.setAttribute('aria-label',effect.name);const sample=node('span');sample.setAttribute('aria-hidden','true');styleName(sample,{...base,font:'modern',effect:effect.id,c1:'#FF5C8A',c2:'#FFB347'},22,'Aa');b.append(sample,node('span','effect-title',effect.name),check());b.onclick=()=>{draft.effect=effect.id;if(effect.id!=='solid'){draft.c1 ||= '#FF5C8A';draft.c2 ||= '#FFB347';}render();};$('effect-grid').append(b);}
  for(const [index,preset]of C.presets.entries()){const b=node('button','preset');b.type='button';b.dataset.preset=preset.id;b.setAttribute('aria-label','Dùng mẫu '+preset.name);const sample=node('span'),stage=node('span','preset-sample');sample.setAttribute('aria-hidden','true');styleName(sample,preset,28);stage.append(sample);b.append(node('span','preset-number',String(index+1).padStart(2,'0')),stage,node('span','preset-title',preset.name),node('span','preset-subtitle',find('fonts',preset.font).name),check());b.onclick=()=>{draft={...draft,font:preset.font,effect:preset.effect,c1:preset.c1,c2:preset.c2};render();};$('preset-grid').append(b);}
  for(const p of C.palettes){const b=node('button');b.type='button';b.setAttribute('aria-label',p.name);b.title=p.name+' · '+p.colors.join(' → ');b.dataset.palette=p.name;b.style.background=`linear-gradient(135deg,${p.colors.join(',')})`;b.onclick=()=>{[draft.c1,draft.c2]=p.colors;render();};$('swatches').append(b);}
  $('ring-select').replaceChildren(...[...window.KMA_AVATAR_RING_CONFIG.rings.map(r=>({id:r.id,name:r.name})),{id:'none',name:'Theo chuỗi học'}].map(r=>{const o=node('option','',r.name);o.value=r.id;return o;}));
  function previewItem(item){if(item.kind==='ring')draft.ring=item.id;else{draft[item.kind]=item.id;if(item.kind==='effect'&&item.id!=='solid'){draft.c1 ||= '#FF5C8A';draft.c2 ||= '#FFB347';}}render();}
  function saleActive(){const p=data?.promotion,t=API.getStatus().serverNow;return !!p&&t>=Date.parse(p.startsAt)&&t<Date.parse(p.endsAt);}
  function items(){return Q.items.map(local=>{const server=data?.catalog?.find(i=>i.key===local.key);return {...local,...server,price:saleActive()?(server?.price??local.basePrice):(server?.basePrice??local.basePrice)};});}
  const itemFor=(kind,id)=>items().find(i=>i.kind===kind&&i.id===id);
  const badge=item=>{const b=node('span','rarity-label',Q.rarities[item.rarity].name);b.style.setProperty('--rarity',Q.rarities[item.rarity].color);return b;};
  function art(item,size=28){const stage=node('span','shop-art '+(item.kind==='ring'?'art-ring':'art-name'));if(item.kind==='ring')stage.append(window.KMA_AVATAR_RINGS.avatar({nickname:name(),color:host.KMA_LEADERBOARD_PREVIEW?.avatarColor(name())||'#2fbf71',ring:item.id},72));else{const sample=node('span');sample.setAttribute('aria-hidden','true');styleName(sample,{...draft,font:item.kind==='font'?item.id:'candy',effect:item.kind==='effect'?item.id:'grad',c1:draft.c1||'#FF5C8A',c2:draft.c2||'#FFB347'},size);stage.append(sample);}return stage;}
  function priceLabel(item){const price=node('span','shop-cost');price.append(icon('gem'),node('span','',item.price?fmt(item.price):'Miễn phí'));if(item.price<item.basePrice)price.append(node('del','',fmt(item.basePrice)));return price;}
  function drawShop(){
    $('shop-grid').querySelectorAll('.rg,.fx').forEach(el=>motion.unobserve(el));
    $('shop-grid').replaceChildren();
    if(!data){if($('shop-error').hidden)$('shop-grid').append(node('p','library-intro','Đang tải cửa hàng…'));return;}
    const status=API.getStatus();
    for(const item of items().filter(i=>i.kind===category&&(rarity==='all'||i.rarity===rarity))){
      const owned=owns(item.kind,item.id),selected=draft[item.kind]===item.id,card=node('article','shop-card'+(selected?' is-trying':''));card.dataset.item=item.key;card.style.setProperty('--rarity',Q.rarities[item.rarity].color);
      const top=node('div','shop-card-top');top.append(badge(item));if(owned){const label=node('span','shop-owned','Đã có');label.prepend(icon('check'));top.append(label);}else if(saleActive()&&item.basePrice)top.append(node('span','sale-mini','−50%'));
      const preview=node('button','shop-preview');preview.type='button';preview.setAttribute('aria-label','Xem thử '+item.name);preview.append(art(item));preview.onclick=()=>previewItem(item);
      const title=node('h3','shop-item-title',item.name),bottom=node('div','shop-card-bottom'),buy=node('button','shop-buy'+(owned?' owned':''),owned?'Dùng':'Mua');buy.type='button';buy.setAttribute('aria-label',(owned?'Dùng ':'Mua ')+item.name);
      const equipped=(item.kind==='ring'?data.ring:data.nameStyle[item.kind])===item.id;
      if(equipped){buy.textContent='Đang dùng';buy.setAttribute('aria-label','Đang dùng '+item.name);}
      buy.disabled=equipped||busy||status.busy||!status.online||!!status.pending;buy.onclick=()=>owned?equipItem(item):openPurchase(item);
      if(!owned)bottom.append(priceLabel(item));bottom.append(buy);card.append(top,preview,title,bottom);$('shop-grid').append(card);card.querySelectorAll('.rg,.fx').forEach(el=>motion.observe(el));
    }
    if(!$('shop-grid').childElementCount)$('shop-grid').append(node('p','library-intro','Chưa có mẫu ở độ hiếm này. Hãy thử độ hiếm khác.'));
  }
  function message(text){$('shop-receipt').textContent=text;}
  function forceState(next){data=next;draft={...next.nameStyle,ring:next.ring};loadedRevision=next.revision;draftConflict=false;render();}
  async function action(fn){if(busy)return;busy=true;render();try{await fn();}catch(e){message(e.message||'Kết nối chưa ổn định. Hãy kiểm tra giao dịch trước khi thử lại.');$('save-status').textContent=e.message||'Chưa lưu được.';}finally{busy=false;render();}}
  async function equipItem(item){await action(async()=>{const current=data.nameStyle;const value=item.kind==='ring'?item.id:{...current,[item.kind]:item.id};if(item.kind==='effect'&&item.id!=='solid'){value.c1 ||= '#FF5C8A';value.c2 ||= '#FFB347';}const next=await API.equip(item.kind==='ring'?'ring':'name',value,data.revision);forceState(next);message('Đã trang bị '+item.name+'.');});}
  function openPurchase(item){quote={...item};fillPurchase();$('purchase-dialog').showModal();}
  function fillPurchase(){if(!quote||!data)return;$('purchase-title').textContent=quote.name;$('purchase-rarity').replaceWith(Object.assign(badge(quote),{id:'purchase-rarity'}));$('purchase-art').replaceChildren(art(quote,36));$('purchase-current').textContent=fmt(data.wallet.balance)+' điểm';$('purchase-cost').textContent='−'+fmt(quote.price)+' điểm';const remainder=data.wallet.balance-quote.price;$('purchase-remaining').textContent=(remainder<0?'Thiếu '+fmt(-remainder):fmt(remainder))+' điểm';$('purchase-remaining').classList.toggle('insufficient',remainder<0);$('purchase-confirm').disabled=busy||API.getStatus().busy||remainder<0||!API.getStatus().online;$('purchase-confirm').replaceChildren(icon('bag'),document.createTextNode(busy?'Đang mua…':'Mua & dùng · '+fmt(quote.price)+' điểm'));}
  $('purchase-confirm').onclick=()=>action(async()=>{const current=quote;if(!current)return;try{const next=await API.purchase(current);forceState(next);quote=null;$('purchase-dialog').close();message('Đã mua '+current.name+' · '+fmt(next.purchase?.charged||0)+' điểm.');}catch(e){$('purchase-dialog').close();quote=null;throw e;}});
  $('purchase-dialog').addEventListener('cancel',e=>{if(busy||API.getStatus().busy)e.preventDefault();});
  $('purchase-dialog').querySelector('.dialog-close').addEventListener('click',e=>{if(busy||API.getStatus().busy)e.preventDefault();});
  $('purchase-dialog').addEventListener('close',()=>{quote=null;});
  function render(){
    if(data&&!dirty()){draftConflict=false;loadedRevision=data.revision;}
    const status=API.getStatus();$('nickname').value=name();$('name-counter').textContent=Array.from(name()).length+' / 32';
    document.querySelectorAll('[data-category]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.category===category)));
    for(const kind of ['font','effect'])document.querySelectorAll('[data-'+kind+']').forEach(b=>{const id=b.dataset[kind];b.setAttribute('aria-pressed',String(draft[kind]===id));let lock=b.querySelector('.lock-mark');if(!owns(kind,id)&&!lock){lock=node('span','lock-mark');lock.setAttribute('aria-hidden','true');lock.append(icon('lock'));b.append(lock);}else if(owns(kind,id)&&lock)lock.remove();});
    document.querySelectorAll('.effect-choice .fx').forEach(el=>styleName(el,{...draft,font:'modern',effect:el.closest('[data-effect]').dataset.effect},22,'Aa'));
    document.querySelectorAll('[data-preset]').forEach(b=>{const p=C.presets.find(x=>x.id===b.dataset.preset);b.setAttribute('aria-pressed',String(['font','effect','c1','c2'].every(k=>draft[k]===p[k])));styleName(b.querySelector('.fx'),p,28);});
    document.querySelectorAll('[data-live-name]').forEach(el=>{styleName(el,draft,Number(el.dataset.nameSize));el.setAttribute('aria-hidden','true');if(!el.nextElementSibling)el.after(node('span','visually-hidden'));el.nextElementSibling.textContent=name();});
    document.querySelectorAll('[data-avatar]').forEach(el=>{el.querySelectorAll('.rg').forEach(old=>motion.unobserve(old));const av=window.KMA_AVATAR_RINGS.avatar({nickname:name(),color:host.KMA_LEADERBOARD_PREVIEW?.avatarColor(name())||'#2fbf71',ring:draft.ring||host.KMA_AVATAR_RINGS.getAvatarRing({streak:host.KMA_STUDY_GARDEN?.getStreak()})},Number(el.dataset.avatar));el.replaceChildren(av);motion.observe(av);});
    $('ring-select').value=draft.ring||'none';document.querySelector('.user-handle').textContent='@'+name().replace(/\s/g,'').toLowerCase();
    const stats=document.querySelectorAll('.profile-stats b');stats[0].textContent=find('fonts',draft.font)?.name||'Mặc định';stats[1].textContent=find('effects',draft.effect)?.name||'Màu đơn';stats[2].textContent=draft.ring?Q.rarities[Q.byKey('ring:'+draft.ring)?.rarity]?.name||'Không':'Chuỗi học';
    const effect=find('effects',draft.effect);$('palette-note').textContent=effect.two?'Phối hai màu · áp dụng ngay vào hiệu ứng':'Dùng màu chính';
    ['one','two'].forEach((suffix,i)=>{const color=draft['c'+(i+1)]||['#FF5C8A','#FFB347'][i];$('color-'+suffix).value=color;$('hex-'+suffix).value=color;$('color-'+suffix).disabled=false;$('hex-'+suffix).disabled=false;$('color-'+suffix).closest('.color-field').hidden=i===1&&!effect.two;});
    $('swatches').querySelectorAll('button').forEach(b=>{b.disabled=false;const p=C.palettes.find(p=>p.name===b.dataset.palette);b.setAttribute('aria-pressed',String(draft.c1===p.colors[0]&&draft.c2===p.colors[1]));});
    const tryingRing=draft.ring!==data?.ring;
    const ringButton=$('equip-ring');
    ringButton.disabled=!data||!tryingRing||busy||status.busy||!status.online||!!status.pending;
    ringButton.textContent=!tryingRing?'Đang dùng':owns('ring',draft.ring)?'Dùng viền':'Xem giá';
    $('open-garden').disabled=busy||status.busy;
    const need=missing();$('save').disabled=!data||busy||status.busy||!status.online||!!status.pending||draftConflict||(!dirty()&&!need.length);$('save').textContent=busy?'Đang lưu…':need.length?'Mở trong shop':'Lưu kiểu tên';
    $('save-status').textContent=!status.online?'Cần có mạng để mua hoặc lưu.':status.pending?'Giao dịch chưa rõ kết quả. Hãy kiểm tra trước.':draftConflict?'Kiểu tên đã đổi trên thiết bị khác. Đóng và mở lại shop để tải bản mới.':need.length?'Đang xem thử · '+need.length+' món chưa sở hữu':dirty()?'Có thay đổi chưa lưu':'Tên hiện tại của bạn';
    $('preview-ownership').classList.toggle('is-locked',!!need.length);$('preview-ownership').replaceChildren(node('span'),document.createTextNode(need.length||tryingRing||dirty()?'ĐANG XEM THỬ':'TRỰC TIẾP'));
    $('header-balance').textContent=data?fmt(data.wallet.balance):'…';
    const active=saleActive();$('shop-sale').hidden=!active;if(active){const date=new Intl.DateTimeFormat('vi-VN',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Ho_Chi_Minh'});$('shop-sale-dates').textContent='Ưu đãi 7 ngày · đến '+date.format(new Date(data.promotion.endsAt))+' (giờ Việt Nam)';}
    $('shop-pending').hidden=!status.pending;$('pending-message').textContent=status.pending?'Một giao dịch chưa rõ kết quả. Kiểm tra hoặc thử lại cùng mã giao dịch để tránh mua lặp.':'';
    $('check-pending').disabled=busy||status.busy;$('retry-pending').disabled=busy||status.busy||!status.online;
    if(data)$('shop-error').hidden=true;
    if(view==='shop')drawShop();if(quote)fillPurchase();fit();
    if(data&&targetRing){
      const id=targetRing;targetRing=null;
      requestAnimationFrame(()=>document.querySelector('[data-item="ring:'+id+'"]')?.scrollIntoView({block:'center'}));
    }
  }
  // No nickname changes here: this page only styles the account's existing name.
  for(const [suffix,i]of [['one',1],['two',2]]){$('color-'+suffix).oninput=e=>{draft['c'+i]=e.target.value.toUpperCase();render();};$('hex-'+suffix).onchange=e=>{let v=e.target.value.trim();if(!v.startsWith('#'))v='#'+v;if(hex(v))draft['c'+i]=v.toUpperCase();render();};}
  $('ring-select').onchange=e=>{draft.ring=e.target.value==='none'?null:e.target.value;render();};
  $('equip-ring').onclick=()=>{
    if(!owns('ring',draft.ring)){openPurchase(itemFor('ring',draft.ring));return;}
    action(async()=>{
      const next=await API.equip('ring',draft.ring,data.revision);
      data=next;draft.ring=next.ring;loadedRevision=next.revision;
      message('Đã lưu viền.');
    });
  };
  $('reset').onclick=()=>{draft={...draft,...base};loadedRevision=data?.revision??-1;draftConflict=false;render();};
  $('save').onclick=()=>{const need=missing();if(need.length){category=need[0].kind;rarity='all';$('rarity-filter').value='all';openView('shop');return;}action(async()=>{const next=await API.equip('name',styleOnly(),loadedRevision);forceState(next);message('Đã lưu kiểu tên.');});};
  document.querySelectorAll('[data-category]').forEach(b=>b.onclick=()=>{category=b.dataset.category;document.querySelectorAll('[data-category]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));drawShop();fit();});
  $('rarity-filter').onchange=e=>{rarity=e.target.value;drawShop();fit();};
  let targetRing=null;
  function openView(next,reset=false,ring){
    if(reset){
      if($('purchase-dialog').open)$('purchase-dialog').close();
      quote=null;message('Thu hoạch trong vườn để tích điểm. Nhấn vào mẫu để thử.');
      category='ring';rarity='all';$('rarity-filter').value='all';
      data=API.getState();
      draft=data?{...data.nameStyle,ring:data.ring}:{...base,ring:null};
      loadedRevision=data?.revision??-1;draftConflict=false;
      targetRing=window.KMA_AVATAR_RING_CONFIG.byId(ring)?.id||null;
      if(targetRing)draft.ring=targetRing;
      window.scrollTo(0,0);
    }
    view=next;document.body.dataset.view=view;for(const v of ['custom','library','shop']){const on=v===next;$('tab-'+v).setAttribute('aria-selected',String(on));$('tab-'+v).tabIndex=on?0:-1;$('panel-'+v).hidden=!on;}render();}
  for(const v of ['custom','library','shop'])$('tab-'+v).onclick=()=>openView(v);
  document.querySelector('.editor-tabs').onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const views=['custom','library','shop'],i=views.indexOf(view),v=e.key==='Home'?'custom':e.key==='End'?'shop':views[(i+(e.key==='ArrowRight'?1:2))%3];openView(v);$('tab-'+v).focus();};
  $('wallet-open').onclick=()=>{openView('shop');document.querySelector('.editor').scrollIntoView({block:'start'});};
  $('open-garden').onclick=()=>{
    const doc=host.document;
    doc.getElementById('study-shop-dialog').close();
    doc.querySelector('#sync-account-dialog[open]')?.close();
    if(!doc.querySelector('#side-planner-drawer.open'))doc.getElementById('btn-floating-planner')?.click();
    doc.querySelector('[data-drawer-tab="side-tab-pomo"]')?.click();
    host.requestAnimationFrame(()=>doc.getElementById('study-garden')?.scrollIntoView({block:'start'}));
  };
  $('check-pending').onclick=()=>action(async()=>{await API.refresh(true);if(!API.getStatus().pending)message('Giao dịch đã được xác nhận.');else message('Chưa nhận được xác nhận. Bạn có thể thử lại giao dịch này an toàn.');});
  $('retry-pending').onclick=()=>action(async()=>{const p=API.getStatus().pending;if(!p)return;const item=itemFor(p.kind,p.item),next=await API.purchase({...item,price:p.price});forceState(next);message('Đã xác nhận giao dịch, không trừ điểm lặp.');});
  function setTheme(theme){document.documentElement.dataset.theme=theme;document.body.classList.toggle('dark-mode',theme==='dark');$('theme-toggle').setAttribute('aria-label','Chuyển giao diện website');$('theme-toggle').replaceChildren(icon(theme==='dark'?'sun':'moon'),node('span','',theme==='dark'?'Sáng':'Tối'));}
  $('theme-toggle').onclick=()=>host.document.querySelector('#btn-toggle-dark-mode, .shelf-top #theme')?.click();
  $('motion-toggle').onclick=()=>{paused=!paused;document.body.classList.toggle('paused',paused);$('motion-toggle').setAttribute('aria-pressed',String(paused));$('motion-toggle').replaceChildren(icon(paused?'play':'pause'),node('span','',paused?'Phát hiệu ứng':'Tạm dừng'));};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');const reduce=()=>{$('motion-toggle').disabled=reduced.matches;};reduced.addEventListener('change',reduce);reduce();
  window.addEventListener('kma:shop-updated',()=>{const next=API.getState();if(!next){data=null;loadedRevision=-1;draftConflict=false;render();return;}const styleChanged=['font','effect','c1','c2'].some(key=>next.nameStyle[key]!==data?.nameStyle?.[key]);if(next.user!==data?.user||!dirty()){const ring=data?.user===next.user&&next.ring===data.ring?draft.ring:next.ring;draft={...next.nameStyle,ring:targetRing||ring};loadedRevision=next.revision;draftConflict=false;}else if(styleChanged)draftConflict=true;else if(!draftConflict)loadedRevision=next.revision;data=next;render();});
  const guide=node('table','price-table'),head=node('tr');['Vật phẩm','Thường','Hiếm','Sử thi','Huyền thoại'].forEach(t=>head.append(node('th','',t)));guide.append(head);for(const [kind,title]of [['ring','Viền'],['font','Font'],['effect','Hiệu ứng']]){const row=node('tr');row.append(node('th','',title));for(const rarity of ['common','rare','epic','legendary'])row.append(node('td','',Q.prices[kind][rarity]===undefined?'—':Q.prices[kind][rarity]===0?'Miễn phí':fmt(Q.prices[kind][rarity])));guide.append(row);}$('price-guide').append(guide,node('p','price-guide-note','Bảng giá gốc. Đợt giảm 50% được áp dụng trực tiếp trên từng vật phẩm.'));
  new ResizeObserver(fit).observe(document.querySelector('.workspace'));
  window.KMA_SHOP_FRAME={openView,setTheme};setTheme(host.document.body.classList.contains('dark-mode')?'dark':'light');
  document.querySelectorAll('.font-choice .fx,.effect-choice .fx,.preset .fx').forEach(el=>motion.observe(el));
  const initial=API.getState();if(initial){data=initial;draft={...data.nameStyle,ring:data.ring};loadedRevision=data.revision;}
  const params=new URLSearchParams(location.search);
  openView(params.get('view')==='custom'?'custom':'shop',true,params.get('ring'));
  async function reloadShop(){
    $('shop-retry').disabled=true;
    try{await API.refresh(true);$('shop-error').hidden=!!API.getState();}
    catch{$('shop-error').hidden=false;}
    finally{$('shop-retry').disabled=false;if(!data)drawShop();}
  }
  $('shop-retry').onclick=reloadShop;
  reloadShop();document.fonts.ready.then(fit);
  setInterval(()=>{if(document.visibilityState==='visible'&&data){const was=data.promotion?.active;const active=saleActive();if(was!==active){data={...data,promotion:{...data.promotion,active}};API.refresh(true).catch(()=>{});}render();}},60000);
})();
