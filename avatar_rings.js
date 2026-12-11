(() => {
  'use strict';
  const C = window.KMA_AVATAR_RING_CONFIG;
  if (!C) return;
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
    template.innerHTML = renderAvatarRing({size, letter:user.letter || Array.from(user.nickname||'')[0]?.toLocaleUpperCase('vi') || '?',color:user.color,ring:getAvatarRing(user),image:user.image});
    const node = template.content.firstElementChild;
    window.KMA_STREAK?.watchMotion(node);
    return node;
  }
  function picker(user, onSave) {
    const host = document.createElement('section');host.className='ring-picker';
    let current = user, chosen = user.equippedRing || null, busy = false, error = '';
    const el = (tag, cls, text) => {const n=document.createElement(tag);n.className=cls;if(text!==undefined)n.textContent=text;return n;};
    function draw() {
      host.replaceChildren(el('h3','','Viền avatar'));
      const preview=el('div','ring-picker-preview');preview.append(avatar({...current,equippedRing:chosen,ring:null},72),el('strong','',chosen?label(chosen):'Theo chuỗi học'));
      host.append(preview);
      const grid=el('div','ring-picker-grid');grid.setAttribute('role','group');grid.setAttribute('aria-label','Chọn viền avatar');
      for(const ring of [null,...C.rings.map(r=>r.id)]) {
        const owned=ring===null || current.ownedRings?.includes(ring), active=chosen===ring;
        const b=el('button','ring-choice'+(!owned?' is-locked':'')+(active?' is-selected':''));b.type='button';b.disabled=!owned||busy;b.setAttribute('aria-pressed',String(active));
        b.setAttribute('aria-label',(ring?label(ring):'Không trang bị viền')+(!owned?', chưa mở khóa':''));
        b.style.setProperty('--ring-color',C.byId(ring)?.color||'#D8D2E6');
        b.append(avatar({...current,ownedRings:undefined,equippedRing:ring,ring:null},44),el('span','ring-choice-name',ring?label(ring):'Không'));
        if(!owned){b.append(el('span','ring-choice-lock','🔒'));b.title='Có cơ hội nhận viền '+label(ring)+' khi thu hoạch cây';}
        if(active)b.append(el('span','ring-choice-check','✓'));
        b.addEventListener('click',()=>{chosen=ring;error='';draw();});grid.append(b);
      }
      host.append(grid,el('p','ring-help','Thu hoạch cây có cơ hội nhận viền theo tỉ lệ của hạt. Huyền thoại rơi ngẫu nhiên một trong hai kiểu.'));
      const save=el('button','sync-btn sync-primary',busy?'Đang lưu…':'Lưu viền');save.type='button';save.disabled=busy || chosen===(current.equippedRing||null);
      save.addEventListener('click',async()=>{busy=true;draw();try{const saved=await onSave(chosen);current=saved||current;chosen=current.equippedRing||null;error='';}catch(e){error=e.message||'Chưa lưu được viền.';}finally{busy=false;draw();}});
      const status=el('p','ring-feedback',error);status.setAttribute('role','status');host.append(save,status);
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
