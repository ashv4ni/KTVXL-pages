(() => {
  'use strict';
  const C = window.KMA_AVATAR_RING_CONFIG;
  if (!C) return;
  let artSerial=0;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const colorValue = color => /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(color || '') ? color : '#2FBF71';
  const label = ring => C.byId(ring)?.name || (ring.startsWith('streak') ? window.KMA_STREAK_MODEL?.tiers[Number(ring.slice(6))-1]?.name : null) || 'Không trang bị';
  // Public rows contain a server-validated ring; private accounts also check their owned list.
  function getAvatarRing(user = {}) {
    const chosen = user.equippedRing ?? user.ring;
    if (C.byId(chosen) && (!Array.isArray(user.ownedRings) || user.ownedRings.includes(chosen))) return chosen;
    const tier = window.KMA_STREAK_MODEL?.getTier(Number(user.streak)) || 0;
    return tier ? 'streak' + tier : 'none';
  }
  function renderAvatarRing({ size = 44, letter = '?', color, ring = 'none', image } = {}) {
    size = Math.max(20, Math.min(160, Number(size) || 44));
    if (!C.byId(ring) && !/^streak[1-7]$/.test(ring)) ring = 'none';
    const small = size < 56;
    const face = typeof image === 'string' && /^https:\/\//.test(image) ? `<img src="${esc(image)}" alt="">` : esc(String(letter).normalize('NFC').slice(0, 2));
    const design=window.KMA_AVATAR_RING_ART?.[ring];
    if(design){
      const suffix='rg-art-'+(++artSerial),ids=new Map();
      let decoration=small?design.small:design.extra;
      decoration=decoration.replace(/\bid="([^"]+)"/g,(_,id)=>{const next=suffix+'-'+id;ids.set(id,next);return `id="${next}"`;});
      decoration=decoration.replace(/url\(#([^\)]+)\)/g,(_,id)=>`url(#${ids.get(id)||suffix+'-'+id})`);
      decoration=decoration.replace(/<(u|b)\b/g,'<$1 aria-hidden="true"');
      return `<span class="rg ${ring} ${design.classes}${small?' sm':''}" data-ring="${ring}" style="--s:${size}px" role="img" aria-label="${esc('Viền '+label(ring))}"><i style="--k:${colorValue(color||design.color)}">${face}</i>${decoration}</span>`;
    }
    let extra = '';
    if (!small && ring === 'r3') extra = '<u class="o" aria-hidden="true"></u><u class="o rv" aria-hidden="true"></u>';
    if (!small && ['r4', 'r5'].includes(ring)) {
      const blue = ring === 'r5', colors = blue ? ['#BFF3FF','#fff','#5CE1FF'] : ['#FFD84D','#FFF3B0','#FFB020'];
      extra = [24,48,70].map((x,i) => `<u class="e" aria-hidden="true" style="left:${x}%;animation-delay:${[0,.8,1.5][i]}s;background:${colors[i]}"></u>`).join('');
      extra += [[-10,14,0],[96,22,.7],[88,86,1.3]].map(([x,y,d]) => `<u class="st" aria-hidden="true" style="left:${x}%;top:${y}%;animation-delay:${d}s;background:${blue?'#BFF3FF':'#FFE9A0'}"></u>`).join('');
      if (blue) extra += '<svg class="ar" viewBox="0 0 100 100" aria-hidden="true">' + ['M6 52L14 44L9 34L19 26','M94 56L86 47L91 38L81 30','M40 3L48 11L43 18'].map((d,i)=>`<path class="fc" style="animation-delay:${[0,.2,.35][i]}s" d="${d}" fill="none" stroke="#E8FCFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`).join('') + '</svg>';
    }
    return `<span class="rg ${ring}${small?' sm':''}" data-ring="${ring}" style="--s:${size}px" role="img" aria-label="${esc('Viền '+label(ring))}"><i style="--k:${colorValue(color)}">${face}</i>${extra}</span>`;
  }
  function avatar(user, size = 44) {
    const template = document.createElement('template');
    template.innerHTML = renderAvatarRing({size, letter:user.letter || Array.from(user.nickname||'')[0]?.toLocaleUpperCase('vi') || '?',color:user.color||window.KMA_LEADERBOARD_PREVIEW?.avatarColor(user.nickname||""),ring:getAvatarRing(user),image:user.image});
    const node = template.content.firstElementChild;
    window.KMA_STREAK?.watchMotion(node);
    return node;
  }
  function picker(user, onSave) {
    const host = document.createElement('section');host.className='ring-picker';
    let current = user, chosen = user.equippedRing || null, busy = false;
    const el = (tag, cls, text) => {const n=document.createElement(tag);n.className=cls;if(text!==undefined)n.textContent=text;return n;};
    const heading=el('h3',''), preview=el('div','ring-picker-preview');
    const grid=el('div','ring-picker-grid');grid.setAttribute('role','group');grid.setAttribute('aria-label','Chọn viền avatar');
    const bar=el('div','ring-picker-actions'),save=el('button','sync-btn sync-primary','Lưu viền'),status=el('span','ring-feedback');
    status.setAttribute('role','status');save.type='button';bar.append(status,save);
    host.append(heading,preview,el('p','ring-help','Chọn một viền để thử. Nhấn vào viền có khóa để xem giá trong cửa hàng.'),grid,bar);
    const ringName=id=>id?label(id):'Theo chuỗi học';
    function select(message=''){
      preview.replaceChildren(avatar({...current,equippedRing:chosen,ring:null},84),el('strong','',ringName(chosen)));
      for(const b of grid.children){
        const active=b.dataset.ring===(chosen||'');
        b.classList.toggle('is-selected',active);
        b.disabled=busy||(b.classList.contains('is-locked')&&!window.KMA_SHOP);
        b.setAttribute('aria-pressed',String(active));
        if(active&&!b.querySelector('.ring-choice-check'))b.append(el('span','ring-choice-check','✓'));
        if(!active)b.querySelector('.ring-choice-check')?.remove();
      }
      const dirty=chosen!==(current.equippedRing||null);
      save.hidden=!dirty&&!busy;save.disabled=busy||!dirty;save.textContent=busy?'Đang lưu…':'Lưu viền';
      status.textContent=message||(dirty?ringName(chosen):'');
      bar.hidden=!dirty&&!busy&&!message;
    }
    save.onclick=async()=>{
      if(busy)return;
      busy=true;select();
      let message;
      try{
        current=await onSave(chosen)||current;
        chosen=current.equippedRing||null;
        message=navigator.onLine?'Đã lưu viền.':'Đã lưu trên máy, sẽ đồng bộ khi có mạng.';
      }catch(e){message=e.message||'Chưa lưu được viền.';}
      finally{busy=false;select(message);}
    };
    function draw() {
      const owned=new Set(current.ownedRings||[]);
      heading.replaceChildren('Viền avatar',el('small','',owned.size+' / '+C.rings.length+' đã có'));
      grid.replaceChildren();
      const rings=C.rings.map(r=>r.id).sort((a,b)=>Number(owned.has(b))-Number(owned.has(a)));
      for(const ring of [null,...rings]) {
        const locked=ring!==null&&!owned.has(ring);
        const b=el('button','ring-choice'+(locked?' is-locked':''));b.type='button';b.dataset.ring=ring||'';
        b.setAttribute('aria-label',ringName(ring)+(locked?', xem trong cửa hàng':''));
        b.style.setProperty('--ring-color',C.byId(ring)?.color||'#D8D2E6');
        const art=el('div','ring-choice-art');art.append(avatar({...current,ownedRings:undefined,equippedRing:ring,ring:null},62));
        b.append(art,el('span','ring-choice-name',ringName(ring)));
        if(locked){
          b.append(el('span','ring-choice-lock'));
          b.title='Xem thử và kiểm tra giá';
          b.onclick=()=>window.KMA_SHOP?.open('shop',b,ring);
        }else b.onclick=()=>{chosen=ring;select();};
        grid.append(b);
      }
      select();
    }
    host.update=next=>{
      const signature=u=>JSON.stringify([u.nickname,u.streak,u.color,u.image,u.ownedRings,u.equippedRing]);
      if(signature(next)===signature(current)){current=next;return;}
      const wasDirty=chosen!==(current.equippedRing||null);current=next;
      if(!wasDirty || (chosen!==null && !current.ownedRings?.includes(chosen)))chosen=current.equippedRing||null;
      draw();
    };
    draw();return host;
  }
  window.KMA_AVATAR_RINGS=Object.freeze({renderAvatarRing,getAvatarRing,avatar,picker,label});
})();
