'use strict';

// The diagram, assumptions and explanation stay together in each lesson.
function networkGuide(c) {
  return `<p class="guide">${esc(c.guide)} <a href="#${c.id}/lotrinh">Xem lộ trình và ${Object.keys(experiments(c)).length} ${c.id==='lsd'?'hoạt động':'mô phỏng'}</a></p>`;
}
function networkFlow(c,l,print) {
  const lab=experiments(c)[l.number];
  return `<div class="net-ref"><span>${esc(l.source)}</span>
    ${lab&&!print?`<a href="#${l.key}/minhhoa">Thử ${c.id==='lsd'?'tương tác':'mô phỏng'} ↓</a>`:''}</div>
    <ol class="net-flow">${l.flow.map(([name,note])=>`<li><b>${esc(name)}</b><span>${esc(note)}</span></li>`).join('')}</ol>`;
}
function networkMap(c) {
  const goals=[
    'Vẽ sơ đồ phòng máy, phân biệt nơi lưu danh tính với nơi xét quyền.',
    'Lần theo gói tin, chia một LAN thành mạng con và đưa máy trạm vào miền.',
    'Thiết kế OU, nhóm và phạm vi ủy quyền cho từng phòng ban.',
    'Giải thích chính sách nào tới máy, chính sách nào đi theo người dùng.',
    'Dự đoán quyền truy cập, chọn cách lưu trữ, in và khôi phục.',
    'Đọc một lần cấp địa chỉ và phân giải tên, xác định bước gặp lỗi.',
    'Ghép thời điểm, nhật ký và số đo để kiểm tra một giả thuyết.',
    'Lập một mạng thực hành cách ly, phân biệt clone với snapshot.',
    'Chọn kiểu cài Windows Server và kiểm tra cấu hình card mạng.',
    'Đối chiếu quyền tệp, cấp địa chỉ và chia sẻ dữ liệu giữa hai hệ điều hành.'
  ];
  const next=c.lessons.find(l=>!progress[l.key]);
  const labs=Object.keys(networkLabs).length;
  return `<div class="width net-map"><header>
    <div class="eyebrow">7 chương · 3 phụ lục · ${labs} mô phỏng</div>
    <h2>Từ máy trạm đến máy chủ</h2>
    <p>${esc(c.guide)}</p>
    <div class="actions"><a class="solid" href="#qtm/${next?.number||'tuhoc'}">${next?`Học bài ${pad(next.number)}`:'Làm bài tổng hợp'} ${icon('arrow-right')}</a>
    <a href="index.html?mon=qtm">Luyện ${allQuiz(c).length} câu</a><a href="hoc/qtm.pdf" download>Tải giáo trình tự học ${icon('arrow-down')}</a></div>
    </header>
    <details class="net-lab-index"><summary>Hướng dẫn ${networkPractice.length} buổi thực hành</summary>${networkWorkshopIndex()}</details>
    ${networkGlossary()}
    <div class="net-paths">
    <p><b>Mới học mạng?</b> Đọc bài 1 rồi học <a href="#qtm/5">bài 5–8 về TCP/IP</a>. Hãy thử tính địa chỉ mà máy cần tìm trước khi quay lại bài 2 về mô hình quản trị.</p>
    <p><b>Chuẩn bị thi thực hành?</b> Xem <a href="#qtm/41">cách dựng phòng máy ảo</a>, luyện các bài 12–25 và 30–31. Sau đó dành 20 phút cho mỗi <a href="#qtm/tuhoc">đề thực hành</a>.</p>
    </div>
    ${chapterRoadmap(c,goals,networkLabs)}
    <div class="net-paths"><p><b>Kiểm tra kỹ năng.</b> Hoàn thành <a href="#qtm/tuhoc">${practicum.qtm.length} tình huống tổng hợp</a>. Tự ghi tiêu chí đạt và đối chiếu từng bước với lời giải.</p>
    <p><b>Ôn lại lý thuyết.</b> Làm <a href="#qtm/kiemtra">đề riêng 10 câu</a>. Sau khi nộp, dùng liên kết trong từng câu sai để trở lại bài cần học.</p></div>
    ${sources(c)}</div>`;
}

