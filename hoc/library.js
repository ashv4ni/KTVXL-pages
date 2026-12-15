// The same reader is used in the browser and by the integrity checks.
(function (root) {
  'use strict';
  const courses = {
    tcd: ['Toán chuyên đề','Số học, đại số Boole và thông tin toán','Đi từ phép chia có dư tới hệ đồng dư. Dùng bảng chân trị để biến đổi logic, rồi tập lập bảng xác suất và tính lượng tin.','Bài giảng 505 trang và tập bài tập 7 trang. Số trang chỉ vị trí trong PDF, có nhiều bước trình chiếu lặp.'],
    trr: ['Toán rời rạc','Logic, đếm, quan hệ, đồ thị và cây','Hãy tự vẽ lại đồ thị mỗi khi làm bài. Ghi rõ thứ tự xét đỉnh và kiểm tra kết quả bằng một bất biến như tổng bậc.','Học liệu 233 trang, tập Roi_rac, chuyên đề Dirichlet, đồ thị phẳng và các bộ câu hỏi.'],
    csdl: ['Lý thuyết cơ sở dữ liệu','Mô hình ER, đại số quan hệ và chuẩn hóa','Theo một lượt đăng ký môn học từ sơ đồ ER đến bảng điểm. Dự đoán kết quả trước khi đổi dữ liệu, rồi tự chứng minh vì sao truy vấn và cách tách bảng cho kết quả đó.','Bốn chương theo 8 tập slide 01–04.3 (279 trang). Số trang tính trong từng PDF. Đối chiếu các bộ bài tập ER/EER, mô hình quan hệ, thiết kế CSDL, hướng dẫn tách lược đồ, bài giữa kỳ và câu hỏi ôn tập. Ví dụ học vụ được biên soạn lại để tự học. Phần SQL bổ trợ cho đại số quan hệ.'],
    lttt: ['Cơ sở lý thuyết truyền tin','Entropy, kênh, mã hóa và tín hiệu','Theo một bản tin từ cảm biến đến máy thu. Trước mỗi phép tính, ghi đơn vị, dự đoán kết quả và thử thay một thông số để giải thích sự khác biệt.','Bốn tập slide AT18 (302 trang) là tài liệu chính. Đối chiếu AT16, bài mở đầu, ghi chú Chương 4, Kiến thức cần nhớ, bộ câu hỏi lý thuyết và những dạng bài đọc rõ từ Đề 4, AT17 và đề 2021–2022. Số trang ở mỗi bài được tính trong PDF của chương tương ứng. Phần kiểm tra tính giải mã duy nhất và một số ví dụ được bổ sung để tự học.'],
    ttattt: ['Thuật toán trong an toàn thông tin','Số lớn, số nguyên tố và đối sánh mẫu','Làm tay với đầu vào nhỏ, viết bất biến, rồi thử chương trình với dữ liệu biên. Phân biệt câu hỏi lý thuyết với yêu cầu lập trình.','Bài giảng 208 slide, bộ 45 bài, ghi chú KMP và Boyer–Moore. Số bài là số trong bản gửi sinh viên.'],
    qtm: ['Quản trị mạng máy tính','Từ TCP/IP đến quản trị Windows Server và Linux','Theo chân Mai từ lúc máy nhận địa chỉ đến khi lưu báo cáo trên máy chủ. Trước mỗi lần đổi thông số, hãy dự đoán kết quả rồi giải thích bằng một phép tính hoặc một quan sát.','Giáo trình Quản trị mạng máy tính 2K8 (325 trang PDF), 7 chương và 3 phụ lục. Đối chiếu slide, Lab 1–8, TH1–TH7, bài PowerShell và các dạng đề thực hành. Số trang theo trang in trong giáo trình. Phần TCP/IP bổ sung giúp đọc hiểu các bài quản trị. Các thao tác Windows theo bản 2008 và 2012 của phòng thực hành, tên menu có thể khác ở phiên bản mới.'],
    ta2: ['Tiếng Anh 2','Ngữ pháp, đọc hiểu, viết và thuyết trình','Đọc cả câu trước khi chọn. Khi chữa, giải thích bằng dấu hiệu thời gian, cấu trúc ngữ pháp hoặc dẫn chứng từ đoạn văn.','Nguồn có đề giữa kỳ dạng PDF, ảnh và kịch bản thuyết trình. Chưa có đề cương trọn kỳ hay âm thanh luyện nghe.'],
    lsd: ['Lịch sử Đảng Cộng sản Việt Nam','Văn kiện, bối cảnh và các bước chuyển lịch sử','Đặt sự kiện trên dòng thời gian, giải thích nguyên nhân thay đổi chủ trương rồi so sánh hai mốc bằng cùng một tiêu chí.','GT là giáo trình 220 trang, phần Đổi mới đến Đại hội XII. BG là bài giảng 205 trang. Số trang tính từ đầu mỗi PDF, kể cả bìa. Bài 54 bổ sung Đại hội XIII theo BG tr. 201 và nghị quyết đại hội. Đối chiếu 13 tệp, gồm cả đề quét và ghi chú. Để luyện theo số gốc, chọn bộ đề trên trang luyện tập. Câu được biên tập và hiệu đính, có thể trùng nội dung giữa các bộ. Nhận định lịch sử được trình bày theo giáo trình. Phần tự luận I.1–III.5 bám 14 câu hỏi cuối chương, thang điểm dùng để tự luyện.'],
  };
  const refs = {
    lsd:[['Báo Chính phủ · Các kỳ đại hội','https://baochinhphu.vn/dang-cong-san-viet-nam-qua-cac-ky-dai-hoi-102286517.htm'],
      ['Đường lối giai đoạn 1930–1945','https://baochinhphu.vn/su-hinh-thanh-phat-trien-hoan-thien-duong-loi-chien-luoc-cach-mang-giai-phong-dan-toc-cua-dang-thoi-ky-1930-1945-102299495.htm'],
      ['Bảo tàng Lịch sử quốc gia · Tân Trào','https://baotanglichsu.vn/vi/Articles/3097/18474/tu-loi-the-truoc-djinh-tan-trao-djen-ban-tuyen-ngon-djoc-lap.html'],
      ['Quốc hội Việt Nam','https://baochinhphu.vn/vai-net-ve-quoc-hoi-nuoc-chxhcn-viet-nam-10271664.htm'],
      ['Văn kiện Đại hội XI','https://baochinhphu.vn/toan-van-cac-van-kien-dai-hoi-xi-cua-dang-10267243.htm'],
      ['WTO · Ngày gia nhập','https://www.wto.org/english/thewto_e/acc_e/a1_vietnam_e.htm'],
      ['Luật Đầu tư nước ngoài 1987','https://vbpl.moj.gov.vn/bonongnghiep/Pages/vbpq-toanvan.aspx?ItemID=2565&amp;Keyword='],
      ['Luật 55/2005','https://chinhphu.vn/default.aspx?docid=29335&amp;pageid=27160'],
      ['Luật 50/2005','https://vanban.chinhphu.vn/?classid=1&amp;docid=30015&amp;pageid=27160'],
      ['Luật 24/2018','https://vanban.chinhphu.vn/?classid=1&amp;docid=206114&amp;pageid=27160'],
      ['Luật 34/2018','https://vanban.chinhphu.vn/default.aspx?docid=206102&amp;pageid=27160'],
      ['Trung ương 7 khóa VII','https://tulieuvankien.dangcongsan.vn/van-kien-tu-lieu-ve-dang/hoi-nghi-bch-trung-uong/khoa-vii/nghi-quyet-so-07-nqhntw-hoi-nghi-lan-thu-7-bchtw-dang-khoa-vii-ve-phat-trien-cong-nghiep-cong-nghe-den-nam-2000-theo-huong-1141'],
      ['Nhà nước pháp quyền','https://mst.gov.vn/mot-so-van-de-ve-xay-dung-hoan-thien-nha-nuoc-phap-quyen-xa-hoi-chu-nghia-viet-197151031.htm'],
      ['Điều lệ Đại hội VI','https://tulieuvankien.dangcongsan.vn/van-kien-tu-lieu-ve-dang/dieu-le-dang/dieu-le-dang-do-dai-hoi-dai-bieu-toan-quoc-lan-thu-vi-cua-dang-thong-qua-264'],
      ['Nghị quyết Đại hội XIII','https://baochinhphu.vn/toan-van-nghi-quyet-dai-hoi-dai-bieu-toan-quoc-lan-thu-xiii-cua-dang-102288263.htm']],
    csdl:[['Database System Concepts · Mô hình ER','https://www.db-book.com/slides-dir/PDF-dir/ch6.pdf'],
      ['Database System Concepts · Quan hệ và đại số','https://www.db-book.com/slides-dir/PDF-dir/ch2.pdf'],
      ['Database System Concepts · Chuẩn hóa','https://www.db-book.com/slides-dir/PDF-dir/ch7.pdf'],
      ['PostgreSQL · JOIN, WHERE và GROUP BY','https://www.postgresql.org/docs/current/queries-table-expressions.html']],
    lttt:[['MIT OpenCourseWare · Information Theory','https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/pages/lecture-notes/'],
      ['MIT · Tín hiệu và hệ thống','https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/pages/lecture-notes/'],
      ['MIT · Hệ thống truyền tin số','https://ocw.mit.edu/courses/6-02-introduction-to-eecs-ii-digital-communication-systems-fall-2012/pages/lecture-slides/'],
      ['Tín hiệu giải tích và Hilbert','https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.hilbert.html']],
    qtm:[['Thứ tự xử lý GPO','https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing'],
      ['Phạm vi nhóm','https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups'],
      ['Chính sách mật khẩu chi tiết','https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/adac/fine-grained-password-policies'],
      ['DHCP','https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-top'],
      ['DNS','https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-top'],
      ['TCP · RFC 9293','https://www.rfc-editor.org/rfc/rfc9293'],
      ['DNS · RFC 1034','https://www.rfc-editor.org/rfc/rfc1034'],
      ['DNS · RFC 1035','https://www.rfc-editor.org/rfc/rfc1035'],
      ['DHCP · RFC 2131','https://www.rfc-editor.org/rfc/rfc2131'],
      ['Triển khai MSI','https://learn.microsoft.com/en-us/troubleshoot/windows-server/group-policy/use-group-policy-to-install-software']]
  };
  root.termCourses = Object.fromEntries(Object.entries(courses).map(([id,[name,tags,guide,scope]],i) =>
    [id,{id,name,tags,guide,scope,number:String(i+1).padStart(2,'0'),refs:refs[id]||[],lessons:[],chapters:[]}]));
  // Map saved lesson keys and keep the old question IDs when expanding a course.
  root.retainLessons = function(id,oldNumbers,questionIndex={}) {
    const course=root.termCourses[id];
    const version=id+'Version';
    const moved=new Map(oldNumbers.map((n,i)=>[id+'/'+(i+1),id+'/'+n]));
    for (const lesson of course.lessons) {
      lesson.quiz.forEach((q,i)=>{q.id=id+'-v2/'+lesson.number+'-'+i;});
    }
    oldNumbers.forEach((n,i)=>{
      course.lessons[n-1].quiz[questionIndex[n]||0].id=id+'/'+(i+1)+'-0';
    });
    course.upgrade=function(data) {
      if (data[version]>=2) return;
      const learned=[...moved].filter(([key])=>data[key]===true);
      for (const key of moved.keys()) delete data[key];
      for (const [,key] of learned) data[key]=true;
      for (const key of ['last',id+'/last']) {
        if (moved.has(data[key])) data[key]=moved.get(data[key]);
      }
      data[version]=2;
    };
  };
  root.register = function register(id, source) {
    const course = root.termCourses[id];
    let chapter, lesson;
    for (const raw of source.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      const content = line.slice(1).trim();
      if (line.startsWith('##')) {
        const [title,source] = line.slice(2).split('|');
        chapter = {title,source,number:course.chapters.length+1};
        course.chapters.push(chapter);
      } else if (line[0]==='#') {
        const number = course.lessons.length+1;
        lesson = {title:content,chapter,number,key:id+'/'+number,body:[],examples:[],solutions:[],quiz:[]};
        course.lessons.push(lesson);
      } else if ((id==='qtm'||id==='lttt'||id==='csdl'||id==='lsd') && line[0]==='@') {
        const [source,...steps]=content.split('|');
        lesson.source=source;
        lesson.flow=steps.map(step=>step.split(' / '));
      } else if (line[0]==='>') lesson.examples.push(content);
      else if (line[0]==='!') lesson.trap=content;
      else if (line[0]==='?') lesson.task=content;
      else if (line[0]==='=') lesson.solutions.push(content);
      else if (line[0]==='*') {
        const fields=content.split('|');
        if ((id==='qtm'||id==='lttt'||id==='csdl'||id==='lsd') && fields.length!==6) throw Error('Invalid answer fields in '+lesson.key);
        const [prompt,correct,b,c,d,reason] = fields;
        lesson.quiz.push({prompt,choices:[correct,b,c,d],reason,lesson:lesson.number,id:lesson.key+'-'+lesson.quiz.length});
      } else lesson.body.push(line);
    }
  };
})(globalThis);
