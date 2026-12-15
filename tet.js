(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const home = document.documentElement.classList.contains('spring-home');
  const banner = $(home ? '#spring-desk .spring-banner' : '.course-cover');
  window.tetEffects?.mountBanner(banner);
  const petals = banner.querySelector('.blossoms');
  function scatter() {
    petals.replaceChildren();
    if (reduced.matches) return;
    for (let i=0;i<11;i++) {
      const petal = document.createElement('i');
      petal.style.cssText = `left:${40+Math.random()*63}%;animation-duration:${5+Math.random()*5}s;animation-delay:${-Math.random()*8}s`;
      petals.append(petal);
    }
  }
  scatter();
  reduced.addEventListener('change',scatter);
  if (!home) return;

  // Study invitations and the exam planner still open their original banks.
  window.switchSubject = id=>{
    const target = [...document.querySelectorAll('#archive-dialog a')].find(a=>new URL(a.href).searchParams.get('mon')===id);
    if (target) location.assign(target.href);
  };
  document.querySelectorAll('#subject-switcher [data-subject]').forEach(button=>{
    button.onclick=()=>window.switchSubject(button.dataset.subject);
  });
  const subjects = [...document.querySelectorAll('[data-course]')];
  const label = id => subjects.find(a=>a.dataset.course===id)?.textContent.trim();
  const questions = $('#spring-question');
  const filter = $('#spring-filter');
  const chapter = $('#network-chapter');
  const index = $('#spring-index');
  const pad = n => String(n).padStart(2,'0');
  const esc = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const icon = id => `<svg class="icon" aria-hidden="true"><use href="vendor/phosphor.svg#${id}"/></svg>`;
  const packSelect=$('#history-pack');
  let course, bank, progress, current, pack;
  const packParam=()=>new URLSearchParams(location.search).get('bo')||'';
  const storeKey = () => 'kma_term_practice_v1_'+course.id+(pack?'_'+(pack.alias||pack.id):'');
  function storageWarning() {
    $('#spring-storage').textContent='Trình duyệt không cho lưu. Tiến độ chỉ giữ trong trang này.';
  }
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; }
    catch { storageWarning(); return {}; }
  }
  function save() {
    try { localStorage.setItem(storeKey(),JSON.stringify(progress)); }
    catch { storageWarning(); }
  }
  function permute() {
    const order=[0,1,2,3];
    for (let i=3;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [order[i],order[j]]=[order[j],order[i]];
    }
    return order;
  }
  // Keep the choice order stable on revisit. Original index 0 is the correct answer.
  function restore() {
    const saved=read(storeKey());
    progress={};
    for (const q of bank) {
      const item=saved[q.id] || {};
      const valid=Array.isArray(item.order) && item.order.length===4 &&
        [0,1,2,3].every(i=>item.order.includes(i));
      progress[q.id]={
        order: valid ? item.order : permute(),
        picked: [0,1,2,3].includes(item.picked) ? item.picked : null,
        marked: item.marked===true
      };
    }
    current=bank.find(q=>q.id===saved.last) || bank[0];
  }
  function inChapter(q) {
    return !chapter.value || course.lessons[q.lesson-1].chapter.number===Number(chapter.value);
  }
  function matching() {
    return bank.filter(q=>{
      if (!inChapter(q)) return false;
      const {picked,marked}=progress[q.id];
      switch (filter.value) {
        case 'todo': return picked===null;
        case 'miss': return picked!==null && picked!==0;
        case 'marked': return marked;
        default: return true;
      }
    });
  }
  const status = q => progress[q.id].picked===null ? 'todo' : progress[q.id].picked===0 ? 'hit' : 'miss';
  const states = {hit:'Đúng',miss:'Sai',todo:'Chưa làm'};
  function updateStats() {
    const correct=bank.filter(q=>status(q)==='hit').length;
    const wrong=bank.filter(q=>status(q)==='miss').length;
    const total=bank.length;
    const count=correct+wrong;
    const percent=Math.round(100*count/total);
    $('#spring-stats').innerHTML=`
      <div class="counts"><strong>${count}<small> / ${total} câu</small></strong><span>${percent}%</span></div>
      <div class="tracking"><i style="width:${100*correct/total}%"></i><i style="width:${100*wrong/total}%"></i></div>
      <div class="spring-key">${[correct,wrong,total-count].map((n,i)=>`<span>${Object.values(states)[i]} <b>${n}</b></span>`).join('')}</div>`;
    index.innerHTML=bank.map((q,i)=>!inChapter(q)?'':`<button type="button" data-jump="${i}" class="${status(q)}${progress[q.id].marked?' saved':''}" ${q===current?'aria-current="step"':''}
      aria-label="Câu ${i+1}, ${states[status(q)]}${progress[q.id].marked?', đã gắn sao':''}">${i+1}</button>`).join('');
    const item=index.querySelector('[aria-current]');
    if (item && index.scrollHeight>index.clientHeight) {
      const top=item.getBoundingClientRect().top-index.getBoundingClientRect().top;
      if (top<0 || top+item.offsetHeight>index.clientHeight) index.scrollTop+=top-index.clientHeight/2;
    }
    $('#spring-reset').disabled=!count;
  }
  function render(animate=false) {
    const pool=matching();
    $('#spring-shuffle').disabled=!pool.some(q=>q!==current);
    updateStats();
    if (!current) {
      questions.innerHTML=`<div class="nothing"><h3>${filter.value==='todo'?'Bạn đã trả lời hết các câu.':'Chưa có câu nào trong nhóm này.'}</h3>
        <button type="button" data-act="all">Xem tất cả câu hỏi ${icon('arrow-right')}</button></div>`;
      return;
    }
    const q=current;
    const num=bank.indexOf(q)+1;
    const lesson=course.lessons[q.lesson-1];
    const {order,picked,marked}=progress[q.id];
    const answered=picked!==null;
    const row=bank.filter(item=>item===q||pool.includes(item));
    const at=row.indexOf(q);
    const choice=(id,i)=>{
      const state=!answered?'':id===0?'hit':id===picked?'miss':'';
      return `<button class="spring-choice ${state}" type="button" data-choice="${id}" ${answered?'disabled':''} aria-pressed="${id===picked}">
        <b>${i+1}</b><span>${esc(q.choices[id])}</span>${state?`<em aria-hidden="true">${id===0?'✓':'×'}</em>`:''}</button>`;
    };
    questions.innerHTML=`
      <div class="spring-meta">
        <strong>Câu ${pad(num)}</strong>
        <a href="hoc.html#${lesson.key}" title="Xem bài ${lesson.number}">${esc(lesson.title)}</a>
        <button type="button" data-act="star" aria-pressed="${marked}" aria-label="Gắn sao câu ${num}" title="${marked?'Bỏ đánh dấu':'Gắn sao'}">${icon(marked?'star-fill':'star')}</button>
      </div>
      <h3 id="prompt">${esc(q.prompt)}</h3>
      <div class="spring-options${q.choices.every(c=>c.length<38)?' paired':''}" role="group" aria-labelledby="prompt">${order.map(choice).join('')}</div>
      ${answered?`<div class="spring-reason ${status(q)}" role="status"><strong>${picked===0?'Chính xác':'Chưa đúng'} · Đáp án ${order.indexOf(0)+1}</strong>
        <p>${esc(q.reason)}</p><a href="hoc.html#${lesson.key}">Xem bài ${pad(lesson.number)} ${icon('arrow-up-right')}</a>
        <button type="button" data-act="retry">Thử lại</button></div>`:''}
      <div class="spring-paging">
        <button type="button" data-act="prev" ${at===0?'disabled':''}>${icon('arrow-left')} Câu trước</button>
        <span>${at+1} / ${row.length}</span>
        ${at<row.length-1?`<button type="button" data-act="next">Câu sau ${icon('arrow-right')}</button>`:
          filter.value!=='all'||chapter.value?'<button type="button" data-act="all">Tất cả câu</button>':
          bank.some(x=>status(x)==='todo')?'<button type="button" data-act="continue">Câu chưa làm</button>':
          `<a href="hoc.html#${course.id}/kiemtra">Tự kiểm tra ${icon('arrow-right')}</a>`}
      </div>`;
    window.renderMathInElement?.(questions,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false,trust:false});
    if (animate&&!reduced.matches) questions.animate([{opacity:.5,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
  }
  function show(q,scroll=false) {
    current=q;
    if (q) {
      progress.last=q.id; save();
      if(pack){
        const url=new URL(location.href);
        if(url.searchParams.has('cau')){
          url.searchParams.set('cau',bank.indexOf(q)+1);
          history.replaceState(null,'',url);
        }
      }
    }
    render(true);
    if (scroll) {
      questions.focus({preventScroll:true});
      if (questions.getBoundingClientRect().top<$('.app-header').offsetHeight ||
          questions.getBoundingClientRect().top>innerHeight*.36) {
        questions.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
      }
    }
  }
  function selectCourse() {
    const id=new URLSearchParams(location.search).get('mon');
    course=termCourses[label(id)?id:'csdl'];
    const lessonQuiz=course.lessons.flatMap(l=>l.quiz);
    pack=course.packs?.find(p=>p.id===packParam());
    bank=pack?.items||lessonQuiz;
    packSelect.hidden=!course.packs;
    const note=$('#history-note');
    note.hidden=!course.packs;
    if(course.packs){
      packSelect.replaceChildren(new Option('Câu theo bài · '+lessonQuiz.length,''));
      for(const item of course.packs)packSelect.add(new Option(item.id==='230'?item.title:item.title+' · '+item.items.length,item.id));
      packSelect.value=pack?.id||'';
      const total=course.packs.reduce((n,p)=>p.alias?n:n+p.items.length,0);
      note.textContent=pack?.note||`Có thêm ${total} lượt luyện theo tài liệu. Chọn bộ đề để xem số câu gốc. Hai bản giữa kỳ dùng chung kết quả.`;
    }
    const title=label(course.id);
    document.title=title+' · KTVXL';
    for (const link of subjects) {
      if (link.dataset.course===course.id) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    $('#spring-title').textContent=title;
    $('#spring-title').classList.toggle('long',course.id==='lttt');
    const network=course.id==='qtm';
    const expanded=!!course.upgrade;
    $('#network-study').hidden=!expanded;
    $('#study-label').textContent=course.id==='lsd'?'Lộ trình & niên biểu':'Lộ trình & mô phỏng';
    $('#network-study a').href='hoc.html#'+course.id+'/lotrinh';
    chapter.replaceChildren(new Option(network?'Tất cả chương và phụ lục':'Tất cả chương',''));
    if (expanded) for(const ch of course.chapters) chapter.add(new Option(ch.title,ch.number));
    $('#spring-meta').innerHTML=`${icon('squares-four')}${network?'7 chương · 3 phụ lục':course.id==='lsd'?'3 chương · 2 phần':course.chapters.length+' chương'} <i></i>${icon('book-open-text-fill')}${course.lessons.length} bài học <i></i>${icon('cards')}${bank.length} ${course.packs&&!pack?'câu theo bài':'câu hỏi'}`;
    const reader=read('kma_term_2_2_reader_v1');
    if (expanded && typeof reader==='object') course.upgrade(reader);
    const last=course.lessons.find(l=>l.key===(reader[course.id+'/last']||reader.last));
    const lesson=last&&!reader[last.key]?last:course.lessons.find(l=>!reader[l.key])||course.lessons[0];
    $('#read-next span').textContent=last||lesson.number>1?'Học tiếp':'Vào bài học';
    $('#read-next').href='hoc.html#'+lesson.key;
    $('#read-next').title=lesson.title;
    for (const a of document.querySelectorAll('[data-reader]')) {
      a.href=a.dataset.reader==='lesson'?$('#read-next').href:`hoc.html#${course.id}/${a.dataset.reader}`;
    }
    filter.value='all';
    restore();
    const requested=Number(new URLSearchParams(location.search).get('cau'));
    if(pack&&bank[requested-1])current=bank[requested-1];
    render(true);
    if (!reduced.matches) $('.banner-words').animate([{opacity:.55,transform:'translateX(-10px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.17,.85,.21,1)'});
  }
  for (const link of subjects) link.onclick=e=>{
    if (e.ctrlKey||e.metaKey||e.altKey||e.shiftKey) return;
    if (location.protocol==='file:') return;
    e.preventDefault();
    if (link.dataset.course===course.id) return;
    history.pushState(null,'',link.href);
    selectCourse();
  };
  packSelect.onchange=()=>{
    const url=new URL(location.href);
    if(packSelect.value)url.searchParams.set('bo',packSelect.value);
    else url.searchParams.delete('bo');
    url.searchParams.delete('cau');
    history.pushState(null,'',url);
    selectCourse();
  };
  window.addEventListener('popstate',()=>{
    const id=new URLSearchParams(location.search).get('mon');
    if (course.packs||(label(id)?id:'csdl')!==course.id) selectCourse();
  });
  window.addEventListener('pageshow',e=>{ if (e.persisted) selectCourse(); });
  chapter.onchange=filter.onchange=()=>show(matching()[0]);
  index.onclick=e=>{
    const button=e.target.closest('[data-jump]');
    if (!button) return;
    const q=bank[Number(button.dataset.jump)];
    if (!matching().includes(q)) filter.value='all';
    show(q,true);
  };
  questions.onclick=e=>{
    const button=e.target.closest('button');
    if (!button||button.disabled) return;
    const act=button.dataset.act;
    if (act==='all') { chapter.value='';filter.value='all';show(bank[0],true);return; }
    const item=progress[current.id];
    if (act==='next'||act==='prev') {
      const matches=matching();
      const row=bank.filter(q=>q===current||matches.includes(q));
      show(row[row.indexOf(current)+(act==='next'?1:-1)],true);
    } else if (act==='continue') show(bank.find(q=>status(q)==='todo'),true);
    else if (act==='star') {
      item.marked=!item.marked;
      save();render();
      $('[data-act="star"]').focus({preventScroll:true});
      if (item.marked) window.tetEffects?.spark($('[data-act="star"]'));
    } else if (act==='retry') {
      item.picked=null;
      show(current,true);
    } else if (button.hasAttribute('data-choice')&&item.picked===null) {
      item.picked=Number(button.dataset.choice);
      progress.last=current.id;
      save();render();
      if (item.picked===0) window.tetEffects?.spark($('.spring-choice.hit b'));
      const reason=$('.spring-reason');
      reason.tabIndex=-1;
      reason.focus({preventScroll:true});
      if (reason.getBoundingClientRect().bottom>innerHeight-55) reason.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
    }
  };
  $('#spring-reset').onclick=()=>{
    const target=pack?(pack.alias||pack.id)==='giuaky'?'cả hai bản đề giữa kỳ':pack.title:course.packs?'phần câu hỏi theo bài':'môn '+label(course.id);
    if (!confirm('Xóa đáp án luyện tập của '+target+' và giữ lại các câu gắn sao?')) return;
    for (const q of bank) Object.assign(progress[q.id],{picked:null,order:permute()});
    chapter.value='';filter.value='all';
    show(bank[0],true);
  };
  function randomQuestion(pool) {
    const others=pool.filter(q=>q!==current);
    const options=others.length?others:pool;
    return options[Math.floor(Math.random()*options.length)];
  }
  $('#spring-shuffle').onclick=()=>show(randomQuestion(matching()),true);
  const archive=$('#archive-dialog');
  $('#open-archive').onclick=$('#clock-archive').onclick=()=>archive.showModal();
  const fortune=$('#fortune');
  function goldSpray(target,distance) {
    if (reduced.matches) return;
    const flower=document.createElement('span');
    flower.className='lucky-flower';
    flower.setAttribute('aria-hidden','true');
    for (let i=0;i<20;i++) {
      const ray=document.createElement('i');
      ray.style.cssText='--ray:'+(18*i)+'deg;--distance:-'+distance*(i%2 ? .73 : 1)+'px';
      flower.append(ray);
    }
    target.append(flower);
    setTimeout(()=>flower.remove(),1000);
  }
  const wishes=[
    ['Lộc thông tuệ','Chúc bạn nhìn ra quy luật sau mỗi ví dụ và tự tin giải được cả những đề lạ.'],
    ['Lộc bền chí','Mỗi ngày thêm một điều hiểu thật sâu. Chúc bạn đi đến cùng những mục tiêu đã viết đầu xuân.'],
    ['Lộc đỗ đạt','Chúc bạn vào phòng thi với tâm thế vững vàng, đọc đâu hiểu đó, đặt bút là nhớ bài.'],
    ['Lộc khai tâm','Chúc năm mới của bạn có nhiều khoảnh khắc chợt hiểu ra điều mình từng thấy khó.']
  ];
  let lucky;
  $('#pick-fortune').onclick=()=>{
    const [name,wish]=wishes[Math.floor(Math.random()*wishes.length)];
    const todo=bank.filter(q=>status(q)==='todo');
    lucky=randomQuestion(todo.length?todo:bank);
    $('#fortune-title').textContent=name;
    $('#wish').textContent=wish;
    $('#draw-question').innerHTML=`${todo.length?'Khai bút':'Ôn lại'} câu ${pad(bank.indexOf(lucky)+1)} ${icon('arrow-right')}`;
    fortune.showModal();
    goldSpray(fortune,72);
  };
  $('#draw-question').onclick=()=>{ fortune.close(); chapter.value='';filter.value='all'; show(lucky,true); };
  for (const dialog of [archive,fortune]) dialog.onclick=e=>{
    if (e.target!==dialog) return;
    const box=dialog.getBoundingClientRect();
    if (e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom) dialog.close();
  };
  archive.querySelectorAll('a').forEach(link=>link.onclick=()=>archive.close());
  document.addEventListener('keydown',event=>{
    if (event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.isComposing||event.repeat||
        document.querySelector('dialog[open]')||
        window.getSelection()?.toString().trim()) return;
    const key=event.key.toLowerCase();
    const number=/^[1-4]$/.test(key);
    if (!questions.contains(event.target)) {
      if (!number||!event.target.matches('body,#main-content')) return;
      const options=questions.querySelector('.spring-options')?.getBoundingClientRect();
      if (!options||options.top>=innerHeight||options.bottom<=$('.app-header').offsetHeight) return;
    }
    const target=key==='arrowright' ? $('[data-act="next"]') : key==='arrowleft' ? $('[data-act="prev"]') :
      number ? questions.querySelectorAll('.spring-choice')[Number(key)-1] : null;
    if (target&&!target.disabled) { event.preventDefault();target.click(); }
  });
  selectCourse();
})();
