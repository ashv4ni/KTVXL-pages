// The same reader is used in the browser and by the integrity checks.
(function (root) {
  'use strict';
  const courses = {
    tcd: ['Toán chuyên đề','Số học, đại số Boole và thông tin toán','Đi từ phép chia có dư tới hệ đồng dư. Dùng bảng chân trị để biến đổi logic, rồi tập lập bảng xác suất và tính lượng tin.','Bài giảng 505 trang và tập bài tập 7 trang. Số trang chỉ vị trí trong PDF, có nhiều bước trình chiếu lặp.'],
    trr: ['Toán rời rạc','Logic, đếm, quan hệ, đồ thị và cây','Hãy tự vẽ lại đồ thị mỗi khi làm bài. Ghi rõ thứ tự xét đỉnh và kiểm tra kết quả bằng một bất biến như tổng bậc.','Học liệu 233 trang, tập Roi_rac, chuyên đề Dirichlet, đồ thị phẳng và các bộ câu hỏi.'],
    csdl: ['Lý thuyết cơ sở dữ liệu','Mô hình ER, đại số quan hệ và chuẩn hóa','Từ một quy tắc nghiệp vụ, vẽ mô hình, chuyển thành bảng rồi kiểm tra cách tách bảng bằng bao đóng và phản ví dụ.','Tám tập slide từ 01 đến 04.3 và bài tập ER, EER, quan hệ, thiết kế, phụ thuộc hàm.'],
    lttt: ['Cơ sở lý thuyết truyền tin','Entropy, kênh, mã hóa và tín hiệu','Theo một bản tin từ nguồn tới máy thu. Trước mỗi phép tính hãy xác định đơn vị, chiều ma trận và quy ước đánh số bit.','Ưu tiên bốn chương PDF AT18. Đối chiếu AT16, ghi chú chương 4 và dạng bài trong đề quét.'],
    ttattt: ['Thuật toán trong an toàn thông tin','Số lớn, số nguyên tố và đối sánh mẫu','Làm tay với đầu vào nhỏ, viết bất biến, rồi thử chương trình với dữ liệu biên. Phân biệt câu hỏi lý thuyết với yêu cầu lập trình.','Bài giảng 208 slide, bộ 45 bài, ghi chú KMP và Boyer–Moore. Số bài là số trong bản gửi sinh viên.'],
    qtm: ['Quản trị mạng máy tính','Từ TCP/IP đến quản trị Windows Server và Linux','Theo chân Mai từ lúc máy nhận địa chỉ đến khi lưu báo cáo trên máy chủ. Trước mỗi lần đổi thông số, hãy dự đoán kết quả rồi giải thích bằng một phép tính hoặc một quan sát.','Giáo trình Quản trị mạng máy tính 2K8 (325 trang PDF), 7 chương và 3 phụ lục. Đối chiếu slide, Lab 1–8, TH1–TH7, bài PowerShell và các dạng đề thực hành. Số trang theo trang in trong giáo trình. Phần TCP/IP bổ sung giúp đọc hiểu các bài quản trị. Các thao tác Windows theo bản 2008 và 2012 của phòng thực hành, tên menu có thể khác ở phiên bản mới.'],
    ta2: ['Tiếng Anh 2','Ngữ pháp, đọc hiểu, viết và thuyết trình','Đọc cả câu trước khi chọn. Khi chữa, giải thích bằng dấu hiệu thời gian, cấu trúc ngữ pháp hoặc dẫn chứng từ đoạn văn.','Nguồn có đề giữa kỳ dạng PDF, ảnh và kịch bản thuyết trình. Chưa có đề cương trọn kỳ hay âm thanh luyện nghe.'],
    lsd: ['Lịch sử Đảng Cộng sản Việt Nam','Văn kiện, bối cảnh và các bước chuyển lịch sử','Đặt sự kiện trên dòng thời gian, giải thích nguyên nhân thay đổi chủ trương rồi so sánh hai mốc bằng cùng một tiêu chí.','Giáo trình 2021–2022, bài giảng 205 trang, bộ trắc nghiệm và ghi chú. Trình bày theo phạm vi bài giảng đến Đại hội XIII.'],
  };
  const refs = {
    lttt:[['MIT OpenCourseWare · Information Theory','https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/pages/lecture-notes/']],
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
      } else if (id==='qtm' && line[0]==='@') {
        const [source,...steps]=content.split('|');
        lesson.source=source;
        lesson.flow=steps.map(step=>step.split(' / '));
      } else if (line[0]==='>') lesson.examples.push(content);
      else if (line[0]==='!') lesson.trap=content;
      else if (line[0]==='?') lesson.task=content;
      else if (line[0]==='=') lesson.solutions.push(content);
      else if (line[0]==='*') {
        const [prompt,correct,b,c,d,reason] = content.split('|');
        lesson.quiz.push({prompt,choices:[correct,b,c,d],reason,lesson:lesson.number,id:lesson.key+'-'+lesson.quiz.length});
      } else lesson.body.push(line);
    }
  };
})(globalThis);
