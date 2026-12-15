
'use strict';
const $ = selector => document.querySelector(selector);
const main = $('#content');
const courses = Object.values(termCourses);
const storeKey = 'kma_term_2_2_reader_v1';
const themeKey = 'kma_theme_mode_v1';
function storageError() {
  $('#storage').textContent = 'Bộ nhớ trình duyệt không khả dụng. Tiến độ chỉ giữ trong trang đang mở.';
}
function read(key) {
  try { return localStorage.getItem(key); } catch { storageError(); }
}
function write(key, data) {
  try { localStorage.setItem(key,data); } catch { storageError(); }
}
let progress;
try { progress = JSON.parse(read(storeKey)); } catch { /* Ignore damaged local data. */ }
if (!progress || typeof progress !== 'object' || Array.isArray(progress)) progress = {};
for (const c of courses) c.upgrade?.(progress);
function save() { write(storeKey,JSON.stringify(progress)); }
function theme(dark) {
  document.body.classList.toggle('dark-mode',dark);
  $('#theme use').setAttribute('href','vendor/phosphor.svg#'+(dark?'sun':'moon'));
  $('#theme').setAttribute('aria-label',dark?'Chế độ sáng':'Chế độ tối');
}
theme(read(themeKey)==='dark');
$('#theme').onclick = () => {
  const dark = !document.body.classList.contains('dark-mode');
  write(themeKey,dark?'dark':'light');
  theme(dark);
};
function esc(v) {
  return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
const icon = name => `<svg class="icon" aria-hidden="true"><use href="vendor/phosphor.svg#${name}"/></svg>`;
const pad = n => String(n).padStart(2,'0');
const prose = paragraphs => paragraphs.map(x=>`<p>${esc(x)}</p>`).join('');
const count = c => c.lessons.filter(l=>progress[l.key]===true).length;
const allQuiz = c => c.lessons.flatMap(l=>l.quiz);
const completed = c => `<progress value="${count(c)}" max="${c.lessons.length}" aria-label="Số bài đã học"></progress>${count(c)}/${c.lessons.length} bài`;
const nav = (c,route,label,active) => `<a ${active?'aria-current="page"':''} href="#${c.id}/${route}">${label}</a>`;
function math(el) {
  if (window.renderMathInElement) renderMathInElement(el,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false,trust:false});
}
function mix(data) {
  const a = data.slice();
  for(let i=a.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function library() {
  const all = courses.flatMap(c=>c.lessons);
  const extra = courses.flatMap(c=>c.packs||[]).reduce((n,p)=>p.alias?n:n+p.items.length,0);
  const last = all.find(l=>l.key===progress.last);
  return `<div class="shelf-title"><div class="width"><div><div class="eyebrow">Năm thứ hai · Xuân Đinh Mùi 2027</div>
    <h1>Học kỳ hai</h1><p>8 môn học &nbsp;·&nbsp; ${all.length} bài &nbsp;·&nbsp; ${courses.reduce((n,c)=>n+allQuiz(c).length+c.assessment.length,0)} câu trắc nghiệm &nbsp;·&nbsp; ${extra} lượt luyện theo tài liệu</p>
    ${last?`<a class="solid resume" href="#${last.key}">Học tiếp &nbsp; ${esc(last.title)} ${icon('arrow-right')}</a>`:''}</div>
    </div></div>
    <section class="width catalog"><h2>Chọn môn học</h2><div class="course-list">
    ${courses.map(c=>`<a href="#${c.id}/1"><span class="number">${c.number}</span><div><h3>${c.name}</h3><p>${c.tags}</p>
    <div class="meter">${completed(c)}</div></div>${icon('arrow-right')}</a>`).join('')}</div>
    <details class="archive"><summary>${icon('cards')} Môn cũ · 4 môn</summary><div>
      ${Object.entries({ktvxl:'Kỹ thuật Vi xử lý',tthcm:'Tư tưởng Hồ Chí Minh',vldc:'Vật lý đại cương',xstk:'Xác suất thống kê'}).map(([id,n])=>`<a href="index.html?mon=${id}">${n} ${icon('arrow-up-right')}</a>`).join('')}</div>
    </details></section>`;
}
function sectionHeader(c,route) {
  return `<div class="shelf-title small"><div class="width"><div>
    <a class="eyebrow" href="${experiments(c)&&route!=='lotrinh'?'#'+c.id+'/lotrinh':'hoc.html'}">${icon('arrow-left')} ${experiments(c)&&route!=='lotrinh'?(c.id==='lsd'?'Lộ trình & niên biểu':'Lộ trình & mô phỏng'):'Tất cả môn học'}</a>
    <h1>${c.name}</h1><div class="meter">${completed(c)}</div></div></div></div>
    <div class="shelf-tabs"><nav aria-label="Nội dung môn học" class="width">
      ${nav(c,c.lessons.find(x=>x.key===(progress[c.id+'/last']||progress.last))?.number||1,'Bài học',Number.isInteger(+route))}
      ${nav(c,'tuhoc','Bài tổng hợp',route==='tuhoc')}
      ${nav(c,'kiemtra','Tự kiểm tra',route==='kiemtra')}
      ${nav(c,'in','Bản in',route==='in')}
    </nav></div>`;
}
function toc(c,l) {
  return `<aside><details id="contents" ${innerWidth>820?'open':''}>
    <summary>${icon('squares-four')} Mục lục · ${c.lessons.length} bài ${icon('caret-down')}</summary>
    ${c.chapters.map(ch=>`<h3>${ch.title}</h3>${c.lessons.filter(x=>x.chapter===ch).map(x=>
      `<a href="#${x.key}" ${x===l?'aria-current="page"':''}><span class="${progress[x.key]?'done':''}">${progress[x.key]?'✓':pad(x.number)}</span>${esc(x.title)}</a>`).join('')}`).join('')}
  </details></aside>`;
}
function sources(c) {
  return `<section class="sources"><h3>Phạm vi và nguồn</h3><p>${esc(c.scope)}</p>
    ${c.chapters.map(ch=>`<p><b>${esc(ch.title)}</b> · ${esc(ch.source)}</p>`).join('')}
    ${c.refs.length?`<p>Đọc thêm · ${c.refs.map(([text,url])=>`<a href="${url}" target="_blank" rel="noopener">${text}</a>`).join(' · ')}</p>`:''}
    <p>Các bài tập được biên soạn để tự học. Không dùng kết quả tự chấm thay điểm học phần.</p></section>`;
}
function article(c,l,print=false) {
  return `<article class="paper" ${print?`id="${l.key}"`: ''}>
    <div class="eyebrow">Bài ${pad(l.number)} &nbsp; / &nbsp; ${esc(l.chapter.title)}</div>
    <h2>${esc(l.title)}</h2>
    ${l.flow?networkFlow(c,l,print):''}
    ${prose(l.body)}${c.id==='csdl'?dbIllustration(l.number,print):c.id==='lsd'?historyIllustration(l.number,print):''}<section class="worked"><h3>Ví dụ có lời giải</h3>${prose(l.examples)}</section>
    <section class="pitfall"><h3>${icon('lightbulb')} Điểm dễ nhầm</h3><p>${esc(l.trap)}</p></section>
    <h3>Tự làm trước khi xem lời giải</h3><p>${esc(l.task)}</p>
    <details class="answer" ${print?'open':''}><summary>Đối chiếu lời giải</summary>${prose(l.solutions)}</details>
    ${print?l.quiz.map((q,i)=>`<section class="print-q"><h3>${esc(q.prompt)}</h3><ol>${q.choices.map((v,j)=>`<li>${esc(q.choices[(j+i+l.number)%4])}</li>`).join('')}</ol><p><b>Đáp án ${(4-(i+l.number)%4)%4+1}.</b> ${esc(q.reason)}</p></section>`).join(''):`<h3>Kiểm tra nhanh</h3>${l.quiz.map(q=>card(q,false)).join('')}`}
    ${print?'':c.id==='qtm'?networkRelated(l):c.id==='lttt'?signalRelated(l):c.id==='csdl'?databaseRelated(l):c.id==='lsd'?historyRelated(l):''}
    <p class="source-line">Đối chiếu · ${esc(l.chapter.source)}</p>
  </article>`;
}
function lessonPage(c,l) {
  return `<div class="width spread">${toc(c,l)}<div class="reading">
    ${experiments(c)? (l.number===1?networkGuide(c):'') : l.number===1?`<p class="guide">${esc(c.guide)} <a href="#${c.id}/${labs[c.id][0]}/minhhoa">Thử tương tác · ${labs[c.id][1]}</a></p>`:''}
    ${article(c,l)}
    <div class="step"><a href="${l.number===1?'hoc.html':'#'+c.id+'/'+(l.number-1)}">${icon('arrow-left')} ${l.number===1?'Thư viện':'Bài trước'}</a>
    <button type="button" id="mark" aria-pressed="${!!progress[l.key]}">${progress[l.key]?'✓ Đã học':'Đánh dấu đã học'}</button>
    <a class="solid" href="#${c.id}/${l.number===c.lessons.length?'tuhoc':l.number+1}">${l.number===c.lessons.length?'Tổng hợp':'Bài sau'} ${icon('arrow-right')}</a></div>
    ${experiments(c)?'':sources(c)}</div></div>`;
}
function tasks(c,print=false) {
  const entries=practicum[c.id];
  return `<section class="reading solo"><div class="paper">
    <div class="eyebrow">Vận dụng · ${entries.length} bài</div><h2>Bài tập tổng hợp</h2>
    <p>Làm trên giấy hoặc trong môi trường thực hành trước khi mở đáp án. Ghi lại bước đầu tiên bạn chưa tự giải thích được.</p>
    ${entries.map(([name,question,...answers],i)=>`<section class="case"><h3>${pad(i+1)} &nbsp; ${esc(name)}</h3>
      ${prose(question.split('\n'))}<details class="answer" ${print?'open':''}><summary>Xem hướng giải và cách tự chấm</summary>
      ${answers.map(v=>v.startsWith('~')?`<pre><code>${esc(v.slice(1))}</code></pre>`:prose(v.split('\n'))).join('')}
      ${!print&&c.id==='lsd'?historyReviewLinks(i):''}</details></section>`).join('')}
    </div>${print?'':sources(c)}</section>`;
}
function fullBook(c) {
  return `<div class="reading solo"><div class="print-actions"><button type="button" class="solid" id="print">In hoặc lưu PDF</button><a href="hoc/${c.id}.pdf" download>Tải PDF ${icon('arrow-down')}</a></div>
  <section class="titlepage"><div class="eyebrow">KTVXL &nbsp; / &nbsp; Năm 2 · Kỳ 2 &nbsp; / &nbsp; ${c.number}</div><h2>${c.name}</h2><p>${c.guide}</p>
    <ol>${c.lessons.map(l=>`<li><a href="#${l.key}">${esc(l.title)}</a></li>`).join('')}</ol></section>
    ${c.lessons.map(l=>article(c,l,true)).join('')}
    ${c.id==='qtm'?networkPractice.map((_,i)=>networkWorkshop(i+1,true)).join('')+networkGlossary(true):c.id==='lttt'?signalReference(true):c.id==='csdl'?databaseReference(true):c.id==='lsd'?historyReference(true):''}${tasks(c,true)}${printExam(c)}${sources(c)}</div>`;
}


let active,attempt;
function card(q,exam) {
  const options=mix(q.choices);
  return `<fieldset class="question" data-q="${q.id}"><legend>${exam?`Câu ${attempt.questions.indexOf(q)+1}. `:''}${esc(q.prompt)}</legend>
    <div class="choices">${options.map((option,i)=>`<label><input type="radio" name="${q.id}" value="${q.choices.indexOf(option)}"><span>${i+1}</span><span>${esc(option)}</span></label>`).join('')}</div>
    <div class="feedback" hidden></div></fieldset>`;
}
function review(box,q,exam) {
  const correct = box.querySelector('[value="0"]');
  const picked = box.querySelector(':checked');
  const success=correct===picked;
  correct.parentElement.classList.add('right');
  if (picked&&!success) picked.parentElement.classList.add('wrong');
  box.querySelectorAll('input').forEach(input=>input.disabled=true);
  const field=box.querySelector('.feedback');
  field.hidden=false;
  if (success&&!exam) window.tetEffects?.spark(correct.nextElementSibling);
  field.innerHTML=`<strong class="${success?'good':'bad'}">${!picked?'Chưa trả lời':success?'Chính xác':'Chưa đúng'}. Đáp án ${correct.nextElementSibling.textContent}.</strong> ${esc(q.reason)} ${exam?`<a href="#${active.id}/${q.lesson}">Xem bài ${q.lesson}</a>`:`<button type="button" data-retry="${q.id}">Thử lại</button>`}`;
  math(field);
  return success;
}
function testPanel(c) {
  const wrong = c.assessment.filter(q=>progress[c.id]?.wrong?.includes(q.id));
  const prev = progress[c.id];
  return `<section class="reading solo"><div class="paper test-panel"><div class="eyebrow">Tự kiểm tra theo môn</div>
    <h2>${c.assessment.length} câu vận dụng</h2>
    <p>Đề này độc lập với câu kiểm tra nhanh trong bài. Mỗi lần làm lại sẽ đảo thứ tự câu và phương án. Mỗi câu có một đáp án đúng, câu bỏ trống tính 0. Lời giải hiện sau khi nộp.</p>
    <p>Để đánh giá khả năng vận dụng, hãy làm thêm <a href="#${c.id}/tuhoc">bài tập tổng hợp</a>.</p>
    ${prev?.total?`<p class="guide">Lần làm đủ đề gần nhất đạt ${Number(prev.score)}/${Number(prev.total)} câu đúng. Còn ${wrong.length} câu cần ôn.</p>`:''}
    <div class="actions"><button type="button" class="solid" id="begin">Làm toàn bộ</button>${wrong.length?`<button type="button" id="mistakes">Ôn ${wrong.length} câu sai</button>`:''}</div>
    </div></section>`;
}
function startTest(mistakes) {
  const c=active;
  const pool=c.assessment.filter(q=>!mistakes||progress[c.id]?.wrong?.includes(q.id));
  if (!pool.length) return;
  attempt={questions:mix(pool),mistakes};
  $('.test-panel').innerHTML=`<div id="result" tabindex="-1" role="status"></div><form id="test">
    <div class="test-tools"><span id="answered">Đã chọn 0/${pool.length}</span><button type="button" id="next-empty">Câu chưa làm</button><button type="submit" class="solid">Nộp bài</button></div>
    ${attempt.questions.map(q=>card(q,true)).join('')}<button type="submit" class="solid">Nộp bài</button></form>`;
  math($('#test'));
  $('#test').onsubmit=submit;
  $('#next-empty').onclick=()=>{
    const el=$('.question:not(:has(:checked)) input');
    if(el) {el.scrollIntoView({block:'center'});el.focus({preventScroll:true});}
  };
  window.scrollTo(0,0);
}
function submit(event) {
  event.preventDefault();
  const c=active;
  const {questions,mistakes}=attempt;
  const skipped=questions.length-event.target.querySelectorAll(':checked').length;
  if(skipped&&!confirm(`Còn ${skipped} câu trống sẽ tính 0 điểm. Nộp bài ngay?`))return;
  const boxes=[...event.target.querySelectorAll('.question')];
  const wrong=questions.filter((q,i)=>!review(boxes[i],q,true)).map(q=>q.id);
  const score=questions.length-wrong.length;
  progress[c.id]=mistakes?{...progress[c.id],wrong}:{wrong,score,total:questions.length};
  save();
  attempt=null;
  event.target.querySelectorAll('.test-tools,button').forEach(el=>el.remove());
  const result=$('#result');
  result.innerHTML=`<h2>${score}/${questions.length} câu đúng</h2><p>${(10*score/questions.length).toFixed(1).replace('.',',')} / 10 · ${skipped} câu bỏ trống · ${wrong.length} câu cần ôn</p>
    <div class="actions">${wrong.length?`<button id="mistakes" class="solid">Ôn ${wrong.length} câu sai</button>`:''}<button id="begin">Làm lại đề</button><a href="#${c.id}/tuhoc">Bài tổng hợp</a></div>`;
  result.focus();
  window.scrollTo(0,0);
}
function go() {
  const [id,slug,session] = location.hash.slice(1).split('/');
  const c = courses.find(x=>x.id===id);
  active=c;
  const back=$('.shelf-top .back');
  const onHome=['csdl','qtm','lsd','lttt'].includes(c?.id);
  back.href=onHome?'index.html?mon='+c.id:'index.html';
  back.textContent=onHome?'Luyện tập':'Trang chủ';
  attempt=null;
  const route = slug || '1';
  const l=c?.lessons.find(x=>x.number===Number(route))||c?.lessons[0];
  document.title=(c?c.name:'Năm 2 · Kỳ 2')+' | KTVXL';
  document.body.classList.toggle('book',(route==='in'&&!!c)||(route==='in-de'&&c?.id==='lsd'));
  document.body.classList.toggle('network',!!experiments(c));
  document.body.classList.toggle('signals',c?.id==='lttt');
  document.body.classList.toggle('history-course',c?.id==='lsd');
  document.body.classList.toggle('database',c?.id==='csdl');
  if (!c) main.innerHTML=library();
  else {
    let section;
    if(experiments(c) && route==='lotrinh')section=c.id==='lttt'?signalMap(c):c.id==='csdl'?databaseMap(c):c.id==='lsd'?historyMap(c):networkMap(c);
    else if(c.id==='qtm' && route==='thuchanh') {
      const n=Number(session);
      if (Number.isInteger(n) && networkPractice[n-1]) {
        section='<div class="reading solo">'+networkWorkshop(n)+'</div>';
        document.title=networkPractice[n-1].title+' · '+c.name;
      } else section=networkMap(c);
    }
    else if(route==='kiemtra')section=testPanel(c);
    else if(route==='tuhoc')section=tasks(c);
    else if(route==='in')section=fullBook(c);
    else if(route==='in-de'&&c.id==='lsd')section=historyWorkbook(c);
    else {
      progress.last=l.key;progress[c.id+'/last']=l.key;save();
      section=lessonPage(c,l);
      document.title=l.title+' · '+c.name;
    }
    main.innerHTML=sectionHeader(c,route)+section;
    if (c.id==='lsd' && route==='lotrinh') mountHistoryTimeline();
    if ($('#mark')) mountLab(c,l);
    math(main);
    const selected=$('#contents [aria-current]');
    if(selected) {
      const panel=$('#contents');
      panel.scrollTop=Math.max(0,selected.offsetTop-panel.clientHeight/2);
    }
    if($('#mark'))$('#mark').onclick=()=>{
      progress[l.key]=!progress[l.key];
      save();
      const mark=$('#mark');
      mark.textContent=progress[l.key]?'✓ Đã học':'Đánh dấu đã học';
      mark.setAttribute('aria-pressed', String(progress[l.key]));
      if (progress[l.key]) window.tetEffects?.spark(mark);
      const item=selected.querySelector('span');
      item.textContent=progress[l.key]?'✓':pad(l.number);
      item.classList.toggle('done',progress[l.key]);
      $('.meter').innerHTML=completed(c);
    };
  }
  window.tetEffects?.mountBanner($('.shelf-title'));
  main.focus({preventScroll:true});
  const exercise=route==='tuhoc' && Number.isInteger(+session) && main.querySelectorAll('.case')[Number(session)-1];
  if(exercise || (location.hash.endsWith('/minhhoa') && $('#experiment'))) {
    const section=exercise||$('#experiment');
    section.scrollIntoView();
    document.fonts.ready.then(()=>{if (section.isConnected) section.scrollIntoView();});
  }
  else window.scrollTo(0,0);
}
main.addEventListener('keydown',e=>{
  if (e.defaultPrevented||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||!/^[1-4]$/.test(e.key)) return;
  const choices=e.target.closest('.choices');
  if (!choices) return;
  const input=choices.querySelectorAll('input')[Number(e.key)-1];
  if (!input||input.disabled) return;
  e.preventDefault();
  input.focus({preventScroll:true});
  input.click();
});
main.addEventListener('change',e=>{
  const box=e.target.closest('[data-q]');
  if(!box)return;
  if(attempt) {
    const n=$('#test').querySelectorAll(':checked').length;
    $('#answered').textContent=`Đã chọn ${n}/${attempt.questions.length}`;
    $('#next-empty').disabled=n===attempt.questions.length;
  } else review(box,allQuiz(active).find(q=>q.id===box.dataset.q),false);
});
main.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button)return;
  if(button.id==='print')window.print();
  if(button.id==='begin'||button.id==='mistakes')startTest(button.id==='mistakes');
  if(button.dataset.retry) {
    const box=button.closest('[data-q]');
    const newCard=document.createElement('div');
    newCard.innerHTML=card(allQuiz(active).find(q=>q.id===button.dataset.retry), false);
    math(newCard);
    const input=newCard.querySelector('input');
    box.replaceWith(newCard.firstElementChild);
    input.focus({preventScroll:true});
  }
});
const normalize = v=>v.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('đ','d');
const corpus = courses.flatMap(c=>c.lessons.map(l=>({
  label:c.name,lesson:l,
  text:normalize([c.name,c.id,l.chapter.title,l.title,l.source,
    ...(c.id==='qtm'?networkTerms.filter(([,n])=>n===l.number).flat():[]),
    ...(c.id==='lsd'?[historyLabs[l.number]?.[0],...historyMilestones.filter(([n])=>n===l.number).flat(),...historyTerms.filter(([n])=>n===l.number).flat(),...historyQuestions(l.number).flatMap(({q})=>[q.prompt,q.choices[0],q.reason]),historyNotes[l.number]]:[]),
    ...(c.id==='csdl'?[databaseLabs[l.number]?.[0],...dbReference.filter(([n])=>n===l.number).flat()]:[]),...l.body,...l.examples,l.trap,l.task,...l.solutions,...l.quiz.map(q=>q.prompt)].join(' '))
})));
function results() {
  const phrase=normalize($('#search').value.trim());
  const rows=corpus.filter(x=>x.text.includes(phrase));
  rows.sort((a,b)=>Number(normalize(b.lesson.title).includes(phrase))-Number(normalize(a.lesson.title).includes(phrase)));
  $('#hits').innerHTML=`<p>${rows.length?rows.length+' bài học':'Không tìm thấy bài. Thử từ ngắn hơn hoặc bỏ dấu.'}</p>`+
    rows.map(({lesson:l,label})=>`<a href="#${l.key}"><small>${label} · Bài ${l.number}</small><strong>${esc(l.title)}</strong></a>`).join('');
}
$('#find').onclick=()=>{
  $('#lookup').showModal();$('#search').select();results();
};
$('#hits').onclick=e=>{if(e.target.closest('a'))$('#lookup').close();};
$('#close').onclick=()=>$('#lookup').close();
$('#search').oninput=results;
$('#clear').onclick=()=>{
  if(!confirm('Xóa dấu đã học và kết quả tự kiểm tra của 8 môn trên trình duyệt này?'))return;
  progress={};for (const c of courses) c.upgrade?.(progress);save();go();
};
window.addEventListener('hashchange',event=>{
  if(attempt && $('#test :checked') && !confirm('Rời đề tự kiểm tra và bỏ những đáp án chưa nộp?')) {
    history.replaceState(null,'',event.oldURL);
    return;
  }
  go();
});
window.addEventListener('beforeunload',event=>{
  if(attempt&&$('#test :checked')){event.preventDefault();event.returnValue='';}
});
window.matchMedia('(min-width:821px)').addEventListener('change',e=>{
  if($('#contents'))$('#contents').open=e.matches;
});
go();


function printExam(c) {
  const questions=c.assessment.map((q,i)=>{
    // Stable key for the printed question sheet and its answer page.
    const offset=Array.from(q.prompt).reduce((n,ch)=>(n*31+ch.codePointAt(0))%65521,i)%4;
    const choices=q.choices.slice(offset).concat(q.choices.slice(0,offset));
    return {q,choices,answer:choices.indexOf(q.choices[0])+1};
  });
  return `<section class="paper exam-print"><h2>Đề tự kiểm tra</h2><p>Mỗi câu đúng được 1 điểm. Hãy chọn một phương án trước khi xem đáp án ở phần sau.</p>
    ${questions.map(({q,choices},i)=>`<section class="print-q"><h3>${i+1}. ${esc(q.prompt)}</h3><ol>${choices.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></section>`).join('')}</section>
    <section class="paper exam-key"><h2>Đáp án và giải thích</h2>
    ${questions.map(({q,answer},i)=>`<p><b>${i+1}. Đáp án ${answer} · Bài ${q.lesson}.</b> ${esc(q.reason)}</p>`).join('')}</section>`;
}
