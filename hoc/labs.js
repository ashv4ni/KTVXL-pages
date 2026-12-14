
'use strict';
// Inline experiments use the values of the worked example immediately above.
const labs = {
  tcd:[9,'Bản đồ Karnaugh',mapLab],
  trr:[13,'Đường đi ngắn nhất',graphLab],
  ttattt:[11,'Dò mẫu bằng KMP',kmpLab],
  ta2:[1,'Dựng câu theo mốc thời gian',sentenceLab],
  lsd:[7,'Ba hội nghị dưới góc nhìn thời gian',historyLab]
};
function experiments(c) {
  if (c?.id==='qtm') return networkLabs;
  if (c?.id==='lttt') return signalLabs;
  if (c?.id==='csdl') return databaseLabs;
}
function mountLab(c,l) {
  const series=experiments(c);
  const item=series?series[l.number]:labs[c.id][0]===l.number?labs[c.id].slice(1):null;
  if (!item) return;
  const [title,init]=item;
  const lab=document.createElement('section');
  lab.id='experiment';
  lab.setAttribute('aria-label',title);
  lab.innerHTML=`<div class="eyebrow">Thực hành tương tác</div><h3>${title}</h3><div class="workbench"></div>
    <output aria-live="polite"></output>`;
  $('.worked').after(lab);
  const area=lab.querySelector('.workbench');
  const out=lab.querySelector('output');
  init(area,out);
}
function selectButtons(area,items,change,initial=0) {
  const actions=document.createElement('div');
  actions.className='lab-controls';
  items.forEach((text,i)=>{
    const btn=document.createElement('button');
    btn.type='button';btn.textContent=text;
    btn.onclick=()=>{
      for(const child of actions.children)child.setAttribute('aria-pressed',String(child===btn));
      change(i);
    };
    actions.append(btn);
  });
  area.append(actions);
  actions.children[initial].click();
}
function mapLab(area,out) {
  const cells=[0,1,3,2,4,5,7,6];
  const ones=[0,2,4,6,7];
  area.innerHTML=`<table><caption>Chỉ số m theo thứ tự xyz. Hai cột ngoài cùng kề nhau.</caption>
    <thead><tr><th>x / yz</th>${['00','01','11','10'].map(s=>`<th>${s}</th>`).join('')}</tr></thead>
    <tbody>${[0,1].map(x=>`<tr><th>${x}</th>${cells.slice(x*4,x*4+4).map(m=>`<td data-m="${m}"><small>m${m}</small> ${Number(ones.includes(m))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  selectButtons(area,['Nhóm 4 ô','Nhóm 2 ô','Cả hai nhóm'],i=>{
    for(const cell of area.querySelectorAll('[data-m]')) {
      const m=Number(cell.dataset.m);
      cell.classList.toggle('lit',i!==1&&m%2===0);
      cell.classList.toggle('pair',i!==0&&m>=6);
    }
    out.textContent=['Ghép 0, 2, 4, 6 qua hai mép. Mọi ô đều có z = 0 nên còn ¬z.',
      'Hai ô 6 và 7 chỉ đổi z. Cả hai giữ x = y = 1 nên còn xy.',
      'Ô 6 thuộc cả hai nhóm. Phủ đủ năm ô 1 cho F = ¬z + xy.'][i];
  });
}
function graphLab(area,out) {
  const P=[[29,79],[149,22],[149,136],[269,79]];
  const edges=[[0,1,4],[0,2,1],[2,1,2],[1,3,1],[2,3,7]];
  const steps=[
    [[0,'∞','∞','∞'],[],[],'Bắt đầu tại A. Chưa biết chi phí tới các đỉnh còn lại.'],
    [[0,4,1,'∞'],[0],[0,1],'Chốt A. Hai cạnh ra đặt B = 4, C = 1. Trong các đỉnh chưa chốt, C rẻ nhất.'],
    [[0,3,1,8],[0,2],[1,2,4],'Chốt C. Đường A → C → B tốn 1 + 2, tốt hơn 4. Lần đầu tìm được đường tới D tốn 8.'],
    [[0,3,1,4],[0,2,1],[1,2,3],'Chốt B. Qua B đến D chỉ tốn 3 + 1 = 4. Thay cạnh cha của D từ CD thành BD.'],
    [[0,3,1,4],[0,2,1,3],[1,2,3],'Chốt D. Lần cha ngược D, B, C, A. Tổng trọng số đường tìm được là 4.']
  ];
  const fig=document.createElement('div');
  area.append(fig);
  selectButtons(area,['Khởi tạo','A','C','B','D'],i=>{
    const [dist,visited,tree,tip]=steps[i];
    fig.innerHTML=`<svg class="graph" viewBox="0 0 300 160" role="img" aria-label="Nhãn đường đi hiện thời ${dist.map((v,j)=>'ABCD'[j]+' '+v).join(', ')}">
      <defs><marker id="tip" orient="auto" markerWidth="7" markerHeight="7" refX="5" refY="3"><path d="M0 0L6 3L0 6Z" fill="currentColor"/></marker></defs>
      ${edges.map(([a,b,w],j)=>{
        const [x,y]=P[a], [u,v]=P[b];
        const r=23/Math.hypot(x-u,y-v);
        return `<line x1="${x}" y1="${y}" x2="${u+(x-u)*r}" y2="${v+(y-v)*r}" marker-end="url(#tip)" stroke="${tree.includes(j)?'var(--accent)':'var(--line-strong)'}" stroke-width="${tree.includes(j)?2.4:1.2}"/>
        <text x="${(x+u)/2+(a===2&&b===1?12:0)}" y="${(y+v)/2-6}">${w}</text>`;
      }).join('')}
      ${P.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="20" stroke="var(--accent)" fill="${visited.includes(j)?'var(--accent)':'var(--bg-card)'}"/>
        <text x="${x}" y="${y+4}" fill="${visited.includes(j)?'var(--accent-ink)':'currentColor'}">${'ABCD'[j]}·${dist[j]}</text>`).join('')}</svg>`;
    out.textContent=tip;
  });
}
function closureLab(area,out) {
  const set=new Set('AD');
  area.innerHTML='<p>Chọn tập xuất phát trong R(ABCD). Dùng AB → C, D → B và C → ABD.</p><div class="lab-controls"></div>';
  const controls=area.lastElementChild;
  function closure(start,trace=[]) {
    const seen=new Set(start);
    const sorted=()=>Array.from(seen).sort().join('')||'∅';
    trace.push(sorted());
    let old;
    do {
      old=seen.size;
      for(const [left,right] of [['AB','C'],['D','B'],['C','ABD']]) {
        if(![...left].every(x=>seen.has(x)))continue;
        const n=seen.size;
        for(const x of right)seen.add(x);
        if(seen.size>n)trace.push(`${left}→${right} cho ${sorted()}`);
      }
    }while(seen.size>old);
    return seen.size;
  }
  function show() {
    const trace=[];
    const full=closure(set,trace)===4;
    const extra=full&&[...set].find(x=>closure([...set].filter(y=>x!==y))===4);
    out.textContent=trace.join('. ')+'. '+(!full?'Chưa đủ ABCD nên chưa là siêu khóa.':extra?`Là siêu khóa nhưng có thể bỏ ${extra}.`:'Đây là khóa ứng viên. Bỏ bất kỳ thuộc tính nào cũng không còn đủ ABCD.');
  }
  for(const name of 'ABCD') {
    const button=document.createElement('button');
    button.type='button';button.textContent=name;
    button.setAttribute('aria-pressed',String(set.has(name)));
    button.onclick=()=>{
      if(set.has(name))set.delete(name);else set.add(name);
      button.setAttribute('aria-pressed',String(set.has(name)));
      show();
    };
    controls.append(button);
  }
  show();
}
function bitLab(area,out) {
  const bits=[0,1,1,0,0,1,1];
  area.innerHTML='<p>Bấm một hoặc nhiều vị trí để đổi bit của từ mã 0110011. Thử đổi một bit, sau đó đổi thêm một bit để so sánh.</p><div class="lab-controls bits"></div>';
  const row=area.lastElementChild;
  const reset=document.createElement('button');
  reset.type='button';reset.textContent='Đặt lại';
  area.append(reset);
  function update() {
    let errors=0,syndrome=0;
    for(const [j,b] of Array.from(row.children).entries()){
      const changed=b.getAttribute('aria-pressed')==='true';
      if(changed)errors++;
      const v=bits[j]^Number(changed);
      if(v)syndrome^=j+1;
      b.innerHTML=`<small>${j+1}</small>${v}`;
      b.setAttribute('aria-label',`Vị trí ${j+1}, bit ${v}`);
    }
    out.textContent=`s₄s₂s₁ = ${syndrome.toString(2).padStart(3,'0')}. `+
      (!errors?'Từ gốc hợp lệ. Thử đổi bit 6.':errors===1?`Lỗi đơn tại bit ${syndrome}. Đảo lại vị trí này để thu 1011 ở các ô dữ liệu.`:
      `Bạn đã đổi ${errors} bit. ${syndrome?'Số chỉ vị trí không còn đáng tin.':'Lỗi đã biến thành một từ mã hợp lệ khác.'}`);
  }
  for(let j=0;j<bits.length;j++){
    const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');
    b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));update();};
    row.append(b);
  }
  reset.onclick=()=>{for(const b of row.children)b.setAttribute('aria-pressed','false');update();};
  update();
}


