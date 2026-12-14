'use strict';

const signalCases=[
  [10,11,12,13],[25,26,30],[32,35],[3,15,19,47,50],[7,8],[7,10],[10,11,12,13],[14],[16,17,18,19,20,48],
  [21,22,23],[24,25,26],[31,32,33,34,35,36],[37,38,39,40],[41,42,43],[44,45,46]
];
function signalRelated(l) {
  const links=signalCases.map((lessons,i)=>lessons.includes(l.number)?
    `<a href="#lttt/tuhoc/${i+1}">${esc(practicum.lttt[i][0])} ${icon('arrow-right')}</a>`:'').join('');
  return links?`<div class="net-rel"><b>Áp dụng vào bài tập</b>${links}</div>`:'';
}
const signalFormulas=[
    [3,'Chọn M trạng thái','Số bit mã mỗi ký hiệu là $\\log_2 M$. Tốc độ ký hiệu bằng tốc độ bit sau mã kênh chia số này.'],
    [7,'Biết một tin','$J(x)=-\\log_2 p(x)$. Đổi logarit bằng $\\log_2 u=\\ln u/\\ln 2$.'],
    [8,'Trung bình nguồn','$H(X)=\\sum_x p(x)J(x)$. Quy ước $0\\log 0=0$. Độ dư nguồn là $1-H/\\log_2 m$ với m tin và m > 1.'],
    [9,'Đổi theo thời gian','$\\bar T=\\sum p_iT_i$. Với nguồn không nhớ, tốc độ tin là $H/\\bar T$ bit/s.'],
    [10,'Đảo điều kiện','$P(x,y)=P(x)P(y\\mid x)$. Chia ô chung cho tổng cột $P(y)>0$ để tìm $P(x\\mid y)$.'],
    [11,'Tổn hao và tạp tin','$H(X\\mid Y)=H(X,Y)-H(Y)$. Đổi X với Y để tính tạp tin.'],
    [12,'Biết một cặp','$i(x,y)=\\log_2[P(y\\mid x)/P(y)]$. Trung bình $I=H(X)+H(Y)-H(X,Y)$.'],
    [13,'Kênh đảo bit','$C=1-h_2(p)$ bit/lần khi kênh nhị phân đối xứng. Nhân số lần dùng mỗi giây nếu cần bit/s.'],
    [14,'Đảo và xóa','$C=(1-e)[1-h_2(b/(1-e))]$ nếu e < 1, b là xác suất đảo toàn phần và kênh đối xứng.'],
    [16,'Entropy vi phân','$h=-\\int f\\log_2 f$. Với bước lượng tử nhỏ và mật độ đủ đều đặn, $H_\\Delta\\approx h-\\log_2\\Delta$.'],
    [19,'Nhiễu Gauss trắng','$C=B\\log_2(1+S/N)$ bit/s. Đổi từ dB theo $S/N=10^{\\gamma/10}$.'],
    [21,'Độ dư mã đều','$D_m=1-\\log_m(s)/n$ cho s tin và n dấu trên bảng m dấu.'],
    [22,'Kraft','$\\sum_i m^{-l_i}\\le 1$ cho biết tồn tại mã tiền tố với các độ dài đã cho. Kiểm tiếp cách gán cụ thể.'],
    [25,'Huffman','$\\bar L=\\sum p_i l_i$. Mã nhị phân có hiệu suất $H_2/\\bar L$. Kiểm L bằng tổng trọng số ghép.'],
    [27,'Khoảng cách mã','$d(u,v)=w(u\\oplus v)$. Chỉ phát hiện đến d−1, chỉ sửa đến $\\lfloor(d-1)/2\\rfloor$ với d cực tiểu.'],
    [28,'Mã tuyến tính','$c=uG$, $GH^T=0$, $s=Hr^T=He^T$. Tất cả phép cộng lấy modulo 2.'],
    [32,'Cyclic hệ thống','$r=\\deg g$, $c=x^r u+(x^r u\\bmod g)$. Kiểm bằng phần dư khi chia c cho g.'],
    [38,'Phổ vạch','$f_0=1/T$, $c_k=\\frac1T\\int_0^T x(t)e^{-j2\\pi kf_0t}dt$. Công suất là $\\sum_k |c_k|^2$.'],
    [40,'Phổ liên tục','$X(f)=\\int x(t)e^{-j2\\pi ft}dt$. Trễ giữ môđun, co thời gian mở rộng phổ.'],
    [43,'Quá trình dừng','$R(0)=E[X^2]=\\mu^2+\\sigma^2$. Nếu đã quy tâm, $K(0)=\\sigma^2$.'],
    [44,'Phổ công suất','$P=\\int S(f)df=\\frac{1}{2\\pi}\\int G(\\omega)d\\omega$. Kiểm trục và quy ước biến đổi.'],
    [46,'Tín hiệu giải tích','$z=x+j\\hat x$, $A=|z|$, $f_i=\\theta\\prime/(2\\pi)$. Dùng pha liên tục theo radian.'],
    [47,'Lấy mẫu tín hiệu thực','Với thông thấp, chọn $f_s>2f_c$. Nội suy bằng các hàm sinc, $T_s=1/f_s$.'],
    [49,'Vectơ mẫu thô','$E=T_s\\sum_k |x_k|^2$ cho chuỗi sinc đầy đủ. Trong ký hiệu của slide, đáy $B=f_cT$.']
];
function signalReference(print=false) {
  const formulas=signalFormulas;
  return `<details class="net-glossary sig-formulas" ${print?'open':''}><summary>Tra nhanh ${formulas.length} nhóm công thức</summary>
    <dl>${formulas.map(([n,title,body])=>`<div><dt><a href="#lttt/${n}">Bài ${pad(n)}</a></dt><dd><b>${title}</b> ${esc(body)}</dd></div>`).join('')}</dl></details>`;
}
function signalMap(c) {
  const next=c.lessons.find(l=>!progress[l.key]);
  const goals=[
    'Vẽ lại đường đi từ cảm biến tới máy thu. Tính số bit, số ký hiệu và thời gian ở từng khâu.',
    'Từ xác suất phát và ma trận chuyển, tính lượng tin còn lại, lượng tin truyền được và giới hạn kênh.',
    'Dựng cây để nén nguồn, lập ma trận kiểm tra và tự tìm lỗi bằng phép chia đa thức.',
    'Đọc dạng sóng, tìm phổ và giải thích vì sao hai tín hiệu khác nhau có thể cho cùng dãy mẫu.'
  ];
  return `<div class="width net-map"><header>
    <div class="eyebrow">4 chương · ${c.lessons.length} bài học · ${Object.keys(signalLabs).length} mô phỏng</div>
    <h2>Từ một bản tin đến dạng sóng</h2>
    <p>${esc(c.guide)}</p>
    <div class="actions"><a class="solid" href="#lttt/${next?.number||'tuhoc'}">${next?`Học bài ${pad(next.number)}`:'Làm bài tổng hợp'} ${icon('arrow-right')}</a>
    <a href="index.html?mon=lttt">Luyện ${allQuiz(c).length} câu</a><a href="hoc/lttt.pdf" download>Tải sách tự học ${icon('arrow-down')}</a></div></header>
    <div class="sig-preview">
      ${[[8,'Đo bất định','Entropy',t=>binaryEntropy(t)],[25,'Nén dữ liệu','Huffman'],[39,'Tổng hợp sóng','Fourier',t=>squareSeries(t,5)],[47,'Thu tín hiệu','Lấy mẫu',t=>Math.cos(t*Math.PI*4)]].map(([n,title,label,fn])=>
        `<a href="#lttt/${n}/minhhoa"><span>${title} ${icon('arrow-up-right')}</span>${fn?sigThumbnail(n,fn):sigTree(huffman([40,30,20,10]),true)}<b>${label}</b></a>`).join('')}
    </div>
    ${signalReference()}
    <details><summary>${practicum.lttt.length} bài tổng hợp có thang điểm</summary><div class="net-series"><ol>${practicum.lttt.map(([title],i)=>`<li><a href="#lttt/tuhoc/${i+1}">${esc(title)}</a></li>`).join('')}</ol></div></details>
    <div class="net-paths"><p><b>Học từ đầu</b>Bắt đầu ở bài 1. Nếu quên logarit, xem <a href="#lttt/7">bài 7</a>. Trước khi tính entropy có điều kiện, hãy tự điền bốn ô của <a href="#lttt/10/minhhoa">bảng xác suất</a>.</p>
    <p><b>Tự kiểm tra</b>Thử dự đoán kết quả trước khi kéo thanh trượt. Sau mỗi chương, giải một <a href="#lttt/tuhoc">bài tổng hợp</a>. Kết thúc bằng <a href="#lttt/kiemtra">đề riêng 10 câu</a>.</p></div>
    ${chapterRoadmap(c,goals,signalLabs)}${sources(c)}</div>`;
}
const sigNum=(v,digits=4)=>Number(v.toFixed(digits)).toLocaleString('vi-VN',{maximumFractionDigits:digits});
const selfInfo=p=>p>0?-Math.log2(p):0;
const binaryEntropy=p=>p*selfInfo(p)+(1-p)*selfInfo(1-p);
const sigSinc=x=>Math.abs(x)<1e-10?1:Math.sin(Math.PI*x)/(Math.PI*x);
const sigBits=(n,len)=>n.toString(2).padStart(len,'0');
const squareSeries=(t,m)=>Array.from({length:m},(_,i)=>4/Math.PI*Math.sin((2*i+1)*2*Math.PI*t)/(2*i+1)).reduce((a,b)=>a+b,0);
function sigThumbnail(n,fn) {
  const x=t=>12+156*t,y=t=>n===8?65-53*fn(t):38-23*fn(t);
  return `<svg viewBox="0 0 180 76" aria-hidden="true"><path class="axis" d="M12 ${n===8?65:38}h156"/>
    <polyline points="${Array.from({length:220},(_,i)=>`${x(i/219)},${y(i/219)}`).join(' ')}"/>
    ${(n===47?[0,1,2,3,4,5,6,7,8].map(i=>i/8):n===8?[.5]:[]).map(t=>`<circle cx="${x(t)}" cy="${y(t)}" r="3.6"/>`).join('')}</svg>`;
}
// Domain coordinates stay in the same units as the exercise. Chart text is
// duplicated in the output so values remain available without reading color.
function sigPlot({label,x0=0,x1=1,y0=0,y1=1,lines=[],points=[],stems=[],ticks=[],baseline=0}) {
  const X=t=>24+352*(t-x0)/(x1-x0),Y=v=>138-119*(v-y0)/(y1-y0);
  const tickMarks=ticks.length?ticks:[[x0,sigNum(x0,2)],[x1,sigNum(x1,2)]];
  const xy=(x,y)=>`${X(x).toFixed(2)},${Y(y).toFixed(2)}`;
  return `<svg class="sig-plot" viewBox="0 0 400 170" role="img" aria-label="${esc(label)}">
    ${[0,.25,.5,.75,1].map(t=>`<path class="grid" d="M${X(x0+t*(x1-x0))} 18V139 M24 ${Y(y0+t*(y1-y0))}H376"/>`).join('')}
    <path class="axis" d="M24 ${Y(baseline)}H376"/>
    ${tickMarks.map(([at,value])=>`<text x="${X(at)}" y="158">${value}</text>`).join('')}
    ${lines.map((fn,i)=>`<polyline class="${i?'alt':''}" points="${Array.from({length:481},(_,k)=>{
      const t=x0+k*(x1-x0)/480;
      return xy(t,fn(t));
    }).join(' ')}"/>`).join('')}
    ${stems.map(([t,v])=>`<path class="stem" d="M${xy(t,baseline)} L${xy(t,v)}"/>`).join('')}
    ${points.concat(stems).map(([t,v])=>`<circle cx="${X(t)}" cy="${Y(v)}" r="4"/>`).join('')}</svg>`;
}
function sigTable(headers,rows) {
  return `<span class="sig-table" role="table"><span role="row">${headers.map(x=>`<b role="columnheader">${x}</b>`).join('')}</span>`+
    rows.map(row=>`<span role="row">${row.map(v=>`<span role="cell">${v}</span>`).join('')}</span>`).join('')+'</span>';
}
function huffman(weights) {
  const pool=weights.map((weight,i)=>({weight,key:'ABCD'[i]})),steps=[],words={};
  while(pool.length>1) {
    pool.sort((a,b)=>a.weight-b.weight || a.key.localeCompare(b.key));
    const [a,b]=pool.splice(0,2);
    const parent={weight:a.weight+b.weight,key:a.key+b.key,children:[a,b]};
    steps.push(`${a.key} + ${b.key} = ${parent.weight}`);
    pool.push(parent);
  }
  function visit(node,word) {
    if(node.children) node.children.forEach((n,i)=>visit(n,word+i));
    else words[node.key]=word;
  }
  visit(pool[0],'');
  return {root:pool[0],steps,words};
}
function sigTree(tree,small=false) {
  const edges=[],nodes=[];
  let leaves=0,depth=0;
  function place(node,level) {
    const y=20+level*55;
    depth=Math.max(depth,level);
    const kids=node.children?.map(child=>place(child,level+1));
    const x=kids?(kids[0].x+kids[1].x)/2:46+leaves++*94;
    if(kids)kids.forEach((p,i)=>{
      edges.push(`<path class="edge" d="M${x} ${y}L${p.x} ${p.y}"/>`);
      if(!small)edges.push(`<text x="${(x+p.x)/2+(i?12:-12)}" y="${y+32}">${i}</text>`);
    });
    nodes.push(`<g class="${kids?'parent':'leaf'}"><circle cx="${x}" cy="${y}" r="${small?10:17}"/>${small?'':`<text x="${x}" y="${y+5}">${kids?node.weight:node.key}</text>`}</g>`);
    return {x,y};
  }
  place(tree.root,0);
  return `<svg viewBox="0 0 374 ${depth*55+42}" class="sig-tree" role="img" aria-label="Cây Huffman với nhãn nhánh 0 bên trái và 1 bên phải">${edges.join('')+nodes.join('')}</svg>`;
}
function binaryChannel(source,flip0,flip1) {
  const p=source/100,a=flip0/100,b=flip1/100;
  const joint=[[p*(1-a),p*a],[(1-p)*b,(1-p)*(1-b)]];
  const py=joint[0][0]+joint[1][0];
  const noise=p*binaryEntropy(a)+(1-p)*binaryEntropy(b);
  const info=Math.max(0,binaryEntropy(py)-noise);
  return {p,py,joint,info,noise,loss:Math.max(0,binaryEntropy(p)-info)};
}
const channelLab=networkModel('Đổi tỉ lệ phát 0 và xác suất đảo theo từng hàng. Các ô là phần trăm của tất cả lần truyền. So sánh hai cột khi thay xác suất phát.',[
  ['Phát 0',[0,100,60,'%']],['0 thành 1',[0,100,10,'%']],['1 thành 0',[0,100,20,'%']]
],(...params)=>{
  const {joint,py,p,loss,info,noise}=binaryChannel(...params);
  const pct=x=>sigNum(100*x,2)+'%';
  return sigTable(['Đồng thời','Thu 0','Thu 1','Tổng'],joint.map((row,i)=>['Phát '+i,...row.map(v=>`<b style="--intensity:${Math.round(v*80)}%">${pct(v)}</b>`),pct(i?1-p:p)]).concat([['Tổng',pct(py),pct(1-py),'100%']]))+
    (1-py<1e-10?'Không có lần thu 1. P(phát 0 khi thu 1) không xác định.':`Biết đã thu 1, xác suất phát 0 là ${pct(joint[0][1])} ÷ ${pct(1-py)} = <b>${pct(joint[0][1]/(1-py))}</b>.`)+
    netTrack([['Tổn hao',sigNum(loss)],['Tạp tin',sigNum(noise)],['I (bit/lần)',sigNum(info),'hot']])+`Kiểm tra H(X) = tổn hao + I ≈ ${sigNum(binaryEntropy(p))} bit.`;
});
const signalLabs={
  3:['Từ tốc độ nguồn đến số baud',networkModel('Cảm biến phát 800 mẫu/s. Dữ liệu qua mã kênh và bộ điều chế. Bỏ qua phần đồng bộ và bit đệm.',[
    ['Số bit mỗi mẫu',[1,12,8]],['Tốc độ mã',['1','3/4','1/2','4/7'],1],['Số trạng thái',['2','4','8','16'],1]
  ],(bits,r,k)=>{
    const rate=[1,.75,.5,4/7][r],raw=bits*800,coded=raw/rate;
    return netTrack([['Nguồn',sigNum(raw)+' bit/s'],['Mã kênh',sigNum(coded,2)+' bit/s'],['Điều chế',sigNum(coded/(k+1),2)+' baud','hot']])+
      `Mỗi ký hiệu truyền ${k+1} bit mã. Dư do mã kênh làm tăng ${sigNum((1/rate-1)*100,2)}% số bit cần phát.`;
  })],
  5:['Tích lũy lỗi trong một khung',networkModel('Giả sử các lỗi bit độc lập. Xác suất có ít nhất một lỗi tăng thế nào khi khung dài hơn?',[
    ['Số lỗi kỳ vọng trên 10.000 bit',[0,100,10]],['Số bit mỗi khung',[1,2000,400]]
  ],(k,n)=>{
    const fail=x=>100*(1-(1-k/10000)**x);
    return sigPlot({label:'Phần trăm khung lỗi khi độ dài tăng từ 0 đến 2.000 bit',x1:2000,y1:100,lines:[fail],points:[[n,fail(n)]],ticks:[[0,'0'],[1000,'1.000'],[2000,'2.000']]})+
      `Trục ngang theo số bit, trục đứng từ 0 đến 100%. BER = ${sigNum(k/10000)}. Khung có lỗi với xác suất <b>${sigNum(fail(n),2)}%</b>.`;
  })],
  7:['Bất ngờ của một tin hiếm',networkModel('Một tin xuất hiện một lần trong mỗi 2ᵏ lần phát xét theo trung bình. Tăng k và so với phần đóng góp vào entropy.',[
    ['Số lần chia đôi',[0,12,3]]
  ],k=>netTrack([['Xác suất',`1/${2**k}`],['Tin riêng',k+' bit'],['Đóng góp',sigNum(k/2**k,6)+' bit','hot']])+
    'Khi k tăng một đơn vị, tin riêng tăng thêm một bit nhưng trọng số giảm một nửa.')],
  8:['Đường cong entropy nhị phân',networkModel('Điểm nào trên đường cong cho dự đoán khó nhất? Thử đổi p từ 10% sang 90%, rồi đưa về 50%.',[
    ['Xác suất của A',[0,100,20,'%']]
  ],v=>{
    const p=v/100,h=binaryEntropy(p);
    return sigPlot({label:'Entropy theo xác suất A, thang dọc từ 0 đến 1 bit',lines:[binaryEntropy],points:[[p,h]],ticks:[[0,'0%'],[.5,'50%'],[1,'100%']]})+
      netTrack([['Phần A',sigNum(p*selfInfo(p))],['Phần B',sigNum((1-p)*selfInfo(1-p))],['H (bit/tin)',sigNum(h),'hot']])+
      `Độ dư ${sigNum(100*(1-h),2)}%. ${!v||v===100?'Tin duy nhất có thể xuất hiện đã biết chắc.':v===50?'Hai khả năng ngang nhau nên H đạt cực đại 1 bit.':'Trục đứng từ 0 tới 1 bit. Hai điểm đối xứng có cùng độ bất định.'}`;
  })],
  9:['Một bit có thể dự đoán đến mức nào?',networkModel('Nguồn bắt đầu bằng bit công bằng. Mỗi bước, nguồn lặp bit trước với xác suất p. So sánh H của cả khối và bình quân một ký hiệu.',[
    ['Xác suất lặp',[0,100,100,'%']],['Số ký hiệu',[1,100,10]]
  ],(p,n)=>{
    const h=binaryEntropy(p/100);
    return netBar('Tin đầu · 1 bit',1,1)+netBar('Mỗi tin sau · '+sigNum(h,3),h,1)+`H khối = 1 + ${n-1} × ${sigNum(h)} ≈ ${sigNum(1+(n-1)*h)} bit. Trung bình <b>${sigNum((1+(n-1)*h)/n)} bit/tin</b>.`;
  })],
  10:['Điền bảng và đảo điều kiện',channelLab],
  12:['Tin tương hỗ riêng có thể âm',networkModel('Đầu vào công bằng qua kênh đối xứng. Xét một cặp cụ thể rồi đối chiếu với trung bình.',[
    ['Xác suất đảo',[0,100,10,'%']],['Quan sát',['Phát 0, thu 0','Phát 0, thu 1'],1]
  ],(v,flip)=>{
    const p=v/100,q=flip?p:1-p;
    return netTrack([['P(y)',0.5],['P(y khi x)',sigNum(q)],['i riêng',q?sigNum(Math.log2(2*q)):'Không xảy ra',q<.5?'lost':'hot']])+
      (q?'Tỉ số dùng trong log₂ là '+sigNum(2*q)+'. ':'Cặp này có xác suất 0 nên bỏ qua khi lấy trung bình. ')+`Trung bình trên cả kênh I = <b>${sigNum(1-binaryEntropy(p))} bit/lần</b>.`;
  })],
  13:['Dung lượng và lượng tin thực tế',networkModel('Thử cho nguồn luôn phát 0 rồi tăng tới 50%. Kênh giữ xác suất đảo như nhau cho cả hai bit.',[
    ['Phát 0',[0,100,20,'%']],['Đảo bit',[0,100,10,'%']]
  ],(v,p)=>{
    const c=1-binaryEntropy(p/100),i=binaryChannel(v,p,p).info;
    return netBar('I = '+sigNum(i),i,1)+netBar('C = '+sigNum(c),c,1)+`Đơn vị bit/lần. ${p===50?'Hai hàng trùng nhau nên I = C = 0.':v===50?'Nguồn đều đạt dung lượng.':'Thông lượng tối đa C giữ nguyên khi chỉ thay phân phối nguồn.'}`;
  })],
  14:['Tách xóa và đảo bit',networkModel('Chọn phần bị xóa, sau đó đặt xác suất đảo trong số lần còn lại. Đọc xác suất theo toàn bộ số lần gửi.',[
    ['Xóa e',[0,100,10,'%']],['Đảo nếu không xóa',[0,100,10,'%']]
  ],(e,q)=>{
    const b=(100-e)*q/100;
    return netTrack([['Đúng',sigNum(100-e-b)+'%','hot'],['Đảo',sigNum(b)+'%','lost'],['Xóa',e+'%']])+
      (e===100?'Không có lần nhận bit. Dung lượng bằng 0.':`C = ${sigNum(1-e/100)} × (1 − ${sigNum(binaryEntropy(q/100))}) ≈ <b>${sigNum((1-e/100)*(1-binaryEntropy(q/100)))} bit/lần</b>.`);
  })],
  16:['Đổi thang và chia ô lượng tử',networkModel('X phân bố đều trên đoạn rộng L. Giữ số ô rồi đổi độ rộng, sau đó giữ độ rộng rồi tăng số ô.',[
    ['Độ rộng L',['0,25','0,5','1','2','4'],2],['Số bit mỗi nhãn',[1,8,4]]
  ],(k,n)=>netTrack([['Số ô',2**n],['Bước Δ',sigNum(2**(k-2-n),6)],['h vi phân',k-2],['H nhãn',n,'hot']])+
    `Từng ô có xác suất 1/${2**n}. Với phân bố đều và các ô bằng nhau, H = h − log₂Δ = ${n} bit đúng cho mọi n.`)],
  19:['Ngưỡng tốc độ Shannon',networkModel('Chỉ số dB dùng cho tỉ số công suất. So đường truyền với tốc độ cần đạt.',[
    ['Băng thông',[1,20,3,' kHz']],['S/N',[0,40,20,' dB']],['Mục tiêu',[1,150,24,' kbit/s']]
  ],(b,db,r)=>{
    const ratio=10**(db/10),c=b*Math.log2(1+ratio),max=Math.max(r,c);
    return netBar('C · '+sigNum(c,2),c,max)+netBar('R · '+r,r,max,r>c?'lost':'')+
      `S/N tuyến tính ≈ ${sigNum(ratio,2)}. ${r>c?'Vượt giới hạn':r===c?'Đúng tại giới hạn':'Dưới giới hạn'} ${sigNum(c,3)} kbit/s. Ngưỡng cần cho R là ${sigNum(10*Math.log10(2**(r/b)-1),2)} dB.`;
  })],
  20:['Tăng băng thông đến điểm bão hòa',networkModel('Giữ S/N₀ = 1.000 Hz. Quan sát C khi công suất nhiễu tăng theo băng thông.',[
    ['Băng thông',[1,100,10,' kHz']]
  ],b=>{
    const fn=t=>t?t*Math.log2(1+1/t):0;
    return sigPlot({label:'Dung lượng theo băng thông, trần lý thuyết 1,443 kbit/s',x1:100,y1:1.55,lines:[fn,()=>Math.LOG2E],points:[[b,fn(b)]],ticks:[[0,'0'],[50,'50'],[100,'100']]})+
      `Trục ngang theo kHz. C = <b>${sigNum(1000*fn(b),2)} bit/s</b>. Đường gạch ngang là giới hạn ${sigNum(1000*Math.LOG2E,2)} bit/s. Tăng thêm 1 kHz chỉ tăng ${sigNum(1000*(fn(b+1)-fn(b)),3)} bit/s.`;
  })]
};
function cyclicDivide(value,g) {
  const trace=[];
  let rem=value;
  while (rem>=8) {
    const mask=g<<(Math.floor(Math.log2(rem))-3);
    trace.push([sigBits(rem,7),sigBits(mask,7),sigBits(rem^mask,7)]);
    rem^=mask;
  }
  return {rem,trace};
}
function cyclicEncode(data,g) {
  const {rem,trace}=cyclicDivide(data<<3,g);
  return {rem,trace,word:(data<<3)|rem};
}
function cyclicSyndrome(received,g) {
  const {rem}=cyclicDivide(received,g);
  const table=Array.from({length:7},(_,i)=>cyclicDivide(1<<i,g).rem);
  const power=table.indexOf(rem);
  return {rem,table,power,word:power<0?received:received^(1<<power)};
}
const sigG=['Đa thức sinh',['1011','1101']];
const sigWord=['Bốn bit dữ liệu',Array.from({length:16},(_,i)=>sigBits(i,4)),10];
function weight(x) { return x.toString(2).replaceAll('0','').length; }
Object.assign(signalLabs,{
  21:['Đếm từ và đo độ dư',networkModel('Với mã nhị phân đều, thay số tin rồi chọn số bit. Khi nào không thể gán phân biệt?',[
    ['Số tin',[2,32,9]],['Độ dài từ',[1,6,4,' bit']]
  ],(s,n)=>{
    const m=2**n;
    return netBar('Dùng '+s+' / '+m,s,m,s>m?'lost':'')+(s>m?`Thiếu ${s-m} từ. Cần ít nhất ${Math.ceil(Math.log2(s))} bit.`:
      `Bỏ trống ${m-s} chuỗi, chiếm ${sigNum(100*(1-s/m),2)}%. Độ dư mã đều là <b>${sigNum(100*(1-Math.log2(s)/n),2)}%</b>.`);
  })],
  22:['Dùng hết bao nhiêu phần cây?',networkModel('Mỗi lá ở độ sâu n chiếm 2⁻ⁿ cây. Thử bốn độ dài và dự đoán có xây được mã tiền tố không.',[
    ...[1,2,3,3].map((n,i)=>['Độ dài '+ 'ABCD'[i],[1,5,n]])
  ],(...lengths)=>{
    const costs=lengths.map(n=>2**-n),sum=costs.reduce((a,b)=>a+b,0);
    return `<span class="sig-slots">${costs.map((c,i)=>`<i style="width:${c*100/Math.max(sum,1)}%">${'ABCD'[i]}</i>`).join('')}</span>`+
      `${costs.map(c=>sigNum(c,5)).join(' + ')} = <b>${sigNum(sum,5)}</b>. ${sum>1?'Chi phí vượt 1. Không tồn tại mã tiền tố với độ dài này.':sum===1?'Vừa đủ lấp đầy cây.':'Có thể lập mã. Còn '+sigNum(100*(1-sum),2)+'% cây.'}`;
  })],
  25:['Dựng cây Huffman theo trọng số',networkModel('Cho biết số lần xuất hiện của A, B, C, D. Máy tự chia cho tổng để tìm xác suất. Mỗi nhánh trái nhận 0, nhánh phải nhận 1.',[
    ...[40,30,20,10].map((v,i)=>['Trọng số '+ 'ABCD'[i],[1,60,v]])
  ],(...weights)=>{
    const t=huffman(weights),total=t.root.weight;
    const p=weights.map(w=>w/total);
    const h=p.reduce((a,x)=>a+x*selfInfo(x),0);
    const l=p.reduce((a,x,i)=>a+x*t.words['ABCD'[i]].length,0);
    return sigTree(t)+netTrack([...'ABCD'].map((key,i)=>[key+' · '+weights[i],t.words[key]]))+
      `Các lượt ghép theo thứ tự ${t.steps.join(' → ')}. Chia tổng ba trọng số mới cho ${total} được <b>L = ${sigNum(l)}</b> bit/tin. H = ${sigNum(h)}. Hiệu suất ${sigNum(100*h/l,2)}%.`;
  })],
  27:['Hai quả cầu sửa có giao nhau?',networkModel('Hai từ mã dài 5. Tăng khoảng cách hai tâm và thay bán kính sửa. Mỗi điểm là một trong 32 chuỗi có thể nhận.',[
    ['Khoảng cách d',[1,5,3]],['Bán kính t',[0,3,1]]
  ],(d,t)=>{
    const b=2**d-1;
    let shared=0;
    const cells=Array.from({length:32},(_,i)=>{
      const left=weight(i)<=t,right=weight(i^b)<=t;
      if(left&&right)shared++;
      return `<i class="${left&&right?'both':left?'left':right?'right':''}">${sigBits(i,5)}</i>`;
    });
    return `<span class="sig-cubes">${cells.join('')}</span>`+
      `Hai tâm 00000 và ${sigBits(b,5)}. ${shared?`Có ${shared} chuỗi thuộc cả hai vùng, được gạch dưới. Sửa ${t} lỗi có thể nhầm.`:`Hai vùng rời nhau vì ${d} > 2 × ${t}. Có thể sửa chắc đến ${t} lỗi.`}`;
  })],
  28:['Chọn hàng để sinh từ mã',networkModel('Chọn tin u và thử lật một bit của uG. Hai hàng của G là 1011 và 0110. H có hai hàng 1110 và 1001.',[
    ['Tin u',['00','01','10','11'],3],['Đảo vị trí từ trái',['Không đảo','1','2','3','4']]
  ],(u,i)=>{
    const c=(u&2?11:0)^(u&1?6:0),r=c^(i?1<<(4-i):0);
    const s=[14,9].map(row=>weight(row&r)%2).join('');
    return netTrack([['u',sigBits(u,2)],['uG',sigBits(c,4)],['Nhận',sigBits(r,4)],['Hội chứng',s,i?'lost':'hot']])+
      `${sigBits(u&2?11:0,4)} XOR ${sigBits(u&1?6:0,4)} = ${sigBits(c,4)}. So lần lượt lỗi 2 và 3 để thấy hai cột của H giống nhau.`;
  })],
  30:['Lật bit và đọc hội chứng Hamming',bitLab],
  32:['Chia XOR từng hàng',networkModel('Chọn dữ liệu 4 bit và đa thức sinh bậc 3. Mỗi dòng khử bit 1 cao nhất, dừng khi còn dưới 4 bit có nghĩa.',[sigWord,sigG],(u,k)=>{
    const {rem,trace,word}=cyclicEncode(u,k?13:11);
    return (trace.length?sigTable(['Đang chia','XOR với','Còn lại'],trace):'Toàn bộ dữ liệu bằng 0 nên không có phép XOR.')+
      netTrack([['Dữ liệu',sigBits(u,4)],['Dư',sigBits(rem,3)],['Từ mã',sigBits(word,7),'hot']])+'Chia ngược từ mã cho g luôn được dư 000.';
  })],
  34:['Chạy thanh ghi theo nhịp',networkModel('Dùng mạch chia trực tiếp, đưa dữ liệu và ba số 0 từ trái sang phải. Kéo từng xung để nhìn trạng thái thanh ghi.',[sigWord,sigG,['Số xung',[0,7,4]]],(u,k,n)=>{
    let rem=0;
    const bits=sigBits(u<<3,7);
    const rows=[...bits.slice(0,n)].map((b,i)=>{
      const prev=rem;rem=cyclicDivide(rem*2+Number(b),k?13:11).rem;
      return [i+1,b,sigBits(prev,3),sigBits(rem,3)];
    });
    return `<b>${bits.slice(0,n)}</b> │ ${bits.slice(n)}. Trái vạch là phần đã đọc.`+
      (n?sigTable(['Nhịp','Vào','Trước','Sau'],rows):'')+
      `Thanh ghi ${sigBits(rem,3)}. ${n===7?'Từ mã '+sigBits(u,4)+sigBits(rem,3)+'.':'Còn '+(7-n)+' xung.'}`;
  })],
  35:['Tìm lỗi trong 128 chuỗi nhận',networkModel('Bit trái có bậc 6. Chọn giá trị thập phân của chuỗi 7 bit. Thử 82 tương ứng 1010010. Giả sử có tối đa một lỗi.',[['Giá trị nhận',[0,127,82]],sigG],(value,k)=>{
    const {rem,table,power,word}=cyclicSyndrome(value,k?13:11);
    return netTrack([['Nhận',sigBits(value,7)],['Dư',sigBits(rem,3)],['Sau sửa',sigBits(word,7),'hot']])+
      `Dư từ x⁰ đến x⁶ lần lượt là ${table.map(x=>sigBits(x,3)).join(', ')}. ${power<0?'Không phát hiện lỗi.':`Khớp bậc ${power}, lật vị trí ${7-power} từ trái.`} Bốn bit tin của mã hệ thống là <b>${sigBits(word>>3,4)}</b>.`;
  })],
  36:['Xoay rồi trả về vị trí cũ',networkModel('Với g = 1011 và t = 1, tìm một tư thế có dư trọng số không quá 1. Mỗi lần xoay phải đưa bit cuối lên đầu.',[
    ['Từ nhận',['0101010','1110110','1010010']],['Lượt xoay phải',[0,6,0]]
  ],(i,k)=>{
    const raw=[42,118,82][i],rot=(s,n)=>(s>>n | s<<(7-n))&127;
    const moved=rot(raw,k),{rem}=cyclicDivide(moved,11);
    return netTrack([['Ban đầu',sigBits(raw,7)],['Sau xoay',sigBits(moved,7)],['Dư',sigBits(rem,3),weight(rem)>1?'lost':'hot']])+
      (weight(rem)>1?'Chưa dùng được dư để sửa trực tiếp. Hãy đổi lượt xoay.':`XOR phần dư được ${sigBits(moved^rem,7)}, xoay ngược ${k} lượt cho <b>${sigBits(rot(moved^rem,7-k),7)}</b>.`);
  })]
});
const tau=2*Math.PI;
function sampleCurve(f,fs) {
  const alias=Math.abs(f-fs*Math.round(f/fs));
  const tone=(hz,t)=>Math.cos(tau*hz*t);
  const duration=10/fs;
  return {alias,tone,duration,points:Array.from({length:11},(_,i)=>[i/fs,tone(f,i/fs)])};
}
Object.assign(signalLabs,{
  37:['Chiếu lên hai hàm trực chuẩn',networkModel('Tín hiệu trên [0,1] có hai mức không đổi ở hai nửa. Chiếu lên một hàm hằng 1 và một hàm đổi từ 1 sang −1 tại giữa đoạn.',[
    ['Mức nửa đầu',[-4,4,3]],['Mức nửa sau',[-4,4,1]]
  ],(a,b)=>{
    const m=(a+b)/2,k=(a-b)/2;
    return sigPlot({label:'Dạng sóng hai mức và giá trị trung bình',y0:-4,y1:4,lines:[t=>t<.5?a:b,()=>m],ticks:[[0,0],[.5,'0,5'],[1,1]]})+
      `Hệ số trung bình (nét đứt) ${m}. Hệ số phần đổi dấu ${k}. E = (${a}² + ${b}²)/2 = <b>${m*m+k*k}</b>, cũng bằng tổng bình phương hai hệ số.`.replace(/(-\d)²/g,'($1)²');
  })],
  38:['Ghép các họa âm thành sóng vuông',networkModel('Cộng các sóng sin ở tần số 1, 3, 5… Hz với biên độ 4/(πk) cho k lẻ. Quan sát một chu kỳ từ 0 đến 1 giây.',[
    ['Số họa âm lẻ',[1,24,3]]
  ],n=>{
    const p=Array.from({length:n},(_,i)=>8/(Math.PI*(2*i+1))**2).reduce((a,b)=>a+b,0);
    return sigPlot({label:'Tổng các họa âm lẻ và sóng vuông mục tiêu',y0:-1.4,y1:1.4,lines:[t=>squareSeries(t,n),t=>t<.5?1:-1],ticks:[[0,'0'],[.5,'0,5'],[1,'1 s']]})+
      `Vạch cao nhất về tần số ở ${2*n-1} Hz. Công suất đã ghép ${sigNum(p)} trên tổng 1. Gần bước nhảy vẫn có phần vượt đỉnh (hiện tượng Gibbs), vùng vượt đỉnh hẹp lại khi tăng số họa âm.`;
  })],
  39:['Phổ vạch của dãy xung',networkModel('Xung cao 1. Thay chu kỳ, hệ số lấp đầy và độ trễ. Hình trên là hai chu kỳ trong miền thời gian, hình dưới là môđun phổ hai phía.',[
    ['Chu kỳ',[1,10,4,' ms']],['Lấp đầy',[10,100,50,'%']],['Trễ theo chu kỳ',[0,100,0,'%']]
  ],(t,fill,delay)=>{
    const d=fill/100,f=1000/t;
    const pulse=u=>Math.abs(u-delay/100-Math.round(u-delay/100))<d/2 || d===1?1:0;
    const coeff=x=>d*Math.abs(sigSinc(d*x));
    return sigPlot({label:'Dạng xung chữ nhật tuần hoàn',x0:-1,x1:1,y1:1.1,lines:[pulse],ticks:[[-1,'−T'],[0,'0'],[1,'T']]})+
      sigPlot({label:'Phổ biên độ hai phía với 17 vạch',x0:-8,x1:8,y1:d*1.15,lines:[coeff],stems:Array.from({length:17},(_,i)=>[i-8,coeff(i-8)]),ticks:[[-8,'−8f₀'],[-4,'−4f₀'],[0,'0'],[4,'4f₀'],[8,'8f₀']]})+
      `Khoảng vạch <b>${sigNum(f,2)} Hz</b>. DC = ${sigNum(d)}. Điểm 0 đầu của đường sinc ở ${sigNum(f/d,2)} Hz. Độ trễ làm thay đổi pha, môđun vẫn giữ nguyên.`;
  })],
  40:['Xung hẹp thì phổ rộng đến đâu?',networkModel('Xung đơn cao 1, tâm 0. Trục hoành của hình là tần số theo Hz. Môđun phổ được giữ cùng một thang dọc để so sánh.',[
    ['Độ rộng',[1,10,4,' ms']]
  ],m=>sigPlot({label:'Môđun phổ xung đơn trong khoảng ±1.200 Hz',x0:-1200,x1:1200,y1:10,lines:[f=>m*Math.abs(sigSinc(f*m/1000))],ticks:[[-1200,'−1.200'],[0,0],[1200,'1.200']]})+
     `Đỉnh tại 0 Hz bằng ${sigNum(m/1000)} giây. Khoảng giữa hai điểm 0 gần gốc nhất rộng <b>${sigNum(2000/m,2)} Hz</b>.`)],
  43:['Trượt một bản sao của sóng',networkModel('Cosin biên độ 2, pha đầu ngẫu nhiên đều. Nét liền là một thể hiện, nét đứt là bản dịch. Trục ngang biểu diễn hai chu kỳ.',[
    ['Độ trễ theo một chu kỳ',[0,100,25,'%']],['Mức nền μ',[0,3,0]]
  ],(pct,m)=>{
    const x=t=>m+2*Math.cos(tau*t),k=2*Math.cos(tau*pct/100);
    return sigPlot({label:'So sánh cosin với bản dịch',x1:2,y0:-2.5,y1:5.5,lines:[x,t=>x(t+pct/100)],ticks:[[0,0],[1,'T'],[2,'2T']]})+
      netTrack([['K(τ)',sigNum(k)],['μ²',m*m],['R(τ)',sigNum(k+m*m),'hot']])+'Đổi mức nền chỉ làm thay đổi phần μ² trong tương quan toàn phần.';
  })],
  44:['Hình chữ nhật tương đương',networkModel('Cho phổ tam giác hai phía có tâm tại 0. Nét đứt vẽ hình chữ nhật cùng chiều cao và cùng diện tích.',[
    ['Tần số biên',[10,100,60,' Hz']],['Độ cao đỉnh',[1,8,4]]
  ],(b,h)=>sigPlot({label:'Phổ tam giác và hình chữ nhật cùng diện tích',x0:-110,x1:110,y1:9,lines:[f=>h*Math.max(0,1-Math.abs(f)/b),f=>Math.abs(f)<=b/2?h:0],ticks:[[-100,'−100'],[0,0],[100,'100 Hz']]})+
    `Đáy toàn phần rộng ${2*b} Hz. Công suất = ${2*b} × ${h}/2 = ${b*h}. Bề rộng tương đương = ${b*h}/${h} = <b>${b} Hz</b>.`)],
  46:['Vectơ quay trên mặt phẳng phức',networkModel('Thay biên độ và góc pha của z. Hai hình chiếu nét đứt cho phần thực và phần vuông pha. Chọn góc 135° để kiểm tra góc phần tư.',[
    ['Pha',[0,360,55,'°']],['Biên độ',[0,5,4]]
  ],(angle,a)=>{
    const rad=angle*Math.PI/180,x=a*Math.cos(rad),y=a*Math.sin(rad),u=140+x*19,v=114-y*19;
    return `<svg class="sig-plot sig-plane" viewBox="0 0 280 228" role="img" aria-label="Vectơ phức dài ${a} có góc ${angle} độ">
      <path class="axis" d="M20 114H260 M140 10V218"/>
      <circle class="orbit" cx="140" cy="114" r="${a*19}"/>
      <path class="alt" d="M140 ${v}H${u}V114"/><path class="stem" d="M140 114L${u} ${v}"/>
      <circle cx="${u}" cy="${v}" r="4"/><text x="260" y="108">Re</text><text x="159" y="16">Im</text></svg>`+
      netTrack([['Phần thực',sigNum(x,3)],['Phần ảo',sigNum(y,3)],['Môđun',a,'hot']])+
      (a?`Góc theo atan2 trong khoảng ±π là ${sigNum(Math.atan2(y,x),3)} rad. Độ dài giữ nguyên khi chỉ thay góc.`:'Tại gốc, pha không xác định.');
  })],
  47:['Hai tần số, cùng một dãy mẫu',networkModel('Thay tần số sóng và tốc độ lấy mẫu. Nét liền là cosin gốc. Nét đứt là một cosin cùng mẫu trong dải Nyquist. Mỗi chấm là một lần đo.',[
    ['Tần số tín hiệu',[1,20,9,' × 100 Hz']],['Tốc độ lấy mẫu',[5,40,10,' × 100 Hz']]
  ],(v,r)=>{
    const f=v*100,fs=r*100,{alias,tone,duration,points}=sampleCurve(f,fs);
    return sigPlot({label:'Cosin gốc, cosin tần số ảnh và các mẫu',x1:duration,y0:-1.2,y1:1.2,lines:[t=>tone(f,t),t=>tone(alias,t)],points,ticks:[[0,0],[duration/2,'5Tₛ'],[duration,'10Tₛ']]})+
      `Tín hiệu ${f} Hz, lấy mẫu ${fs} Hz. Tần số Nyquist ${fs/2} Hz. `+(alias!==f?`Dãy mẫu trùng với <b>${alias} Hz</b>. Không thể phân biệt hai sóng chỉ từ các chấm.`:f*2===fs?'Đúng biên Nyquist. Với pha khác, các mẫu có thể đều bằng 0.':'Hai nét trùng nhau. Tần số đang nằm dưới biên Nyquist.');
  })],
  48:['Dựng lại sóng từ ba mẫu',networkModel('Ba mẫu liên tiếp là 1, −1, 1. Mọi mẫu còn lại bằng 0. Thêm từng hàm sinc vào tổng và quan sát giá trị ở các nút nguyên.',[
    ['Số mẫu đã cộng',[1,3,1]]
  ],n=>{
    const x=t=>[1,-1,1].slice(0,n).reduce((v,k,i)=>v+k*sigSinc(t-i),0);
    return sigPlot({label:'Nội suy sinc của ba mẫu',x0:-2,x1:4,y0:-1.6,y1:1.6,lines:[x],points:[0,1,2].map(t=>[t,x(t)]),ticks:[[-2,'−2Tₛ'],[0,0],[1,'Tₛ'],[2,'2Tₛ'],[4,'4Tₛ']]})+
      `Ba giá trị tại nút là ${[0,1,2].map(t=>sigNum(x(t))).join(' · ')}. Tại 0,5Tₛ tổng bằng ${sigNum(x(.5))}. Mỗi sinc mới bằng 0 tại các nút đã đặt.`;
  })],
  49:['Đường phân cách hai điểm tín hiệu',networkModel('Hai tín hiệu đồng xác suất A = (0,0), B = (4,0), nhiễu Gauss trắng. Đổi hai tọa độ quan sát và so bình phương khoảng cách.',[
    ['Tọa độ ngang',[-2,6,3]],['Tọa độ dọc',[-3,3,1]]
  ],(x,y)=>{
    const a=x*x+y*y,b=(x-4)**2+y*y,u=80+x*30,v=110-y*30;
    return `<svg class="sig-plot" viewBox="0 0 280 220" role="img" aria-label="Điểm nhận cách bình phương hai tâm lần lượt ${a} và ${b}">
      <path class="axis" d="M10 110H270 M80 10V210"/><path class="alt" d="M140 10V210"/>
      <path class="stem" d="M80 110L${u} ${v}L200 110"/><circle cx="${u}" cy="${v}" r="5"/>
      <text x="80" y="128">A</text><text x="200" y="128">B</text><text x="164" y="16">x = 2</text></svg>`+
      `d² đến A = ${a}. d² đến B = ${b}. <b>${a===b?'Hai tâm cách đều.':a<b?'Chọn A.':'Chọn B.'}</b> Thay y cộng cùng một lượng vào cả hai khoảng cách bình phương.`;
  })]
});
