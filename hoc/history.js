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
  return `${historyQuestionLinks(l)}<div class="net-rel"><b>Thử viết một đoạn</b>${links||`<a href="#lsd/56">Lập luận từ chứng cứ ${icon('arrow-right')}</a>`}</div>`;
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
  if(print)groups.unshift(['Đọc kỹ tư liệu',Object.entries(historyNotes).map(([n,t])=>[+n,'Bài '+pad(n),termCourses.lsd.lessons[n-1].title,t]),'Đọc cùng bài tương ứng. Các mốc bổ sung dùng để phân biệt những phương án gần nhau trong bộ đề.']);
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
    <a href="index.html?mon=lsd">Luyện ${allQuiz(c).length} câu theo bài</a><a href="index.html?mon=lsd&amp;bo=230">Bộ 230 câu</a><a href="hoc/lsd.pdf" download>Tải sách tự học ${icon('arrow-down')}</a></div></header>
    <section class="ls-chronicle" aria-label="Duyệt niên biểu">
      <div class="ls-nav"><label for="ls-event">Dòng thời gian</label><select id="ls-event">${historyMilestones.map(([,time,title],i)=>`<option value="${i}">${time} · ${title}</option>`).join('')}</select>
      <button type="button" aria-label="Mốc trước">${icon('arrow-left')}</button><button type="button" aria-label="Mốc sau">${icon('arrow-right')}</button></div>
      <div class="ls-cursor"></div><div class="ls-caption" aria-live="polite"></div>
    </section>
    <nav class="ls-shortcuts" aria-label="Hoạt động chọn lọc">${[[11,'Hai văn kiện 1930'],[18,'Tháng Tám ở ba đô thị'],[30,'Hai miền 1954–1975'],[43,'Hộ nông dân và khoán']].map(([n,t])=>`<a href="#lsd/${n}/minhhoa">${t} ${icon('arrow-up-right')}</a>`).join('')}</nav>
    ${historyPacks(c)}${historyReference()}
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
  if(!print)return historyNotes[n]?`<section class="ls-reading"><h3>Đọc kỹ tư liệu</h3><p>${esc(historyNotes[n])}</p></section>`:'';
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
function historyQuestions(n){
  return termCourses.lsd.packs.filter(p=>!p.alias).flatMap(p=>p.items.map((q,i)=>({q,pack:p,number:i+1}))).filter(({q})=>q.lesson===n);
}
function historyQuestionLinks(l){
  const items=historyQuestions(l.number);
  if(!items.length)return '';
  return `<details class="ls-bank"><summary>${items.length} câu từ tài liệu liên quan đến bài ${pad(l.number)}</summary>
    ${items.map(({q,pack,number})=>`<a href="index.html?mon=lsd&amp;bo=${pack.id}&amp;cau=${number}">
      <small>${pack.title} · Câu ${number}</small>${esc(q.prompt)}</a>`).join('')}</details>`;
}
function historyPacks(c){
  return `<section class="ls-packs" aria-label="Luyện theo tài liệu">
    <h3>Luyện theo tài liệu</h3>
    <p>Số câu theo từng tệp. Các bộ có thể hỏi lại cùng sự kiện. Chọn số trong bảng câu hỏi để tra theo đề, hoặc lọc theo chương.</p>
    <div>${c.packs.map(p=>`<a href="index.html?mon=lsd&amp;bo=${p.id}">${p.title} ${icon('arrow-up-right')}<b>${p.items.length} câu</b></a>`).join('')}</div>
    <p><a href="#lsd/in-de">Xem bản in bộ đề</a> · <a href="hoc/lsd-de.pdf" download>Tải PDF câu hỏi và lời giải ${icon('arrow-down')}</a></p>
    <details><summary>Đối chiếu 13 tệp và các chỗ đã hiệu đính</summary>
      <p><b>Học lý thuyết.</b> 56 bài theo Giáo trình 2021–2022 và Bài giảng môn Lịch sử Đảng (PPT và PDF). GT và BG đánh số theo trang PDF. Đây là bài học biên soạn lại, các nhận định gắn với phạm vi giáo trình. Phần bổ sung đặt trong mục “Đọc kỹ tư liệu” của từng bài.</p>
      <p><b>Bộ 230.</b> Đối chiếu cả hai bản 230-cau-Trac-nghiem-Su (DOCX và PDF) và Ôn-tập-trắc-nghiệm-Tham-khảo (DOC). Câu 147 lặp câu 101, được chuyển thành câu hỏi ngược. Câu 157 và 212 thiếu lựa chọn, câu 201 dính chữ và 206 trống một phương án. Các câu đã được biên tập để chọn được một đáp án khi đảo thứ tự.</p>
      <p><b>Đề thi.</b> KIỂM TRA GIỮA KỲ (HTML) và giữa-kỳ.pdf có cùng 50 câu, khác thứ tự. Hai cách xem chia sẻ kết quả từng câu. TRAC-NGHIEP-LS_2.pdf có 50 câu khác theo thứ tự trên 45 trang. Nội dung từ ảnh được diễn đạt lại, có bổ sung phương án nhiễu.</p>
      <p><b>Ghi chú.</b> Trắc nghiệm LSĐCSVN.docx gồm 36 câu chương I, 9 mục chương II và 10 mục chương III. Bộ “Ghi chú và Đại hội XI” chuyển 32 ý trong luu-y.pdf, 20 ý trong ôn tập.docx và phần so sánh trong Đại hội XI có điểm gì khác biệt.txt thành câu hỏi.</p>
      <p><b>Những chỗ dễ học nhầm.</b> Chọn số để xem lời giải sau khi làm. Mốc <a href="index.html?mon=lsd&amp;bo=230&amp;cau=10">báo Thanh Niên</a>, <a href="index.html?mon=lsd&amp;bo=230&amp;cau=71">hai tên gọi 1944–1945</a>, <a href="index.html?mon=lsd&amp;bo=230&amp;cau=168">Trung ương 6 khóa IV</a>, <a href="index.html?mon=lsd&amp;bo=230&amp;cau=181">gia nhập WTO</a> và <a href="index.html?mon=lsd&amp;bo=230&amp;cau=222">hội nhập kinh tế quốc tế</a> có chỗ sai hoặc thiếu trong đáp án gốc. Dùng năm, chủ thể và văn bản để kiểm tra. Đáp án trên trang là bản hiệu đính phục vụ tự học.</p>
    </details>
  </section>`;
}
// Read alongside the text. These also form the study supplement in print.
const historyNotes={
  1:'BG tr. 1–5 giới thiệu cấu trúc học phần và tài liệu tham khảo. Hãy phân loại một dòng tư liệu trước khi trích. Nghị quyết giúp xác định chủ trương, luật xác định nội dung được thể chế hóa, thống kê cho biết kết quả theo chỉ tiêu. Một đáp án tô màu trong đề ôn chỉ là gợi ý cần kiểm tra lại. Chẳng hạn ngày công nhận tư cách thành viên phải tra hồ sơ của chính tổ chức đó.',
  2:'Thử ghi nguồn theo bốn ô gồm tên văn kiện, cơ quan, thời điểm, phạm vi. Ví dụ Nghị quyết 10 của Bộ Chính trị tháng 4/1988 về nông nghiệp và Nghị quyết 10 của Trung ương khóa XII tháng 6/2017 về kinh tế tư nhân. Tìm cùng số 10 sẽ cho hai kết quả, thêm khóa và nội dung mới phân biệt được.',
  3:'Khi đặt bối cảnh quốc tế cạnh Việt Nam, hãy dùng hai đường thời gian. Một đường có Cách mạng Nga năm 1917, Quốc tế Cộng sản năm 1919 và vấn đề dân tộc, thuộc địa năm 1920. Đường kia theo dõi hành trình và hoạt động của Nguyễn Ái Quốc. Điểm gặp nhau là việc tiếp cận và lựa chọn một cách giải thích mới cho vấn đề độc lập, thông qua báo chí và tổ chức chính trị.',
  4:'Hãy tách ba câu hỏi về năm 1858, 1884 và 1897. Năm 1858 mở đầu cuộc xâm lược. Các hiệp ước năm 1862, 1874, 1883 và 1884 cho thấy quá trình nhà Nguyễn từng bước nhượng bộ. Hiệp ước Patenôtre ký ngày 6/6/1884. Từ 1897, mô hình khai thác thuộc địa tạo ra thay đổi về nghề nghiệp, đất đai và phân tầng xã hội. Một giai cấp có thể mới xuất hiện nhưng chưa đông nhất, như công nhân so với nông dân.',
  5:'Đặt câu hỏi ai hưởng ứng và họ muốn bảo vệ điều gì. Ba Đình, Bãi Sậy, Hương Khê gắn với Cần Vương. Ở Yên Thế, nông dân bảo vệ cuộc sống và đất đai. Cách gọi “cốt cách phong kiến” trong bộ đề mô tả giới hạn về khuynh hướng, không biến Yên Thế thành một cuộc khởi nghĩa Cần Vương. Phan Bội Châu gắn với Đông Du, Phan Châu Trinh với cải cách. Nguyễn Thái Học gắn với Việt Nam Quốc dân Đảng và mốc Yên Bái năm 1930.',
  6:'Đừng gộp bản Yêu sách năm 1919 với luận cương năm 1920. Văn bản đầu đặt yêu cầu quyền dân sự và pháp lý trước các nước thắng trận. Văn bản sau gợi cách giải quyết quan hệ giữa phong trào công nhân và phong trào giải phóng thuộc địa. Việc bỏ phiếu tại Tours là bằng chứng về lựa chọn tổ chức. Đánh giá về Cách mạng Nga trong Đường Kách mệnh là một nguồn xuất hiện muộn hơn, năm 1927.',
  7:'Lập hai cột Paris và Quảng Châu. Ở Paris có Hội Liên hiệp thuộc địa năm 1921 và báo Le Paria năm 1922. Tại Quảng Châu, sự kiện Phạm Hồng Thái ở Sa Diện tháng 6/1924 có trước khi Nguyễn Ái Quốc đến từ Liên Xô tháng 11. Cộng sản đoàn là nhóm nòng cốt của Hội Thanh niên. Báo Thanh Niên số đầu ngày 21/6/1925 là mốc của báo chí cách mạng Việt Nam. Vô sản hóa cuối năm 1928 đưa cán bộ gần hơn với đời sống công nhân.',
  8:'Theo GT tr. 26–28, tháng 6/1929 gắn với Đông Dương Cộng sản Đảng ở Hà Nội, tháng 9 với Tuyên đạt về Đông Dương Cộng sản Liên đoàn của những người cộng sản trong Tân Việt, tháng 11 với An Nam Cộng sản Đảng ở Khánh Hội. Tại hội nghị hợp nhất, ngoài Chánh cương và Sách lược còn có Chương trình tóm tắt và Điều lệ vắn tắt. Vì vậy số tổ chức xuất hiện, số tổ chức dự họp và số văn kiện là ba số khác nhau.',
  9:'Trong đề 230, câu 16 hỏi ưu tiên, câu 18 hỏi nội dung, câu 61 hỏi phương hướng dài hạn. Câu trả lời về độc lập nêu ưu tiên. Một câu nêu đồng thời độc lập và ruộng đất có thể mô tả nhiều nhiệm vụ đúng nhưng chưa cho biết thứ tự. Khi hỏi phương hướng, cần nối cách mạng dân quyền và thổ địa với mục tiêu được Cương lĩnh xác định về sau.',
  10:'Phân biệt nguyên nhân của sự bất mãn với nguyên nhân khiến nhiều cuộc đấu tranh kết nối. Khủng hoảng và thuế nặng gây khó khăn đời sống. Theo giáo trình, tổ chức và sự lãnh đạo của Đảng góp phần phối hợp hành động. Đó là cơ sở của cách gọi “tổng diễn tập đầu tiên”. Ngày 18/11/1930, chỉ thị về Hội Phản đế đồng minh nêu yêu cầu mở rộng tập hợp lực lượng.',
  11:'Có thể kiểm tra cách hiểu bằng trường hợp một trí thức yêu nước không thuộc công nhân hay nông dân. Cách xác định hai động lực cơ bản chưa trả lời việc tranh thủ trí thức. Sách lược đầu năm đề cập trực tiếp đến nhóm này. Đó là lý do câu 62 hỏi về tập hợp lực lượng, dù các văn kiện có điểm chung về phương hướng.',
  12:'Ở GT tr. 37–38 có ba tầng khôi phục. Lê Hồng Phong cùng các đồng chí tham gia khôi phục liên lạc và công bố Chương trình hành động ngày 15/6/1932. Đầu năm 1934 có Ban Chỉ huy ở ngoài. Tháng 3/1935 Đại hội I họp tại Ma Cao. Cách ghi tắt “ban lãnh đạo năm 1932” trong ôn tập.docx không đủ để suy ra ngày lập Ban Chỉ huy ở ngoài.',
  13:'Đại hội VII Quốc tế Cộng sản khai mạc tháng 7/1935 tại Moskva. Thay đổi chính trị ở Pháp năm 1936 mở thêm khả năng công khai, nhưng tổ chức bí mật vẫn tồn tại. Tháng 7/1936 chủ trương lập Mặt trận thống nhất nhân dân phản đế Đông Dương. Tên Mặt trận Dân chủ Đông Dương được dùng từ tháng 3/1938. Năm 1939 Nguyễn Văn Cừ viết Tự chỉ trích để rút kinh nghiệm từ hoạt động thực tế.',
  14:'Chỗ “11/1039” trong luu-y.pdf phải đọc là tháng 11/1939. Tại Bà Điểm, Trung ương 6 đặt vấn đề chính quyền cộng hòa dân chủ và Mặt trận thống nhất dân tộc phản đế Đông Dương. Khi Nhật vào Đông Dương tháng 9/1940, tình thế lại thay đổi. Thứ tự cần nhớ là Bắc Sơn 27/9, Trung ương 7 ở Đình Bảng tháng 11, Nam Kỳ 23/11 và Đô Lương 13/1/1941.',
  15:'Hội nghị từ 10 đến 19/5/1941 do Nguyễn Ái Quốc chủ trì, bầu Trường Chinh làm Tổng Bí thư. Có ba cách ra câu hỏi. Giải phóng dân tộc là nhiệm vụ hàng đầu. Chuẩn bị khởi nghĩa là công tác trung tâm. Việt Minh là hình thức mặt trận, trong đó các hội quần chúng thường mang tên cứu quốc. Chủ trương thành lập nước Việt Nam Dân chủ Cộng hòa năm 1941 phải phân biệt với việc tuyên bố thành lập nước năm 1945.',
  16:'Tách hoạt động văn hóa với tổ chức lực lượng. Lịch sử nước ta của Hồ Chí Minh dùng thơ để phổ biến lịch sử. Đề cương về văn hóa năm 1943 của Trường Chinh đặt vấn đề dân tộc, khoa học và đại chúng. Tiếp đến có chỉ thị Sửa soạn khởi nghĩa tháng 5/1944. Đội Việt Nam Tuyên truyền Giải phóng quân thành lập 22/12/1944, còn Việt Nam Giải phóng quân hình thành tháng 5/1945.',
  17:'Hội nghị Ban Thường vụ Trung ương mở rộng tháng 3/1945 và chỉ thị ngày 12/3 phản ánh tình thế mới sau đảo chính. Ở Bắc Bộ và Bắc Trung Bộ, yêu cầu giải quyết nạn đói tạo ra sự hưởng ứng rộng rãi. Ban Thường vụ Trung ương triệu tập Hội nghị quân sự cách mạng Bắc Kỳ tại Hiệp Hòa tháng 4. Đề dễ đổi cơ quan triệu tập hội nghị này với Tổng bộ Việt Minh ở mốc tháng Tám.',
  18:'Tân Trào thuộc Sơn Dương, Tuyên Quang theo địa danh lịch sử. Bản ghi chú đảo thành “Dương Sơn”. Tổng bộ Việt Minh triệu tập Quốc dân Đại hội, nơi các đại biểu tán thành chủ trương tổng khởi nghĩa. Khi gặp câu hỏi về chính quyền lúc ấy, cần phân biệt Pháp đã bị Nhật đảo chính tháng 3 với chính quyền thân Nhật trong tháng 8.',
  19:'Dùng phép thử phản chứng. Nếu chỉ nêu Nhật đầu hàng, lập luận chưa giải thích vì sao có sẵn các tổ chức quần chúng. Nếu chỉ nêu nhiều năm chuẩn bị, lập luận chưa giải thích vì sao chọn tháng Tám. Đặt chuỗi 1941, tháng 3/1945 và tháng 8/1945 cạnh nhau để chỉ rõ điều kiện cần tích lũy và điều kiện mới xuất hiện.',
  20:'Sáu việc phiên họp Chính phủ 3/9/1945 đề cập là chống đói, chống mù chữ, tổ chức tổng tuyển cử, giáo dục lại tinh thần nhân dân, xử lý các thứ thuế bất hợp lý và vấn đề thuốc phiện, bảo đảm tự do tín ngưỡng và đoàn kết lương giáo. Chống nạn mù chữ và xây dựng nếp sống mới thuộc lĩnh vực văn hóa. Cử tri bầu Quốc hội ngày 6/1/1946. Kỳ họp đầu tiên diễn ra ngày 2/3 tại Nhà hát Lớn Hà Nội. Hiến pháp ngày 9/11 có 7 chương, 70 điều.',
  21:'Trong thời kỳ hòa hoãn với quân Trung Hoa Dân quốc, nhượng bộ có cả mặt chính trị và kinh tế, từ ghế đại biểu cho Việt Quốc, Việt Cách đến lương thực và tiền tệ. Sau Hiệp ước Trùng Khánh ngày 28/2/1946, Hiệp định Sơ bộ dùng cụm “quốc gia tự do”, có chính phủ, nghị viện, quân đội và tài chính riêng, trong Liên bang Đông Dương và Liên hiệp Pháp. Vì vậy không được diễn giải thành sự công nhận độc lập hoàn toàn.',
  22:'BG tr. 72–74 chia chương II tại mốc 1954. Bên trong chặng đầu, hãy sắp ba văn bản theo chức năng. Chỉ thị tháng 12/1946 nêu chủ trương. Lời kêu gọi giải thích quyết định với nhân dân. Các bài viết của Trường Chinh in thành sách tháng 9/1947 hệ thống hóa thành lý luận. Một đề hỏi “tác giả” cần xác định đúng văn bản trước khi chọn tên.',
  23:'Để nhớ ngày 15/10/1947, gắn chỉ thị về cuộc tiến công mùa đông của Pháp với Việt Bắc. Tháng 6/1950 mới có chủ trương mở chiến dịch Biên giới nhằm khắc phục thế bị bao vây và mở rộng liên lạc. Hòa Bình là mốc cuối 1951 đến đầu 1952. Ba tên này có thể xuất hiện cạnh nhau trong phương án dù cách nhau nhiều năm.',
  24:'Điều lệ nói về tổ chức. Chính cương năm 1951 phân tích tính chất xã hội, đối tượng, nhiệm vụ và lực lượng. Chính cương nêu nền tảng đoàn kết gồm công nhân, nông dân và lao động trí thức. Tháng 3/1951 Việt Minh và Hội Liên hiệp quốc dân Việt Nam thống nhất thành Mặt trận Liên Việt. Phân biệt sự kiện này với quyết định mỗi nước Đông Dương có một đảng riêng tại Đại hội II.',
  25:'Một phong trào có thể có hai ngày khởi đầu theo hai loại văn bản. Ngày 27/3/1948 Ban Thường vụ Trung ương ra chỉ thị về thi đua ái quốc. Ngày 11/6 Hồ Chí Minh ra lời kêu gọi. Tháng 7 có Hội nghị văn hóa toàn quốc lần hai. Bài Dân vận ngày 15/10/1949 mang bút danh X.Y.Z. Tháng 11/1953 Trung ương 5 khóa II thông qua Cương lĩnh ruộng đất trước khi Quốc hội thông qua luật.',
  26:'Chiến dịch Điện Biên Phủ kéo dài 56 ngày đêm. Lấy 19 ngày còn lại của tháng 3 kể từ 13/3, cộng 30 ngày tháng 4 và 7 ngày tháng 5. Ngày 8/5 hội nghị quốc tế bắt đầu bàn về Đông Dương. Hiệp định đình chỉ chiến sự ở Việt Nam mang ngày 20/7, Tuyên bố cuối cùng mang ngày 21/7. Dự kiến tổng tuyển cử tháng 7/1956 thuộc nội dung về giải pháp chính trị.',
  27:'Đề về ý nghĩa quốc tế hay có phương án quá rộng. “Góp phần làm tan rã” mô tả một tác động trong quá trình kéo dài ở nhiều thuộc địa. “Mọi thuộc địa đều giành độc lập vào năm 1954” là khẳng định khác, cần chứng minh cho từng nước. Khi gặp phương án tổng hợp, thử lần lượt từng mệnh đề theo đúng phạm vi thời gian.',
  28:'Tiếp quản Hà Nội ngày 10/10/1954 và khôi phục sản xuất là hai nhiệm vụ khác nhau. Trong kế hoạch 1955–1957, nếu cơ sở tư nhân còn góp phần cung ứng hàng thiết yếu thì loại bỏ ngay có thể làm nguồn hàng giảm. Đây là lý do cần đọc riêng chính sách khôi phục kinh tế và giai đoạn cải tạo tiếp sau.',
  29:'Ghép bốn mốc khác chức năng. Đề cương do Lê Duẩn soạn năm 1956 là bước nghiên cứu. Hội nghị 15 năm 1959 đưa ra chủ trương. Luật 10/59 của chính quyền Ngô Đình Diệm thuộc bối cảnh chính trị miền Nam. Phong trào Đồng khởi lan rộng trong năm 1960, trước khi Mặt trận Dân tộc Giải phóng miền Nam ra đời ngày 20/12/1960.',
  30:'Đại hội III họp từ 5 đến 10/9/1960. Một nhóm đề hỏi mục tiêu công nghiệp hóa ở miền Bắc. Vấn đề là chuyển nền sản xuất nhỏ sang sản xuất có cơ sở kỹ thuật hiện đại hơn. Vì vậy văn kiện xác định công nghiệp hóa là nhiệm vụ trung tâm trong thời kỳ quá độ. Cụm “quyết định nhất” trong câu khác lại hỏi vai trò của miền Bắc đối với cả nước.',
  31:'Tháng 1/1961 là mốc tổ chức lại Trung ương Cục miền Nam sau Genève. Cơ quan cùng tên đã từng tồn tại trong kháng chiến chống Pháp. Khi so chủ trương năm 1959 với các nghị quyết năm 1961 và 1962, chú ý sự thay đổi trong đánh giá quan hệ giữa đấu tranh chính trị và đấu tranh vũ trang sau Đồng khởi.',
  32:'Nghị quyết của Bộ Chính trị tháng 12/1967 và việc Hội nghị Trung ương 14 thông qua vào tháng 1/1968 là hai khâu của một quá trình. Khi đề hỏi “quyết định” hay “thông qua nghị quyết của Bộ Chính trị”, hãy tìm đúng chủ thể trước khi chọn tháng. Trong phân tích kết quả, tách chuyển biến ngoại giao khỏi tổn thất thực tế.',
  33:'Ba sẵn sàng là phong trào thanh niên từ năm 1964. Ba đảm đang của phụ nữ diễn ra từ 1965, ban đầu mang tên Ba đảm nhiệm. Những phong trào này minh họa thay đổi phân công lao động ở hậu phương. Với tháng 12/1972, 12 ngày đêm thường được tính 18–29/12, đến sáng 30/12 có tuyên bố ngừng ném bom từ vĩ tuyến 20 trở ra.',
  34:'Hãy phân biệt thời điểm mở đàm phán, ký văn bản và thực hiện cam kết. Năm 1968 bắt đầu đàm phán, đầu 1973 ký hiệp định. Việc quân Mỹ và đồng minh rút làm thay đổi tương quan lực lượng. Sự tồn tại của hai chính quyền ở miền Nam sau ký kết giải thích vì sao chưa thể coi 27/1/1973 là ngày kết thúc chiến tranh trong nước.',
  35:'Trong bộ LS 2, câu 25 hỏi điều kiện “nếu thời cơ đến”. Trước đó có dự kiến hai năm, sau Phước Long chủ trương tính cả khả năng hoàn thành trong năm 1975. Đến tháng 3 tình hình thay đổi, quyết định rút ngắn trở nên cụ thể. Phân biệt dự kiến có điều kiện với quyết định được đưa ra khi điều kiện đã hội đủ.',
  36:'Đề giữa kỳ dùng hai kiểu chứng cứ. Câu hỏi về ý nghĩa trong nước có thể trả lời bằng thay đổi về lãnh thổ và điều kiện thống nhất. Câu trích diễn văn Đại hội IV lại yêu cầu nhận ra cách đánh giá hồi cố về năm 1975. Thời điểm của sự kiện và thời điểm văn bản tổng kết không trùng nhau.',
  37:'Một quyết định chính trị cần được chuyển thành thủ tục để cử tri tham gia. Sau hiệp thương tháng 11/1975, Bộ Chính trị ra Chỉ thị 228 ngày 3/1/1976. Ngày 25/4 bầu Quốc hội. Kỳ họp thứ nhất diễn ra từ 24/6 đến 3/7, trong đó ngày 2/7 quyết định tên nước. Đề có thể đổi chỗ bốn thời điểm này.',
  38:'GT tr. 120 nêu ba cuộc cách mạng về quan hệ sản xuất, khoa học kỹ thuật, tư tưởng và văn hóa. Khoa học và kỹ thuật được gọi là then chốt. Công nghiệp hóa là nhiệm vụ trung tâm. Một cụm nói về vị trí trong ba cuộc cách mạng, cụm kia nói về nhiệm vụ của cả thời kỳ. Kinh tế sản xuất nhỏ và hậu quả chiến tranh là bối cảnh để đánh giá tính khả thi của kế hoạch.',
  39:'Lập hai cột cho năm 1979. Cột Tây Nam đặt ngày 7/1 trong tiến trình ở Campuchia. Cột phía Bắc đặt ngày 17/2 trong quan hệ Việt Nam và Trung Quốc. Ở cả hai, phân tích thêm tác động đến dân cư, nguồn lực tái thiết và quan hệ quốc tế. Tháng 3/1979 kết thúc một đợt giao tranh lớn, chưa phải lúc mọi căng thẳng biên giới chấm dứt.',
  40:'Khi đọc Đại hội V, phân biệt nhiệm vụ chiến lược với ưu tiên kinh tế. Xây dựng chủ nghĩa xã hội và bảo vệ Tổ quốc là hai nhiệm vụ chiến lược. Coi nông nghiệp là mặt trận hàng đầu là ưu tiên trong chặng đầu công nghiệp hóa. Hai câu trả lời đúng cho hai cấp độ khác nhau.',
  41:'Mốc “bung ra” trong ôn tập.docx đúng với Trung ương 6 khóa IV tháng 8/1979. Câu 168 tô Trung ương 7. Tách ý tưởng tháo gỡ rào cản năm 1979, công cụ khoán năm 1981, chủ trương điều chỉnh giá, lương, tiền năm 1985 và nhìn lại cơ cấu đầu tư tháng 8/1986. Chúng cùng giải quyết khó khăn quản lý ở những cấp độ khác nhau.',
  42:'Tái hiện lựa chọn của một cơ sở sản xuất. Khi đầu vào được cấp, đầu ra được giao và lỗ được bù, động lực tiết kiệm chi phí có thể yếu. Hạch toán khiến chi phí và kết quả gắn hơn với trách nhiệm đơn vị. Việc thừa nhận nhiều thành phần kinh tế mở thêm khả năng sản xuất hàng tiêu dùng ngoài khu vực quốc doanh.',
  43:'Có ba thay đổi về phạm vi. Luật Đầu tư nước ngoài thông qua cuối 1987, có hiệu lực ngày 9/1/1988, mở kênh huy động vốn. Nghị quyết 10 tháng 4/1988 thay đổi quyền chủ động sản xuất của hộ. Trung ương 6 khóa VI tháng 3/1989 sử dụng khái niệm hệ thống chính trị khi bàn về đổi mới tổ chức. Không phải mọi thay đổi đều diễn ra trong nông nghiệp.',
  44:'Một câu về Đại hội VII có thể hỏi phương châm, văn kiện hoặc đối ngoại. Phương châm gắn với trí tuệ, đổi mới, dân chủ, kỷ cương, đoàn kết. Hai văn kiện có tầm thời gian khác nhau là Cương lĩnh 1991 và Chiến lược đến năm 2000. Trên phương diện đối ngoại, cụm “muốn là bạn” giúp phân biệt với Đại hội IX.',
  45:'Ba mốc cho thấy vì sao phải đọc đủ tên hội nghị. Trung ương 2 khóa VII tháng 11/1991 đã nêu thuật ngữ Nhà nước pháp quyền. Hội nghị giữa nhiệm kỳ tháng 1/1994 phát triển chủ trương này. Trung ương 7 khóa VII tháng 7/1994 bàn về công nghiệp và công nghệ, làm rõ khái niệm công nghiệp hóa, hiện đại hóa. Hai hội nghị năm 1994 không diễn ra cùng tháng.',
  46:'Trung ương 2 khóa VIII tháng 12/1996 coi giáo dục, đào tạo và khoa học, công nghệ là các lĩnh vực cần ưu tiên. Người lao động có kỹ năng giúp sử dụng và tạo công nghệ, nên chỉ mua máy móc chưa đủ. Trung ương 5 khóa VIII năm 1998 tập trung vào văn hóa. Ngày 16/7/1999 Hà Nội được UNESCO vinh danh Thành phố vì hòa bình.',
  47:'Chiến lược 2001–2010 đặt mục tiêu ra khỏi tình trạng kém phát triển và tạo nền tảng cho công nghiệp hóa. Với chỉ tiêu tăng gấp đôi GDP, cần hỏi so với năm gốc nào, theo giá nào. Kinh tế tri thức đề cập khả năng tạo, phổ biến và dùng tri thức để tăng năng suất. Nhập thiết bị mà chưa làm chủ quy trình không tự bảo đảm kết quả.',
  48:'Phân biệt ba nấc hội nhập qua GT tr. 149, 157 và phần Đại hội XI. Đại hội IX nói chủ động hội nhập kinh tế quốc tế. Đại hội X thêm yêu cầu tích cực. Đại hội XI mở rộng từ kinh tế sang hội nhập quốc tế. WTO thông qua hồ sơ gia nhập ngày 7/11/2006, tư cách thành viên có hiệu lực 11/1/2007. Trong nước, Đại hội X cho phép đảng viên làm kinh tế tư nhân theo quy định. Trung ương 7 khóa X có Nghị quyết 26 về nông nghiệp, nông dân, nông thôn năm 2008.',
  49:'Đại hội XI diễn ra từ 12 đến 19/1/2011. Khi so với Đại hội X, đừng viết rằng cả tám đặc trưng đều xuất hiện lần đầu năm 2011. Đến Đại hội X đã có mục tiêu tổng quát và nội dung Nhà nước pháp quyền trong danh mục. Bản 2011 đặt dân chủ trước công bằng. Khi so với bản 1991, điểm dễ thấy hơn là số đặc trưng tăng từ sáu lên tám.',
  50:'Theo tài liệu so sánh Đại hội X và XI, hãy đọc Chiến lược 2011–2020 ở ba cấp. Quan điểm là phát triển nhanh gắn với bền vững và tự chủ. Đột phá là giải quyết hạn chế về thể chế, nhân lực và hạ tầng. Định hướng triển khai là cơ cấu lại kinh tế, cải cách hành chính, chống lãng phí, phát huy quyền làm chủ. Khi rút kinh nghiệm, xét hiệu quả tăng trưởng, công bằng, xây dựng tổ chức và khả năng điều chỉnh chỉ đạo.',
  51:'Đại hội XII dùng phương châm đoàn kết, dân chủ, kỷ cương, đổi mới. Vai trò kinh tế tư nhân được diễn đạt là một động lực quan trọng. Chỉ thị 05 ngày 15/5/2016 nêu cả tư tưởng, đạo đức và phong cách Hồ Chí Minh. Nghị quyết 05 cùng năm có nội dung về tăng trưởng. Với câu hỏi quốc phòng và an ninh, nhận diện mục tiêu bảo vệ độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ, Đảng, Nhà nước và nhân dân.',
  52:'Đọc số văn bản theo ba phần. Hai chữ số đầu của 34/2018/QH14 là số thứ tự, 2018 là năm ban hành, QH14 chỉ khóa Quốc hội. Luật 34 sửa đổi, bổ sung một số điều của Luật Giáo dục đại học. Luật 24/2018/QH14 là Luật An ninh mạng, hiệu lực từ 1/1/2019. Hai luật khác thường đi thành cặp trong đề là Luật Sở hữu trí tuệ 50/2005/QH11 và Luật Phòng, chống tham nhũng 55/2005/QH11.',
  53:'GT tr. 199 dùng mốc năm 2018 khi ghi Việt Nam có quan hệ ngoại giao với 188 trong 193 thành viên Liên hợp quốc. BG tr. 202 nêu thu nhập bình quân trên 2.500 USD và mức tăng GDP 7,08% cùng năm. Ba số có mẫu số và đơn vị khác nhau. Số nước có quan hệ ngoại giao chỉ phản ánh bề rộng quan hệ, chưa đo được hiệu quả hợp tác.',
  54:'Đề ghi chú phân biệt ba đột phá chiến lược với ba nội dung đột phá xây dựng Đảng gồm hoàn thiện thể chế và công tác cán bộ, dân chủ gắn kỷ cương và sáng tạo, chống tham nhũng và tiêu cực. Nghị quyết đặt mục tiêu tăng năng suất lao động xã hội bình quân trên 6,5% mỗi năm trong 2021–2025. Nhiệm vụ ứng phó COVID-19 trong văn kiện năm 2021 gắn với phục hồi kinh tế và xã hội. Nhận định về cơ đồ, tiềm lực, vị thế và uy tín là tổng kết 35 năm Đổi mới.',
  55:'So sánh hai bằng chứng về vai trò nhân dân. Năm 1946, bỏ phiếu tạo cơ sở đại diện của cơ quan lập pháp. Những năm trước Đổi mới, sáng kiến khoán giúp bộc lộ hạn chế của cách tổ chức sản xuất. Dẫn chứng đầu giải thích một thiết chế chính trị, dẫn chứng sau giải thích quá trình điều chỉnh chính sách từ thực tiễn.',
  56:'Với mỗi phương án dễ nhầm, thử viết một câu hỏi khác mà phương án đó sẽ trả lời đúng. Chẳng hạn ngày 7/11/2006 trả lời khi WTO thông qua hồ sơ, còn 11/1/2007 trả lời khi tư cách thành viên có hiệu lực. Đổi động từ là cách tự kiểm tra xem mình hiểu nội dung của mốc hay chỉ nhận ra con số.'
};

