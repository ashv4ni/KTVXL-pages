'use strict';
// Lesson numbers also link the print index and the interactive chronology.
const historyCongresses=[
  [12,'I','3/1935','Ma Cao','Lê Hồng Phong','Khôi phục tổ chức, mở rộng ảnh hưởng trong quần chúng.'],
  [24,'II','2/1951','Chiêm Hóa, Tuyên Quang','Trường Chinh','Ra hoạt động công khai với tên Đảng Lao động Việt Nam.'],
  [30,'III','9/1960','Hà Nội','Lê Duẩn (Bí thư thứ nhất)','Hai nhiệm vụ chiến lược ở hai miền cùng hướng tới thống nhất.'],
  [38,'IV','12/1976','Hà Nội','Lê Duẩn','Đường lối xây dựng chủ nghĩa xã hội trên cả nước. Đổi tên Đảng thành Đảng Cộng sản Việt Nam.'],
  [40,'V','3/1982','Hà Nội','Lê Duẩn','Làm rõ chặng đường đầu tiên, coi nông nghiệp là mặt trận hàng đầu.'],
  [42,'VI','12/1986','Hà Nội','Nguyễn Văn Linh','Đổi mới toàn diện. Ưu tiên ba chương trình kinh tế lớn.'],
  [44,'VII','6/1991','Hà Nội','Đỗ Mười','Thông qua Cương lĩnh năm 1991 và chiến lược đến năm 2000.'],
  [46,'VIII','6–7/1996','Hà Nội','Đỗ Mười','Chuyển sang thời kỳ đẩy mạnh công nghiệp hóa, hiện đại hóa.'],
  [47,'IX','4/2001','Hà Nội','Nông Đức Mạnh','Xác định mô hình kinh tế tổng quát trong thời kỳ quá độ.'],
  [48,'X','4/2006','Hà Nội','Nông Đức Mạnh','Tổng kết 20 năm Đổi mới và đẩy mạnh hội nhập kinh tế quốc tế.'],
  [49,'XI','1/2011','Hà Nội','Nguyễn Phú Trọng','Bổ sung, phát triển Cương lĩnh. Chiến lược 2011–2020 có ba đột phá.'],
  [51,'XII','1/2016','Hà Nội','Nguyễn Phú Trọng','Sáu nhiệm vụ trọng tâm. Chú trọng xây dựng, chỉnh đốn Đảng.'],
  [54,'XIII','25/1–1/2/2021','Hà Nội','Nguyễn Phú Trọng','Đặt các mục tiêu phát triển cho năm 2025, 2030 và 2045.']
];
function congressEvent(i){
  const [n,k,t,,,why]=historyCongresses[i-1];
  return [n,t,'Đại hội '+k,why];
}
const historyMilestones=[
  [4,'1858','Pháp tiến công Đà Nẵng','Mở đầu quá trình xâm lược. Chế độ thuộc địa được xác lập qua nhiều bước.'],
  [5,'1885','Phong trào Cần Vương','Lời kêu gọi giúp vua cho thấy một cách tập hợp lực lượng cuối thế kỷ XIX.'],
  [6,'5/6/1911','Rời cảng Nhà Rồng','Nguyễn Tất Thành bắt đầu hành trình tìm đường cứu nước. Lựa chọn chính trị hình thành qua nhiều năm.'],
  [3,'1917','Cách mạng Tháng Mười Nga','Thêm một mô hình cách mạng để các phong trào giải phóng dân tộc tham khảo.'],
  [6,'1919','Yêu sách của nhân dân An Nam','Yêu cầu về quyền tự do và bình đẳng được đưa đến Hội nghị Versailles.'],
  [6,'12/1920','Đại hội Tours','Từ tiếp cận luận cương về vấn đề dân tộc và thuộc địa đến lựa chọn tổ chức chính trị.'],
  [7,'6/1925','Hội Việt Nam Cách mạng Thanh niên','Đào tạo người hoạt động và truyền bá lý luận qua báo chí được kết hợp trong một tổ chức.'],
  [7,'1927','Đường Kách mệnh','Những bài giảng ở Quảng Châu trở thành tài liệu huấn luyện.'],
  [8,'1929','Ba tổ chức cộng sản','Phong trào phát triển nhưng phân tán, đặt ra yêu cầu thống nhất tổ chức.'],
  [8,'3/2/1930','Ngày thành lập Đảng','Ngày kỷ niệm được chọn cho quá trình hợp nhất tại Hương Cảng. Hội nghị thông qua Cương lĩnh đầu tiên.'],
  [10,'9/1930','Phong trào ở Nghệ Tĩnh','Ở một số địa phương, tổ chức quần chúng đảm nhiệm công việc của chính quyền.'],
  [11,'10/1930','Luận cương chính trị','Đọc cùng Cương lĩnh đầu năm để nhận ra khác biệt về trọng tâm và lực lượng.'],
  [12,'1934','Ban Chỉ huy ở ngoài','Khôi phục liên lạc và chuẩn bị đại hội sau tổn thất đầu thập niên.'],
  congressEvent(1),
  [13,'7/1936','Chủ trương vận động dân chủ','Mục tiêu trước mắt về dân sinh, dân chủ mở rộng khả năng hoạt động công khai.'],
  [14,'11/1939','Trung ương 6','Chiến tranh thế giới thay đổi hoàn cảnh. Hội nghị tại Bà Điểm mở đầu chuyển hướng.'],
  [14,'11/1940','Trung ương 7','Nhật đã vào Đông Dương. Hội nghị tại Đình Bảng tiếp tục chuyển hướng.'],
  [15,'5/1941','Trung ương 8','Hội nghị tại Pác Bó hoàn chỉnh chuyển hướng giải phóng dân tộc. Việt Minh ra đời.'],
  [16,'1943','Đề cương về văn hóa Việt Nam','Dân tộc hóa, đại chúng hóa và khoa học hóa định hướng hoạt động văn hóa.'],
  [17,'9/3/1945','Nhật đảo chính Pháp','Bộ máy cai trị của Pháp bị lật đổ. Cần đánh giá lại tình thế và nhiệm vụ trước mắt.'],
  [17,'12/3/1945','Chỉ thị về tình hình Nhật – Pháp','Phát động cao trào kháng Nhật cứu nước. Phân biệt với quyết định tổng khởi nghĩa tháng Tám.'],
  [18,'14–15/8/1945','Hội nghị toàn quốc của Đảng','Quyết định tổng khởi nghĩa tại Tân Trào. Quân lệnh số 1 đã được phát đi đêm 13/8.'],
  [18,'16–17/8/1945','Quốc dân Đại hội','Đại biểu tại Tân Trào tán thành chủ trương, bầu Ủy ban Dân tộc giải phóng Việt Nam.'],
  [18,'19–25/8/1945','Hà Nội, Huế, Sài Gòn','Ba mốc ở ba đô thị cho thấy quá trình giành chính quyền diễn ra trong nhiều ngày.'],
  [19,'2/9/1945','Tuyên ngôn Độc lập','Tại Hà Nội, Hồ Chí Minh tuyên bố sự ra đời của nước Việt Nam Dân chủ Cộng hòa.'],
  [20,'23/9/1945','Nam Bộ kháng chiến','Cùng lúc xây dựng nhà nước mới và đối phó với chiến tranh trở lại ở Nam Bộ.'],
  [20,'6/1/1946','Tổng tuyển cử','Cử tri bầu Quốc hội khóa I. Đây là bước xây dựng cơ quan đại diện của nhà nước mới.'],
  [21,'6/3/1946','Hiệp định Sơ bộ','Thỏa thuận với Pháp tạo điều kiện để quân Trung Hoa Dân quốc rút về nước.'],
  [21,'14/9/1946','Tạm ước Việt – Pháp','Kéo dài thời gian hòa hoãn sau khi đàm phán ở Fontainebleau chưa đạt giải pháp cuối cùng.'],
  [20,'9/11/1946','Hiến pháp đầu tiên','Quốc hội thông qua Hiến pháp. Phân biệt lập hiến với việc bầu cơ quan đại diện.'],
  [22,'19/12/1946','Toàn quốc kháng chiến','Xung đột mở rộng ra cả nước sau thời gian hòa hoãn.'],
  [23,'1947','Việt Bắc','Cơ quan lãnh đạo và căn cứ kháng chiến được giữ vững.'],
  [23,'1950','Biên giới','Quan hệ với bên ngoài được mở rộng trong bối cảnh nhiều nước công nhận Việt Nam Dân chủ Cộng hòa.'],
  congressEvent(2),
  [26,'7/5/1954','Điện Biên Phủ','Kết quả trên chiến trường tác động đến vị thế tại hội nghị quốc tế.'],
  [26,'7/1954','Genève','Các văn bản về Đông Dương xác định giới tuyến quân sự tạm thời ở Việt Nam. Vấn đề thống nhất còn tiếp tục.'],
  [29,'1/1959','Trung ương 15, đợt một','Chủ trương mới về con đường cách mạng miền Nam trong bối cảnh đàn áp gia tăng.'],
  [29,'17/1/1960','Đồng khởi ở Bến Tre','Phong trào phát triển ở nhiều địa phương. Phân biệt mốc tiêu biểu với nguồn gốc cả quá trình.'],
  congressEvent(3),
  [31,'1961–1965','Kế hoạch 5 năm lần thứ nhất','Miền Bắc đẩy mạnh xây dựng kinh tế trong khi tình hình miền Nam biến đổi.'],
  [32,'3 và 12/1965','Trung ương 11 và 12','Sự tham chiến trực tiếp của quân Mỹ làm thay đổi quy mô chiến tranh.'],
  [32,'1968','Mậu Thân','Bước ngoặt về chính trị, ngoại giao đi kèm tổn thất. Đàm phán tại Paris bắt đầu trong năm.'],
  [34,'27/1/1973','Hiệp định Paris','Cam kết rút quân Mỹ và đồng minh. Tình hình ở miền Nam chưa được giải quyết hoàn toàn.'],
  [35,'30/4/1975','Chiến tranh kết thúc','Mở ra quá trình thống nhất đất nước về mặt nhà nước.'],
  [37,'25/4/1976','Bầu Quốc hội chung','Cử tri hai miền bầu Quốc hội khóa VI sau hiệp thương.'],
  [37,'2/7/1976','Quyết định về tên nước','Quốc hội quyết định tên nước Cộng hòa xã hội chủ nghĩa Việt Nam.'],
  congressEvent(4),
  [41,'8/1979','Trung ương 6 khóa IV','Bước tháo gỡ những ràng buộc đối với sản xuất.'],
  [43,'1/1981','Chỉ thị 100','Khoán sản phẩm tới nhóm và người lao động trong hợp tác xã nông nghiệp.'],
  congressEvent(5),
  [41,'6/1985','Trung ương 8 khóa V','Chủ trương cải cách giá, lương, tiền. Phân tích riêng mục đích và hệ quả khi thực hiện.'],
  [41,'8/1986','Kết luận của Bộ Chính trị','Xem lại cơ cấu sản xuất, cải tạo và cơ chế quản lý trước Đại hội VI.'],
  congressEvent(6),
  [43,'4/1988','Nghị quyết 10 khóa VI','Mở rộng quyền tự chủ của hộ trong sản xuất nông nghiệp.'],
  congressEvent(7),
  [45,'7/1995','Hai mốc đối ngoại','Bình thường hóa quan hệ với Mỹ và gia nhập ASEAN là hai sự kiện khác nhau.'],
  congressEvent(8),congressEvent(9),congressEvent(10),
  [48,'11/1/2007','Thành viên WTO','Tư cách thành viên có hiệu lực sau nhiều năm đàm phán.'],
  congressEvent(11),congressEvent(12),
  [52,'6/2017','Nghị quyết 10 khóa XII','Chủ đề kinh tế tư nhân, khác Nghị quyết 10 năm 1988 về nông nghiệp.'],
  congressEvent(13)
];
const historyCases=[
  [9,11,15],[13,14,15,17,18],[20,24,26,30,34,35,37],[41,42,44,47,48,49],
  [3,4,5,6,7,8],[8,9,11],[10,12,13,14,15,16,17,18],[15,17,18,19],
  [20,21,22,23,24,25,26],[23,25,26,27],[29,30,31,32,33,34,35],[30,32,34,36],[28,31,33],
  [37,38,39,40,41],[41,42,43],[44,49],[45,46,47,48,49,50],[43,45,48,51,52,53,54,55,56]
];
function historyRelated(l){
  const links=historyCases.map((numbers,i)=>numbers.includes(l.number)?`<a href="#lsd/tuhoc/${i+1}">${esc(practicum.lsd[i][0])} ${icon('arrow-right')}</a>`:'').join('');
  return `<div class="net-rel"><b>Thử viết một đoạn</b>${links||`<a href="#lsd/56">Lập luận từ chứng cứ ${icon('arrow-right')}</a>`}</div>`;
}
const historyTerms=[
  [2,'Đường lối','Hệ thống quan điểm, mục tiêu và phương hướng lớn cho một thời kỳ. Để phân tích, giải thích vấn đề mà đường lối ấy cần giải quyết.'],
  [9,'Cương lĩnh','Văn kiện nêu mục tiêu cơ bản, lực lượng và con đường phát triển. Có thể bao gồm nhiều văn bản như trường hợp đầu năm 1930.'],
  [52,'Nghị quyết','Ghi nhận điều cơ quan có thẩm quyền đã thảo luận và quyết định. Gắn số văn bản với ngày ban hành và cơ quan ban hành.'],
  [17,'Chỉ thị','Văn bản chỉ đạo thực hiện công việc. Ví dụ chỉ thị ngày 12/3/1945 cụ thể hóa cách ứng phó với tình hình sau ngày 9/3.'],
  [2,'Đại hội và khóa','Đại hội toàn quốc bầu Ban Chấp hành Trung ương cho một nhiệm kỳ. Các hội nghị của ban này được đánh số trong từng khóa.'],
  [13,'Chiến lược','Mục tiêu và phương hướng cơ bản, có tính dài hạn. Nhiệm vụ trước mắt có thể thay đổi theo điều kiện từng giai đoạn.'],
  [21,'Sách lược','Cách giải quyết một tình thế cụ thể để phục vụ mục tiêu chiến lược. Ví dụ thay đổi đối tượng hòa hoãn năm 1946.'],
  [4,'Thuộc địa, nửa phong kiến','Cách giáo trình mô tả xã hội vừa chịu sự thống trị của thực dân vừa duy trì nhiều quan hệ địa chủ và nông dân cũ.'],
  [4,'Mâu thuẫn chủ yếu','Trong nhiều xung đột lợi ích cùng tồn tại, mâu thuẫn nổi bật chi phối việc lựa chọn nhiệm vụ trong hoàn cảnh xác định.'],
  [9,'Thổ địa','Trong văn kiện thời kỳ đầu, chỉ vấn đề ruộng đất, việc chiếm hữu ruộng và quan hệ giữa các nhóm ở nông thôn.'],
  [15,'Mặt trận','Hình thức liên kết các tổ chức, tầng lớp và cá nhân cùng hướng đến mục tiêu chung. Một mặt trận có thể rộng hơn thành phần một đảng.'],
  [19,'Thời cơ','Khoảng thời gian thuận lợi để hành động. Phải xét cả hoàn cảnh bên ngoài và khả năng đã chuẩn bị của các chủ thể bên trong.'],
  [20,'Kiến quốc','Xây dựng đất nước, từ tổ chức bộ máy nhà nước đến phát triển sản xuất, giáo dục và chăm lo đời sống.'],
  [20,'Tổng tuyển cử','Cuộc bầu cử trên phạm vi cả nước. So sánh năm 1946 bầu Quốc hội đầu tiên và năm 1976 bầu Quốc hội chung sau chiến tranh.'],
  [26,'Giới tuyến tạm thời','Đường phân chia khu vực tập kết quân sự theo thỏa thuận. Trường hợp Genève 1954 không xác lập biên giới quốc gia mới.'],
  [30,'Cách mạng dân tộc dân chủ nhân dân','Theo giáo trình, gắn nhiệm vụ giành độc lập với xây dựng chế độ dân chủ nhân dân. Trọng tâm của từng nhiệm vụ thay đổi theo giai đoạn.'],
  [41,'Bao cấp','Nhà nước phân bổ nhiều nguồn lực, bù chênh lệch qua giá hoặc cấp phát. Khi lỗ thường được bù, đơn vị sản xuất ít chịu ràng buộc về chi phí.'],
  [43,'Khoán sản phẩm','Giao mức kết quả cần đạt và gắn một phần lợi ích với kết quả sản xuất. Chú ý ai nhận khoán, ai quyết định và ai hưởng phần vượt.'],
  [49,'Lực lượng sản xuất','Người lao động với kinh nghiệm, tri thức cùng tư liệu sản xuất họ sử dụng. Thay đổi công nghệ có thể làm thay đổi năng suất.'],
  [49,'Quan hệ sản xuất','Quan hệ giữa người với người trong sở hữu, tổ chức quản lý và phân phối. Đổi cách khoán có thể thay động lực dù công cụ vẫn như cũ.'],
  [44,'Thời kỳ quá độ','Giai đoạn chuyển tiếp trong cách phân kỳ của giáo trình. Cần phân biệt những hình thức tồn tại trong chuyển tiếp với mô hình xã hội hướng tới.'],
  [46,'Công nghiệp hóa, hiện đại hóa','Chuyển đổi hoạt động sản xuất và quản lý theo hướng dùng công nghệ, kỹ năng và phương pháp tổ chức tiên tiến, kể cả trong nông nghiệp.'],
  [50,'Thể chế','Các quy tắc và cơ chế thực thi chi phối cách một lĩnh vực vận hành. Thủ tục mở doanh nghiệp là một ví dụ cụ thể.'],
  [48,'Hội nhập quốc tế','Quá trình tham gia và thực hiện các cam kết, quy tắc chung với bên ngoài trên nhiều lĩnh vực. Hội nhập kinh tế là một bộ phận.']
];
function historyReference(print=false){
  const groups=[
    ['Tra cứu · '+historyTerms.length+' thuật ngữ',historyTerms.map(([n,k,t])=>[n,k,'',t]),'Giải nghĩa theo cách dùng trong học phần. Chọn số bài để xem ví dụ trong bối cảnh lịch sử.'],
    ['Các kỳ đại hội I–XIII',historyCongresses.map(([n,k,t,place,name,why])=>[n,'Đại hội '+k,t+' · '+place,name+'. '+why]),'Tên người giữ chức Tổng Bí thư khi bắt đầu khóa, riêng khóa III là Bí thư thứ nhất.'],
    ['Niên biểu · '+historyMilestones.length+' mốc',historyMilestones,'Đọc từ trái sang phải. Thử che lời giải thích rồi nêu điều thay đổi sau mỗi sự kiện.']
  ];
  return groups.map(([title,items,intro])=>`<details class="net-glossary ls-index" ${print?'open':''}><summary>${title}</summary>
    <p>${intro}</p><dl>${items.map(([n,date,label,why])=>`<div><dt>${date}</dt><dd>${label?'<b>'+label+'</b> · ':''}${why} <a href="#lsd/${n}">Bài ${pad(n)}</a></dd></div>`).join('')}</dl></details>`).join('');
}
function historyMap(c){
  const next=c.lessons.find(l=>!progress[l.key]);
  const goals=[
    'Tách sự kiện, văn kiện và nhận định. Chỉ rõ chủ thể đưa ra mỗi quyết định.',
    'Tìm lý do thay đổi nhiệm vụ trước mắt qua các năm 1930, 1936, 1939 và 1941. Dùng tháng Tám 1945 để giải thích quan hệ giữa chuẩn bị và thời cơ.',
    'Vẽ song song tiến trình trong nước và ngoại giao. Từ năm 1954, thêm hai dòng cho miền Bắc và miền Nam.',
    'Theo một hộ nông dân qua hai lần thay đổi cơ chế khoán. Từ ví dụ đó, giải thích quá trình tìm đường Đổi mới và đánh giá kết quả.',
    'Tự chọn hai thời kỳ, dùng chứng cứ từ mỗi thời kỳ để giải thích một bài học chung.'
  ];
  return `<div class="width net-map"><header>
    <div class="eyebrow">3 chương · ${c.lessons.length} bài học · ${Object.keys(historyLabs).length} hoạt động</div>
    <h2>Vì sao đường lối thay đổi?</h2><p>${esc(c.guide)}</p>
    <div class="actions"><a class="solid" href="#lsd/${next?.number||'tuhoc'}">${next?`Học bài ${pad(next.number)}`:'Làm bài tổng hợp'} ${icon('arrow-right')}</a>
    <a href="index.html?mon=lsd">Luyện ${allQuiz(c).length} câu</a><a href="hoc/lsd.pdf" download>Tải sách tự học ${icon('arrow-down')}</a></div></header>
    <section class="ls-chronicle" aria-label="Duyệt niên biểu">
      <div class="ls-nav"><label for="ls-event">Dòng thời gian</label><select id="ls-event">${historyMilestones.map(([,time,title],i)=>`<option value="${i}">${time} · ${title}</option>`).join('')}</select>
      <button type="button" aria-label="Mốc trước">${icon('arrow-left')}</button><button type="button" aria-label="Mốc sau">${icon('arrow-right')}</button></div>
      <div class="ls-cursor"></div><div class="ls-caption" aria-live="polite"></div>
    </section>
    <nav class="ls-shortcuts" aria-label="Hoạt động chọn lọc">${[[11,'Hai văn kiện 1930'],[18,'Tháng Tám ở ba đô thị'],[30,'Hai miền 1954–1975'],[43,'Hộ nông dân và khoán']].map(([n,t])=>`<a href="#lsd/${n}/minhhoa">${t} ${icon('arrow-up-right')}</a>`).join('')}</nav>
    ${historyReference()}
    <details><summary>${practicum.lsd.length} bài tự luận có thang điểm</summary><div class="net-series"><ol>${practicum.lsd.map(([title],i)=>`<li><a href="#lsd/tuhoc/${i+1}">${esc(title)}</a></li>`).join('')}</ol></div></details>
    <div class="net-paths"><p><b>Học từ đầu</b>Học <a href="#lsd/1">cách đọc chứng cứ</a> trước khi học thuộc ngày tháng. Cuối mỗi phần, tự kể lại một bước chuyển rồi chọn bài tự luận để kiểm tra.</p>
    <p><b>Ôn trước khi thi</b>Thử <a href="#lsd/56/minhhoa">xếp lại sự kiện</a>, <a href="#lsd/54/minhhoa">so hai đại hội</a> rồi làm <a href="#lsd/kiemtra">đề riêng 10 câu</a>. Phạm vi đến Đại hội XIII theo bài giảng.</p></div>
    ${chapterRoadmap(c,goals,historyLabs)}${sources(c)}</div>`;
}
function mountHistoryTimeline(){
  const select=$('#ls-event');
  const [back,next]=document.querySelectorAll('.ls-nav button');
  const ticks=historyMilestones.map(([,time,event],i)=>`<button type="button" data-index="${i}" aria-label="${time} · ${event}">${time}</button>`).join('');
  const rail=$('.ls-cursor');
  rail.innerHTML=ticks;
  function show(i){
    select.selectedIndex=i;
    const [n,time,event,why]=historyMilestones[i];
    back.disabled=i===0;
    next.disabled=i===historyMilestones.length-1;
    [...rail.children].forEach((el,j)=>{
      el.hidden=Math.abs(i-j)>2;
      el.classList.toggle('ls-distant',Math.abs(i-j)>1);
      el.setAttribute('aria-pressed',String(j===i));
    });
    $('.ls-caption').innerHTML=`<div><span class="eyebrow">Mốc ${pad(i+1)} / ${historyMilestones.length}</span><strong>${time}</strong></div><div><h3>${event}</h3><p>${why}</p><a href="#lsd/${n}">Đọc bài ${pad(n)} ${icon('arrow-right')}</a></div>`;
  }
  back.onclick=()=>show(select.selectedIndex-1);
  next.onclick=()=>show(select.selectedIndex+1);
  select.onchange=()=>show(select.selectedIndex);
  rail.onclick=e=>{if(e.target.matches('button'))show(+e.target.dataset.index);};
  show(historyMilestones.findIndex(([,time])=>time==='3/2/1930'));
}
// The cards are deliberately shown out of sequence. A mistake leaves the current attempt intact.
function historyOrder(...lessons){
  const cards=historyMilestones.filter(([n])=>lessons.includes(n));
  return (area,out)=>{
    let count=0;
    const order=cards.map((_,i)=>i);
    area.innerHTML='<p>Chọn lần lượt từ sớm đến muộn. Sau mỗi lần chọn, giải thích vì sao mốc ấy quan trọng.</p><div class="ls-sort"></div><button type="button" class="ls-reset">Xếp lại</button>';
    const list=area.querySelector('.ls-sort');
    function restart(){
      count=0;
      for(let i=order.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [order[i],order[j]]=[order[j],order[i]];
      }
      if(order[0]===0)order.reverse();
      list.innerHTML=order.map(i=>`<button type="button" data-rank="${i}">${cards[i][2]}</button>`).join('');
      out.textContent=`Tìm sự kiện diễn ra đầu tiên trong ${cards.length} mốc.`;
    }
    list.onclick=e=>{
      if(!e.target.matches('button'))return;
      const i=+e.target.dataset.rank;
      const [,time,label,why]=cards[i];
      if(i!==count){
        out.textContent=`${label} diễn ra vào ${time}. Vẫn còn mốc sớm hơn. Hãy thử lại.`;
        return;
      }
      e.target.disabled=true;
      e.target.textContent=`${++count}. ${label} · ${time}`;
      out.innerHTML=`<b>${count===cards.length?'Hoàn thành':count+' / '+cards.length} · ${time}</b> ${why}
        <span class="ls-line">${cards.slice(0,count).map(([n,t,name])=>`<a href="#lsd/${n}">${t} · ${name}</a>`).join('')}</span>`;
    };
    area.querySelector('.ls-reset').onclick=restart;
    restart();
  };
}
// Points show relative positions, with offset labels for nearby cities.
const historySites={
  15:[
    ['11/1939','Bà Điểm',112,238,0,'Trung ương 6 mở đầu chuyển hướng khi chiến tranh thế giới đã bùng nổ.'],
    ['11/1940','Đình Bảng',90,60,0,'Trung ương 7 tiếp tục chuyển hướng sau khi Nhật vào Đông Dương.'],
    ['5/1941','Pác Bó',92,24,0,'Trung ương 8 hoàn chỉnh chuyển hướng, giải quyết vấn đề dân tộc trong khuôn khổ từng nước.']
  ],
  18:[
    ['14–17/8','Tân Trào',78,35,-9,'Hai cuộc họp kế tiếp nhau. Hội nghị toàn quốc của Đảng quyết định tổng khởi nghĩa, Quốc dân Đại hội tán thành.'],
    ['19/8','Hà Nội',86,60,4,'Giành chính quyền ở trung tâm chính trị phía Bắc. Mốc này thường được dùng để kỷ niệm Cách mạng Tháng Tám.'],
    ['23/8','Huế',125,139,0,'Giành chính quyền tại kinh đô. Phân biệt với lễ thoái vị của Bảo Đại vào ngày 30/8.'],
    ['25/8','Sài Gòn',110,240,0,'Giành chính quyền ở đô thị lớn của Nam Bộ. Các đô thị có thời điểm riêng trong cùng đợt tổng khởi nghĩa.']
  ],
  35:[
    ['10/3','Buôn Ma Thuột',132,205,0,'Mốc tiêu biểu của giai đoạn Tây Nguyên. Các địa danh sau đó nằm ở những vùng khác nhau.'],
    ['26/3','Huế',125,139,-13,'Huế thuộc giai đoạn thứ hai trong ba chiến dịch lớn nêu ở bài học.'],
    ['29/3','Đà Nẵng',138,148,12,'Ba ngày sau Huế. Hai mốc thuộc cùng chiến dịch Huế – Đà Nẵng.'],
    ['30/4','Sài Gòn',110,240,0,'Chiến dịch Hồ Chí Minh kết thúc. Để thấy bước tiếp theo về mặt nhà nước, đọc bài 37.']
  ]
};
function historyPlaces(n,selected=-1){
  const points=historySites[n];
  const cols=[40,80,120,160,200,240,280];
  return `<svg class="ls-sites" role="img" viewBox="0 0 320 272" aria-label="Sơ đồ vị trí tương đối, phía bắc ở trên. ${points.map(p=>p[0]+' '+p[1]).join(', ')}">
    <path d="${cols.map(x=>`M${x} 0v272 M0 ${x}h320`).join(' ')}" stroke="currentColor" opacity=".09"/>
    <path d="M294 43V17l-5 9m5-9 5 9" stroke="currentColor" fill="none"/><text x="282" y="58" font-size="11">Bắc</text>
    ${points.map(([t,name,x,y,dy],i)=>`<g class="${i===selected?'ls-chosen':''}">
      <path d="M${x} ${y}l15 ${dy}H158" stroke="currentColor" fill="none" opacity=".5"/>
      <circle cx="${x}" cy="${y}" r="${selected===i?10:5}"/>
      <text x="165" y="${y+dy+4}">${name}</text><text text-anchor="end" x="${x-16}" y="${y+4}">${t}</text></g>`).join('')}</svg>`;
}
function historyPlacesLab(n){
  return (area,out)=>{
    area.innerHTML='<p>Chọn ngày để tìm địa điểm. Các điểm biểu thị vị trí tương đối, không theo tỷ lệ bản đồ.</p>';
    selectButtons(area,historySites[n].map(row=>row[0]),i=>{
      const [date,name,,,,why]=historySites[n][i];
      out.innerHTML=`<span class="ls-atlas">${historyPlaces(n,i)}<span><b>${date} · ${name}</b>${why}</span></span>`;
    });
  };
}
const historyPairs={
  1:['Văn kiện','Kết quả thực tế',[
    ['Bầu cử','Chủ trương tổ chức tổng tuyển cử.','Cử tri đi bầu ngày 6/1/1946.','Tìm thêm số cử tri để đánh giá mức tham gia.'],
    ['Giáo dục','Nhiệm vụ chống nạn mù chữ.','Lớp Bình dân học vụ mở ở nhiều nơi.','Số lớp và số người biết đọc là hai chỉ báo khác nhau.']]],
  5:['Cần Vương','Đông Du',[
    ['Chủ thể','Văn thân, sĩ phu hưởng ứng chiếu Cần Vương.','Phan Bội Châu và Duy Tân Hội.','Cùng quan tâm đến độc lập, khác con đường và bối cảnh.'],
    ['Cách tập hợp','Lấy danh nghĩa giúp vua cứu nước.','Đưa thanh niên sang Nhật học, trông cậy vào sự hỗ trợ từ bên ngoài.','Cần phân biệt Đông Du với chủ trương cải cách của Phan Châu Trinh.']]],
  11:['Cương lĩnh đầu năm','Luận cương tháng 10',[
    ['Bối cảnh','Hội nghị hợp nhất. Nguyễn Ái Quốc soạn thảo.','Hội nghị Trung ương lần thứ nhất. Trần Phú khởi thảo.','Cùng năm 1930, khác hội nghị và người soạn.'],
    ['Nhiệm vụ','Nổi bật yêu cầu độc lập dân tộc.','Nhấn mạnh đấu tranh giai cấp và vấn đề ruộng đất.','Cả hai đều đề cập chống đế quốc và phong kiến. So sánh thứ tự ưu tiên.'],
    ['Lực lượng','Nền tảng công nông, có chủ trương tranh thủ các tầng lớp khác.','Nhấn mạnh công nhân và nông dân, đánh giá hạn chế khả năng của các lực lượng khác.','Theo giáo trình, cách đánh giá này ảnh hưởng khả năng mở rộng khối đoàn kết dân tộc.']]],
  13:['1936–1939','1939–1945',[
    ['Tình thế','Nguy cơ phát xít. Mặt trận Nhân dân lên cầm quyền ở Pháp.','Chiến tranh thế giới bùng nổ, chính sách thuộc địa siết chặt.','Điều kiện hoạt động công khai bị thu hẹp.'],
    ['Trước mắt','Dân sinh, dân chủ, hòa bình.','Đặt giải phóng dân tộc lên hàng đầu.','Phân biệt điều chỉnh nhiệm vụ trước mắt và mục tiêu lâu dài.'],
    ['Mặt trận','Mặt trận Dân chủ Đông Dương từ 1938.','Việt Minh từ tháng 5/1941.','Không gán tên gọi của năm 1938 cho toàn bộ thời kỳ từ 1936.']]],
  17:['Tháng 3/1945','Tháng 8/1945',[
    ['Quốc tế','Nhật đảo chính Pháp và còn nắm quyền.','Nhật đầu hàng Đồng minh.','Sự suy sụp của bộ máy cai trị làm thay đổi thời cơ.'],
    ['Quyết định','Chỉ thị ngày 12/3 phát động cao trào kháng Nhật cứu nước.','Quân lệnh số 1 và quyết định tổng khởi nghĩa.','Thời cơ trên toàn quốc gắn với cả hoàn cảnh và quá trình chuẩn bị.']]],
  21:['Trước 6/3/1946','Từ 6/3/1946',[
    ['Sách lược','Nhân nhượng có nguyên tắc với quân Trung Hoa Dân quốc ở miền Bắc, chống Pháp ở Nam Bộ.','Tạm hòa với Pháp để tạo điều kiện đưa quân Trung Hoa Dân quốc về nước.','Mục tiêu bảo vệ chính quyền không đổi. Đối tượng hòa hoãn thay đổi.'],
    ['Căn cứ','Nam Bộ kháng chiến từ 23/9/1945.','Hiệp định Sơ bộ và Tạm ước 14/9.','Hiệp ước Hoa – Pháp ngày 28/2 làm thay đổi các lựa chọn ngoại giao.']]],
  26:['Genève 1954','Paris 1973',[
    ['Phạm vi','Giải quyết việc chấm dứt chiến sự ở Đông Dương.','Chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam.','Đọc kỹ tên văn bản để nhận ra phạm vi.'],
    ['Điểm chính','Giới tuyến quân sự tạm thời ở Việt Nam, dự kiến tổng tuyển cử.','Mỹ và đồng minh rút quân, quyền tự quyết của nhân dân miền Nam.','Cả hai đều liên quan đến quyền dân tộc cơ bản.'],
    ['Sau khi ký','Việc thống nhất còn đặt ra.','Chiến sự ở miền Nam tiếp diễn.','Tách mục tiêu của văn bản khỏi tình hình thực hiện.']]],
  30:['Miền Bắc','Miền Nam',[
    ['1954–1960','Khôi phục kinh tế, cải cách ruộng đất, sửa sai và cải tạo.','Đòi thi hành Genève, chuyển biến sau Hội nghị 15 và Đồng khởi.','Đại hội III khái quát hai nhiệm vụ chiến lược.'],
    ['Vai trò','Quyết định nhất đối với sự phát triển của toàn bộ cách mạng.','Quyết định trực tiếp đối với giải phóng miền Nam.','Luôn đọc đủ đối tượng của từng nhận định.'],
    ['1961–1965','Kế hoạch 5 năm lần thứ nhất, xây dựng cơ sở vật chất.','Chống chiến lược Chiến tranh đặc biệt.','Thay đổi quy mô can thiệp của Mỹ năm 1965 làm thay đổi điều kiện cả hai miền.'],
    ['1965–1973','Vừa sản xuất vừa chống chiến tranh phá hoại, có các khoảng khôi phục.','Từ Chiến tranh cục bộ sang Việt Nam hóa chiến tranh.','Từ đàm phán năm 1968 tới ký kết ở Paris đầu năm 1973 là một quá trình.'],
    ['1973–1975','Khôi phục kinh tế, tiếp tục vai trò hậu phương.','Sau Paris, vấn đề chính quyền và thống nhất vẫn đặt ra. Chiến tranh kết thúc năm 1975.','Bước tiếp theo là thống nhất về mặt nhà nước.']]],
  38:['Đại hội IV','Đại hội V',[
    ['Phạm vi','Năm 1976, đường lối xây dựng trên cả nước.','Năm 1982, xác định rõ hơn chặng đường đầu tiên.','Chú ý những khó khăn trong tái thiết và nguồn lực thực tế.'],
    ['Ưu tiên','Ưu tiên phát triển công nghiệp nặng một cách hợp lý trên cơ sở nông nghiệp và công nghiệp nhẹ.','Coi nông nghiệp là mặt trận hàng đầu, đẩy mạnh hàng tiêu dùng.','Sự điều chỉnh đi trước Đại hội VI nhưng cơ chế cũ còn nhiều ràng buộc.']]],
  49:['Cương lĩnh 1991','Bổ sung năm 2011',[
    ['Cấu trúc','6 đặc trưng và 7 phương hướng.','8 đặc trưng, 8 phương hướng và 8 mối quan hệ lớn.','Đặc trưng mô tả xã hội hướng tới. Phương hướng nêu việc cần làm.'],
    ['Chủ thể','Nhân dân lao động làm chủ.','Nhân dân làm chủ.','Đối chiếu cách diễn đạt về phạm vi chủ thể.'],
    ['Kinh tế','Lực lượng sản xuất hiện đại, công hữu các tư liệu sản xuất chủ yếu.','Lực lượng sản xuất hiện đại, quan hệ sản xuất tiến bộ phù hợp.','Điểm chung là lực lượng sản xuất hiện đại. Cách diễn đạt về quan hệ sản xuất thay đổi.']]],
  52:['Nghị quyết 10 năm 1988','Nghị quyết 10 năm 2017',[
    ['Cơ quan','Bộ Chính trị khóa VI.','Ban Chấp hành Trung ương khóa XII.','Một số văn bản có thể lặp lại ở khóa khác.'],
    ['Vấn đề','Đổi mới quản lý kinh tế nông nghiệp.','Phát triển kinh tế tư nhân.','Để nhận diện văn bản, cần số, năm, cơ quan và nội dung.']]]
};
function historyPairView(n,i){
  const [a,b,rows]=historyPairs[n];
  const [,left,right,why]=rows[i];
  return `<span class="ls-pair"><span><b>${a}</b>${left}</span><span><b>${b}</b>${right}</span></span>${why}`;
}
function historyCompare(n){
  const [a,b,rows]=historyPairs[n];
  return (area,out)=>{
    area.innerHTML=`<p>Đối chiếu “${a}” với “${b}”. Thử nêu điểm khác nhau trước khi đổi tiêu chí.</p>`;
    selectButtons(area,rows.map(row=>row[0]),i=>{out.innerHTML=historyPairView(n,i);});
  };
}
function historyIllustration(n,print){
  if(!print)return '';
  if(historySites[n])return `<figure class="ls-places">${historyPlaces(n)}<figcaption>Vị trí tương đối, không theo tỷ lệ.</figcaption></figure>`;
  return [11,21,26,30,49].includes(n)?`<div class="ls-sample">${historyPairView(n,1)}</div>`:'';
}
function historyCongressLab(){
  const labels=historyCongresses.map(([,k])=>'Đại hội '+k);
  return networkModel('Chọn hai kỳ. So sánh vấn đề mỗi đại hội đặt ra và kiểm tra người giữ chức Tổng Bí thư đầu khóa (khóa III là Bí thư thứ nhất).',
    [['Kỳ thứ nhất',labels,6],['Kỳ thứ hai',labels,10]],(a,b)=>{
      const card=i=>{
        const [n,k,t,p,name,why]=historyCongresses[i];
        return `<span><b>${k} · ${t}</b>${p} · ${name}<br>${why}<a href="#lsd/${n}">Xem bài ${pad(n)}</a></span>`;
      };
      return `<span class="ls-pair">${card(a)}${card(b)}</span>${a===b?'Bạn đang xem cùng một kỳ. Hãy đổi một bên.':`Hai kỳ cách nhau ${Math.abs(b-a)} nhiệm kỳ. Hãy giải thích một thay đổi về hoàn cảnh.`}`;
    });
}
function historyWages(wage,cost){
  const baskets=wage/cost;
  return netBar('Ban đầu · 10 giỏ',10,20)+netBar('Sau · '+baskets.toLocaleString('vi',{maximumFractionDigits:2})+' giỏ',baskets,20,baskets<10?'lost':'')+
    `Số giỏ mua được bằng ${wage} chia ${cost}. Sức mua ${wage===10*cost?'giữ nguyên':wage>10*cost?'tăng':'giảm'} so với ban đầu. Giá tăng nhanh hơn lương có thể làm mức sống giảm dù con số trên phiếu lương tăng.`;
}
function historyHarvest(total,due){
  const extra=total-due;
  return netBar('Thu hoạch · '+total+' tạ',total,16)+netBar('Nghĩa vụ · '+due+' tạ',due,16)+
    netBar((extra<0?'Còn thiếu':'Còn lại')+' · '+Math.abs(extra)+' tạ',Math.abs(extra),16,extra<0?'lost':'')+
    (extra<0?'Sản lượng chưa đủ mức giả định. Thời tiết xấu có thể ảnh hưởng kết quả, kể cả khi công sức không giảm.':`Còn ${extra} tạ trước chi phí. Nếu nghĩa vụ đã cố định, thêm một tạ sản phẩm sẽ làm phần còn lại tăng một tạ. Mức khoán và quyền chủ động đều quan trọng.`);
}
const historyLabs={
  1:['Chủ trương và chứng cứ',historyCompare(1)],
  4:['Từ năm 1858 tới năm 1917',historyOrder(4,5,3)],
  5:['Hai con đường cứu nước',historyCompare(5)],
  6:['Những bước chuyển 1911–1920',historyOrder(6)],
  8:['Từ đào tạo đến hợp nhất',historyOrder(7,8)],
  11:['Hai văn kiện năm 1930',historyCompare(11)],
  12:['Từ cao trào đến khôi phục',historyOrder(10,11,12)],
  13:['Từ dân sinh đến giải phóng dân tộc',historyCompare(13)],
  14:['Theo dấu ba hội nghị',historyOrder(14,15)],
  15:['Ba địa điểm, ba hội nghị',historyPlacesLab(15)],
  17:['Hai thời điểm năm 1945',historyCompare(17)],
  18:['Tháng Tám trên sơ đồ địa danh',historyPlacesLab(18)],
  19:['Từ tháng Ba đến Quốc khánh',historyOrder(17,18,19)],
  20:['Bầu cử và ngoại giao 1945–1946',historyOrder(20,21)],
  21:['Điều gì thay đổi sau 6/3?',historyCompare(21)],
  23:['Từ hòa hoãn đến kháng chiến',historyOrder(21,22,23)],
  26:['Đọc hai hiệp định',historyCompare(26)],
  27:['Đặt Đại hội II vào tiến trình',historyOrder(23,24,26)],
  29:['Từ Genève tới Đồng khởi',historyOrder(26,29)],
  30:['Hai miền cùng một thời kỳ',historyCompare(30)],
  32:['Đại hội III đến Mậu Thân',historyOrder(30,31,32)],
  34:['Đàm phán và ký kết',historyOrder(32,34,35)],
  35:['Bốn địa danh mùa xuân 1975',historyPlacesLab(35)],
  37:['Từ hòa bình đến Quốc hội chung',historyOrder(34,35,37,38)],
  38:['Hai cách đặt ưu tiên kinh tế',historyCompare(38)],
  41:['Lương tăng, sức mua có tăng?',networkModel('Ví dụ giả định. Lương ban đầu là 100, giá mỗi giỏ hàng là 10. Thử tăng cả lương và giá để giữ nguyên sức mua.',[['Lương mới',[100,200,150]],['Giá mỗi giỏ',[10,25,20]]],historyWages)],
  42:['Tìm tòi trước Đổi mới',historyOrder(40,41,42)],
  43:['Phần còn lại của hộ nông dân',networkModel('Giả định chỉ có nghĩa vụ cố định, chưa trừ chi phí. Các số này dùng để hiểu động lực sản xuất, không phải định mức lịch sử.',[['Thu hoạch',[6,16,12,' tạ']],['Nghĩa vụ',[5,12,8,' tạ']]],historyHarvest)],
  44:['Từ đổi cơ chế đến Cương lĩnh',historyOrder(42,43,44)],
  48:['Các bước hội nhập',historyOrder(45,46,47,48)],
  49:['Đối chiếu hai bản Cương lĩnh',historyCompare(49)],
  52:['Cùng số 10, khác nội dung',historyCompare(52)],
  53:['GDP và phân phối thu nhập',networkModel('Ví dụ hai hộ, kỳ đầu mỗi hộ có thu nhập 50. Tổng thu nhập kỳ sau là 110. Thử thay đổi cách phân chia.',[['Hộ A nhận',[20,90,45]]],a=>
    netBar('Hộ A · '+a,a,110,a<50?'lost':'')+netBar('Hộ B · '+(110-a),110-a,110,a>60?'lost':'')+
    `Tổng vẫn tăng 10%. ${a<50?'Hộ A nhận ít hơn.':a>60?'Hộ B nhận ít hơn.':'Cả hai đều nhận ít nhất bằng kỳ trước.'} Chỉ báo tổng hợp che khuất khác biệt phân phối. Đây là ví dụ về phép cộng thu nhập, không phải công thức tính GDP.`)],
  54:['So sánh hai kỳ đại hội',historyCongressLab()],
  56:['Xếp lại sáu bước chuyển',historyOrder(11,15,24,30,42,49)]
};
function historyReviewLinks(i){
  return `<div class="net-rel"><b>Ôn lại</b>${historyCases[i].map(n=>`<a href="#lsd/${n}">Bài ${pad(n)} · ${esc(termCourses.lsd.lessons[n-1].title)}</a>`).join('')}</div>`;
}