function kmpLab(area,out) {
  const t='ABABABAC',p='ABABAC',pi=[0,0,1,2,3,0];
  const frames=[];
  let i=0,j=0;
  while(i<t.length&&j<p.length) {
    const equal=t[i]===p[j];
    frames.push([i,j,equal?`${t[i]} khớp tại i = ${i}, j = ${j}. Tăng cả hai chỉ số.`:
      `Gặp ${t[i]} thay vì ${p[j]}. Đặt j = π[${j-1}] = ${pi[j-1]}, giữ i = ${i}.`]);
    if(equal){i++;j++;}
    else if(j)j=pi[j-1];
    else i++;
  }
  frames.push([i,j,`Đã tìm đủ ${j} ký tự tại vị trí ${i-j} (đếm từ 0).`]);
  area.innerHTML='<div class="align"></div><div class="lab-controls"><button type="button">Lùi</button><span></span><button type="button">Tiếp</button></div>';
  const [prev,next]=area.querySelectorAll('button');
  let at=0;
  function draw(){
    const [i,j,tip]=frames[at];
    const make=(s,shift)=>Array.from(t,(_,k)=>`<span class="${k===i?'pair':k>=i-j&&k<i?'lit':''}">${s[k-shift]||''}</span>`).join('');
    area.firstElementChild.innerHTML=make(t,0)+make(p,i-j);
    prev.disabled=!at;next.disabled=at===frames.length-1;
    area.querySelector('.lab-controls span').textContent=`Bước ${at+1}/${frames.length}`;
    out.textContent=tip;
  }
  prev.onclick=()=>{at--;draw();};next.onclick=()=>{at++;draw();};draw();
}
function shareLab(area,out) {
  area.innerHTML=`<p>Thử quyền đọc và sửa nội dung tệp khi chỉ có Allow. Hai cột là quyền đã tổng hợp riêng của từng lớp.</p>
  <div class="lab-select">${['Share','NTFS'].map((name,i)=>`<label>${name}<select>
    ${['Không có','Read',i?'Modify':'Change','Full Control'].map((n,j)=>`<option ${j===2-i?'selected':''}>${n}</option>`).join('')}</select></label>`).join('')}</div>`;
  function assess() {
    const [share,ntfs]=Array.from(area.querySelectorAll('select'),s=>s.selectedIndex);
    const say=n=>!n?'không đọc hay sửa được':n===1?'chỉ đọc':'đọc và sửa được';
    out.textContent=`Từ xa qua share, ${say(Math.min(share,ntfs))}. Trực tiếp bằng đường dẫn cục bộ, ${say(ntfs)}. Chỉ xét quyền trên nội dung tệp.`;
  }
  area.onchange=assess;assess();
}
function sentenceLab(area,out) {
  const words=['I','have been','waiting','here','for','two hours'];
  area.innerHTML='<p>“Tôi đã đợi ở đây hai tiếng và vẫn đang đợi.” Bắt đầu với I, đặt thời lượng ở cuối. Bấm từng cụm để dựng câu.</p><div class="lab-controls"></div><button type="button">Làm lại</button>';
  const row=area.querySelector('.lab-controls');
  const picked=[];
  function tell(){
    const correct=picked.every((n,i)=>n===i);
    out.textContent=picked.map(n=>words[n]).join(' ')+(picked.length===6?
      correct?'. Đúng. Have been waiting nhấn quá trình, for đi với khoảng thời gian.':'. Thử lại. Đặt trợ động từ trước waiting, rồi đến nơi chốn và thời lượng.':' …');
  }
  for(const n of [3,5,1,0,4,2]){
    const b=document.createElement('button');b.type='button';b.textContent=words[n];
    b.onclick=()=>{picked.push(n);b.disabled=true;tell();};row.append(b);
  }
  area.lastElementChild.onclick=()=>{picked.length=0;for(const b of row.children)b.disabled=false;tell();};
  tell();
}
function historyLab(area,out) {
  area.innerHTML='<p>Chọn một mốc, dự đoán địa điểm và nội dung rồi đối chiếu với hai mốc bên cạnh.</p>';
  selectButtons(area,['11/1939','11/1940','05/1941'],i=>{
    out.textContent=[
      'Trung ương 6 · Bà Điểm, Gia Định. Bối cảnh chiến tranh thế giới mới bùng nổ. Mở đầu chuyển hướng, đặt giải phóng dân tộc lên trước.',
      'Trung ương 7 · Đình Bảng, Bắc Ninh. Nhật đã vào Đông Dương. Tiếp tục chuyển hướng và xem xét tình hình sau khởi nghĩa Bắc Sơn.',
      'Trung ương 8 · Pác Bó, Cao Bằng. Nguyễn Ái Quốc chủ trì. Hoàn chỉnh chuyển hướng, đặt vấn đề dân tộc trong khuôn khổ từng nước và chủ trương thành lập Việt Minh.'
    ][i];
  });
}