function historyWorkbook(c){
  const packs=c.packs.filter(p=>!p.alias);
  const letters='ABCD';
  const shift=(i,n)=>(i*7+Math.floor(i/5)+n)%4;
  return `<div class="reading solo ls-book">
    <div class="print-actions"><button type="button" class="solid" id="print">In hoặc lưu PDF</button><a href="hoc/lsd-de.pdf" download>Tải PDF ${icon('arrow-down')}</a></div>
    <section class="titlepage">
      <div class="eyebrow">KTVXL · Lịch sử Đảng Cộng sản Việt Nam</div>
      <h2>Luyện theo bộ đề</h2><p>${packs.reduce((a,p)=>a+p.items.length,0)} lượt câu hỏi, có nội dung lặp giữa các nguồn. Sau mỗi bộ có đáp án, giải thích và số bài để ôn lại. Chữ cái đáp án chỉ dùng trong bản này vì trên web các lựa chọn được đảo thứ tự.</p>
      ${packs.map(p=>`<h3><a href="index.html?mon=lsd&amp;bo=${p.id}">${p.title} · ${p.items.length} câu</a></h3><p>${p.note}</p>`).join('')}
      <p>Đề giữa kỳ in theo thứ tự HTML. Trang web cũng hỗ trợ thứ tự trong PDF. Những câu thiếu lựa chọn, mơ hồ hoặc có đáp án không khớp giáo trình đã được biên tập để luyện tập. Điểm tự làm không thay thế điểm học phần.</p>
    </section>
    ${packs.map(p=>{
      const rows=p.items.map((q,i)=>({...q,number:i+1,key:shift(i,q.lesson)}));
      return `<section class="paper" id="pack-${p.id}"><h2>${p.title}</h2>
        ${rows.map(({prompt,choices,number,key})=>`<div class="ls-item"><b>${number}. ${esc(prompt)}</b>
          <ol type="A">${choices.map((_,j)=>`<li>${esc(choices[(4+j-key)%4])}</li>`).join('')}</ol></div>`).join('')}</section>
        <section class="paper"><h2>${p.title} · Đáp án</h2>
        ${rows.map(({number,key,lesson,reason})=>`<div class="ls-item"><b>${number}. ${letters[key]} · Bài ${pad(lesson)}.</b> ${esc(reason)}</div>`).join('')}</section>`;
    }).join('')}${sources(c)}</div>`;
}