function chapterRoadmap(c,goals,items) {
  return c.chapters.map((ch,i)=>{
      const lessons=c.lessons.filter(l=>l.chapter===ch);
      return `<section class="net-unit">
        <header><div class="eyebrow">${c.id==='lsd'?(i===0||i===4?'':'Chương'):i<7?'Chương':'Phụ lục'} ${esc(ch.title.split(' · ')[0])} &nbsp; / &nbsp; ${lessons.filter(l=>progress[l.key]).length} trên ${lessons.length} bài</div>
        <h3>${esc(ch.title.split(' · ')[1])}</h3><p>${goals[i]}</p></header>
        <div>${lessons.map(l=>`<div class="net-row">
          <a href="#${l.key}"><span class="${progress[l.key]?'done':''}">${progress[l.key]?'✓':pad(l.number)}</span>${esc(l.title)}</a>
          ${items[l.number]?`<a href="#${l.key}/minhhoa" class="net-try">${icon('arrow-up-right')} ${items[l.number][0]}</a>`:''}</div>`).join('')}</div></section>`;
    }).join('');
}

// Each control is either a list of named choices or [minimum, maximum, value, unit].
function networkModel(question,fields,draw) {
  return (area,out)=>{
    area.innerHTML=`<p>${question}</p><div class="net-fields">${fields.map(([title,options,start=0])=>{
      const [low,high,value,unit='']=options;
      return typeof low==='number'?
        `<label>${title} <b>${value}${unit}</b><input type="range" min="${low}" max="${high}" value="${value}"></label>`:
        `<label>${title}<select>${options.map((option,i)=>`<option value="${i}" ${start===i?'selected':''}>${option}</option>`).join('')}</select></label>`;
    }).join('')}</div>`;
    const controls=[...area.querySelectorAll('select,input')];
    function redraw(){
      const values=controls.map((el,i)=>{
        if (el.type==='range') el.previousElementSibling.textContent=el.value+(fields[i][1][3]||'');
        return +el.value;
      });
      out.innerHTML=draw(...values);
    }
    area.oninput=redraw;
    redraw();
  };
}
function netTrack(items) {
  return `<span class="net-track">${items.map(([name,desc,state=''])=>`<span class="${state}"><b>${name}</b><small>${desc}</small></span>`).join('')}</span>`;
}
function netBar(label,value,limit,color='') {
  return `<span class="net-bar ${color}"><span>${label}</span><i><i style="width:${Math.min(100,100*value/limit)}%"></i></i></span>`;
}
function officeLab(area,out) {
  area.innerHTML='<p>Mai cần lưu Quy.xlsx. Giả sử máy chưa có dữ liệu đệm, dùng IPv4 và cần tìm dịch vụ miền. Chọn từng bước để xem thiết bị nào tham gia.</p>';
  const rows=[
    [0,'PC01 vừa nhận 192.168.20.21/24, DNS 192.168.20.10 từ DHCP. Cùng LAN với máy tệp nên chưa cần qua router.'],
    [0,'PC01 hỏi DNS nội bộ về fs01.lop.example. Máy DNS trả 192.168.20.15. Máy trạm đã biết đích gửi, chưa biết mình có được ghi hay không.'],
    [0,'Sau khi tìm được dịch vụ miền, máy trạm dùng danh tính đã đăng nhập để xin vé dịch vụ cho máy tệp trong ví dụ Kerberos này.'],
    [1,'PC01 gửi yêu cầu ghi qua SMB. FS01 xác thực phiên và xét cả quyền chia sẻ lẫn quyền NTFS. Share cho Change và NTFS cho Modify nên Mai sửa được.'],
    [1,'Giữ nguyên địa chỉ và danh tính. Đổi Share thành Read, giữ NTFS Modify. Tệp vẫn mở được. FS01 từ chối lần ghi qua mạng vì lớp Share thiếu quyền sửa.']
  ];
  selectButtons(area,['1 · Nhận IP','2 · Tìm tên','3 · Xin vé','4 · Lưu tệp','5 · Chỉ đọc'],i=>{
    const [files,desc]=rows[i];
    const path='M64 89 H198 '+(files?'V139 H328':'V39 H328');
    out.innerHTML=`<svg viewBox="0 0 400 180" class="net-lan" role="img" aria-label="PC01 qua switch đến ${files?'máy tệp FS01':'DC01 cung cấp DHCP, DNS và dịch vụ miền'}">
      <g fill="none" stroke-width="2"><path stroke="currentColor" opacity=".35" d="M64 89H198 M328 39H198V139H328"/>
      <path class="net-signal ${i===4?'bad':''}" d="${path}"/></g>
      ${[[62,89,'PC01','.21'],[198,89,'Switch','VLAN 20'],[330,39,'DC01','.10'],[330,139,'FS01','.15']].map(([x,y,name,sub],k)=>
        `<g transform="translate(${x},${y})" class="${k<2||k===2+files?'net-on':''}"><rect x="-51" y="-27" width="102" height="54" rx="7"/><text y="-2">${name}</text><text class="net-ip" y="16">${sub}</text></g>`).join('')}</svg>
      <span>${desc}</span>`;
  });
}
const networkLabs={
  1:['Đường đi của yêu cầu mở tệp',officeLab],
  5:['Bóc từng lớp của một khung',networkModel('Gửi 1.000 byte dữ liệu qua TCP và IPv4. Không có tùy chọn, thẻ VLAN hoặc phân mảnh. Phần nào tăng khi đi xuống từng lớp?',[
    ['Đơn vị đang quan sát',['Dữ liệu ứng dụng','Đoạn TCP','Gói IPv4','Khung Ethernet'],3]
  ],layer=>{
    const cells=[['Ethernet',14,3],['IPv4',20,2],['TCP',20,1],['Dữ liệu',1000,0],['FCS',4,3]].filter(x=>x[2]<=layer);
    return netTrack(cells.map(([name,n,l])=>[name,n+' B',l===layer?'hot':'']))+
      `<b>${cells.map(x=>x[1]).join(' + ')} = ${cells.reduce((sum,x)=>sum+x[1],0)} byte.</b> ${['Dữ liệu do ứng dụng gửi.','TCP thêm cổng, số thứ tự và các trường điều khiển.','Địa chỉ IP chỉ ra nguồn và đích cuối.','MAC chỉ có ý nghĩa trên liên kết này. FCS giúp phát hiện lỗi khung. Chưa tính phần mở đầu trên đường truyền và khoảng nghỉ.'][layer]}`;
  })],
  6:['Tách phần mạng bằng phép AND',networkModel('Giữ ba octet đầu 192.168.20. Thử .130/26, rồi kéo về .127. Hai địa chỉ nằm ở hai phía ranh giới nào?',[
    ['Octet cuối',[0,255,130]],['Độ dài tiền tố',[24,30,26,' bit']]
  ],(oct,prefix)=>{
    const block=2**(32-prefix),mask=256-block,net=oct&mask,last=net+block-1;
    const bits=(name,n)=>`<span>${name}</span>${[...n.toString(2).padStart(8,'0')].map((b,i)=>`<b class="${i<prefix-24?'net-one':''}">${b}</b>`).join('')}`;
    return `<span class="net-bits">${bits('IP',oct)}${bits('AND',mask)}${bits('Mạng',net)}</span>
      Mặt nạ 255.255.255.${mask}. Còn ${32-prefix} bit máy. Mỗi khối có ${block} địa chỉ.
      ${netTrack([['Mạng','.'+net,oct===net?'lost':''],['Máy dùng được',`.${net+1} – .${last-1}`,oct!==last&&oct!==net?'hot':''],['Quảng bá','.'+last,oct===last?'lost':'']])}
      <b>192.168.20.${net}/${prefix}</b> có ${block-2} địa chỉ máy. .${oct} ${oct===net?'là địa chỉ mạng':oct===last?'là địa chỉ quảng bá':'có thể gán cho giao diện'}. Màu đậm ở hàng bit đánh dấu phần mạng của octet cuối.`;
  })],
  7:['Chọn MAC của chặng đầu',networkModel('PC01 có 192.168.20.21/24, gateway .1, TTL ban đầu 64. Router nối trực tiếp hai LAN, không dùng NAT. PC01 phải tìm MAC của ai?',[
    ['IP đích',['192.168.20.15','192.168.30.15'],1],['Cấu hình đường mặc định',['Qua .1','Thiếu đường']]
  ],(remote,missing)=>{
    const ip=remote?'192.168.30.15':'192.168.20.15';
    if (remote&&missing) return netTrack([['PC01','LAN 20'],['Định tuyến','Không có đường','lost'],['FS01','LAN 30']])+'Không có đường riêng tới LAN 30 và cũng thiếu đường mặc định. Máy chưa có chặng kế tiếp để hỏi MAC.';
    return netTrack([['PC01','TTL 64'],...(remote?[['Router','MAC của .1','hot']]:[]),['FS01','TTL '+(64-remote),remote?'':'hot']])+
      `IP đích vẫn là ${ip}. ${remote?'PC01 hỏi MAC của 192.168.20.1. Router tháo khung, giảm TTL, tìm MAC đích trên LAN 30 và đóng khung mới.':'PC01 hỏi MAC của chính FS01. Switch chuyển khung trong LAN, TTL không đổi.'}`;
  })],
  8:['ACK đang chờ byte nào?',networkModel('Máy nhận đang chờ byte 101. Mỗi đoạn có 100 byte. Giả sử máy giữ đoạn đến sớm và dùng ACK tích lũy.',[
    ['Tình huống',['Nhận đủ ba đoạn','Thiếu đoạn giữa','Nhận bù đoạn giữa'],1]
  ],state=>netTrack([['101–200','Đã nhận','hot'],['201–300',['Đã nhận','Còn thiếu','Vừa bù'][state],state===1?'lost':'hot'],['301–400',state===1?'Đang giữ':'Đã nhận','hot']])+
    (state===1?'<b>ACK 201.</b> Dù đã thấy byte 400, dãy liên tục mới đến 200.':'<b>ACK 401.</b> Đã đủ toàn bộ đến byte 400. '+(state===2?'Khi lấp chỗ trống, ACK có thể nhảy qua cả đoạn đã giữ.':'')))],
};
Object.assign(networkLabs,{
  14:['Ba điều kiện để bắt đầu ca',networkModel('Mai còn hạn tài khoản. Trong bài này chỉ xét đăng nhập mới vào PC01 từ thứ Ba đến Chủ nhật, 07 giờ đến trước 20 giờ, cùng múi giờ.',[
    ['Ngày',['Thứ Hai','Thứ Ba','Chủ nhật'],1],['Máy',['PC01','PC02']],['Giờ',[0,23,19,'h']]
  ],(day,pc,hour)=>{
    const open=hour>=7&&hour<20;
    const gates=[['Ngày',day>0],['Máy',pc===0],['Giờ',open]];
    return netTrack(gates.map(([name,ok])=>[name,ok?'Đạt':'Ngoài phạm vi',ok?'hot':'lost']))+
      (gates.every(g=>g[1])?'Đủ ba điều kiện.':'Chưa đủ vì '+[day?'':'thứ Hai là ngày nghỉ',pc?'chỉ PC01 được phép':'',open?'':'giờ nằm ngoài [07, 20)'].filter(Boolean).join(', ')+'.')+' Giới hạn này không mô tả việc kết thúc một phiên đang mở.';
  })],
  15:['Theo dấu quyền qua nhóm',networkModel('Thư mục chỉ cấp Modify cho nhóm Domain Local DL_BaoCao_M. Mỗi lần đổi thành viên, giả sử đã có phiên đăng nhập mới. Mắt xích nào quyết định quyền của Mai?',[
    ['Nhóm Global của Mai',['G_KeToan','G_KyThuat']],['Thành viên DL_BaoCao_M',['G_KeToan','G_KyThuat','Cả hai nhóm','Chưa có nhóm']]
  ],(role,link)=>{
    const pass=role===link||link===2;
    return netTrack([['Mai','Tài khoản'],[role?'G_KyThuat':'G_KeToan','Global'],['DL_BaoCao_M',pass?'Có đường nối':'Thiếu liên kết',pass?'hot':'lost'],['BaoCao',pass?'Modify':'Chưa được cấp']])+
      (pass?'Nhóm của Mai nằm trong nhóm tài nguyên nên Mai nhận quyền qua nhóm.':'Chưa có đường từ nhóm của Mai tới mục cấp quyền. Kiểm tra tư cách thành viên trước khi thay ACL.');
  })],
  19:['Hai GPO cùng đặt hình nền',networkModel('Hai GPO cùng đặt một thuộc tính người dùng, đều qua bộ lọc. Miền đặt ảnh Mai, OU con đặt ảnh Đào nếu có cấu hình. Không có loopback.',[
    ['Liên kết miền',['Bình thường','Enforced']],['OU con',['Kế thừa','Block Inheritance']],['Hình nền OU',['Ảnh Đào','Not Configured']]
  ],(forced,block,empty)=>{
    const inherited=forced||!block;
    const result=forced?'Mai':!empty?'Đào':inherited?'Mai':'Chưa đặt';
    return netTrack([['Miền',inherited?'Mai':'Bị chặn',inherited?'':'lost'],['OU con',empty?'Không đặt':'Đào'],['Kết quả',result,'hot']])+
      (forced?'Liên kết Enforced vẫn truyền xuống và bảo vệ thiết lập này trước xung đột ở OU con.':!empty?'OU con có đặt giá trị nên áp dụng ảnh Đào.':block?'Không còn GPO nào trong ví dụ đặt giá trị.':'Not Configured ở OU không xóa thiết lập nhận từ miền.');
  })],
  22:['Chọn cách đưa MSI tới người dùng',networkModel('Gói MSI hợp lệ nằm trên một thư mục chia sẻ. Chọn đối tượng, cách phân phối và quan sát thời điểm có thể cài.',[
    ['Đối tượng',['Máy tính','Người dùng']],['Phương thức',['Assigned','Published']],['Kho MSI',['Đọc được','Thiếu quyền đọc']]
  ],(user,publish,missing)=>{
    if(!user&&publish)return netTrack([['Máy','Computer'],['Published','Không hỗ trợ','lost']])+'GPO Software Installation chỉ hỗ trợ Published ở nhánh người dùng.';
    const when=publish?'Người dùng chọn cài':user?'Đăng nhập hoặc lần dùng đầu':'Khởi động máy';
    return netTrack([[user?'User':'Computer',publish?'Published':'Assigned'],['Thời điểm',when],['Kho cài đặt',missing?'Không đọc được':'Đủ quyền đọc',missing?'lost':'hot']])+
      (missing?`Kiểm tra quyền đọc UNC của ${user?'người dùng':'tài khoản máy'} cần truy cập gói.`:publish?'Người dùng tự chọn phần mềm đã được cung cấp.':user?'Ứng dụng có thể được quảng bá lúc đăng nhập và cài khi dùng, tùy thiết lập.':'Máy xử lý cài đặt lúc khởi động, trước phiên người dùng.');
  })],
  24:['Ghép quyền Share và NTFS',shareLab],
  27:['Tháo ổ nào thì mất dữ liệu?',networkModel('Bốn ổ, mỗi ổ 500 GB. Hai cặp mirror trong RAID 10 là A–B và C–D. Giả sử ổ hỏng trước khi kịp dựng lại, bỏ qua chi phí định dạng.',[
    ['Cấu hình',['RAID 0','RAID 5','RAID 10'],2],['Ổ hỏng',['Không có','A','A và B','A và C'],2]
  ],(type,fail)=>{
    const down=['','A','AB','AC'][fail],capacity=[2000,1500,1000][type];
    const usable=!fail||(type===1&&fail===1)||(type===2&&fail!==2);
    return netTrack([...'ABCD'].map((d,i)=>[d,down.includes(d)?'Hỏng':type===2?'Cặp '+(i<2?'1':'2'):'500 GB',down.includes(d)?'lost':'hot']))+
      `Dung lượng ban đầu <b>${capacity} GB</b>. ${usable?'Còn đọc được.':'Không bảo toàn được toàn bộ dữ liệu.'} `+
      ['Các khối chia trên mọi ổ, không có bản dư.','Mỗi dải có một khối parity, đủ để tính lại một khối thiếu.','Mỗi cặp cần ít nhất một ổ tốt. Thử đổi từ A và B sang A và C.'][type];
  })],
  28:['Từ cảnh báo đến giới hạn cứng',networkModel('TH5 yêu cầu hạn ngạch NTFS 100 MB và cảnh báo khi còn 10 MB. Dữ liệu đều thuộc Mai trên cùng volume, đĩa còn đủ trống. Có ghi trọn tệp mới được không?',[
    ['Đang dùng',[0,100,85,' MB']],['Tệp mới',[1,50,20,' MB']],['Vượt giới hạn',['Từ chối ghi thêm','Chỉ theo dõi']]
  ],(used,add,soft)=>{
    const total=used+add;
    return netBar('Đã dùng '+used+' MB',used,100)+netBar('Dự kiến '+total+' MB',total,100,total>100?'lost':'')+
      `Mức cảnh báo là 100 − 10 = 90 MB. ${total>100&&!soft?`Không thể ghi trọn tệp vì chỉ còn ${100-used} MB theo hạn ngạch.`:`Có thể ghi trọn tệp. ${total>100?'Vượt mức đã đặt nhưng chưa bật từ chối ghi.':total>=90?'Lượng dùng đạt ngưỡng cảnh báo.':'Lượng dùng dưới ngưỡng cảnh báo.'}`}`;
  })],
  31:['Lệnh nào được in trước?',networkModel('Một thiết bị đang in A tới 09 giờ 05. B vào hàng thường lúc 09 giờ 01, C vào hàng gấp lúc 09 giờ 03. Hai việc đều sẵn sàng, hàng thường có ưu tiên 50.',[
    ['Ưu tiên hàng gấp',['90','10']],['Lịch hàng gấp',['Cả ngày','Từ 10 giờ']]
  ],(low,closed)=>{
    const ahead=!low&&!closed;
    return netTrack([['A','Đang in'],[ahead?'C':'B','Lượt kế tiếp','hot'],[ahead?'B':'C',closed?'Đợi đến 10 giờ':'Chờ lượt']])+
      'A hoàn thành trước. '+(closed?'Lúc 09 giờ 05 chỉ hàng thường được phục vụ.':`Khi cả hai hàng đều hợp lệ, hàng ưu tiên ${ahead?90:50} được chọn trước.`);
  })],
  33:['Một bản sao lưu bị hỏng',networkModel('Bản đầy đủ Chủ nhật lúc 08 giờ. Mỗi ngày sau có một bản lúc 08 giờ. Sự cố lúc 11 giờ 20 thứ Tư. Không có nguồn khác. Mốc nào còn phục hồi được?',[
    ['Loại bản sau Chủ nhật',['Tăng dần','Vi sai']],['Bản lỗi',['Không có','Thứ Hai','Thứ Ba','Thứ Tư'],2]
  ],(diff,bad)=>{
    const last=!bad?3:diff?(bad===3?2:3):bad-1;
    const days=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư'];
    return netTrack(days.map((d,i)=>{
      const broken=bad&&i===bad,use=!i||i===last||(!diff&&i<last);
      return [d,broken?'Lỗi':use?'Cần dùng':'Bỏ qua',broken?'lost':use?'hot':''];
    }))+`Mốc tốt gần nhất là <b>${days[last]} 08 giờ</b>. Có thể mất ${(3-last)*24+3} giờ 20 phút thay đổi. `+
      (diff?'Mỗi bản vi sai dựa vào bản đầy đủ Chủ nhật.':'Mọi bản tăng dần từ sau Chủ nhật đến mốc phục hồi đều cần có mặt.');
  })]
});
Object.assign(networkLabs,{
  34:['Vì sao DNS vẫn trả IP cũ?',networkModel('Bộ phân giải lưu bản ghi A của fs01.lop.example là .15 lúc 09 giờ, TTL 300 giây. Lúc 09 giờ 01 máy chủ có thẩm quyền đổi thành .25. Giả sử chỉ có một lớp cache, không làm mới sớm.',[
    ['Phút sau 09 giờ',[0,10,3,' phút']],['Bộ phân giải',['Giữ cache','Chưa lưu bản ghi']]
  ],(minutes,empty)=>{
    const stored=minutes<5&&!empty;
    const origin=minutes>=1?25:15;
    return netTrack([['Máy có thẩm quyền','.'+origin],['Cache',stored?`${300-minutes*60} giây`:'Hỏi lại',stored?'hot':''],['PC01','.'+(stored?15:origin),stored&&origin!==15?'lost':'hot']])+
      (stored?'TTL vẫn còn. Resolver có thể dùng .15 mà không hỏi lại máy chủ.':'Resolver cần hỏi máy chủ và nhận bản ghi tại thời điểm truy vấn.')+' TTL bắt đầu khi lưu kết quả, không bắt đầu lại chỉ vì bản gốc đổi.';
  })],
  36:['Đồng hồ thuê địa chỉ DHCP',networkModel('PC01 đã nhận ACK lúc 08 giờ với lease 8 giờ. Dùng mốc T1 và T2 danh nghĩa mặc định. Từ đó chưa nhận được phản hồi gia hạn.',[
    ['Giờ trong ngày',[8,16,12,'h']]
  ],h=>{
    const pos=h<12?0:h<15?1:h<16?2:3;
    return netBar('Đã qua '+(h-8)+' / 8 giờ',h-8,8)+netTrack(['08h · ACK','12h · T1','15h · T2','16h · Hết'].map((name,i)=>[name,['Đang thuê','Gia hạn','Tìm lại','Dừng dùng'][i],pos===i?pos===3?'lost':'hot':'']))+
      ['Máy tiếp tục dùng cấu hình đã nhận.','Đến 50% thời hạn. Máy thường gửi DHCPREQUEST trực tiếp cho máy chủ đã cấp.','Đến 87,5% thời hạn. Máy phát quảng bá để tìm máy chủ có thể gia hạn.','Hết lease, máy phải ngừng dùng địa chỉ này và tìm cấu hình hợp lệ.'][pos]+' Nếu nhận ACK mới, thời hạn và các mốc được tính lại.';
  })],
  37:['Đếm IP còn cấp được qua relay',networkModel('LAN 30 dùng dải .100 đến .150, tính cả hai đầu. Có 4 địa chỉ dành riêng. Các nhóm loại trừ, dành riêng và đang thuê không trùng nhau. DHCP nằm ở LAN khác.',[
    ['Loại trừ',[0,15,10]],['Máy thường đã thuê',[0,32,29]],['Relay',['Hoạt động','Chưa có']]
  ],(omit,used,missing)=>{
    const free=51-omit-4-used;
    return netTrack([['Tổng','51 IP'],['Loại trừ',omit],['Dành riêng',4],['Đã thuê',used],['Còn lại',free,free?'hot':'lost']])+
      `150 − 100 + 1 − ${omit} − 4 − ${used} = ${free} IP có thể cấp cho máy thường. `+
      (missing?'Thiếu relay nên DHCPDISCOVER của máy mới không tới máy chủ ở LAN khác.':free?'Relay chuyển yêu cầu kèm địa chỉ phía LAN 30. Máy chủ còn IP trong scope tương ứng.':'Relay chuyển được yêu cầu nhưng dải động đã hết.');
  })],
  39:['Từ thao tác tệp đến sự kiện',networkModel('Trên FS01, Mai thử ghi Quy.xlsx. Giả sử nhật ký Security hoạt động và đủ chỗ. Khi nào có cơ sở mong đợi sự kiện kiểm toán hệ thống tệp?',[
    ['Kết quả ghi',['Thành công','Bị từ chối']],['Chính sách hiệu lực',['Success','Failure','Cả hai','Tắt'],1],['SACL của tệp',['Khớp cả hai kết quả','Chỉ theo dõi đọc','Không theo dõi Mai']]
  ],(event,policy,sacl)=>{
    const passes=policy===2||policy===event;
    return netTrack([['Thao tác',event?'Ghi thất bại':'Ghi thành công'],['Audit File System',passes?'Khớp':'Không khớp',passes?'hot':'lost'],['SACL',sacl?'Không khớp':'Khớp',sacl?'lost':'hot']])+
      (passes&&!sacl?'Tìm trong Security của FS01 theo giờ, đường dẫn, danh tính và quyền yêu cầu.':'Thiếu ít nhất một điều kiện ghi nhận. Không thấy sự kiện chưa cho biết Mai có thử ghi hay chưa.')+' DACL quyết định quyền, SACL xác định trường hợp cần ghi nhận.';
  })],
  40:['Đỉnh tải biến mất ở đâu?',networkModel('Độ trễ thật ở giây 0 đến 8 là 3, 4, 4, 5, 84, 4, 3, 4, 4 ms. Thay đổi chu kỳ đọc từ giây 0. Đường mảnh là dữ liệu gốc, chấm đậm là mẫu được giữ.',[
    ['Chu kỳ',[1,5,3,' giây']]
  ],interval=>{
    const values=[3,4,4,5,84,4,3,4,4];
    const samples=values.filter((v,i)=>i%interval===0);
    const point=(v,i)=>[22+40*i,110-v];
    return `<svg class="net-chart" viewBox="0 0 364 142" role="img" aria-label="Độ trễ ở các mẫu đã chọn là ${samples.join(', ')} mili giây">
      <path d="M22 10V110H347" fill="none" stroke="currentColor" opacity=".5"/>
      <polyline points="${values.map(point).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.5"/>
      ${values.map((v,i)=>`<text x="${point(v,i)[0]}" y="130">${i}s</text>`).join('')}
      ${samples.map((v,i)=>`<circle cx="${point(v,i*interval)[0]}" cy="${110-v}" r="4.5"/>`).join('')}<text x="182" y="15">84 ms</text></svg>
      Giữ ${samples.length} mẫu. Trung bình ${(samples.reduce((a,b)=>a+b,0)/samples.length).toLocaleString('vi-VN',{maximumFractionDigits:2})} ms, cao nhất <b>${Math.max(...samples)} ms</b>. ${samples.includes(84)?'Bắt được đỉnh ở giây thứ 4.':'Bỏ lỡ giây thứ 4. Số đo thấp có thể do thời điểm lấy mẫu.'}`;
  })],
  44:['Đọc tệp qua hai lớp quyền Linux',networkModel('Mai sở hữu cả thư mục và tệp, nhóm finance. Thư mục có mode 750, tệp có mode 640. Các thư mục phía trên cho đi qua, bỏ qua ACL mở rộng và đặc quyền quản trị.',[
    ['Người dùng',['Mai · chủ','An · thuộc nhóm','Bình · người khác'],1],['Thao tác',['Đọc tệp','Sửa nội dung','Tạo tệp mới','Liệt kê tên']]
  ],(person,action)=>{
    const dir=[7,5,0][person],file=[6,4,0][person];
    const needed=[1,1,3,4][action];
    const directory=(dir&needed)===needed;
    const contents=action>=2||Boolean(file&(action?2:4));
    const rwx=m=>(m&4?'r':'–')+(m&2?'w':'–')+(m&1?'x':'–');
    return netTrack([['Lớp quyền',['Chủ','Nhóm','Khác'][person]],['Thư mục',rwx(dir),directory?'hot':'lost'],['Tệp',action>=2?'Không xét':rwx(file),action>=2?'':contents?'hot':'lost']])+
      `<b>${directory&&contents?'Được phép.':'Bị từ chối.'}</b> `+['Cần x để đi qua thư mục và r trên tệp.','Cần x trên thư mục và w trên tệp khi sửa tại chỗ.','Tạo mục mới cần w và x trên thư mục.','Chỉ đọc danh sách tên cần r trên thư mục. Tra cứu thuộc tính từng tên còn cần x.'][action];
  })]
});
