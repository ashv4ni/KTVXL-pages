'use strict';

// In the exercises a single uppercase letter names an attribute. Store a set
// as a sorted string so equality, subset checks and traces stay readable.
const dbSet=s=>[...new Set(s)].sort().join('');
const dbHas=(set,part)=>[...part].every(x=>set.includes(x));
const dbMinus=(a,b)=>[...a].filter(x=>!b.includes(x)).join('');
const dbBoth=(a,b)=>dbMinus(a,dbMinus(a,b));
const dbShow=x=>x||'∅';
const dbArrow=([x,y])=>dbShow(x)+'→'+y;
const dbRules=f=>f.map(dbArrow).join(', ')||'∅';
function dbSubsets(u){
  return [...u].reduce((a,x)=>a.concat(a.map(v=>v+x)),['']).sort((a,b)=>a.length-b.length);
}
function dbClosure(start,f,trace){
  let seen=dbSet(start), size;
  do {
    size=seen.length;
    for(const [x,y] of f) {
      if(!dbHas(seen,x)||dbHas(seen,y))continue;
      seen=dbSet(seen+y);
      trace?.push([dbArrow([x,y]),seen]);
    }
  }while(size!==seen.length);
  return seen;
}
function dbCover(f,log=[]){
  let g=f.flatMap(([x,y])=>[...y].map(a=>[x,a]));
  log.push(['Tách phải',dbRules(g)]);
  for(const edge of g) {
    const [left,y]=edge;
    for(const a of left){
      const smaller=dbMinus(edge[0],a);
      const got=dbClosure(smaller,g);
      if(!got.includes(y))continue;
      log.push([`Bỏ ${a} bên trái ${dbArrow(edge)}`,`${dbShow(smaller)}⁺ = ${got} có ${y}`]);
      edge[0]=smaller;
    }
  }
  for(const edge of [...g]){
    const rest=g.filter(e=>e!==edge);
    const got=dbClosure(edge[0],rest);
    if(!got.includes(edge[1]))continue;
    log.push([`Bỏ một luật ${dbArrow(edge)}`,`Không dùng luật này vẫn có ${dbShow(edge[0])}⁺ = ${got}`]);
    g=rest;
  }
  return g;
}
function dbAnalysis(u,f){
  // Project closures from the original F onto U, including consequences
  // whose derivation passes through attributes outside this fragment.
  const rows=dbSubsets(u).map(x=>[x,dbBoth(dbClosure(x,f),u)]);
  const keys=[];
  for(const [x,y] of rows)if(y===u&&!keys.some(k=>dbHas(x,k)))keys.push(x);
  const prime=dbSet(keys.join(''));
  const bcnf=rows.find(([x,y])=>x!==y&&y!==u);
  const third=rows.find(([x,y])=>y!==u&&dbMinus(y,x+prime));
  const partial=rows.find(([x,y])=>y!==u&&dbMinus(y,x+prime)&&keys.some(k=>dbHas(k,x)));
  const violation=partial||third||bcnf;
  const witness=violation?[violation[0],dbMinus(violation[1],violation[0]+(third?prime:''))[0]]:null;
  return {rows,keys,prime,witness,normal:partial?'1NF':third?'2NF':bcnf?'3NF':'BCNF'};
}
function dbProject(u,f){
  const minimal=[];
  for(const [x,y] of dbAnalysis(u,f).rows){
    for(const a of dbMinus(y,dbClosure(x,minimal)))minimal.push([x,a]);
  }
  return dbCover(minimal);
}
function dbSynthesis(u,f){
  const g=dbCover(f);
  const groups=new Map();
  for(const [x,a] of g)groups.set(x,dbSet((groups.get(x)||x)+a));
  const fragments=[...new Set(groups.values())].filter(x=>![...groups.values()].some(y=>x!==y&&dbHas(y,x)));
  const {keys}=dbAnalysis(u,f);
  const extra=keys.some(k=>fragments.some(v=>dbHas(v,k)))?null:keys[0];
  if(extra!==null)fragments.push(extra);
  return {g,fragments,extra};
}
function dbBCNF(u,f,log=[]){
  const {witness}=dbAnalysis(u,f);
  if(!witness)return [u];
  const [x,a]=witness;
  const v=dbSet(x+a),w=dbMinus(u,a);
  log.push([u,dbArrow(witness),v+' · '+w]);
  return [...dbBCNF(v,f,log),...dbBCNF(w,f,log)];
}
function dbChase(u,f,fragments){
  const matrix=fragments.map((v,i)=>[...u].map(a=>v.includes(a)?'a'+a:'b'+(i+1)+a));
  const steps=[];
  const snap=note=>steps.push({note,rows:matrix.map(row=>row.slice())});
  snap('Khởi tạo bảng. Mỗi b mang số hàng và tên cột riêng.');
  let changed;
  do{
    changed=false;
    for(const [x,y] of f)for(const [i,r] of matrix.entries())for(let j=i+1;j<matrix.length;j++){
      const s=matrix[j];
      if(![...x].every(a=>r[u.indexOf(a)]===s[u.indexOf(a)]))continue;
      for(const a of y){
        const k=u.indexOf(a);
        if(r[k]===s[k])continue;
        const [keep,drop]=[r[k],s[k]].sort();
        for(const row of matrix)if(row[k]===drop)row[k]=keep;
        changed=true;
        snap(`Hàng ${i+1} và ${j+1} cùng ${x}. Dùng ${dbArrow([x,a])}, thay ${drop} bằng ${keep}.`);
      }
    }
  }while(changed);
  return steps;
}
function dbTable(caption,headers,rows,style=()=>''){
  return `<span class="db-scroll"><table><caption>${esc(caption)}</caption><thead><tr>${headers.map(h=>`<th scope="col">${esc(String(h))}</th>`).join('')}</tr></thead>
    <tbody>${rows.length?rows.map((row,i)=>`<tr>${row.map((v,j)=>`<td class="${style(i,j,v)}">${esc(String(v))}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${headers.length}">∅ · Không có dòng</td></tr>`}</tbody></table></span>`;
}
function dbJudgment(good,title,why){
  return `<span class="db-judge ${good?'ok':'bad'}"><b>${esc(title)}</b> ${esc(why)}</span>`;
}
function dbDecomposition(u,f,fragments){
  const projected=fragments.map(v=>dbProject(v,f));
  const lost=f.filter(([x,y])=>!dbHas(dbClosure(x,projected.flat()),y));
  return dbTable('Kiểm từng mảnh',['Mảnh','Phủ chiếu','Khóa','Chuẩn'],fragments.map((v,i)=>{
    const {keys,normal}=dbAnalysis(v,f);
    return [v,dbRules(projected[i]),keys.map(dbShow).join(', '),normal];
  }))+dbJudgment(!lost.length,lost.length?'Không bảo toàn':'Bảo toàn phụ thuộc',lost.length?'Chưa suy ra được '+dbRules(lost)+' từ các luật chiếu.':'Hợp các luật chiếu suy ra đủ các luật ban đầu.');
}
function dbNormal(u,f){
  const {keys,prime,normal,witness}=dbAnalysis(u,f);
  return netTrack([['Khóa',keys.map(dbShow).join(', ')],['Thuộc tính khóa',dbShow(prime)],[normal,'Cao nhất','hot']])+
    (witness?dbJudgment(false,dbArrow(witness),`${dbShow(witness[0])}⁺ = ${dbBoth(dbClosure(witness[0],f),u)}. `+({
      '1NF':'Một phần khóa xác định thuộc tính ngoài khóa, trượt 2NF.',
      '2NF':'Trái chưa là siêu khóa, đích ngoài khóa, trượt 3NF.',
      '3NF':'Đích thuộc khóa nhưng trái chưa là siêu khóa, trượt BCNF.'
    })[normal]):'Mọi phụ thuộc không tầm thường đều xuất phát từ siêu khóa.');
}
const dbExamples=[
  ['Trang 17 · Bao đóng','ABC','A→B, B→C','B'],
  ['Câu 2a · Armstrong','ABEGHI','AB→E, AG→I, E→G, GI→H','AB'],
  ['Câu 2d · Phủ','ABCD','A→BD, AD→C, C→B, AB→C','A'],
  ['Câu 5a · Khóa','ABCD','AB→C, D→B, C→ABD','AD'],
  ['Trang 34 · Chuẩn','ABCD','B→CD, AB→C, C→D','AC'],
  ['Câu 5d · Khóa','ABCDEF','AB→C, C→B, ABD→E, F→A','DF'],
  ['Câu 7a · Chuẩn','ABCDE','AB→CE, E→AB, C→D','C'],
  ['Trang 32 · BCNF','CSZ','CS→Z, Z→C','Z'],
  ['Câu 7b · Nhiều khóa','ABCDEG','AB→C, D→EG, C→A, BE→C, BC→D, CG→BD, ACD→B, CE→AG','CD'],
  ['Hướng dẫn · Trang 6','ABCDEFG','B→A, D→CEB, DF→G','DF'],
  ['Bài 43 · Hình chiếu','ABCD','A→B, B→C, C→D','ACD']
];
function dbParse(schema,dependencies,start){
  const clean=s=>s.toUpperCase().replace(/\s/g,'');
  const u=dbSet(clean(schema)),x=dbSet(clean(start));
  if(!/^[A-Z]{1,9}$/.test(u))throw Error('Nhập từ 1 đến 9 thuộc tính, mỗi thuộc tính là một chữ A–Z. Ví dụ ABCD.');
  const raw=clean(dependencies).replaceAll('->','→');
  const f=raw?raw.split(/[,;]/).map(rule=>{
    if(!/^[A-Z]*→[A-Z]+$/.test(rule))throw Error('Viết mỗi luật như AB→C hoặc AB->C. Ngăn cách các luật bằng dấu phẩy.');
    return rule.split('→').map(dbSet);
  }):[];
  if(!dbHas(u,x+f.flat().join('')))throw Error('Kiểm tra lại U. Tập X và các luật chỉ được dùng cột có trong U.');
  return {u,f,x};
}
function dbSolve(u,f,x,mode){
  const trace=[['Bắt đầu',dbShow(x)]];
  const closure=dbClosure(x,f,trace);
  if(mode===0){
    const extra=[...x].filter(a=>dbClosure(dbMinus(x,a),f)===u);
    return dbTable(`Các bước tính ${dbShow(x)}⁺`,['Luật','Đã có'],trace,(i,j)=>i===trace.length-1&&j?'lit':'')+
      dbJudgment(closure===u,`${dbShow(x)}⁺ = ${dbShow(closure)}`,closure!==u?`Còn thiếu ${dbMinus(u,closure)}.`:extra.length?`Là siêu khóa. Thử bỏ riêng ${extra.join(' hoặc ')} vẫn đủ.`:'Là khóa ứng viên. Bỏ bất kỳ cột nào cũng không còn đủ.');
  }
  if(mode===1){
    const steps=[],g=dbCover(f,steps);
    return dbTable('Mỗi lần chỉ rút một thành phần',['Thao tác','Kiểm chứng'],steps)+`<b>Phủ tối thiểu</b> ${dbRules(g)}`;
  }
  if(mode===2){
    const {rows,keys}=dbAnalysis(u,f);
    const right=f.map(r=>r[1]).join('');
    const source=dbMinus(u,right),middle=dbBoth(dbSet(f.map(r=>r[0]).join('')),right);
    const tested=rows.filter(([v])=>dbHas(v,source)&&dbHas(source+middle,v)&&!keys.some(k=>k!==v&&dbHas(v,k)));
    return dbNormal(u,f)+dbTable(`TN = ${dbShow(source)}, TG = ${dbShow(middle)}. Bỏ qua các tập chứa khóa nhỏ hơn.`,['Tập thử','Bao đóng','Kết luận'],tested.map(([v,y])=>[dbShow(v),dbShow(y),y===u?'Khóa':'Thiếu '+dbMinus(u,y)]),i=>tested[i][1]===u?'lit':'');
  }
  if(mode===3){
    if(!x)return 'Nhập các thuộc tính của mảnh cần xét vào ô X.';
    const projected=dbProject(x,f);
    return `<b>Phủ chiếu trên ${x}</b> ${dbRules(projected)} `+dbNormal(x,f)+dbTable('Tính trên U rồi cắt về mảnh',['Tập con','Bao đóng','Giữ trong X'],dbSubsets(x).map(v=>{
      const c=dbClosure(v,f);return [dbShow(v),dbShow(c),dbShow(dbBoth(c,x))];
    }));
  }
  if(mode===4){
    const {g,fragments,extra}=dbSynthesis(u,f);
    return `<b>Phủ tối thiểu</b> ${dbRules(g)}. Gom cùng trái, loại bảng con. ${extra===null?'Đã có mảnh chứa khóa.':`Thêm bảng khóa ${extra}.`}`+dbDecomposition(u,f,fragments);
  }
  const steps=[];
  const fragments=dbBCNF(u,f,steps);
  return (steps.length?dbTable('Một thứ tự tách không mất thông tin',['Mảnh','Vi phạm','Tách thành'],steps):'Lược đồ ban đầu đã đạt BCNF.')+dbDecomposition(u,f,fragments);
}
function dbWorkbench(example,mode){
  return (area,out)=>{
    const modes=['Bao đóng X⁺','Phủ tối thiểu','Mọi khóa và dạng chuẩn','Chiếu F lên mảnh X','Tổng hợp 3NF','Tách BCNF'];
    area.innerHTML=`<p>Thử một bài mẫu hoặc nhập đề riêng. Mỗi cột là một chữ A–Z, tối đa 9 cột. Giả sử 1NF. Dùng → hoặc -> và dấu phẩy giữa các luật.</p>
      <div class="net-fields"><label>Đề mẫu<select>${dbExamples.map(([name],i)=>`<option value="${i}">${name}</option>`).join('')}</select></label>
      <label>Phép tính<select>${modes.map((name,i)=>`<option value="${i}">${name}</option>`).join('')}</select></label></div>
      <div class="net-fields db-editor"><label>Thuộc tính U<input type="text" maxlength="18"></label>
      <label>Tập X hoặc mảnh X<input type="text" maxlength="18" placeholder="∅"></label>
      <label>Phụ thuộc hàm F<input type="text" maxlength="180" placeholder="A→B, B→C"></label></div>`;
    const [preset,operation,schema,start,dependencies]=area.querySelectorAll('select,input');
    preset.value=example;operation.value=mode;
    function refresh(e){
      if(!e||e.target===preset){
        const [,u,r,x]=dbExamples[preset.value];
        schema.value=u;start.value=x;dependencies.value=r;
      }else if(e.target!==operation)preset.selectedIndex=-1;
      const m=+operation.value;
      start.parentElement.hidden=![0,3].includes(m);
      let data;
      try{data=dbParse(schema.value,dependencies.value,start.parentElement.hidden?'':start.value);}
      catch(error){out.textContent=error.message;return;}
      out.innerHTML=dbSolve(data.u,data.f,data.x,m);
    }
    area.oninput=refresh;
    refresh();
  };
}
const dbChases=[
  ['Ví dụ không mất','ABCD',['AB','BC','CD'],[['A','B'],['B','C'],['C','D']]],
  ['Bỏ C→D','ABCD',['AB','BC','CD'],[['B','C']]],
  ['Câu 6 · Ba mảnh','ABCD',['AB','AC','BD'],[['A','B'],['B','C'],['A','D'],['D','C']]],
  ['Trang 30 · Năm mảnh','ABCDE',['AD','AB','BE','CDE','AE'],[['A','C'],['B','C'],['C','D'],['DE','C'],['CE','A']]]
];
function dbChaseLab(area,out){
  area.innerHTML='<p>Dự đoán ô nào sẽ đổi trước khi tiến thêm một bước. Dấu a chỉ giá trị đích, mỗi b là một giá trị chưa biết.</p>'+
    `<div class="net-fields"><label>Phép tách<select>${dbChases.map(([title],i)=>`<option value="${i}">${title}</option>`).join('')}</select></label><label>Bước <b></b><input type="range" min="0" value="0"></label></div>`;
  const preset=area.querySelector('select'),slider=area.querySelector('input');
  function update(e){
    const [,u,parts,f]=dbChases[+preset.value];
    const steps=dbChase(u,f,parts);
    if(e?.target===preset)slider.value=0;
    slider.max=steps.length-1;
    const i=+slider.value,{rows,note}=steps[i];
    const full=rows.findIndex(row=>row.every(v=>v.startsWith('a')));
    slider.previousElementSibling.textContent=`${i} / ${steps.length-1}`;
    out.innerHTML=dbTable('F = { '+dbRules(f)+' }',['Mảnh',...u],rows.map((row,j)=>[parts[j],...row]),(r,c,v)=>!c?'':(v.startsWith('a')?'lit ':'')+(i&&steps[i-1].rows[r][c-1]!==v?'pair':''))+note+
      (full>=0?dbJudgment(true,'Nối không mất.',`Hàng ${parts[full]} đã toàn a.`):i===steps.length-1?dbJudgment(false,'Có mất mát.','Không còn ô nào đổi và không có hàng toàn a.'):'');
  }
  area.oninput=update;update();
}
function dbDrawing(label,w,h,content){
  return `<svg class="db-art" role="img" aria-label="${esc(label)}" viewBox="0 0 ${w} ${h}">${content}</svg>`;
}
function dbBox(x,y,w,name,shape='rect'){
  const r=w/2;
  return `<g transform="translate(${x},${y})">`+(shape==='diamond'?`<polygon points="0,-27 ${r},0 0,27 ${-r},0"/>`:
    shape==='oval'?`<ellipse rx="${r}" ry="16"/>`:`<rect x="${-r}" y="-17" width="${w}" height="34" rx="3"/>`)+
    `<text y="4">${name}</text></g>`;
}
function dbEntity(left,verb,right,l,r,attr){
  return dbDrawing(`${left} ${l} — ${verb} — ${r} ${right}${attr?', '+attr:''}`,360,attr?138:92,
    `<path d="M82 49H278${attr?' M180 76V102':''}"/>`+
    dbBox(44,49,80,left)+dbBox(316,49,80,right)+dbBox(180,49,106,verb,'diamond')+
    `<text x="105" y="39">${l}</text><text x="255" y="39">${r}</text>`+
    (attr?dbBox(180,117,90,attr,'oval'):''));
}
function dbEER(total,disjoint,roles){
  return dbDrawing(`Người, ${total?'đầy đủ':'bộ phận'}, ${disjoint?'tách biệt':'phủ lấp'}, ${roles} vai`,300,153,
    `<path d="${total?'M146 37v26 M154 37v26':'M150 37v26'} M138 84L67 116 M162 84L233 116"/>
      <circle cx="150" cy="75" r="14"/><text x="150" y="79">${disjoint?'d':'o'}</text>`+dbBox(150,21,94,'Người')+
    `<g class="${roles?'active':''}">${dbBox(67,131,112,'Nhân viên')}</g><g class="${roles===2?'active':''}">${dbBox(233,131,112,'Nhà tài trợ')}</g>`);
}
function dbDivision(must,domain,pairs){
  const missing=domain.flatMap(s=>must.filter(m=>!pairs.some(([t,n])=>t===s&&m===n)).map(m=>[s,m]));
  const passed=domain.filter(s=>!missing.some(([t])=>s===t));
  return {missing,passed};
}
function dbGrid(must,domain,pairs){
  const {missing,passed}=dbDivision(must,domain,pairs);
  return dbTable('Mỗi dòng phải đủ mọi cột yêu cầu',['SV',...must,'Đủ?'],domain.map(s=>[s,...must.map(m=>missing.some(([t,n])=>s===t&&m===n)?'Thiếu':'Có'),passed.includes(s)?'Đủ':'Chưa']),(i,j,v)=>j===0?'':v==='Thiếu'||v==='Chưa'?'miss':'match')+
    `Có ${missing.length} cặp còn thiếu${missing.length?' gồm '+missing.map(row=>`(${row})`).join(', '):''}. <b>Đủ yêu cầu · ${passed.join(', ')||'∅'}</b>`;
}
function dbRejoin(rows,mode){
  const left=new Set(rows.map(([a,b])=>a+','+b));
  const right=new Set(rows.map(([,b,c])=>b+','+c));
  const result=[];
  for(const pair of left)for(const other of right){
    const [a,b]=pair.split(','),[key,c]=other.split(',');
    if(key===b)result.push([a,b,c]);
  }
  const original=new Set(rows.map(row=>row.join(',')));
  const fake=result.filter(r=>!original.has(r.join(',')));
  return dbTable('Quan hệ gốc',['A','B','C'],rows)+
    (mode?dbTable('Nối lại AB ⋈ BC',['A','B','C','So với gốc'],result.map(r=>[...r,original.has(r.join(','))?'Gốc':'Bộ giả']),i=>original.has(result[i].join(','))?'':'miss')+
      dbJudgment(!fake.length,`${fake.length} bộ giả.`,fake.length?'Cùng B ghép chéo được hai phần vốn không đi với nhau.':'Mẫu này ghép đúng. Muốn kết luận tổng quát phải kiểm tra các phụ thuộc.'):
      `<b>AB</b> (${[...left].join('), (')})<br><b>BC</b> (${[...right].join('), (')})`);
}
const databaseLabs={
  2:['Hai sổ địa chỉ',networkModel('An vừa chuyển từ Huế đến Đà Nẵng. Đối chiếu hai cách quản lý.',[
    ['Cách lưu',['Tệp riêng','Hồ sơ dùng chung']],['Bước',['Trước khi sửa','Sửa ở đào tạo','Đồng bộ cả hai'],1]
  ],(shared,step)=>{
    const a=step?'Đà Nẵng':'Huế',b=shared||step===2?a:'Huế';
    return netTrack([['Đào tạo',a,'hot'],['Thư viện',b,b===a?'hot':'lost']])+dbJudgment(a===b,a===b?'Khớp địa chỉ.':'Hai sổ lệch nhau.',shared?'Cả hai tra trên cùng hồ sơ S1.':'Hai bản sao cần được cập nhật đồng bộ.');
  })],
  4:['Ba mức nhìn',networkModel('Theo dõi yêu cầu xem điểm của S1 khi thay đổi cách tổ chức dữ liệu.',[
    ['Thay đổi',['Giữ nguyên','Thêm chỉ mục','Tách bảng, giữ khung nhìn']]
  ],m=>netTrack([['Ngoài','S1 · CSDL · 8'],['Quan niệm',m===2?'DK ⋈ MON':'Bảng điểm',m===2?'hot':''],['Trong',m===1?'Chỉ mục S':'Tệp dữ liệu',m===1?'hot':'']])+['Một phiếu điểm, ba mức mô tả.','Độc lập vật lý. Cấu trúc bảng vẫn như cũ.','Độc lập logic. Khung nhìn nối lại hai bảng để ứng dụng vẫn lấy được cùng phiếu.'][m])],
  6:['Đọc sơ đồ Chen',networkModel('Mỗi hình thoi mô tả một loại sự kiện. Thử thay câu nghiệp vụ.',[
    ['Sự kiện',['Học trong một kỳ','Nhận nhiệm vụ','Phân công dự án']]
  ],i=>[
    dbEntity('SV','Học','Môn','(0,N)','(0,N)','Điểm')+'Điểm thuộc cặp sinh viên và môn trong một kỳ.',
    dbEntity('GV','Đứng đầu','Khoa','(0,1)','(1,1)','Ngày nhận')+'Một giảng viên có thể chưa làm chủ nhiệm. Mỗi khoa cần một chủ nhiệm.',
    dbEntity('NV','Tham gia','Dự án','(0,N)','(0,N)','Số giờ')+'Một người làm nhiều dự án với số giờ khác nhau. Không thể treo số giờ vào riêng nhân viên.'
  ][i])],
  8:['Đổi min và max',networkModel('Giữ cố định một sinh viên. Sinh viên đó được thuộc bao nhiêu khoa?',[
    ['Ít nhất',['0 khoa','1 khoa'],1],['Nhiều nhất',['1 khoa','Nhiều khoa']],['Đang thuộc',[0,3,1,' khoa']]
  ],(min,many,n)=>dbEntity('SV','Thuộc','Khoa',`(${min},${many?'N':'1'})`,'(0,N)')+
    dbJudgment(n>=min&&(many||n<=1),n<min?'Thiếu khoa.':!many&&n>1?'Vượt số khoa.':'Hợp lệ.',many?'M:N cần bảng liên kết.':`1:N đặt mã khoa ở SV${min?', bắt buộc có giá trị.':', cho phép trống.'}`))],
  9:['Đặt khóa cho phòng',networkModel('Thử nhận diện phòng 201 trong hai tòa.',[
    ['Khóa',['Số phòng','Tòa và số phòng']],['Phòng thứ hai',['B–201','A–201','A–202']]
  ],(compound,i)=>{
    const rows=[['A',201],[['B',201],['A',201],['A',202]][i]];
    const collide=i===1||(!compound&&i===0);
    return dbTable('Cột đang dùng làm khóa',['Tòa','Phòng'],rows,(r,j)=>j||compound?collide?'miss':'match':'')+
      dbJudgment(!collide,collide?'Trùng khóa.':'Phân biệt được hai dòng.',i===1?'Hai bản ghi cùng chỉ A–201.':'Dùng cả tòa và số phòng mới cho phép số 201 lặp giữa hai tòa.');
  })],
  10:['Ghép ba cặp',networkModel('Thử kiểm tra một lịch chỉ bằng ba cặp.',[
    ['Lịch cần kiểm',['G · A · K1','G · A · K2','H · B · K2']]
  ],i=>{
    const rows=[['G','A','K2'],['G','B','K1'],['H','A','K1']],probe=[['G','A','K1'],rows[0],['H','B','K2']][i];
    const pairs=[[0,1],[0,2],[1,2]].map(([a,b])=>rows.findIndex(r=>r[a]===probe[a]&&r[b]===probe[b]));
    return dbTable('Lịch gốc',['GV','Môn','Kỳ'],rows)+netTrack(pairs.map((j,k)=>[['GV, Môn','GV, Kỳ','Môn, Kỳ'][k],j<0?'Thiếu':'Hàng '+(j+1),j<0?'lost':'hot']))+
      dbJudgment(i===1,i===1?'Có lịch này.':'Không có lịch này.',i===0?'Cả ba cặp đúng nhưng đến từ ba hàng khác nhau.':'Đối chiếu trên một hàng có đủ cả ba giá trị.');
  })],
  13:['Thử người kiêm nhiệm',networkModel('Đổi từng ràng buộc rồi thử xếp một người vào các vai.',[
    ['Tham gia',['Bộ phận','Đầy đủ']],['Vai',['Phủ lấp (o)','Tách biệt (d)']],['Một người',['Chưa có vai','Nhân viên','Cả hai vai'],2]
  ],(t,d,n)=>dbEER(t,d,n)+dbJudgment(n>=t&&n<=2-d,n<t?'Cần ít nhất một vai.':n>2-d?'Không được kiêm nhiệm.':'Có thể xếp như vậy.',`Số vai hợp lệ từ ${t} đến ${2-d}.`))],
  14:['Hạn mức giảng dạy',networkModel('Kỳ này G đã dạy A1, A2, B1 và C1. Số sau mã môn chỉ nhóm lớp.',[
    ['Phân công thêm',['A3','D1']],['Điều kiện',['Đã mở, đủ chuyên môn','Chưa mở môn','Thiếu chuyên môn']]
  ],(m,c)=>netTrack([['Nhóm nếu nhận','5'],['Số môn',m+3,m?'lost':'hot'],['Điều kiện trước',c?'Thiếu':'Đủ',c?'lost':'hot']])+dbJudgment(!c&&!m,c||m?'Từ chối.':'Có thể nhận.',c?'Phải mở môn và đủ chuyên môn.':m?'Môn D vượt trần 3 môn.':'A3 vẫn là môn A.'))],
  16:['Kích thước tích hai miền',networkModel('Đối chiếu mọi cặp với các lượt thực tế. SV 1 học A, B và SV 2 học A nếu các mã này tồn tại.',[
    ['Số sinh viên',[1,4,2]],['Số môn',[1,4,3]],['Trạng thái',['Mọi cặp có thể','Chỉ cặp đã đăng ký'],1]
  ],(n,m,actual)=>{
    const rows=Array.from({length:n*m},(_,i)=>[1+Math.floor(i/m),'ABCD'[i%m]]).filter(([s,a])=>!actual||s+a.charCodeAt(0)-65<=2);
    return dbTable(`Bậc 2 · ${rows.length} bộ trong ${n*m} cặp khả dĩ`,['S','M'],rows)+'Số cột không thay đổi khi chỉ giữ lại các sự kiện đã xảy ra.';
  })],
  19:['Khóa và học lại',networkModel('Đã có đăng ký của S1 học A ở kỳ 1, nhóm 1. Mỗi kỳ chỉ được chọn một nhóm của một môn.',[
    ['Khóa',['S, M','S, M, K','S, M, K, Nhóm'],1],['Đăng ký mới',['Kỳ 2, nhóm 1','Kỳ 1, nhóm 2']]
  ],(k,i)=>{
    const rows=[[1,'A',1,1],[1,'A',i?1:2,i?2:1]];
    const deny=k===0||k===1&&!!i;
    return dbTable('Các cột chọn làm khóa',['S','M','K','Nhóm'],rows,(r,j)=>j<2+k?'lit':'')+
    dbJudgment(deny===!!i,deny?'Khóa từ chối.':'Khóa chấp nhận.',deny===!!i?'Đúng với lượt đang thử. Hãy thử cả trường hợp còn lại.':i?'Sai vì cho phép học hai nhóm cùng kỳ.':'Sai vì đã chặn học lại kỳ sau.');
  })]
};
Object.assign(databaseLabs,{
  21:['Sửa đúng lượt',networkModel('Cần đổi điểm kỳ 2 từ 7 thành 8. Thử bỏ kỳ khỏi điều kiện.',[
    ['Điều kiện',['S1, A, K2','S1, A']],['Thao tác',['Sửa điểm','Xóa lượt']]
  ],(all,remove)=>{
    const before=[['S1','A',1,4],['S1','A',2,7]],hit=r=>all||r[2]===2;
    const after=before.filter(r=>!remove||!hit(r)).map(r=>hit(r)?[...r.slice(0,3),8]:r);
    return dbTable('Trước · hàng được chọn',['S','M','K','D'],before,i=>hit(before[i])?'lit':'')+
    dbTable('Sau thao tác',['S','M','K','D'],after)+(all?'Điều kiện thiếu kỳ đã tác động cả hai lượt.':'Chỉ lượt kỳ 2 bị tác động.');
  })],
  22:['Lọc rồi chiếu',networkModel('Thay ngưỡng điểm rồi dự đoán số lượt và số bộ sau chiếu.',[
    ['Điểm tối thiểu',[0,10,8]],['Môn',['Tất cả','A','B']],['Chiếu lấy',['Mã SV','Môn']]
  ],(d,m,col)=>{
    const rows=[[1,'A',8],[1,'B',9],[2,'A',6],[3,'B',8]];
    const selected=rows.filter(r=>r[2]>=d&&(!m||r[1]===' AB'[m]));
    const unique=[...new Set(selected.map(r=>r[col]))];
    return dbTable('DK · các ô đậm thuộc dòng được chọn',['S','M','D'],rows,(i,j)=>selected.includes(rows[i])?j===col?'lit':'match':'')+
    netTrack([['Chọn σ',`${selected.length} lượt`],['Chiếu π',`${unique.length} bộ`,'hot']])+`<b>Kết quả</b> ${unique.join(', ')||'∅'}`;
  })],
  23:['Ai chưa học A?',networkModel('SV có mã 1, 2, 3. So sánh các cách đọc cùng dữ liệu.',[
    ['Truy vấn',['Chưa học A','Có học môn khác A','Chưa học môn nào','Học cả A và B','Học A hoặc B']],['Lượt của 3',['Chưa có','A','B']]
  ],(op,k)=>{
    const pairs=[[1,'A'],[1,'B'],[2,'B']];if(k)pairs.push([3,k===1?'A':'B']);
    const has=(s,m)=>pairs.some(r=>r[0]===s&&r[1]===m);
    const rows=[1,2,3].map(s=>{
      const a=has(s,'A'),b=has(s,'B');
      return [s,a?'Có':'–',b?'Có':'–',[!a,b,!a&&!b,a&&b,a||b][op]?'Giữ':'Loại'];
    });
    return dbTable(['SV − A','B','SV − (A ∪ B)','A ∩ B','A ∪ B'][op],['S','A','B','Kết quả'],rows,i=>rows[i][3]==='Giữ'?'match':'')+'Người 1 có học môn khác A nhưng cũng đã học A.';
  })],
  24:['Từ tích tới phép nối',networkModel('SV gồm 1 An và 2 Ba. DK là bảng thực hành riêng để quan sát cả mã không khớp.',[
    ['Phép toán',['Tích Descartes','Kết bằng','Kết tự nhiên','Kết ngoài trái'],2],['Đăng ký cuối',['3 học C','2 học C']]
  ],(op,k)=>{
    const a=[[1,'An'],[2,'Ba']],b=[[1,'A'],[1,'B'],[k?2:3,'C']];
    const rows=a.flatMap(([s,t])=>{
      const matches=b.filter(([x])=>!op||x===s);
      if(!matches.length&&op===3)return [[s,t,'NULL']];
      return matches.map(([x,m])=>op>=2?[s,t,m]:[s,t,x,m]);
    });
    return dbTable('DK',['S','M'],b)+dbTable(`Kết quả · ${rows.length} bộ`,op>=2?['S','Tên','M']:['SV.S','Tên','DK.S','M'],rows,(i,j,v)=>v==='NULL'?'miss':!op&&rows[i][0]===rows[i][2]?'match':'')+
      ['Cặp khớp mã được tô đậm.','Chỉ giữ cặp trùng mã, vẫn có hai cột mã.','Gộp hai cột S thành một.','Giữ cả người không có đăng ký.'][op];
  })],
  25:['Tự kết cùng lớp',networkModel('Mọi người trong ví dụ cùng một lớp. Một ô là một cặp mã hàng và cột.',[
    ['Sĩ số',[2,5,3]],['Điều kiện',['Mọi cặp','I ≠ J','I < J'],2]
  ],(n,k)=>{
    const codes=Array.from({length:n},(_,i)=>i+1);
    const rows=codes.map(i=>[i,...codes.map(j=>[true,i!==j,i<j][k]?'✓':'–')]);
    return dbTable(`${rows.flat().filter(x=>x==='✓').length} cặp được giữ`,['I / J',...codes],rows,(i,j,v)=>v==='✓'?'match':'')+'Đường chéo là cặp tự ghép. Hai ô đối xứng là hai thứ tự của cùng cặp.';
  })],
  26:['Tìm từng cặp còn thiếu',networkModel('DK có (1,A), (1,B), (2,A), (3,B), (3,C). SV 4 chưa đăng ký. Thử tập yêu cầu rỗng.',[
    ['Phải học',['A và B','B','A, B, C','Không yêu cầu']],['Miền ứng viên',['Toàn bộ SV','Chỉ mã có ở DK']]
  ],(m,d)=>dbGrid([...['AB','B','ABC',''][m]],d?[1,2,3]:[1,2,3,4],[[1,'A'],[1,'B'],[2,'A'],[3,'B'],[3,'C']]))],
  27:['Trung bình theo nhóm',networkModel('Môn A có hai điểm 8 và 6. Thử đổi điểm duy nhất của B.',[
    ['Điểm B',[0,10,10]],['Cách tính',['Mọi lượt như nhau','Mọi môn như nhau']]
  ],(b,k)=>dbTable('Gom theo mã môn',['Môn','Số lượt','Tổng','TB'],[['A',2,14,7],['B',1,b,b]])+
    `<b>${k?`(7 + ${b}) / 2 = ${(7+b)/2}`:`(14 + ${b}) / 3 ≈ ${((14+b)/3).toFixed(2)}`}</b>. Môn A chiếm ${k?'một nửa':'hai phần ba'} trọng số.`)],
  29:['NULL và COUNT',networkModel('Ba người có lần lượt các điểm 7, 9 và chưa có lượt thi. So sánh cách đếm sau nối trái.',[
    ['Điều kiện D ≥ 8',['Trong ON','Trong WHERE']],['Hàm',['COUNT(D)','COUNT(*)']]
  ],(k,star)=>{
    const rows=(k?[[2,9]]:[[1,'NULL'],[2,9],[3,'NULL']]).map(([s,d])=>[s,d,star||d!== 'NULL'?1:0]);
    return dbTable('Kết quả sau lọc và đếm theo S',['S','D sau nối','Đếm'],rows)+
    (k?'WHERE loại cả 7 và NULL.':'ON giữ đủ ba người. ')+(star?'COUNT(*) đếm mọi dòng còn lại.':'COUNT(D) bỏ qua NULL.');
  })],
  30:['Bất thường khi cập nhật',networkModel('Đổi tên khoa X từ Toán thành Toán ứng dụng hoặc xóa sinh viên cuối.',[
    ['Thiết kế',['Gộp chung','Tách khoa']],['Thao tác',['Sửa tên tại một dòng','Xóa cả hai sinh viên']]
  ],(split,del)=>{
    const rows=del?[]:[[1,'An','X'],[2,'Bình','X']];
    return (split?dbTable('SV',['S','Tên','K'],rows)+dbTable('KHOA',['K','Tên khoa'],[['X',del?'Toán':'Toán ứng dụng']]):
    dbTable('Bảng gộp',['S','Tên','K','Tên khoa'],rows.map((r,i)=>[...r,i?'Toán':'Toán ứng dụng'])))+
    dbJudgment(split,split?'Dữ kiện khoa còn nguyên.':del?'Mất thông tin khoa X.':'Cùng mã X có hai tên.',split?'Một dòng quản lý tên khoa.':'Tên khoa đang phụ thuộc vào việc giữ và sửa từng dòng người.');
  })],
  32:['Bảng tầm ảnh hưởng',networkModel('Dấu + là cần kiểm. Chọn một ràng buộc và một thao tác.',[
    ['Điều kiện',['CT phải có HD','HD đã chốt phải có CT']],['Thao tác',['Thêm','Sửa H','Xóa']]
  ],(reverse,k)=>{
    const rows=[['HD','−','+','+'],['CT','+','+','−']];
    if(reverse)rows.forEach(r=>[r[1],r[3]]=[r[3],r[1]]);
    return dbTable('Giả sử HD đang xét đều đã chốt',['Bảng','Thêm','Sửa H','Xóa'],rows,(i,j,v)=>j===k+1?v==='+'?'lit':'match':'')+
      (k===1?'Đổi mã ở một trong hai bảng có thể làm mất cặp khớp.':`Cần kiểm khi ${k?'xóa':'thêm'} ${rows.find(r=>r[k+1]==='+')[0]}.`);
  })],
  33:['Tìm hai dòng bác bỏ',networkModel('Thay giá trị C ở dòng thứ hai và quan sát cặp vi phạm.',[
    ['Luật',['A→C','AB→C','B→C']],['C của hàng 2',[6,9,8]]
  ],(k,v)=>{
    const rows=[[1,'x',7],[1,'y',v],[2,'x',7]],conflicts=new Set();
    const key=r=>[r[0],r[0]+r[1],r[1]][k];
    rows.forEach((r,i)=>rows.forEach(s=>{if(key(r)===key(s)&&r[2]!==s[2])conflicts.add(i);}));
    return dbTable('Mẫu r',['A','B','C'],rows,i=>conflicts.has(i)?'miss':'')+
      dbJudgment(!conflicts.size,conflicts.size?'Dòng 1 và 2 bác bỏ.':'Đúng trên mẫu.',conflicts.size?'Cùng A nhưng C khác.':'Chưa đủ kết luận cho mọi trạng thái.');
  })],
  34:['Dựng chuỗi suy diễn',dbWorkbench(1,0)],
  35:['Tính X⁺ từng bước',dbWorkbench(0,0)],
  37:['Rút gọn phủ',dbWorkbench(2,1)],
  38:['Chọn tập xuất phát',closureLab],
  39:['Liệt kê các khóa',dbWorkbench(3,2)],
  41:['Phân biệt 3NF và BCNF',dbWorkbench(7,2)],
  42:['Kiểm tra chuẩn cao nhất',dbWorkbench(4,2)],
  43:['Chiếu lên mảnh X',dbWorkbench(10,3)],
  44:['Ghép lại và tìm bộ giả',networkModel('Xem hai bảng chiếu AB, BC rồi nối lại. Quan sát các giá trị đi cùng B.',[
    ['Dữ liệu',['Cùng B, khác C','Cùng B, cùng C','Khác B']],['Thao tác',['Chiếu','Nối lại'],1]
  ],(k,m)=>dbRejoin([[1,'b','x'],[2,k===2?'c':'b',k===1?'x':'y']],m))],
  45:['Bảng chase từng bước',dbChaseLab],
  46:['Ghép bảng từ phủ',dbWorkbench(4,4)],
  47:['Tách và thử bảo toàn',dbWorkbench(7,5)],
  48:['Chốt bảng điểm',networkModel('S1 từng trượt A rồi đạt 8. Hãy thử thêm một lần học và thay quy tắc đánh giá.',[
    ['Cách xét',['Từng đỗ','Điểm gần nhất']],['Điểm kỳ 3',[0,10,3]]
  ],(k,d)=>{
    const rows=[[1,'A',1,4],[1,'A',2,8],[1,'B',2,7],[2,'A',2,9],[1,'A',3,d]];
    const accepted=rows.filter(([s,m,t,v])=>v>=5&&(!k||!rows.some(r=>r[0]===s&&r[1]===m&&r[2]>t)));
    return dbTable('Các dòng tô đậm là lượt đạt theo quy tắc đã chọn',['S','M','K','D'],rows,i=>accepted.includes(rows[i])?'match':'')+dbGrid(['A','B'],[1,2,3],accepted);
  })]
});
const databaseCases=[
  [14,15,17,19,48],[37,38,39,40,46],[22,23,26,48],[44,45],
  [6,7,8,9,18,19],[11,12,13,20],[8,10,14,15,18],[18,19,27,30,32],[22,23,26],[24,25,28],[21,22,23,24,28],[27,29,31,32],[33,34,35,36,37],[35,39,41,42],[43,44,45],[41,43,46,47]
];
function databaseRelated(l){
  const links=databaseCases.map((numbers,i)=>numbers.includes(l.number)?
    `<a href="#csdl/tuhoc/${i+1}">${esc(practicum.csdl[i][0])} ${icon('arrow-right')}</a>`:'').join('');
  return links?`<div class="net-rel"><b>Áp dụng vào bài tập</b>${links}</div>`:'';
}
const dbReference=[
  [4,'Độc lập dữ liệu','Đổi cách lưu, giữ logic là độc lập vật lý. Đổi logic, giữ khung nhìn là độc lập logic.'],
  [6,'Ký hiệu Chen','Chữ nhật chỉ thực thể, hình thoi chỉ liên kết, elip chỉ thuộc tính. Gạch dưới khóa.'],
  [8,'Cặp (min, max)','Cố định một đối tượng rồi đếm số lần nó tham gia. Thử cả trường hợp không có lần nào.'],
  [9,'Thực thể yếu','Định danh bằng khóa chủ và khóa bộ phận. Thuộc tính đa trị cũng cần bảng riêng.'],
  [13,'Chuyên biệt hóa','Đường kép đòi ít nhất một vai. d giới hạn một vai, o cho phép kiêm nhiệm.'],
  [16,'Bậc và lực lượng','Đếm cột cho bậc, đếm bộ cho lực lượng. R là lược đồ, r là trạng thái.'],
  [19,'Đặt khóa ngoại','1:1 dùng FK duy nhất. 1:N đặt FK ở N. M:N tạo bảng nối, xét cả thời gian.'],
  [22,'Chọn và chiếu','σ lọc dòng, π giữ cột và loại bộ trùng. Giữ cột cần cho các bước sau.'],
  [23,'Hoặc, cả hai, chưa','Hợp ∪, giao ∩, hiệu −. Căn lược đồ, xác định miền ban đầu.'],
  [24,'Phép nối','Kết theta là chọn trên tích. Kết tự nhiên so mọi cột chung tên. Đổi tên ρ nếu khác nghĩa.'],
  [26,'Mọi và còn thiếu','Thiếu = (ứng viên × yêu cầu) − thực tế. Đủ = ứng viên − mã trong bảng thiếu.'],
  [27,'Nhóm và đếm','γ gom theo cột. COUNT(*) đếm dòng, COUNT(cột) bỏ NULL trong SQL.'],
  [31,'Ràng buộc','Viết điều kiện, bối cảnh và tầm ảnh hưởng. Dấu + chỉ thao tác có thể làm sai.'],
  [33,'Phụ thuộc hàm','X→Y sai khi có hai dòng bằng nhau trên X nhưng khác trên Y.'],
  [34,'Armstrong','Phản xạ, gia tăng, bắc cầu. X→Y và WY→Z cho WX→Z bằng tựa bắc cầu.'],
  [35,'Bao đóng','Khởi đầu bằng X. Thêm phải khi đủ trái tới khi dừng. X→Y suy ra được khi Y ⊆ X⁺.'],
  [37,'Phủ tối thiểu','Tách phải. Rút thuộc tính trái với tập hiện hành. Thử bỏ cả luật khi đã gỡ chính nó.'],
  [39,'Mọi khóa','TN là các cột vắng ở phải. Thử ghép tập con của TG, giữ siêu khóa tối thiểu.'],
  [40,'1NF và 2NF','Ô nguyên tử. Không để thuộc tính ngoài khóa phụ thuộc vào một phần thực sự của khóa nào.'],
  [41,'3NF và BCNF','Với X→A không tầm thường, 3NF cần X là siêu khóa hoặc A thuộc một khóa. BCNF đòi X là siêu khóa.'],
  [43,'Bảo toàn luật','Chiếu bằng bao đóng gốc rồi cắt theo mảnh. Hợp hình chiếu phải suy ra đủ F.'],
  [44,'Nối không mất','Với hai mảnh, giao phải xác định ít nhất một mảnh. Nhiều mảnh dùng chase, tìm hàng toàn a.'],
  [46,'Tổng hợp 3NF','Gom cùng trái của phủ tối thiểu, bỏ mảnh con, thêm bảng chứa khóa nếu chưa có.'],
  [47,'Tách BCNF','Với X→A vi phạm, tách XA và phần bỏ A. Chiếu lại luật, kiểm từng mảnh và thử bảo toàn.']
];
function databaseReference(print=false){
  return `<details class="net-glossary sig-formulas" ${print?'open':''}><summary>Tra nhanh ${dbReference.length} quy tắc và ký hiệu</summary>
    <dl>${dbReference.map(([n,title,note])=>`<div><dt><a href="#csdl/${n}">Bài ${pad(n)}</a></dt><dd><b>${title}</b> ${esc(note)}</dd></div>`).join('')}</dl></details>`;
}
function dbThumbnail(i){
  if(i===0)return dbDrawing('Sinh viên học môn',204,84,`<path d="M47 42H157"/>${dbBox(25,42,45,'SV')+dbBox(102,42,68,'Học','diamond')+dbBox(179,42,45,'Môn')}`);
  if(i===2)return dbDrawing('A suy ra B, B suy ra C',204,84,`<path d="M35 42H78L72 37M78 42L72 47M117 42H160L154 37M160 42L154 47"/>`+
    [...'ABC'].map((a,j)=>`<g transform="translate(${21+j*81},42)"><circle r="16"/><text y="4">${a}</text></g>`).join(''));
  return dbDrawing(i===1?'Chiếu hai cột':'Một hàng toàn ký hiệu đích',204,84,Array.from({length:12},(_,k)=>{
    const on=i===1?k%4===0||k%4===3:k<4||k===5||k===6||k>9;
    return `<g class="${on?'active':''}" transform="translate(${45+k%4*38},${16+Math.floor(k/4)*26})"><rect x="-17" y="-11" width="34" height="22" rx="3"/><text y="4">${i===1?[1,'A',8,1,1,'B',9,1,2,'A',6,2][k]:on?'a':'b'}</text></g>`;
  }).join(''));
}
function databaseMap(c){
  const next=c.lessons.find(l=>!progress[l.key]);
  const goals=[
    'Phân biệt dữ liệu, phần mềm quản lý và cách mỗi người nhìn thấy dữ liệu.',
    'Dịch đề văn thành sơ đồ. Kiểm tra bằng một người không có vai và một người kiêm nhiệm.',
    'Chuyển sơ đồ sang bảng rồi tự tính từng dòng kết quả trước khi chạy mô phỏng.',
    'Tìm mọi khóa, xác định chuẩn cao nhất và kiểm tra dữ liệu sau khi tách rồi nối lại.'
  ];
  return `<div class="width net-map"><header>
    <div class="eyebrow">4 chương · ${c.lessons.length} bài học · ${Object.keys(databaseLabs).length} mô phỏng</div>
    <h2>Từ sơ đồ ER đến bảng điểm</h2><p>${esc(c.guide)}</p>
    <div class="actions"><a class="solid" href="#csdl/${next?.number||'tuhoc'}">${next?`Học bài ${pad(next.number)}`:'Làm bài tổng hợp'} ${icon('arrow-right')}</a>
    <a href="index.html?mon=csdl">Luyện ${allQuiz(c).length} câu</a><a href="hoc/csdl.pdf" download>Tải sách tự học ${icon('arrow-down')}</a></div></header>
    <div class="sig-preview">${[[6,'Vẽ quan hệ','Mô hình ER'],[22,'Lọc bảng điểm','Chọn và chiếu'],[39,'Nhập luật của bạn','Tìm mọi khóa'],[45,'Kiểm tra phép tách','Bảng chase']].map(([n,s,t],i)=>
      `<a href="#csdl/${n}/minhhoa"><span>${s} ${icon('arrow-up-right')}</span>${dbThumbnail(i)}<b>${t}</b></a>`).join('')}</div>
    ${databaseReference()}
    <details><summary>${practicum.csdl.length} bài tổng hợp có thang điểm</summary><div class="net-series"><ol>${practicum.csdl.map(([title],i)=>`<li><a href="#csdl/tuhoc/${i+1}">${esc(title)}</a></li>`).join('')}</ol></div></details>
    <div class="net-paths"><p><b>Học từ đầu</b>Bắt đầu với <a href="#csdl/1">một lượt đăng ký</a>. Tự vẽ sơ đồ trên giấy rồi thử đổi khóa ở <a href="#csdl/19/minhhoa">bài 19</a>. Kết thúc bằng cách xét lại điểm ở <a href="#csdl/48/minhhoa">bài 48</a>.</p>
    <p><b>Ôn thi</b>Thử tìm <a href="#csdl/26/minhhoa">cặp còn thiếu</a>, giải <a href="#csdl/tuhoc/14">bài nhiều khóa</a> rồi làm <a href="#csdl/kiemtra">đề riêng 10 câu</a>. Khi sai, ghi lại bước đầu tiên bạn không giải thích được.</p></div>
    ${chapterRoadmap(c,goals,databaseLabs)}${sources(c)}</div>`;
}
function dbPrintDrawing(n){
  if(n===6)return dbEntity('SV','Học','Môn','(0,N)','(0,N)','Điểm');
  if(n===8)return dbEntity('Khoa','Có','SV','(0,N)','(1,1)');
  if(n===13)return dbEER(false,false,2);
  if(n===19)return dbEntity('GV','Đứng đầu','Khoa','(0,1)','(1,1)');
  return '';
}
// Keep the schema and expression tree visible on paper, without the controls.
function dbIllustration(n,print){
  if(print&&[6,8,13,19].includes(n))return dbPrintDrawing(n);
  if(print&&n===22)return dbTable('Chọn D ≥ 8, sau đó chiếu S còn 1 và 3',['S','M','D','Chọn'],[[1,'A',8,'Có'],[1,'B',9,'Có'],[2,'A',6,'Không'],[3,'B',8,'Có']]);
  if(print&&n===26)return dbGrid(['A','B'],['An','Bình'],[['An','A'],['An','B'],['Bình','A']]);
  if(print&&n===39)return dbTable('AB→C, B→D, D→B trên ABCDE',['Tập thử','Bao đóng','Kết luận'],[['AE','AE','Thiếu B,C,D'],['ABE','ABCDE','Khóa'],['ADE','ABCDE','Khóa'],['ABDE','ABCDE','Thừa B hoặc D']]);
  if(print&&n===45){
    const [,u,parts,f]=dbChases[0];
    const steps=dbChase(u,f,parts);
    return dbTable('Mỗi ô ghi giá trị đầu và các lần thay đổi',['Mảnh',...u],parts.map((part,r)=>[part,...[...u].map((_,c)=>[...new Set(steps.map(s=>s.rows[r][c]))].join(' → '))]));
  }
  const figure=(svg,note)=>`<figure class="db-figure">${svg}<figcaption>${note}</figcaption></figure>`;
  if(n===15){
    const svg=dbDrawing('Một khoa có nhiều học viên và nhiều môn. Điểm nằm trên liên kết học.',360,244,
      `<path d="M138 24H56V191 M222 24H304V191 M56 191H304 M180 164V135"/>
       ${dbBox(180,24,86,'Khoa')+dbBox(56,104,102,'Quản lý','diamond')+dbBox(304,104,102,'Cung cấp','diamond')+
       dbBox(56,191,104,'Học viên')+dbBox(304,191,104,'Môn')+dbBox(180,191,92,'Học','diamond')+dbBox(180,119,80,'Điểm','oval')}
       <text x="82" y="63">(1,N)</text><text x="279" y="63">(1,N)</text>
       <text x="82" y="153">(1,1)</text><text x="279" y="153">(1,1)</text>
       <text x="94" y="228">(0,N)</text><text x="266" y="228">(0,N)</text>`);
    return figure(svg,'Phần học viên và môn học trong một kỳ. Giả sử mỗi khoa đã có học viên và môn, mỗi cặp người–môn chỉ có một kết quả.');
  }
  if(n===17||n===40||n===48){
    const panel=(x,name,fields)=>`<g transform="translate(${x},7)"><rect width="102" height="${30+fields.length*25}" rx="5"/>
      <text class="db-name" x="51" y="19">${name}</text><path d="M0 28h102"/>`+
      fields.map(([id,role],i)=>`<text class="db-attr" x="51" y="${45+i*25}">${id} ${role}</text>`).join('')+'</g>';
    const svg=dbDrawing('DK tham chiếu SV theo S và MON theo M. S, M và kỳ K tạo khóa ghép của DK nếu cần lưu nhiều kỳ.',360,145,
      panel(1,'SV',[['S','· PK'],['T','· Tên SV']])+panel(129,'DK',[['S','· PK, FK'],['M','· PK, FK'],...(n===40?[]:[['K','· PK']]),['D','· Điểm']])+panel(257,'MON',[['M','· PK'],['N','· Tên môn']])+
      `<path d="M129 48H104l6 -5 M104 48l6 5 M231 73h13V48h12l-6 -5 M256 48l-6 5"/>`);
    return figure(svg,`Mũi tên từ khóa ngoại (FK) tới khóa được tham chiếu. Các cột ghi PK ở DK cùng tạo một khóa chính ${n===40?'(S,M) trong một kỳ':'(S,M,K) cho nhiều kỳ'}.`);
  }
  if(n===28){
    const svg=dbDrawing('Lọc lớp CNTT, nối SV với lớp, nối tiếp DK và MON rồi chiếu cột.',360,275,
      `<path d="M183 36v37 M183 73L80 136 M183 73L287 136 M80 136L31 194 M80 136L130 194 M130 194V250 M287 136L241 194 M287 136L330 194"/>
      ${dbBox(183,20,250,'π  S, TenSV, TenMon, D')+dbBox(183,73,64,'⋈  S')+dbBox(80,136,64,'⋈  L')+dbBox(287,136,64,'⋈  M')+
      dbBox(31,194,52,'SV')+dbBox(130,194,130,'σ  Khoa = CNTT')+dbBox(241,194,52,'DK')+dbBox(330,194,56,'MON')+dbBox(130,250,75,'LOP')}`);
    return figure(svg,'Đọc từ lá lên. Sau mỗi dấu ⋈ là cột dùng để nối. Ghép DK với MON trước hay sau khi nối tập sinh viên đều cho cùng phiếu điểm ở đây.');
  }
  if(n===35){
    return figure(dbDrawing('A suy ra B và B suy ra C. Từ B không đi ngược về A.',340,74,`
      <path d="M70 36H139l-7 -5 M139 36l-7 5 M200 36H269l-7 -5 M269 36l-7 5"/>
      ${dbBox(40,36,60,'A')}<g class="active">${dbBox(170,36,60,'B')+dbBox(300,36,60,'C')}</g>`),
      'Từ B chỉ đi theo chiều mũi tên đến C. Vì vậy B⁺ = BC.');
  }
  return '';
}
