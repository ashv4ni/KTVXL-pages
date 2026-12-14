
'use strict';
// Each case includes a prompt, a worked marking guide, and optionally a Python listing.
const practicum = {
  tcd: [
    ['Hệ có môđun không nguyên tố cùng nhau · 15 phút',
      'Tìm mọi x thỏa 18x ≡ 30 (mod 42) và x ≡ 8 (mod 10). Tính số nghiệm trong [0,300] và thử lại một nghiệm bằng phép chia.',
      '3 điểm. ƯCLN(18,42) = 6 chia 30. Rút cả ba số, còn 3x ≡ 5 (mod 7). Nghịch đảo 3 là 5 nên x ≡ 4 (mod 7).',
      '4 điểm. Đặt x = 4 + 7t. Điều kiện sau là 7t ≡ 4 (mod 10), tức t ≡ 2 (mod 10). Do đó x = 18 + 70k.',
      '3 điểm. k = 0,1,2,3,4 cho 5 nghiệm, lớn nhất 298. Thử x = 18 thì 18·18 = 324 = 7·42 + 30 và 18 dư 8 khi chia 10.'],
    ['Chứng minh chia hết theo n · 12 phút',
      'Với n nguyên không âm, chứng minh $7^{n+2}+8^{2n+1}$ chia hết cho 57. Giải lại bằng quy nạp và nêu cách nhận ra thừa số chung.',
      '4 điểm. Quan sát 8² = 64 ≡ 7 modulo 57. Khi đó biểu thức đồng dư $49\\cdot7^n+8\\cdot7^n=57\\cdot7^n$, nên dư 0.',
      '4 điểm. Gọi biểu thức là Aₙ. A₀ = 49+8 = 57. Từ $A_{n+1}-7A_n=(64-7)8^{2n+1}$ suy ra nếu 57 chia Aₙ thì cũng chia số hạng kế.',
      '2 điểm. Cả hai lời giải đều bắt nguồn từ việc so sánh hai hệ số nhân qua một bước n, là 7 và 64.'],
    ['Từ chân trị đến cổng NAND · 15 phút',
      'Bộ điều khiển bật đèn khi ít nhất hai trong ba cảm biến x,y,z bằng 1. Viết tập minterm, rút gọn bằng Karnaugh, thực hiện với cổng NAND cho phép ba đầu vào.',
      '3 điểm. Chỉ số theo xyz là 3,5,6,7, tương ứng 011,101,110,111.',
      '4 điểm. Ghép 3–7 cho yz, 5–7 cho xz, 6–7 cho xy. Kết quả xy + xz + yz. Mỗi ô 3,5,6 cần một nhóm riêng, nên không thể bỏ bất kỳ hạng nào.',
      '3 điểm. Ba NAND đầu tạo phủ định của từng tích. Đưa ba kết quả vào một NAND ba đầu vào. De Morgan cho đúng tổng ba tích. Kiểm tra 100 tắt, 110 bật.'],
    ['Xưởng sản xuất và giá trị của thông tin · 18 phút',
      '40% sản phẩm tới từ A, còn lại từ B. Tỷ lệ loại tốt của A là 90%, B là 20%. Gọi X là xưởng, Y là loại tốt hoặc lỗi. Tính xác suất thuộc A khi đã biết tốt, H(X), H(Y), H(X,Y), I(X;Y) và H(X|Y). Dùng bit.',
      '3 điểm. Bảng theo hàng A,B và cột tốt,lỗi là (0,36  0,04) và (0,12  0,48). Tổng cột tốt 0,48, nên hậu nghiệm A là 0,36/0,48 = 0,75.',
      '4 điểm. Dùng −Σp log₂p với biên hàng (0,4  0,6) được 0,97095. Biên cột (0,48  0,52) cho 0,99885. Bốn ô chung cho 1,59171.',
      '3 điểm. I = 0,97095+0,99885−1,59171 ≈ 0,37809. H(X|Y) = 1,59171−0,99885 = 0,59286. X biết thêm từ kết quả kiểm phẩm khoảng 0,378 bit mỗi sản phẩm.']
  ],
  trr: [
    ['Đếm lịch trực theo hai cách · 15 phút',
      'Phân 5 ngày có thứ tự cho An, Bình và Chi. Mỗi ngày một người trực và ai cũng có ít nhất một ngày. Đếm theo bao hàm loại trừ rồi kiểm bằng phân hoạch.',
      '4 điểm. Có 3⁵ cách nếu không ràng buộc. Trừ 3·2⁵ trường hợp vắng ít nhất một người theo từng tên, cộng lại 3 trường hợp chỉ có một người. Kết quả 150.',
      '4 điểm. Mẫu 3,1,1 cho 3·10·2 = 60 lịch. Mẫu 2,2,1 cho 3·5·6 = 90. Tổng 150.',
      '2 điểm. Trong mẫu 2,2,1, sau khi chọn người trực một hôm, hai người còn lại có tên phân biệt. Chọn ngày cho người theo thứ tự tên trước, người kia nhận phần còn lại.'],
    ['Quan hệ chia hết và sơ đồ Hasse · 15 phút',
      'Xét các ước dương của 12. Liệt kê cặp phủ trong sơ đồ Hasse theo quan hệ chia hết. Tìm infimum, supremum của {4,6}. Chứng minh đây là thứ tự bộ phận.',
      '3 điểm. Tập {1,2,3,4,6,12}. Mỗi số chia chính nó. Hai số nguyên dương chia lẫn nhau thì bằng nhau. Nếu a chia b, b chia c thì a chia c.',
      '4 điểm. Các cạnh phủ đi lên là 1–2, 1–3, 2–4, 2–6, 3–6, 4–12, 6–12. Không nối 1–6 vì có trung gian.',
      '3 điểm. Các cận dưới của 4,6 là 1,2 nên cận dưới lớn nhất là 2. Cận trên nhỏ nhất là 12. Không có thứ tự toàn phần vì 4 và 6 không so sánh được.'],
    ['Một đồ thị, bốn thuật toán · 25 phút',
      'Đồ thị vô hướng có các cạnh AB=4, AC=1, BC=2, BD=1, CD=5, CE=9, DE=3. Duyệt BFS và DFS đệ quy từ A theo thứ tự chữ cái. Tìm đường ngắn nhất từ A tới E. Dùng Kruskal tìm cây khung nhỏ nhất. Có đường Euler không?',
      '2 điểm. BFS A,B,C,D,E. DFS A,B,C,D,E. Hai thứ tự tình cờ trùng nhưng cây khác, chẳng hạn cha C lần lượt là A và B.',
      '3 điểm. Dijkstra lần lượt chốt A0, C1, B3, D4, E7. Cha của E là D, của D là B, của B là C, của C là A. Giá trị 7 là tổng 1+2+1+3.',
      '3 điểm. Kruskal lấy AC, BD, BC, DE, tổng 7. Các cạnh trước DE tạo chu trình nếu cả hai đầu đã thuộc cùng cây.',
      '2 điểm. Bậc A,B,C,D,E lần lượt 2,3,4,3,2 nên có đường Euler mở B–A–C–B–D–C–E–D. Không có chu trình Euler.'],
    ['Tô màu và tính phẳng · 12 phút',
      'Một vòng sáu đỉnh kèm một đỉnh trung tâm nối với cả sáu. Tính số cạnh, số miền của một cách vẽ phẳng, sắc số và số cạnh cần bỏ để thu được cây khung.',
      '3 điểm. Vòng có 6 cạnh, thêm 6 nan là 12 cạnh, 7 đỉnh. Vẽ tâm bên trong không giao nhau. Có 12−7+2 = 7 miền kể cả ngoài.',
      '4 điểm. Ba đỉnh gồm tâm và hai đỉnh kề trên vòng tạo tam giác, buộc ít nhất 3 màu. Vòng chẵn tô xen kẽ hai màu, tâm màu thứ ba. Vậy sắc số bằng 3.',
      '3 điểm. Giữ 6 nan và bỏ 6 cạnh vòng tạo một cây sao. Mọi cây khung đều đúng 7−1 = 6 cạnh.']
  ],
  csdl: [
    ['Từ đăng ký môn đến lược đồ · 20 phút',
      'Mỗi học phần mở nhiều lớp theo kỳ. Mỗi lớp có đúng một giảng viên, có thể trống. Một sinh viên được học lại ở kỳ sau nhưng tối đa một lớp của mỗi học phần trong cùng kỳ. Ghi điểm theo lượt đăng ký. Thiết kế khóa và ràng buộc.',
      '3 điểm. Tạo SV(MaSV,Ten), GV(MaGV,Ten), HP(MaHP,Ten). Mỗi bảng dùng mã tương ứng làm khóa. Tạo LOP(MaHP,Ky,Nhom,MaGV) với khóa (MaHP,Ky,Nhom), MaGV bắt buộc và tham chiếu GV.',
      '4 điểm. DK(MaSV,MaHP,Ky,Nhom,Diem) khóa (MaSV,MaHP,Ky). Cả cụm (MaHP,Ky,Nhom) tham chiếu lớp. MaSV tham chiếu SV. Điểm có thể chưa có khi mới đăng ký.',
      '3 điểm. Thử hai bộ cùng sinh viên, học phần và kỳ, khác nhóm. Khóa DK từ chối đúng yêu cầu. Nếu đưa Nhom vào khóa mà thiếu ràng buộc duy nhất riêng, hai bộ đó lại được chấp nhận.'],
    ['Tìm toàn bộ khóa · 20 phút',
      'Dựa trên dạng câu 5d trong Bài tập thiết kế CSDL. R(A,B,C,D,E,F), phụ thuộc AB→C, C→B, ABD→E, F→A. Tìm tất cả khóa, dạng chuẩn cao nhất nếu quan hệ ở 1NF, rồi tổng hợp 3NF.',
      '3 điểm. D và F bắt buộc vì không có ở vế phải. DF⁺ = DFA, thiếu cả B và C. Phải thêm ít nhất B hoặc C vì không luật nào tạo được một trong hai nếu thiếu cả hai.',
      '3 điểm. BDF cho A nhờ F, rồi C và E. CDF cho B và A rồi E. Hai khóa tối thiểu là BDF, CDF. Thuộc tính ngoài khóa A và E. F→A là phụ thuộc bộ phận nên chỉ đạt 1NF.',
      '4 điểm. Phủ đã tối thiểu. Tạo ABC, CB, ABDE, FA. Bỏ CB vì nằm trong ABC, thêm BDF vì chưa mảnh nào chứa khóa. Được ABC, ABDE, FA, BDF. Mỗi luật có nơi kiểm tra.'],
    ['Phép chia và bẫy tên trùng · 15 phút',
      'SV(Ma,Ten) gồm (1,An),(2,An),(3,Bình). DK(Ma,Mon) gồm (1,X),(1,Y),(2,Y). BATBUOC gồm X và Y. Tìm người đủ tất cả môn, người chưa học môn X và người chưa đăng ký. Nếu danh sách bắt buộc rỗng thì kết quả thứ nhất theo miền SV là gì?',
      '4 điểm. Tạo U = π_Ma(SV). Kết quả thứ nhất là U − π_Ma((U × BATBUOC) − DK) = {1}. Nối lại SV lấy tên nhưng vẫn giữ mã.',
      '3 điểm. Người chưa học X là {2,3}. Chưa đăng ký là {3}. Lấy tên An trước khi làm phép hiệu sẽ trộn hai người.',
      '3 điểm. Khi BATBUOC rỗng không có cặp nào bị thiếu, cả 1,2,3 đều thỏa. Nếu dùng thương trực tiếp DK ÷ BATBUOC thì miền ứng viên chỉ có 1,2.'],
    ['Chase cho ba mảnh · 15 phút',
      'R(ABCD), F = {A→B, B→C, C→D}. Kiểm phép tách AB, BC, CD bằng bảng chase và xét bảo toàn phụ thuộc.',
      '3 điểm. Tạo hàng thứ nhất (a₁,a₂,b₁₃,b₁₄), thứ hai (b₂₁,a₂,a₃,b₂₄), thứ ba (b₃₁,b₃₂,a₃,a₄). Mỗi ký hiệu b còn thiếu phải khác nhau.',
      '4 điểm. Hai hàng đầu cùng a₂ nên B→C buộc ô C hàng đầu bằng a₃. Lúc này ba hàng cùng a₃ nên C→D buộc D hai hàng đầu thành a₄. Hàng đầu đã toàn a, phép nối không mất.',
      '3 điểm. A→B nằm trong AB, B→C nằm trong BC, C→D trong CD. Bảo toàn đầy đủ. Không được suy ngược rằng bất kỳ phép tách bảo toàn phụ thuộc nào cũng nối không mất.']
  ],
  lttt: [
    ['Kênh không đối xứng · 20 phút',
      'X phát 0 với xác suất 0,4. Hàng chuyển khi phát 0 là (0,9  0,1), khi phát 1 là (0,2  0,8). Tính tỷ lệ sai bit, xác suất phát 0 khi nhận 1, H(Y|X) và I(X;Y). Nếu dùng kênh 500 lần/s, lượng tin tương hỗ mỗi giây là bao nhiêu?',
      '3 điểm. Bảng đồng thời theo thứ tự 00,01,10,11 là 0,36, 0,04, 0,12, 0,48. Xác suất sai = 0,16. Nhận 1 có xác suất 0,52, hậu nghiệm X=0 bằng 0,04/0,52 = 1/13.',
      '4 điểm. H(Y|X) = 0,4h₂(0,1) + 0,6h₂(0,2) ≈ 0,62076. H(Y) = h₂(0,48) ≈ 0,99885 nên I ≈ 0,37809 bit/lần.',
      '3 điểm. Nhân 500 cho khoảng 189,05 bit/s. Chưa cực đại hóa theo phân phối vào nên chưa thể gọi đây là dung lượng kênh.'],
    ['Mã nguồn ghép mã kênh · 20 phút',
      'Nguồn không nhớ phát A,B,C,D,E với xác suất 0,35, 0,25, 0,20, 0,15, 0,05. Lập mã Huffman nhị phân, kiểm Kraft và ước tính tốc độ truyền nếu phát 1000 ký hiệu/s rồi mã hóa Hamming (7,4).',
      '4 điểm. Ghép 0,05 và 0,15 thành 0,20. Ghép với 0,20 được 0,40. Ghép 0,25 và 0,35 thành 0,60 rồi ghép gốc. Một mã đúng là A=11, B=10, C=00, D=011, E=010.',
      '3 điểm. Kraft = 3/4+2/8 = 1. L = 2·0,8 + 3·0,2 = 2,2 bit. Tổng trọng số ghép 0,2+0,4+0,6+1 cũng bằng 2,2.',
      '3 điểm. Tốc độ sau nén 2200 bit/s. Mỗi bốn bit thành bảy, tốc độ dài hạn 3850 bit/s nếu bỏ qua bit đệm và tiêu đề.'],
    ['Chia đa thức và định vị lỗi · 15 phút',
      'Thông tin 1010, g = 1011. Lập từ mã hệ thống. Giả sử lỗi đơn tại bit thứ ba từ phải, tìm hội chứng và giải thích giới hạn của kết luận.',
      '4 điểm. 1010000 XOR 1011000 = 0001000. Lấy 1000 XOR 1011 = 0011. Dư ba bit là 011, từ mã 1010011.',
      '3 điểm. Lật vị trí thứ ba từ phải là cộng 0000100. Nhận 1010111. Vì từ mã chia hết g nên hội chứng là phần dư của x², tức 100.',
      '3 điểm. Dư xác định mẫu trong giả thiết lỗi đơn với các dư xⁱ phân biệt cho i từ 0 đến 6. Lỗi nhiều bit có thể cùng hội chứng.'],
    ['Lấy mẫu, lượng tử và thông lượng · 15 phút',
      'Tín hiệu thông thấp 3 kHz, lấy 8 k mẫu/s và lượng tử 256 mức đều. Kênh băng 10 kHz có SNR 15 dB. Bỏ qua mào đầu. Dòng PCM truyền trực tiếp có vượt giới hạn Shannon không?',
      '3 điểm. 8000 > 6000 nên thỏa lấy mẫu lý tưởng. 256 mức cần 8 bit/mẫu. Dòng 64 000 bit/s.',
      '4 điểm. S/N = 10^1,5 ≈ 31,62. C = 10 000 log₂(1+31,62) ≈ 50 278 bit/s. Dòng gốc vượt C.',
      '3 điểm. Phải giảm tốc độ nguồn xuống dưới khoảng 78,56% tốc độ ban đầu hoặc thay đổi điều kiện kênh. Không tự hạ tốc độ lấy mẫu xuống dưới 6 kHz khi vẫn giữ nguyên băng tín hiệu.']
  ]
};


practicum.qtm = [
  ['Đề thực hành 20 phút · Máy in',
    'Chuẩn bị trước hai máy ảo đã có miền lab và một máy in thử. Dựng OU Công ty gồm Kế toán và Kỹ thuật. Mỗi phòng có một trưởng phòng và hai nhân viên, mỗi người một máy. Nhân viên làm thứ Hai–thứ Sáu từ 8h đến trước 17h, trưởng phòng đến trước 19h. Kế toán hết hạn ngày 30/6 năm học. Trưởng phòng chỉ được tạo người dùng trong OU mình. Nhân viên in được, trưởng phòng quản lý tài liệu in.',
    'Phút 0–6 · 3 điểm. Mở ADUC, tạo OU cha, hai OU con và đối tượng đúng phòng bằng New. Lập danh sách 6 tài khoản và 6 máy có tên duy nhất. Qua Properties → Account → Log On To khai báo đúng máy. Phân biệt đối tượng máy trong AD với thao tác gia nhập miền của máy thật.',
    'Phút 6–10 · 2 điểm. Trong Account đặt Logon Hours theo hai khung giờ và Account expires theo phạm vi Kế toán. Mở lại một tài khoản mỗi loại để đối chiếu ngày và giờ. Ghi rõ ngày cuối được phép khi giao diện dùng End of.',
    'Phút 10–14 · 2 điểm. Tạo nhóm quản lý cho từng phòng, thêm đúng trưởng phòng. Trên OU chọn Delegate Control, chọn tác vụ tùy chỉnh theo loại User và chỉ quyền tạo đối tượng được yêu cầu. Kiểm tra không ủy quyền nhầm lên OU cha.',
    'Phút 14–20 · 3 điểm. Trong Print Management chia sẻ hàng đợi thử. Qua Printer Properties → Security gán Print cho nhân viên, Manage Documents cho trưởng phòng. Trong Advanced kiểm thời gian và separator page nếu đề yêu cầu. Từ PC thử gửi lệnh, chụp hàng đợi và bảng quyền.'],
  ['Đề thực hành 20 phút · Thư mục',
    'Giữ cơ cấu hai phòng và giới hạn giờ như bài trước. Tạo vùng dùng chung có BaoCao và MauBieu. Kế toán sửa BaoCao, Kỹ thuật chỉ đọc. Cả hai chỉ đọc MauBieu. Lập ma trận quyền và kiểm tra bằng tài khoản mẫu.',
    '5 điểm. Hoàn thành tổ chức và lịch tài khoản như hai phần đầu bài trước. Không cấp trực tiếp từng người nếu có thể biểu diễn bằng nhóm. Lập bảng hai hàng theo phòng, hai cột theo thư mục.',
    '2 điểm. Ủy quyền theo OU như bài trước rồi kiểm soát đúng phạm vi. Lập các nhóm tài nguyên Read và Modify. Đối chiếu thành viên lồng nhau trước khi xác nhận.',
    '3 điểm. Qua Advanced Sharing cấp đủ quyền share cho mức thao tác cần thiết. Ở Security của từng thư mục đặt NTFS theo ma trận, kiểm quyền kế thừa. Từ PC, thử mở cả hai thư mục theo đường dẫn chia sẻ và tạo một tệp mẫu trong mỗi thư mục. Chỉ Kế toán được tạo ở BaoCao. Ghi cả phép thử bị từ chối đúng dự kiến.'],
  ['Đề thực hành 20 phút · GPO',
    'Dùng miền và hai phòng như bài đầu. Áp hình nền chung cho phòng Kỹ thuật. Đặt màn hình chờ cho người dùng Kế toán. Xác định cần làm gì nếu chính sách báo áp dụng nhưng không thấy hình nền.',
    '3+2+2 điểm. Kiểm OU và danh sách tài khoản, điều kiện giờ và máy, ủy quyền đúng phạm vi. Dành 14 phút cho ba phần này. Dùng một người mẫu mỗi phòng để kiểm tra chéo.',
    '3 điểm. Trong Group Policy Management tạo hai GPO và liên kết đúng OU. Nhánh User Configuration → Policies → Administrative Templates, tìm Desktop Wallpaper trong Desktop và thiết lập screen saver trong Control Panel → Personalization theo bản lab. Kiểm tra phạm vi bằng báo cáo chính sách trên máy khách và đăng nhập lại. Nếu có GPO nhưng thiếu ảnh, kiểm đường dẫn dùng chung, quyền đọc của người dùng và định dạng tệp, không suy ra chính sách bị lỗi từ biểu hiện này.'],
  ['Tình huống vận hành · DNS, DHCP, phục hồi',
    'Sau khi di chuyển PC sang mạng thử mới, máy nhận 192.168.30.28/24, DNS thuộc mạng cũ, không tìm được miền. Tệp báo cáo bị xóa lúc 11:20. Có bản đầy đủ Chủ nhật và bản tăng dần vào 08:00 mỗi ngày. Hãy lập thứ tự kiểm tra và khôi phục nếu hôm nay là thứ Tư.',
    '3 điểm. Xác nhận đúng scope và lease trên máy chủ, kiểm tùy chọn DNS và tên miền trên máy khách. DNS ở mạng khác có thể vẫn hợp lệ nếu định tuyến được, nên phải kiểm xem nó có phục vụ đúng miền.',
    '3 điểm. Sau khi sửa cấu hình được ủy quyền trong mạng lab, nhận lại cấu hình thuê và đối chiếu phân giải tên đầy đủ của dịch vụ nội bộ. Tách kết quả tìm tên với kiểm tra quyền đọc.',
    '4 điểm. Dùng bản đầy đủ Chủ nhật, rồi các bản tăng dần thứ Hai, Ba, Tư theo thứ tự. Khôi phục sang vị trí khác và so nội dung, quyền, thời điểm. Khoảng thay đổi chưa sao lưu từ 08:00 đến 11:20 là 3 giờ 20 phút.']
];
practicum.ta2 = [
  ['Reading · Tìm bằng chứng trong một thông báo',
    'Last September, the city library started opening at seven on weekdays. The change was meant to help students who had early classes. During the first month, however, most visitors before eight were hospital workers returning from night shifts. The library kept its new hours and added a quiet reading area in November. It has not changed its weekend timetable.',
    'Answer in English. (1) Why did the library change its hours? (2) Who actually used the extra hour most during the first month? (3) What does “its” in the final sentence refer to? (4) Did the library start opening earlier on Sundays? (5) Write a title that covers both the plan and the result.',
    '2 điểm mỗi câu. (1) To help students with early classes. Meant to diễn tả mục tiêu. (2) Hospital workers coming off night shifts. However chuyển từ dự định sang thực tế. (3) The city library. (4) No. Its weekend hours stayed the same. Sunday thuộc weekend. (5) An early opening helps unexpected readers. Chấp nhận tiêu đề khác nêu được kết quả ngoài dự tính.'],
  ['Reading · Điền từ theo mạch nghĩa',
    'Mai used to (1) ___ [take / taking] the bus. She has cycled to college (2) ___ [for / since] September. (3) ___ [Although / Despite] the longer journey, she enjoys it. Her bike, (4) ___ [which / that] she bought second-hand, works well. She hopes (5) ___ [to join / joining] a cycling club.',
    '2 điểm mỗi chỗ nếu giải thích được. (1) take vì used to + V chỉ thói quen cũ. (2) since vì September là mốc bắt đầu. (3) Despite vì theo sau là cụm danh từ. (4) which trong mệnh đề bổ sung về vật. (5) to join vì hope nhận to + V.',
    'Dịch đối chiếu. Mai từng đi xe buýt. Cô đi xe đạp đến trường từ tháng Chín. Dù hành trình dài hơn, cô vẫn thích. Chiếc xe mua lại hoạt động tốt và cô hy vọng sẽ tham gia một câu lạc bộ xe đạp.'],
  ['Writing · Năm câu sửa lỗi',
    'Mỗi câu có một lỗi. Viết lại cả câu và giải thích. (1) The furniture are expensive. (2) I have visited Hue last summer. (3) She asked me where did I live. (4) They suggested to change the date. (5) He was very tiring after the journey.',
    'Mỗi câu 1 điểm sửa và 1 điểm lý do. (1) The furniture is expensive. Furniture không đếm được. (2) I visited Hue last summer. Khoảng đã kết thúc. (3) She asked me where I lived. Câu gián tiếp không đảo did.',
    '(4) They suggested changing the date. Suggest + V-ing. (5) He was very tired after the journey. Người cảm thấy mệt. Có thể nói The journey was tiring để mô tả chuyến đi.'],
  ['Speaking · Một phút trình bày, hai câu hỏi',
    'Chọn một người hoặc công trình bạn biết. Chuẩn bị 5 ý bằng tiếng Anh, không chép cả đoạn. Nói 60–90 giây, sau đó tự trả lời “Why did you choose this topic?” và “What did you learn from it?”',
    'Mở bằng I chose … because …, nêu một sự kiện có thời gian bằng In …, rồi giải thích tác động với This mattered because … . Chuyển ý bằng Although … và khép lại bằng What I learned was … .',
    'Tự chấm mỗi mục tối đa 2 điểm. Mở và kết rõ. Ví dụ đúng và có mốc. Dùng thì hợp lý. Phát âm nghe rõ khi nghe lại. Trả lời hai câu bằng ý của mình. Nếu vấp, ghi lại cụm từ gây vấp và thử nói lại không nhìn câu hoàn chỉnh.']
];
practicum.lsd = [
  ['Phân tích hai văn kiện năm 1930 · 20 phút',
    'So sánh Cương lĩnh chính trị đầu tiên và Luận cương tháng 10/1930 theo tác giả, nhiệm vụ dân tộc và giai cấp, lực lượng, ý nghĩa. Viết kết luận nêu được điểm giống lẫn khác.',
    '2 điểm. Gắn Nguyễn Ái Quốc với hội nghị hợp nhất đầu năm. Gắn Trần Phú với Luận cương tháng 10. Không dùng tên văn kiện thay cho tên hội nghị.',
    '3 điểm. Cả hai hướng tới chống đế quốc và phong kiến, đề cập vai trò lãnh đạo của Đảng, công nhân và nông dân, quan hệ với phong trào thế giới.',
    '3 điểm. Theo giáo trình, Cương lĩnh đầu tiên nhấn mạnh độc lập dân tộc và khả năng tập hợp rộng. Luận cương coi trọng đấu tranh giai cấp, vấn đề ruộng đất và có hạn chế trong đánh giá các lực lượng khác.',
    '2 điểm. Kết nối yêu cầu giải phóng dân tộc trong xã hội thuộc địa với sự điều chỉnh chiến lược những năm 1939–1941. Tránh viết rằng một trong hai văn kiện hoàn toàn bỏ qua nhiệm vụ còn lại.'],
  ['Từ vận động dân chủ đến tháng Tám · 25 phút',
    'Chứng minh chủ trương thay đổi theo hoàn cảnh từ 1936 đến 1945. Dùng ít nhất ba mốc hội nghị và phân biệt điều kiện chủ quan với khách quan.',
    '2 điểm. Nêu nguy cơ phát xít, bối cảnh Mặt trận Nhân dân Pháp và nhiệm vụ trước mắt năm 1936. Dẫn một hình thức đấu tranh công khai.',
    '3 điểm. Chiến tranh thế giới làm thay đổi tình thế. Đặt Hội nghị 6 (1939), 7 (1940), 8 (1941) theo tiến trình mở đầu, tiếp tục, hoàn chỉnh. Nối sự thành lập Việt Minh với yêu cầu tập hợp lực lượng.',
    '3 điểm. Đối chiếu sự kiện 9/3 với chỉ thị 12/3/1945, rồi sự đầu hàng của Nhật tháng 8 với chủ trương tổng khởi nghĩa. Sự chuẩn bị tổ chức là điều kiện chủ quan, biến động quốc tế là điều kiện khách quan.',
    '2 điểm. Phân biệt Hội nghị toàn quốc với Quốc dân Đại hội, dùng mốc 19/8 và 2/9 minh họa kết quả.'],
  ['Đặt đúng sự kiện vào đúng giai đoạn · 10 phút',
    'Sắp xếp các thẻ sau rồi nói ý nghĩa mỗi thẻ trong một câu. Đại hội III, Genève, Hiến pháp đầu tiên, Paris, Đại hội II, Tổng tuyển cử chung sau thống nhất, Đồng khởi Bến Tre, Tiếp quản Hà Nội, ngày 30/4, đổi tên nước sau thống nhất.',
    'Mỗi mốc đúng vị trí và ý nghĩa được 1 điểm. 9/11/1946 Hiến pháp đầu tiên. 2/1951 Đại hội II với tên Đảng Lao động Việt Nam. 7/1954 Genève về đình chỉ chiến sự. 10/10/1954 tiếp quản Hà Nội. 1/1960 Đồng khởi ở Bến Tre.',
    '9/1960 Đại hội III xác định nhiệm vụ hai miền. 27/1/1973 ký Paris. 30/4/1975 chiến tranh kết thúc. 25/4/1976 tổng tuyển cử chung. 2/7/1976 Quốc hội quyết định tên nước.'],
  ['Đổi mới và cách phân biệt đại hội · 20 phút',
    'Giải thích vì sao năm 1986 vừa có tính bước ngoặt vừa kế thừa quá trình tìm tòi. So sánh Cương lĩnh 1991 với bản bổ sung 2011. Đưa một ví dụ để phân biệt chủ trương và kết quả.',
    '3 điểm. Nêu khó khăn trước đổi mới, ba bước tháng 8/1979, tháng 6/1985 và tháng 8/1986. Gắn từng mốc với sản xuất, giá–lương–tiền, cơ cấu và quản lý.',
    '2 điểm. Đại hội VI năm 1986 chuyển thành đường lối đổi mới toàn diện và nêu ba chương trình kinh tế lớn.',
    '3 điểm. Đại hội VII thông qua Cương lĩnh 1991 với sáu đặc trưng, bảy phương hướng. Đại hội XI năm 2011 bổ sung thành tám đặc trưng, tám phương hướng. Ví dụ, bản 2011 nêu rõ xây dựng Nhà nước pháp quyền xã hội chủ nghĩa trong hệ đặc trưng.',
    '2 điểm. Phân biệt chủ trương chủ động hội nhập kinh tế quốc tế với sự kiện Việt Nam trở thành thành viên WTO vào năm 2007. Nêu rõ đây là ví dụ cho quá trình nhiều năm.']
];


practicum.ttattt = [
  ['Câu 1, 3, 6, 8, 10, 26 · Phân tích thừa số',
    'Viết hàm trả về các cặp (p,e) của n dương. Dùng chung một lần phân tích để tính số ước, tổng ước và kiểm tra các lớp số trong đề. Thử 1, 8, 12, 24, 36 và 49.',
    'Chia liên tiếp cho từng d từ 2, đồng thời giảm n. Khi d² > n, nếu phần còn lại lớn hơn 1 thì nó là nguyên tố. Với n = 1, danh sách rỗng, tích rỗng bằng 1.',
    `~def factors(n):
    if n < 1:
        raise ValueError("n phai duong")
    out, d = [], 2
    while d*d <= n:
        e = 0
        while n % d == 0:
            n //= d
            e += 1
        if e:
            out.append((d, e))
        d += 1
    if n > 1:
        out.append((n, 1))
    return out

def stats(n):
    tau = sigma = 1
    ps = factors(n)
    for p, e in ps:
        tau *= e + 1
        sigma *= (p**(e+1)-1)//(p-1)
    return tau, sigma, len(ps), sum(p for p,e in ps)`,
    'Câu 1 lọc τ = 4, câu 8 lọc τ = 3, câu 10 lấy giá trị thứ nhất và thứ ba của stats. Câu 3 kết hợp n + σ + τ − tổng nguyên tố − số nguyên tố phân biệt. Với 24 kết quả là 85.',
    'Câu 6 đặt s(n)=σ(n)−n. Chỉ in n < m = s(n) < N khi s(m)=n. Ví dụ 220 và 284. Câu 26 dùng mọi e ≥ 2. Số 36 đạt, 12 không đạt. Quy ước số mạnh mẽ chuẩn tính cả 1, cần ghi nếu đề yêu cầu loại 1.',
    'Tự chấm 4 điểm phân tích đúng, 3 điểm công thức và 3 điểm loại số hoàn hảo khi xét cặp thân thiết, không in cặp đảo và xử lý 1.'],
  ['Câu 2, 4, 5, 9, 11, 15, 16, 21, 23 · Một bảng sàng',
    'Cài sàng và mảng tiền tố để đếm và tính tổng trong đoạn đóng. Viết rõ cách xử lý khi đoạn rỗng và khi N lớn tới mức không thể giữ cả bảng.',
    `~def sieve(n):
    if n < 0:
        raise ValueError("n phai khong am")
    prime = [True]*(n+1)
    prime[0] = False
    if n >= 1:
        prime[1] = False
    for p in range(2, n+1):
        if p*p > n:
            break
        if prime[p]:
            for j in range(p*p, n+1, p):
                prime[j] = False
    return prime

def prefixes(n):
    count, total = [0], [0]
    for x, ok in enumerate(sieve(n)):
        count.append(count[-1] + int(ok))
        total.append(total[-1] + (x if ok else 0))
    return count, total`,
    'Tiền tố ở i tính đến trước i. Câu 4,5 lấy P[B+1]−P[A] khi 0 ≤ A ≤ B, quy ước 0 nếu A > B. Câu 9,11 là A=0. Trên [1,10] có 4 số, tổng 17 nên câu 23 trả YES. Dùng hàm kiểm tra riêng cho tổng khi vượt N.',
    'Câu 2 dùng khoảng từ 10^(N−1) tới 10^N−1. Với 10 chữ số, dùng sàng phân đoạn và xuất dần, không giữ mọi đáp án. Câu 15 duyệt p và p+2 cùng nguyên tố. Câu 16 lọc theo giá trị từng phần tử, giữ thứ tự.',
    'Câu 21 kiểm tra chính count[X] có nguyên tố không vì đề loại X khi đếm. Với [1,20] nhận 4,5,6,7,12,13,18,19 theo định nghĩa đề. Chấm 4 điểm sàng, 3 điểm chỉ số, 3 điểm thử [0,1], [2,2], [1,10].'],
  ['Câu 7, 12–14, 17, 19 · Giảm số ứng viên',
    'Tự viết bộ sinh ứng viên cho số đảo, bộ bốn nguyên tố, cặp tổng hiệu và đa thức. Trước khi chạy, dự đoán câu nào có thể giải bằng tính chẵn lẻ.',
    'Câu 7 đảo chữ số rồi kiểm tra cả hai chiều. 13 ↔ 31 đạt. Bản đề không nói rõ có loại số đối xứng không. Nếu dùng định nghĩa emirp chặt thì loại 11, nếu chỉ kiểm điều kiện ghi trong đề thì giữ. Câu 14 duyệt các lập phương nhỏ hơn 1000 rồi đảo. Số 521 đảo thành 125 = 5³.',
    'Câu 12 nếu bốn nguyên tố liên tiếp đều lẻ, tổng chẵn và lớn hơn 2. Chỉ cần thử 2,3,5,7 có tổng 17, nhận khi N ≥ 17. Câu 13 hai nguyên tố lẻ có tổng chẵn nên một số phải là 2. Thử p lẻ sao cho p−2 và p+2 cùng nguyên tố. Trong ba số lẻ này có một bội của 3, nên chỉ p=5 đạt. Cặp (2,5) có tổng 7 và hiệu 3.',
    'Câu 17 xét x từ 1 tăng dần, dừng khi giá trị nguyên tố. Không phải mọi bộ A,B,C đều có nghiệm, ví dụ 2x²+4 luôn chẵn và ≥6. Tự đặt giới hạn thử phải báo “chưa tìm thấy trong miền đã xét”. Câu 19 có miền hữu hạn, xét mọi x dương thuộc [m,l]. Với x²+1 từ 1 đến 5, nhận 1,2,4.',
    'Chấm 4 điểm giải thích điều kiện chẵn lẻ, 3 điểm xử lý đảo số, 3 điểm không lặp vô hạn và không nhận 0,1 hoặc số âm.'],
  ['Câu 18, 20, 27, 39, 40 · Mảng số và cặp',
    'Cộng hai mảng từ máy lưu từ thấp trước, giữ nhớ cuối. Sau đó viết bộ duyệt cặp chỉ số có điều kiện trên ƯCLN.',
    `~def add_words(a, b, w):
    base = 1 << w
    carry, out = 0, []
    for i in range(max(len(a), len(b))):
        x = a[i] if i < len(a) else 0
        y = b[i] if i < len(b) else 0
        carry, r = divmod(x+y+carry, base)
        out.append(r)
    if carry:
        out.append(carry)
    return out or [0]

from math import gcd
def pairs(a, accept):
    for i in range(len(a)):
        for j in range(i+1, len(a)):
            if accept(gcd(a[i], a[j])):
                yield i, j`,
    'Câu 18 dùng w = 8, [255,255]+[1] cho [0,0,1], giá trị 65 536. Đổi về số nguyên bằng tổng từ thứ i nhân 2^(wi). Yêu cầu w dương và từng từ nằm trong [0,2^w).',
    'Câu 20 sinh các số từ M+1 đến N−1, dùng điều kiện gcd = D. Câu 27 sinh từ 1 đến 999, kiểm gcd nguyên tố. Câu 39,40 dùng mảng nhập rồi in hoặc đếm. Nếu đề cần cặp có thứ tự thay vì hai chỉ số i < j phải điều chỉnh. Với [6,10,15,21] có 5 cặp không thứ tự đạt.',
    'Chấm 4 điểm đầu ra mảng và số, 3 điểm cặp, 3 điểm nhớ cuối, giá trị lặp và đúng biên mở.'],
  ['Câu 22, 24, 25 · Tiền tố và quy hoạch động',
    'Tính tổng tích từng cặp bằng một lượt. Kiểm tra một nguyên tố có là tổng hai bình phương. Viết cách dựng chứng cứ cho tổng đúng M nguyên tố.',
    `~def sum_pairs(left, right):
    prime = sieve(right)
    total = seen = 0
    for i in range(max(2, left), right+1):
        if prime[i]:
            total += i*seen
            seen += i
    return total

from math import isqrt
def two_squares(n):
    for a in range(isqrt(n)+1):
        b = isqrt(n-a*a)
        if a*a+b*b == n:
            return a, b
    return None`,
    'Câu 22 dùng [2,5] cho 31. Câu 24 sàng trước rồi đếm mỗi p có cặp đúng một lần dù có nhiều cách biểu diễn. Nếu cho mọi bình phương nguyên không âm, 13 = 2²+3², còn 7 thất bại. Nếu đề cấp hai mảng cụ thể, thay vòng lặp bằng kiểm tra p−x thuộc tập S2 với x trong S1.',
    'Câu 25 đặt D[0,0] đúng. Từ D[k,s] đúng đánh dấu D[k+1,s+p] nếu s+p ≤ N, ghi lại p để truy vết. Khi cho phép lặp, độ phức tạp thô O(M·N·π(N)). Nếu không lặp, duyệt từng p ở vòng ngoài và k giảm dần. Ví dụ M=3, N=10 ra 2+3+5. Nếu N < 2M thì loại ngay.',
    'Chấm 3 điểm duyệt cặp tuyến tính sau sàng, 3 điểm không đếm trùng ở câu 24, 4 điểm khởi tạo và truy vết được câu 25.'],
  ['Câu 28–30, 34–35, 45 · Hợp số qua phép thử',
    'Dùng phân tích thừa số nhận diện Carmichael rồi đối chiếu với Fermat. Với 57, 97, 561 so sánh một vòng Miller–Rabin cơ sở 2. Viết quy trình tạo mảng số nguyên tố và tìm khoảng cách nhỏ nhất.',
    `~def carmichael(n):
    if n < 3:
        return False
    f = factors(n)
    return len(f)>1 and all(e==1 and (n-1)%(p-1)==0
                            for p,e in f)

def mr_round(n, a):
    if n < 4:
        return n in (2, 3)
    if n%2 == 0:
        return False
    if not 2 <= a <= n-2:
        raise ValueError("co so ngoai mien")
    d = n-1
    s = 0
    while d%2 == 0:
        d //= 2
        s += 1
    x = pow(a,d,n)
    if x == 1 or x == n-1:
        return True
    for _ in range(s-1):
        x = x*x % n
        if x == n-1:
            return True
    return False`,
    'Câu 28–30 cùng bộ lọc. Với n < 1000 chỉ có 561, số lượng 1, tổng 561. Câu 34 có pow(2,560,561) = 1 dù 561 hợp số. Câu 35 kiểm cơ sở 2 cho 57,97,561 lần lượt False, True, False. True chỉ là qua một vòng.',
    'Câu 45 với k ≥ 3 có thể tạo ứng viên k bit lẻ trong miền bài tập, thử các cơ sở độc lập nhiều vòng, thêm số qua thử vào danh sách. Kiểm lại bằng sàng nếu miền nhỏ. Sắp tăng và lấy min hiệu hai phần tử kề. Cần ít nhất hai phần tử, nếu yêu cầu khác nhau phải kiểm tra miền đủ lớn.',
    'Chấm 3 điểm kiểm đúng hợp số, 4 điểm vòng thử, 3 điểm nêu giới hạn và kiểm tra mảng trùng.'],
  ['Câu 31–33, 38, 41–44 · Nghịch đảo và lũy thừa',
    'Tự cài Euclid mở rộng và lũy thừa nhị phân. Đối chiếu bằng phép nhân ngược và phép lũy thừa trực tiếp trên số nhỏ. Các số dưới đây là dữ liệu giả để luyện toán.',
    `~def inverse(a, m):
    if m < 2:
        raise ValueError("modulo phai lon hon 1")
    r, s, u, v = m, a%m, 0, 1
    while s:
        q = r//s
        r, s = s, r-q*s
        u, v = v, u-q*v
    return u%m if r==1 else None

def power(a, k, m):
    if k < 0 or m < 1:
        raise ValueError("sai mien")
    r = 1%m
    while k:
        if k%2:
            r = r*a%m
        a = a*a%m
        k //= 2
    return r`,
    'Câu 31 thử từ giá trị giả 12 theo khoảng cách tăng dần. Hai ứng viên 11 và 13 cách đều, chọn 11 theo quy ước ưu tiên số nhỏ. Với cơ số 12, kết quả modulo 123456 là 39552. Câu 32 kiểm mô phỏng bằng p=101, q=113, n=11413, φ=11200, e=3, d=7467. Đặt m = 12+123, tính c = power(m,e,n), kiểm power(c,d,n) = 135.',
    'Câu 33 phải thay chia số bằng chia đa thức trên GF(2). Với g=1011, nghịch đảo 010 là 101 vì tích 1010 XOR 1011 = 1. Câu 38 kiểm inverse(7,26)=15. Câu 44 đảo [2,3,0,4] modulo 7 được [4,5,None,2].',
    'Câu 41 kiểm nguyên tố sau khi giảm lũy thừa. Câu 42 cố định p=3, q=11 để kiểm tra trước khi sinh ngẫu nhiên. Từ 1 đến 10 nhận 3,6,7,9. Câu 43 thiếu giá trị p, ghi giả thiết p=3 và N=11 để tái sử dụng phép thử trên.',
    'Chấm 4 điểm hai bất biến, 3 điểm phép thử đảo ngược và 3 điểm xử lý số 0, trường đa thức và dữ kiện thiếu.'],
  ['Câu 36–37 · In bảng và tìm cả lần chồng lấp',
    'Cài KMP và Boyer–Moore với luật ký tự xấu. In bảng trước khi tìm. Kiểm bằng cách so với mọi cửa sổ của văn bản. Quy ước vị trí từ 0, mẫu rỗng khớp mọi biên.',
    `~def kmp(t, p):
    if not p:
        return [], list(range(len(t)+1))
    pi, out = [0]*len(p), []
    j = 0
    for i in range(1,len(p)):
        while j and p[i] != p[j]:
            j = pi[j-1]
        if p[i] == p[j]:
            j += 1
        pi[i] = j
    j = 0
    for i,ch in enumerate(t):
        while j and ch != p[j]:
            j = pi[j-1]
        if ch == p[j]:
            j += 1
        if j == len(p):
            out.append(i-j+1)
            j = pi[j-1]
    return pi, out

def bad_char(t,p):
    last = {c:i for i,c in enumerate(p)}
    i, out = 0, []
    while i+len(p) <= len(t):
        j = len(p)-1
        while j >= 0 and p[j] == t[i+j]:
            j -= 1
        if j < 0:
            out.append(i)
            i += 1
        else:
            i += max(1,j-last.get(t[i+j],-1))
    return last, out`,
    'T = ABABABA, P = ABA. Bảng π là [0,0,1], last là A→2, B→1. Cả hai trả [0,2,4]. Thử thêm mẫu dài hơn văn bản, ký tự vắng và mẫu lặp. Với văn bản nhiều ký tự khác mẫu, bước nhảy có thể lớn. Khi nhiều tiền tố lặp, KMP cho cận tuyến tính chắc chắn.',
    'Chấm 3 điểm bảng, 4 điểm đúng mọi vị trí, 3 điểm giải thích bước dịch và ca biên.']
];
practicum.qtm.push(
  ['Thiết kế địa chỉ · ba LAN và một đường nối',
    'Chia 192.168.20.0/24 cho ba phòng lần lượt cần 100, 50 và 20 địa chỉ khả dụng, đã gồm gateway. Hai router còn cần một đường nối /30. Ghi cả địa chỉ mạng, dải dùng được, quảng bá và phần dư. Máy .145 gửi tới .197 sẽ tìm MAC của ai nếu lấy IP đầu tiên của mỗi LAN làm gateway?',
    '2 điểm. Chọn kích thước từ lớn tới nhỏ. 100 + 2 cần khối 128, 50 + 2 cần 64, 20 + 2 cần 32. Mỗi khối bắt đầu ở bội của kích thước khối.',
    '4 điểm. .0/25 có .1–.126 và quảng bá .127. .128/26 có .129–.190 và quảng bá .191. .192/27 có .193–.222 và quảng bá .223. .224/30 có .225–.226 và quảng bá .227.',
    '2 điểm. Còn .228–.255, tức 28 địa chỉ. Có thể chia tiếp thành .228/30, .232/29 và .240/28. Không thể đặt một /27 bắt đầu ở .228.',
    '2 điểm. .145/26 thuộc LAN thứ hai, đích thuộc LAN thứ ba. Nếu chưa có mục ARP, máy hỏi MAC của .129. Không có NAT, IP đích vẫn là .197 ở cả hai LAN.'],
  ['Đề thực hành 20 phút · hợp đồng theo ngày làm việc',
    'Dựng OU Dự án có nhóm Nội dung và Thiết kế. Mỗi nhóm có trưởng nhóm, một nhân viên và hai máy. Nhân viên làm từ thứ Ba đến thứ Sáu, 07–20 giờ, mỗi người đúng máy đã phân. Bắt đầu thứ Ba 02/03/2027, tính ngày đầu, đủ 50 ngày làm việc, bỏ qua ngày lễ. Trưởng nhóm chỉ được tạo User trong OU nhóm. Chỉ người thuộc Thiết kế được thay đổi tệp mẫu.',
    '3 điểm, 6 phút. Tạo OU cha và hai OU con, bốn tài khoản, bốn đối tượng máy và nhóm vai trò. Ghi bảng ghép người với máy. Phân biệt nơi đặt User và Computer để tránh liên kết sai chính sách.',
    '2 điểm, 4 phút. Nhân viên có 13 ô giờ mỗi ngày, 52 ô mỗi tuần. Hết 12 tuần làm việc được 48 ngày. Thứ Ba 25/05 là ngày 49, thứ Tư 26/05 là ngày 50. Đặt ngày cuối được phép là 26/05 theo cách hiển thị của ADUC. Thử đối chiếu thứ Hai, thứ Ba 19 giờ, đúng 20 giờ và máy khác.',
    '2 điểm, 4 phút. Ủy quyền riêng trên từng OU con cho vai trò trưởng nhóm. Chỉ chọn quyền tạo đối tượng User. Thử tạo người dùng mẫu trong phạm vi và đối chiếu việc bị từ chối ở phòng khác.',
    '3 điểm, 6 phút. Dùng nhóm tài nguyên Read, Modify. Cấp quyền phù hợp ở Share và NTFS, kiểm các Allow kế thừa. Thử mở và sửa cùng tệp từ hai phiên người dùng. Ghi lại kết quả dự kiến và quan sát thực tế.'],
  ['Chính sách miền · đọc và phản biện yêu cầu',
    'Đề yêu cầu nhân viên phòng A có chính sách mật khẩu riêng, đồng thời mọi người dùng ở phòng máy đều dùng một hình nền. Một bạn liên kết GPO chứa cả hai yêu cầu vào OU chỉ có tài khoản máy. Dự đoán kết quả và đề xuất cách xác minh.',
    '4 điểm. Phân biệt chính sách tài khoản miền với chính sách cục bộ. Chính sách mật khẩu miền mặc định đến từ cấp miền. Với môi trường AD hỗ trợ chính sách mật khẩu chi tiết, xác định nhân viên bằng người dùng hoặc nhóm bảo mật Global, dùng PSO và kiểm chính sách có hiệu lực cho một người mẫu. OU tự nó không phải đối tượng nhận PSO.',
    '3 điểm. Hình nền thuộc User Configuration. Nếu mục tiêu phụ thuộc máy đăng nhập, xem xét loopback có phạm vi đúng OU máy trong lab. Merge giữ danh sách theo người rồi xử lý thêm theo vị trí máy. Replace dùng danh sách theo vị trí máy. Bảo đảm người dùng có quyền đọc tệp ảnh.',
    '3 điểm. Kiểm báo cáo chính sách cho cả máy và người. Thử cùng người trên hai máy thuộc và ngoài phòng, rồi hai người trên cùng máy. Ghi khác biệt giữa chính sách có hiệu lực với khả năng tải tài nguyên.'],
  ['Lab 7–8 · DHCP ở xa và DNS dự phòng',
    'LAN 30 dùng /24. Router .1, dải .50–.149, loại trừ .50–.59, dành .60–.64 cho máy in. Đang có 76 máy thường thuê. DNS chính 192.168.20.10, DNS phụ 192.168.20.11, DHCP cùng LAN với hai DNS. Máy mới ở LAN 30 không nhận IP. Khi cấp IP thử đúng dải, máy đôi khi nhận tên cũ. Hãy tách hai sự cố.',
    '3 điểm. Dải có 100 địa chỉ. Trừ 10 loại trừ, 5 dành riêng, 76 thuê thì còn 9. Đối chiếu scope đang hoạt động, dịch vụ DHCP được ủy quyền, giao diện relay phía LAN 30, thông tin giaddr và đường trả về. Dải còn chỗ không bảo đảm yêu cầu tới máy chủ.',
    '3 điểm. Kiểm tùy chọn 003 là 192.168.30.1 và 006 chứa hai DNS nội bộ. Kiểm tra lease mới có đúng mask, gateway, DNS. Ghi tên đầy đủ thay vì phụ thuộc hậu tố tìm kiếm.',
    '4 điểm. Hỏi riêng từng máy DNS về cùng tên. So giá trị A, TTL và serial SOA của hai bản vùng. Nếu secondary cũ, kiểm điều kiện cập nhật vùng từ primary. Nếu cả hai cùng đúng, kiểm cache của máy khách theo TTL. Đối chiếu lại sau khi dữ liệu đồng nhất.'],
  ['Lab 5–6 · dung lượng và phục hồi',
    'Có bốn ổ 1 TB và kho sao lưu riêng. Cần 2,4 TB dữ liệu, chịu hỏng bất kỳ một ổ. Bản đầy đủ 40 GB Chủ nhật, mỗi ngày từ thứ Hai đến thứ Tư phát sinh 3 GB mới, các phần không trùng. Tất cả sao lưu lúc 18 giờ. Bản thứ Ba hỏng. Sự cố lúc 19 giờ 15 thứ Tư. So sánh hai phương án với RPO 2 giờ.',
    '3 điểm. Theo mô hình lý tưởng, hai cặp mirror còn 2 TB, RAID 0 thiếu dự phòng, RAID 5 còn 3 TB và chịu hỏng một ổ. Tính thêm chi phí định dạng và dung lượng dự phòng khi triển khai thực.',
    '3 điểm. Bản tăng dần cần tổng 40 + 3 + 3 + 3 = 49 GB. Vi sai cần 40 + 3 + 6 + 9 = 58 GB. Bỏ qua nén và phần mô tả bản sao.',
    '4 điểm. Mất bản thứ Ba làm đứt chuỗi tăng dần, mốc còn dùng được là thứ Hai 18 giờ, cách sự cố 49 giờ 15 phút. Vi sai còn Chủ nhật và thứ Tư nên chỉ mất 1 giờ 15 phút trong sự cố này. Lịch mỗi ngày vẫn chưa đảm bảo RPO 2 giờ cho mọi thời điểm. Khôi phục sang vị trí khác, đối chiếu nội dung và quyền.'],
  ['TH6 · hồ sơ sự cố máy tệp',
    'PC01 báo lưu chậm lúc 10 giờ 04. Năm mẫu độ trễ ghi liên tiếp là 3, 4, 4, 5, 84 ms. CPU trung bình trong phút đó là 25%. Một lần ghi khác bị từ chối nhưng nhật ký Security trên PC01 không có mục tương ứng. Hãy viết biên bản chẩn đoán ngắn.',
    '3 điểm. Ghi máy, thời điểm, đường dẫn, thao tác và tải bình thường. Trung bình độ trễ là 20 ms, trung vị 4 ms. Trung bình CPU một phút không loại trừ đỉnh ngắn hoặc một thành phần bị nghẽn.',
    '3 điểm. Trên máy chủ so thời điểm đỉnh với hàng đợi đĩa, hoạt động tiến trình, lưu lượng và lịch tác vụ. Tái hiện bằng tệp mẫu, đo lại với cùng điều kiện. Nêu dữ liệu nào có thể bác bỏ giả thuyết ban đầu.',
    '4 điểm. Khi ghi qua SMB, tìm sự kiện trên máy giữ tệp. Đối chiếu Audit File System cho thất bại, SACL đúng người và quyền cần theo dõi, thời gian và khả năng lưu nhật ký. Tách việc ghi chậm khỏi việc bị từ chối quyền.'],
  ['Phụ lục C · từ bản ghi DNS đến tệp Linux',
    'Máy An thuộc LAN 40, nhận .110/24, DNS .10. Trong vùng lop.example có fs IN A 192.168.40.15. Samba trên fs chia sẻ BaoCao, cho nhóm finance ghi. An thuộc finance. Thư mục thật thuộc Mai và nhóm finance, mode 750. Tệp có mode 640 cùng chủ và nhóm. Dự đoán việc liệt kê, đọc, thay nội dung và tạo mới.',
    '2 điểm. Kiểm cấu hình nhận từ DHCP, đối chiếu tên tuyệt đối fs.lop.example. với .15. Cùng /24 nên trên LAN thông thường không cần đi qua gateway để liên lạc với máy này.',
    '4 điểm. Giả sử các thư mục cha cho đi qua và không có chính sách bổ sung. An dùng bộ quyền nhóm. 5 là r-x nên liệt kê và tra cứu được, 4 là r-- nên đọc tệp được. Không đủ w trên tệp để sửa tại chỗ và không đủ w ở thư mục để tạo mới.',
    '4 điểm. Kiểm danh tính sau ánh xạ Samba, nhóm thực, từng thành phần đường dẫn và quyền lớp chia sẻ. Nếu chỉ yêu cầu sửa tại chỗ một tệp, phân biệt quyền ghi tệp với quyền tạo hoặc đổi tên trong cả thư mục. Thử trên bản mẫu và kiểm cả tài khoản ngoài nhóm.']
);
practicum.lttt.push(
  ['Chương 2 · Bài 1–2 · Đếm bất định và tìm đồng xu',
   'Ba hộp có số bút ba màu lần lượt (9,9,12), (9,10,11) và (11,12,7). Rút đều một chiếc từ từng hộp. Kết quả màu ở hộp nào khó dự đoán nhất? Trong bài khác, tìm một đồng nặng hơn trong 81 đồng bằng cân hai đĩa.',
   '4 điểm. Tổng mỗi hộp 30. Chia ba số đếm cho 30 rồi cộng −p log₂p. Các entropy lần lượt 1,57095, 1,58015 và 1,54940 bit. Hộp thứ hai gần mức đều log₂3 ≈ 1,585 nhất. Nếu quan sát danh tính từng chiếc thay vì màu thì bài toán đổi thành 30 khả năng.',
   '3 điểm. Mỗi lượt cân có tối đa ba kết quả. Với giả thiết mọi vị trí có khả năng như nhau, giới hạn trung bình là log₃81 = 4. Cây ba tầng cũng chỉ phân biệt được tối đa 27 khả năng.',
   '3 điểm. Chia thành ba nhóm 27. Cân hai nhóm. Nếu lệch, giữ nhóm nặng, nếu cân bằng, giữ nhóm chưa cân. Tiếp tục 27 → 9 → 3 → 1. Mọi đồng đều được tìm sau đúng bốn lượt nên đạt cả giới hạn trung bình và trường hợp xấu nhất.'],
  ['Chương 2 · Bài 3–4 · Chọn linh kiện và tìm khối hỏng',
   'Ba nguồn cung A, B, C chiếm 10%, 50%, 40%, tỉ lệ hỏng tương ứng 3%, 1%, 2%. Tính lượng tin khi biết một linh kiện hỏng, khi biết nó vừa hỏng vừa thuộc B và khi đã biết hỏng rồi mới biết thuộc B. Sau đó tìm đúng một khối hỏng trong tám khối nối tiếp, các vị trí đồng khả năng.',
   '3 điểm. Gọi D là hỏng. P(D) = 0,1 × 0,03 + 0,5 × 0,01 + 0,4 × 0,02 = 0,016. Tin D mang −log₂0,016 ≈ 5,966 bit.',
   '4 điểm. P(B,D) = 0,005 nên tin đồng thời mang 7,644 bit. P(B khi D) = 0,005/0,016 = 0,3125 nên thông tin bổ sung là 1,678 bit. Tổng hai bước đúng bằng lượng tin đồng thời. Nếu đã biết B trước thì tin hỏng riêng ở B mang −log₂0,01 ≈ 6,644 bit.',
   '3 điểm. Giả sử đo nhị phân hoàn hảo và sau khối lỗi mọi đầu ra đều sai. Cần tối thiểu log₂8 = 3 phép đo trung bình. Đo sau khối 4 để chọn nửa đầu hay sau. Đo tại giữa nửa còn lại rồi lặp đến khi còn một vị trí.'],
  ['Chương 2 · Bài 5 · Kênh đối xứng, đầu vào lệch',
   'P(a₁) = 2/13, xác suất thu đúng ở mỗi hàng 10/11. Tính i(a₁,b₁), i(a₂,b₂), H(A khi b₁), H(A khi B), I(A,B) và dung lượng. Viết bảng trước khi bấm máy.',
   '2 điểm. Dùng mẫu số chung 143. Hàng a₁ có tử số 20 và 2. Hàng a₂ có 11 và 110. Hai tổng cột là 31 và 112. P(a₁ khi b₁) = 20/31.',
   '3 điểm. i(a₁,b₁) = log₂[(10/11)/(31/143)] ≈ 2,06817 bit. i(a₂,b₂) = log₂[(10/11)/(112/143)] ≈ 0,21501 bit. H(A khi b₁) = h₂(20/31) ≈ 0,93832 bit. Giá trị riêng có thể cao hơn entropy nguồn.',
   '3 điểm. Trung bình hai cột cho tổn hao (31/143)h₂(20/31) + (112/143)h₂(2/112) ≈ 0,30463 bit. Từ đó I = h₂(2/13) − 0,30463 ≈ 0,31475 bit/lần. Kiểm chéo bằng h₂(31/143) − h₂(1/11).',
   '2 điểm. Đầu vào đều cực đại hóa I, nên C = 1 − h₂(1/11) ≈ 0,56050 bit/lần. Với Vₖ lần/s, giới hạn theo giây là 0,56050 Vₖ.'],
  ['Chương 2 · Bài 6 · Có cả đảo và xóa',
   'P(a₁) = 2/5. Xác suất đúng a = 12/13 và xác suất xóa e = 1/125 ở cả hai hàng, đều tính trên toàn bộ lần phát. Tính thông tin riêng trên hai đường đúng, tổn hao và thông lượng cực đại theo tốc độ dùng kênh Vₖ.',
   '3 điểm. Xác suất đảo b = 1 − a − e = 112/1625. Lập hai hàng (a,b,e) và (b,a,e). Phân phối ra xấp xỉ (0,410585, 0,581415, 0,008). Chỉ làm tròn khi ghi kết quả.',
   '2 điểm. Tin riêng hai cặp đúng bằng log₂(a/0,410585) ≈ 1,16877 và log₂(a/0,581415) ≈ 0,66688 bit. Với cặp bị xóa, tỉ số bằng e/e = 1 nên tin tương hỗ riêng bằng 0.',
   '3 điểm. Tính H của bộ ba đầu ra rồi trừ H của hàng (a,b,e) cho I ≈ 0,60961 bit/lần. H(A khi B) = h₂(0,4) − I ≈ 0,36134 bit.',
   '2 điểm. Giới hạn đạt khi đầu vào đều, bằng (1−e)[1−h₂(b/(1−e))] Vₖ ≈ 0,63094 Vₖ bit/s. Kiểm lại khi e = 0 phải trở về kênh đối xứng chỉ đảo.'],
  ['Chương 2 · Bài 7–10 · So sánh hai kênh liên tục',
   'Dựa vào chứng minh cực đại entropy ở bài 17 và nội suy ở bài 48, so hai kênh cùng công suất tín hiệu lớn S. Kênh 1 có băng F, nhiễu Gauss phương sai 1. Kênh 2 có băng 2F, nhiễu đều từ −1,5 đến 1,5. Xét mô hình các mẫu nhiễu độc lập. Vì sao thay phương sai vào công thức Gauss cho cả hai có thể gây nhầm?',
   '3 điểm. Kênh 1 có C₁ = F log₂(1+S). Nhiễu đều có h = log₂3 và phương sai 3²/12 = 0,75. Phương sai chỉ đủ xác định entropy nếu đã biết họ phân bố và các điều kiện đi kèm.',
   '4 điểm. Công suất entropy của nhiễu đều là 9/(2πe) ≈ 0,527. Với S rất lớn và đầu vào Gauss, h(Y) xấp xỉ ½ log₂(2πeS). Lấy h(Y) trừ log₂3, nhân số mẫu thực 4F mỗi giây được xấp xỉ C₂ ≈ 2F log₂(2πeS/9).',
   '3 điểm. Kênh thứ hai có lợi ở chế độ đã giả thiết. Biểu thức trên là xấp xỉ ở công suất lớn. Không coi 2F log₂(1+S/0,75) là dung lượng chính xác của kênh nhiễu đều. Nếu chỉ biết nhiễu trắng, cần xét thêm giả thiết độc lập để dùng mô hình mỗi mẫu.']
);
practicum.lttt.push(
  ['Chương 3 · Bài 1 · Kiểm tra bốn bảng mã',
   'Xét các bộ A (00, 01, 10, 111, 1101, 11000, 11011), B (10, 11, 01, 000, 0010, 00110, 00101), C (00, 10, 01, 111, 1100, 11011, 10010), D (01, 10, 11, 000, 0011, 00100, 00101). Bộ nào có thể giải duy nhất khi ghép tự do? Tìm phản ví dụ cho các bộ bị loại.',
   '3 điểm. Ở A, 1101 đứng đầu 11011. Có hai cách viết cùng chuỗi, 1101·111·01 và 11011·1101. Đây là bằng chứng mạnh hơn việc chỉ chỉ ra một tiền tố.',
   '4 điểm. Ở B, 00101·000·10 trùng 0010·10·0010. Ở C, 10·01·01·1100 trùng 10010·111·00. Bỏ dấu ngăn rồi đối chiếu từng bit.',
   '3 điểm. D không có từ nào đứng đầu một từ khác. Sau nhánh 00 có thể đọc 000 hoặc sang 001. Sau 001 có thể đọc 0011 hoặc sang 0010 rồi đọc thêm một bit. Mỗi lá cho một tin và có thể quay về gốc ngay.'],
  ['Chương 3 · Bài 2 · Huffman chín tin',
   'Theo thứ tự a₁ đến a₉, dùng các trọng số 32, 8, 8, 4, 4, 4, 2, 1, 1 trên tổng 64. Lập một mã tối ưu, kiểm hiệu suất rồi giải 10011001110001011110100 theo bảng vừa lập.',
   '3 điểm. Ghép hai nhỏ nhất, lần lượt tạo các tổng 2, 4, 8, 8, 16, 16, 32, 64. Tổng 150 cho L = 150/64 = 2,34375 bit/ký hiệu. Các xác suất là lũy thừa âm của 2 nên H cũng bằng 2,34375.',
   '4 điểm. Một lựa chọn khi hòa trọng số là 0, 100, 101, 1100, 1101, 1110, 11110, 111110, 111111. Kraft bằng 1. Hiệu suất H/L = 100%, không có phần làm tròn độ dài.',
   '3 điểm. Theo bảng này, tách 100·1100·1110·0·0·101·1110·100 được a₂, a₄, a₆, a₁, a₁, a₃, a₆, a₂. Mã hóa ngược phải được đúng chuỗi ban đầu. Nếu dùng quy tắc gán bit khác, cần ghi bảng để người chấm kiểm kết quả.'],
  ['Chương 3 · Bài 3–5 · Đa thức sinh 1101',
   'Mã cyclic (7,4), g = 1 + x² + x³. Bit trái ứng với bậc cao. Mã hóa hệ thống 0110, 1011, 1100, 1000. Ở hai lần thu 1001100 và 1001010, giả sử mỗi lần có một lỗi. Tìm vectơ sai, chỉ số từ trái và từ mã đã sửa.',
   '4 điểm. Nối ba số 0 trước khi chia. Với 0110000, XOR 0110100 còn 0000100. Ghép dư 100 được 0110100. Ba dư tiếp theo là 100, 101, 110, nên các từ còn lại lần lượt 1011100, 1100101, 1000110.',
   '2 điểm. Lập bảng dư từ x⁰ tới x⁶ bằng cách dịch rồi khử bậc cao. Dãy nhận được là 001, 010, 100, 101, 111, 011, 110.',
   '4 điểm. 1001100 có dư 111 ứng với x⁴. Vectơ sai 0010000, lật vị trí 3 cho 1011100. 1001010 có dư 001 ứng với 1. Vectơ sai 0000001, lật vị trí 7 cho 1001011. Kiểm tra cả hai từ sau sửa có dư 000.'],
  ['Chương 4 · Bài 1 và 3 · Phổ vạch và xung tam giác',
   'Chuỗi xung chữ nhật tâm 0, biên độ A, rộng τ trong chu kỳ T. Tìm phổ biên độ hai phía. Ở bài độc lập, xung tam giác có đỉnh 1 tại 0 và chân tại ±1. Tìm năng lượng bằng tích phân.',
   '4 điểm. Nhân với exp(−j2πkt/T), lấy trung bình trên chu kỳ. Chỉ tích phân từ −τ/2 đến τ/2. Với k khác 0 nhận cₖ = A sin(πkτ/T)/(πk). Với k = 0 lấy trực tiếp c₀ = Aτ/T. Đặt vạch có độ cao bằng môđun cₖ tại k/T.',
   '2 điểm. Kiểm với τ = T, tín hiệu trở thành hằng A nên ngoài vạch 0 mọi vạch khác phải mất. Trễ tâm xung chỉ đổi pha các hệ số.',
   '4 điểm. Xung tam giác trên nửa dương là 1−t khi 0 ≤ t ≤ 1. Nhờ đối xứng, E = 2 × tích phân (1−t)² từ 0 đến 1 = 2/3. Nếu đỉnh có giá trị a bất kỳ, E = 2a²/3.'],
  ['Chương 4 · Bài 2 · Xung ngẫu nhiên hai mức',
   'Mỗi khoảng dài T có biên độ độc lập bằng +h hoặc −h, cùng xác suất. Để xét mọi độ trễ, giả sử gốc thời gian của các khoảng được chọn đều trong một chu kỳ và độc lập với dãy dấu. Tìm trung bình, phương sai và tự tương quan.',
   '3 điểm. Hai mức triệt tiêu trong trung bình nên μ = 0. Bình phương luôn bằng h² nên phương sai h². Khi hai mẫu nằm khác khoảng, kỳ vọng tích bằng tích kỳ vọng là 0.',
   '3 điểm. Với độ trễ tuyệt đối từ T trở lên, hai mẫu thuộc hai khoảng khác nhau nên R = 0. Đây là phần đề yêu cầu cho độ trễ lớn hơn T.',
   '4 điểm. Khi độ trễ nhỏ hơn T, xác suất hai mẫu cùng khoảng bằng 1 − |τ|/T do giả thiết gốc ngẫu nhiên. Cùng khoảng cho tích h². Vậy R(τ) = h² max(1−|τ|/T,0). Nếu biên các khoảng cố định thì với độ trễ nhỏ, vị trí mẫu đầu so với biên cũng quan trọng.'],
  ['Chương 4 · Bài 4–5 · Đường bao và phổ pha ngẫu nhiên',
   'Cho tín hiệu giải tích z = x + jy. Chứng minh công thức đường bao. Với X(t) = A cos(2πf₀t + Φ), f₀ dương, Φ đều trên một vòng, tìm tự tương quan và phổ công suất theo Hz lẫn rad/s.',
   '3 điểm. z* = x − jy. Tích zz* bằng x² + y², cũng bằng A(t)² nếu viết z dưới dạng cực. Lấy căn không âm cho đường bao. Dùng công thức này cho cosin có thành phần vuông pha là sin cho đường bao bằng trị tuyệt đối của A.',
   '4 điểm. Trung bình cos trên cả vòng bằng 0. Nhân hai cosin lệch τ, tách thành nửa tổng cos hiệu và cos tổng. Thành phần chứa 2Φ trung bình bằng 0. Còn R(τ) = A² cos(2πf₀τ)/2.',
   '3 điểm. Trên trục Hz có hai xung Dirac tại ±f₀, mỗi xung trọng lượng A²/4. Với G(ω) là biến đổi dùng exp(−jωτ), mỗi vạch tại ±2πf₀ có trọng lượng πA²/2. Lấy diện tích G chia 2π cho A²/2, khớp R(0).']
);
practicum.csdl.push(
  ['Văn phòng bất động sản · 25 phút',
    'Mỗi văn phòng có một trưởng phòng trong số nhân viên của mình. Mỗi nhân viên thuộc đúng một văn phòng, có từ một thân nhân. Mỗi bất động sản được rao ở một văn phòng, có một chủ. Vẽ ER, chuyển thành bảng và kiểm trường hợp trưởng phòng ở nơi khác.',
    '3 điểm. Vẽ VP (1,N) — làm việc — (1,1) NV và VP (1,1) — đứng đầu — (0,1) NV. Mỗi VP và mỗi chủ có thể ứng với 0 đến nhiều bất động sản. Phía bất động sản bắt buộc đúng một ở cả hai liên kết.',
    '4 điểm. VP(V,DiaChi,Truong), NV(N,Ten,V), CHU(C,Ten), BDS(B,DiaChi,V,C) dùng cột đầu làm khóa. THAN(N,STT,Ten,NgaySinh,QuanHe) khóa (N,STT), STT chỉ duy nhất trong hồ sơ N. Cần kiểm mỗi NV có thân nhân sau khi hoàn tất nhập hồ sơ.',
    '3 điểm. NV.V tham chiếu VP.V. Khai báo duy nhất cặp (N,V) ở NV để VP(Truong,V) tham chiếu cặp ấy, hai cột bắt buộc. Nếu N1 thuộc V1, gán N1 cho V2 bị từ chối. Khi tạo hai phía tham chiếu vòng, có thể hoãn kiểm tra đến cuối giao dịch nếu hệ quản trị hỗ trợ.'],
  ['Ba vai trong tổ chức phi lợi nhuận · 20 phút',
    'Tổ chức lưu người liên hệ ngay cả khi họ chưa nhận vai. Một người có thể là nhân viên, tình nguyện viên và nhà tài trợ đồng thời. Nhà tài trợ đã góp ít nhất một mặt hàng. Tình nguyện viên có nhiều kỹ năng. Chọn ràng buộc EER, định danh và bảng.',
    '3 điểm. NGUOI(P,Ten,DiaChi,DT) là cha, đường đơn với o vì cho phép 0 đến 3 vai. NV(P,NgayTuyen), TN(P), TT(P,NgayDau) cùng dùng P làm PK và FK. Hồ sơ chung chỉ sửa ở cha.',
    '4 điểm. KY NANG(P,KyNang) khóa cả cặp, P tham chiếu TN. HANG(H,TenHang). GÓP(P,H) khóa cả cặp nếu chỉ cần biết đã góp, hai FK lần lượt đến TT và HANG. Nếu cần từng lần góp, thêm định danh lượt.',
    '3 điểm. TT tham gia (1,N), HANG (0,N). FK không bảo đảm có ít nhất một dòng góp cho mỗi TT. Kiểm điều kiện lúc tạo vai và khi xóa lượt góp cuối. Thử người chưa có vai và người kiêm cả ba.'],
  ['Đơn vị, giám sát và giờ dự án · 25 phút',
    'Nhân viên thuộc một đơn vị, có thể làm dự án do đơn vị khác chủ trì. Mỗi đơn vị có nhiều địa điểm và một quản lý từ công ty, ghi ngày nhận việc. Mỗi người có thể có một cấp trên trực tiếp. Thiết kế sao cho tra được cả giờ công lẫn ngày nhận quản lý.',
    '3 điểm. DV(V,TenV,QuanLy,NgayNhan) và NV(N,TenN,V,Sep). V và N là khóa tương ứng. QuanLy bắt buộc tham chiếu NV.N, Sep tham chiếu NV.N hoặc trống. Tránh tự giám sát, kiểm cả chu trình nếu tổ chức là cây.',
    '4 điểm. DD(V,Noi) khóa cả cặp, DA(P,TenP,V) khóa P, PC(N,P,Gio) khóa (N,P) nếu chỉ giữ tổng giờ. Có thể đặt UNIQUE cho tên nếu đặc tả cam kết. NgayNhan mô tả lần tiếp quản hiện tại, Gio phụ thuộc cặp người và dự án.',
    '3 điểm. Thử N1 thuộc V1 làm P2 do V2 chủ trì. Nối NV với PC theo N, sau đó với DA theo P. Đổi tên hai cột V thành DonViNhanSu và DonViChuTri để kết tự nhiên không vô tình yêu cầu hai đơn vị bằng nhau.'],
  ['Hóa đơn, đơn giá và doanh số · 20 phút',
    'Cửa hàng bán một sản phẩm nhiều lần với giá có thể thay đổi. Mỗi hóa đơn do một nhân viên lập cho một khách. Cần tính tổng từng hóa đơn và doanh số từng khách, kể cả khi đổi giá niêm yết. Giả sử một mặt hàng chỉ có một dòng trên mỗi hóa đơn.',
    '3 điểm. KH(K,TenKH), NV(N,TenNV), SP(P,TenSP,GiaNiemYet), HD(H,K,N,Ngay) có khóa đầu. CT(H,P,SL,GiaBan) khóa HP. H, P là FK tương ứng, SL dương, GiaBan không âm.',
    '4 điểm. Thành tiền từng dòng bằng SL × GiaBan. Gom CT theo H, lấy SUM thành tiền được tổng hóa đơn. Nối HD với tổng theo H, gom theo K và cộng. Nếu giữ cả khách chưa mua, nối trái từ KH và quy định doanh số rỗng là 0.',
    '3 điểm. H1 có 2 sản phẩm giá 30 và 1 sản phẩm giá 40, tổng 100. Giá niêm yết sản phẩm đầu đổi thành 35, tổng cũ vẫn 100. Nếu lấy theo giá hiện tại thì ra 110. Nếu lưu tổng, sửa số lượng phải kiểm hoặc tính lại.'],
  ['Nhà cung cấp và lượng từ mọi · 18 phút',
    'NCC(N,Ten,DiaChi) chứa bốn mã 1,2,3,4. CC(N,M) có (1,12),(1,13),(1,15),(2,12),(3,15). Tìm người không cung cấp gì, người có cung cấp nhưng không cung cấp 15, người cung cấp đủ danh mục {12,13,15}. Nếu danh mục thêm 17 thì sao?',
    '3 điểm. Gọi U = π_N(NCC), P = π_N(CC), Q = π_N(σ_{M=15}(CC)). U − P = {4}. P − Q = {2}. Nếu trừ từ U thay vì P sẽ lấy thừa 4.',
    '4 điểm. Với danh mục T(M), Z = (U × T) − CC. Kết quả U − π_N(Z) = {1}. Nếu chỉ cần người cung cấp một trong ba mã thì lấy π_N của CC sau khi chọn M bằng 12 hoặc 13 hoặc 15, được {1,2,3}. Nối NCC theo N để lấy địa chỉ.',
    '3 điểm. Khi có 17 mà không ai cung cấp, kết quả đủ mọi mặt hàng là rỗng. Dùng π_M(CC) làm danh mục sẽ bỏ mất 17. Chỉ dùng cách ấy nếu đề giới hạn trong những mã từng được cung cấp.'],
  ['Trưởng đơn vị và hai đường nối · 20 phút',
    'Cho NV(N,Ten,V), DV(V,Truong), DA(P,V,Noi), PC(N,P), THAN(N,Stt). Tìm mã dự án có người làm tên Nam hoặc trưởng đơn vị chủ trì tên Nam. Tìm trưởng đơn vị có thân nhân. Nêu cách tránh so nhầm cột V.',
    '3 điểm. Đặt A = π_N(σ_{Ten=Nam}(NV)). Chiếu mã người trước khi nối. X = π_P(PC ⋈ A) cho dự án có người tên Nam tham gia.',
    '4 điểm. Đổi tên N trong A thành Truong được B. Y = π_P(DA ⋈ DV ⋈ B), nối theo V rồi Truong. Kết quả X ∪ Y. Hai nhánh đều chỉ còn P, dự án thỏa cả hai chỉ xuất hiện một lần.',
    '3 điểm. Đổi tên Truong của π_Truong(DV) thành N rồi giao với π_N(THAN). Nối kết quả với NV để lấy tên. Nếu cần cả tên trưởng của dự án ở Hà Nội, lọc DA theo Noi trước, đổi tên V của NV để tránh thêm điều kiện ngoài ý muốn.'],
  ['Thẻ thư viện và hạn trả · 18 phút',
    'BD(B,Ten,Lop), SACH(S,Tua), MUON(B,S,Ngay,DaTra). Thời hạn 5 ngày, ngày xét 30/12. Hãy tìm người đang quá hạn, người chưa từng mượn và người từng mượn đủ cả kho. Kiểm hai lượt chưa trả từ 24/12 và 25/12 cùng năm.',
    '4 điểm. Chọn P từ MUON với DaTra = No và Ngay + 5 ngày < ngày xét. Chiếu B,Ten,Tua từ P ⋈ BD ⋈ SACH. Ngày 24 có hạn 29 nên trễ. Ngày 25 có hạn 30, hết ngày xét mới quá hạn.',
    '3 điểm. Người chưa từng mượn là π_B(BD) − π_B(MUON). Muốn biết đang không mượn, chỉ trừ mã người còn lượt chưa trả. Người đã trả hết là ví dụ phân biệt.',
    '3 điểm. U = π_B(BD), V = π_S(SACH). Đủ cả kho là U − π_B((U × V) − π_{B,S}(MUON)). Không lọc DaTra khi câu hỏi là từng mượn.'],
  ['Lớp trống, điểm NULL và ràng buộc · 15 phút',
    'LOP(L,SiSo) có X,Y. SV(S,L,D) có (1,X,8),(2,X,NULL). Hiện tên lớp, sĩ số thực, số điểm đã nhập và trung bình, kể cả lớp trống. Lập tầm ảnh hưởng cho yêu cầu SiSo bằng số sinh viên.',
    '4 điểm. SELECT LOP.L, COUNT(SV.S), COUNT(SV.D), AVG(SV.D) FROM LOP LEFT JOIN SV ON LOP.L=SV.L GROUP BY LOP.L. Khóa S không rỗng trong dòng SV thật.',
    '3 điểm. X có 2 người, 1 điểm, trung bình 8. Y có 0 người, 0 điểm, trung bình NULL. COUNT(*) cho Y bằng 1 vì dòng do nối ngoài tạo ra.',
    '3 điểm. Với mỗi lớp còn tồn tại, thêm LOP hoặc sửa L,SiSo cần kiểm. Xóa LOP không tự phá điều kiện này trên các lớp còn lại, kiểm FK riêng. Thêm, xóa SV hoặc chuyển L đều có thể đổi số đếm. Chuyển lớp cần kiểm cả nguồn lẫn đích.'],
  ['So hai tập luật bằng bao đóng · 20 phút',
    'U=ABCDE. F={AB→C, B→C, CD→E, D→E}. G={AB→C, B→C, C→B, BD→E}. Rút gọn từng tập, kiểm cả hai chiều phủ, đưa phản ví dụ khi không tương đương.',
    '3 điểm. Theo F, B→C kéo theo AB→C, D→E kéo theo CD→E. Phủ tối thiểu là B→C, D→E. Theo G bỏ AB→C. Còn B→C, C→B, BD→E, không thể bỏ B hoặc D ở luật cuối.',
    '4 điểm. C⁺ theo F chỉ có C, nên F không suy ra C→B của G. D⁺ theo G chỉ có D, nên G không suy ra D→E của F. Không tập nào phủ tập kia.',
    '3 điểm. Hai bộ (1,b,c,d,e), (2,x,c,d,e) thỏa F, sai C→B. Hai bộ (1,b,c,d,e), (2,x,y,d,z) thỏa G, sai D→E. Mỗi cặp chỉ cần một dòng trùng trái mà khác phải để bác bỏ.'],
  ['Bảy khóa của câu 7b · 30 phút',
    'U=ABCDEG. F={AB→C, D→EG, C→A, BE→C, BC→D, CG→BD, ACD→B, CE→AG}. Liệt kê mọi khóa và chứng minh không còn khóa lớn hơn. Xét dạng chuẩn cao nhất khi đã 1NF.',
    '3 điểm. Không có khóa đơn. BC cho D, rồi EG và A. AB và BE đều dẫn đến BC. BD sinh E, có BE nên thêm C, từ C có A. Đây là lý do phải kể cả BD.',
    '4 điểm. CG sinh BD, CD sinh G rồi có CG, CE cũng sinh G rồi có CG. Bảy khóa là AB, BC, BD, BE, CD, CE, CG. Để chứng minh đủ, xét tập tránh cả bảy cặp. Nếu có C thì chỉ thêm được A, nằm trong AC. Nếu không C nhưng có B thì nằm trong BG. Nếu không C cũng không B thì nằm trong ADEG. Cả ba tập bao này đều không sinh đủ U.',
    '3 điểm. Mọi thuộc tính đều thuộc ít nhất một khóa nên đạt 3NF. C⁺ = AC chưa đủ U, C→A không tầm thường nên trượt BCNF.'],
  ['Tách ba mảnh của câu 6 · 25 phút',
    'R(ABCD), F={A→B, B→C, A→D, D→C}. Tách AB, AC, BD. Tìm hình chiếu, kiểm bảo toàn, làm chase và dựng phản ví dụ cụ thể.',
    '3 điểm. Trên AB có A→B. Trên AC có A→C qua B hoặc D. BD không có luật không tầm thường. Theo hợp hình chiếu, A⁺=ABC thiếu D, do vậy không bảo toàn.',
    '4 điểm. Hàng AB và AC cùng a ở A nên đồng nhất B và D, B nhận a còn D vẫn là b chung. B→C đồng nhất C của cả ba hàng thành a. Hàng BD có a ở D nhưng không hàng nào buộc D ấy trùng D ở hai hàng đầu. Không hàng nào toàn a.',
    '3 điểm. Lấy (1,p,q,7) và (2,p,q,8). Cả hai thỏa mọi luật. AB nối AC cho (1,p,q),(2,p,q). Ghép BD theo p sinh thêm (1,p,q,8),(2,p,q,7).'],
  ['Chọn giữa 3NF và BCNF · 20 phút',
    'Một ca S của một lớp C xác định phòng Z. Mỗi phòng chỉ dành cho một lớp trong giai đoạn xét. F={CS→Z, Z→C}. Xét chuẩn, tách BCNF và chỉ ra trường hợp dữ liệu cục bộ hợp lệ nhưng ghép lại vi phạm.',
    '3 điểm. S phải có trong mọi khóa. CS và SZ đều đủ và tối thiểu. Cả ba thuộc tính là thuộc tính khóa. Z→C không có trái là siêu khóa nên đạt 3NF, trượt BCNF.',
    '3 điểm. Tách ZC và SZ. Giao Z xác định ZC nên nối không mất đối với dữ liệu gốc hợp lệ. Z là khóa ZC, SZ không có luật chiếu không tầm thường. Hai mảnh đạt BCNF.',
    '4 điểm. Đặt ZC={(1,A),(2,A)}, SZ={(s,1),(s,2)}. Các luật cục bộ đều đúng, nhưng ghép ra hai phòng cho cùng (A,s). Nếu cần kiểm CS→Z tại chỗ, giữ CSZ ở 3NF. Nếu dùng hai bảng phải kiểm thêm ràng buộc qua phép nối.']
);
// Questions for discussion in the course PDF, pp. 60, 116 and 206.
practicum.lsd.push(
  ['I.1 · Điều kiện thành lập Đảng · 20 phút',
    'Một bạn cho rằng vì có ba tổ chức cộng sản nên việc thành lập Đảng đầu năm 1930 tự diễn ra. Hãy kiểm tra lập luận ấy từ điều kiện quốc tế, trong nước và vai trò của Nguyễn Ái Quốc.',
    '3 điểm. Đặt mâu thuẫn dân tộc trong xã hội thuộc địa bên cạnh bế tắc của các khuynh hướng cứu nước đã thử. Sự phát triển của phong trào công nhân và phong trào yêu nước tạo cơ sở xã hội. Cách mạng Nga và Quốc tế Cộng sản đưa lại một khả năng tiếp cận mới.',
    '4 điểm. Nối sự lựa chọn năm 1920 với Hội Việt Nam Cách mạng Thanh niên, báo Thanh Niên năm 1925, Đường Kách mệnh năm 1927 và việc đào tạo cán bộ. Giải thích vì sao truyền bá lý luận phải đi cùng xây dựng tổ chức.',
    '3 điểm. Sự ra đời các tổ chức năm 1929 cho thấy sự trưởng thành và nguy cơ phân tán. Hội nghị do Nguyễn Ái Quốc chủ trì hợp nhất hai tổ chức, thống nhất cương lĩnh. Đông Dương Cộng sản Liên đoàn gia nhập sau đó ngày 24/2/1930.'],
  ['I.2 · Đọc Cương lĩnh đầu tiên · 20 phút',
    'Vì sao nhiệm vụ giành độc lập và chủ trương tập hợp lực lượng rộng rãi có quan hệ với nhau trong Cương lĩnh đầu tiên? Gắn câu trả lời với nhiệm vụ xã hội và phương hướng lâu dài.',
    '3 điểm. Nêu Chánh cương vắn tắt và Sách lược vắn tắt do Nguyễn Ái Quốc soạn. Trình bày phương hướng cách mạng dân quyền và thổ địa để đi tới xã hội cộng sản. Giải thích ưu tiên độc lập trong hoàn cảnh thuộc địa.',
    '4 điểm. Nối chống đế quốc và phong kiến với chính quyền, ruộng đất, lao động và giáo dục. Phân biệt nền tảng công nông với khả năng liên hệ các tầng lớp khác theo thái độ chính trị. Nêu vai trò của Đảng, phương pháp cách mạng và quan hệ với phong trào quốc tế.',
    '3 điểm. Một người có thể cùng mong muốn độc lập dù lợi ích ruộng đất khác nhau. Từ đó giải thích khả năng xây dựng mặt trận dân tộc và ý nghĩa xác định con đường, lực lượng, tổ chức lãnh đạo.'],
  ['I.3 · Từ đường lối đến tổ chức quần chúng · 25 phút',
    'Dùng ba giai đoạn để chứng minh vai trò lãnh đạo trong quá trình giành chính quyền 1930–1945. Mỗi giai đoạn cần một quyết định và một kết quả có thể quan sát.',
    '3 điểm. Từ yêu cầu độc lập và quyền lợi thiết thân đến phong trào công nông 1930–1931, điển hình Nghệ Tĩnh. Sau tổn thất, quá trình khôi phục hệ thống tổ chức dẫn đến Đại hội I năm 1935.',
    '3 điểm. Từ thay đổi quốc tế và điều kiện hoạt động năm 1936 đến yêu cầu dân sinh, dân chủ. Báo chí và vận động công khai mở rộng tập hợp quần chúng. Phân biệt nhiệm vụ trước mắt với mục tiêu chiến lược.',
    '4 điểm. Các Hội nghị 6, 7, 8 chuyển trọng tâm về giải phóng dân tộc, Việt Minh quy tụ lực lượng. So sánh chỉ thị tháng 3 với quyết định tổng khởi nghĩa tháng 8/1945. Nhật đầu hàng tạo điều kiện quốc tế, tổ chức trong nước giải thích khả năng tận dụng thời cơ.'],
  ['I.4 · Thời cơ và tính chất của Cách mạng Tháng Tám · 20 phút',
    'Nếu cùng có tin Nhật đầu hàng, vì sao vẫn cần xem xét quá trình chuẩn bị trong nước? Phân tích đặc điểm, tính chất, kết quả và kinh nghiệm năm 1945.',
    '3 điểm. Phân biệt điều kiện khách quan tháng Tám với công việc đã tiến hành từ trước, như xây dựng mặt trận và cao trào kháng Nhật. Đối chiếu hai cuộc họp ở Tân Trào về thành phần và chức năng.',
    '4 điểm. Nêu tính chất giải phóng dân tộc, nội dung dân chủ và sự tham gia rộng rãi ở nông thôn, thành thị. Dẫn các mốc 19, 23, 25/8 và 2/9 để phân biệt giành chính quyền ở từng nơi với tuyên bố thành lập nước.',
    '3 điểm. Đánh giá sự thay đổi địa vị chính trị của người dân, ảnh hưởng tới các dân tộc thuộc địa và vấn đề xã hội còn lại. Rút kinh nghiệm về tập hợp lực lượng và quyết định đúng lúc.'],
  ['II.1 · Kháng chiến và kiến quốc · 25 phút',
    'So sánh chủ trương năm 1945–1946 với đường lối kháng chiến toàn quốc. Chọn ba dẫn chứng giai đoạn 1947–1954 cho thấy cách thực hiện.',
    '3 điểm. Kháng chiến ở Nam Bộ đã bắt đầu năm 1945. Nêu việc chống đói, chống mù chữ, bầu Quốc hội và sách lược hòa hoãn để giải thích mục tiêu bảo vệ chính quyền trong lúc phải đối diện nhiều sức ép.',
    '4 điểm. Từ Chỉ thị Toàn dân kháng chiến, Lời kêu gọi toàn quốc kháng chiến và Kháng chiến nhất định thắng lợi, giải thích toàn dân, toàn diện, lâu dài, dựa vào sức mình là chính và tranh thủ ủng hộ quốc tế. Ví dụ xây dựng trường học giúp duy trì đời sống xã hội trong chiến tranh.',
    '3 điểm. Nối Việt Bắc 1947 với việc giữ cơ quan lãnh đạo, Biên giới 1950 với mở rộng liên hệ quốc tế, Điện Biên Phủ với đàm phán Genève năm 1954. Đặt sự can thiệp ngày càng sâu của Mỹ trong bối cảnh đó.'],
  ['II.2 · Kết quả năm 1954 đến đâu? · 20 phút',
    'Phản biện nhận xét “Hiệp định Genève đã hoàn thành thống nhất Việt Nam”. Nêu ý nghĩa trong nước, quốc tế và hai kinh nghiệm theo giáo trình.',
    '4 điểm. Phân biệt ngày 7/5 với Hội nghị Genève và các văn bản tháng 7. Nêu việc chấm dứt chiến sự, công nhận các quyền dân tộc cơ bản, giới tuyến quân sự tạm thời và dự kiến tổng tuyển cử. Phân biệt nội dung văn bản với tình hình thực tế.',
    '3 điểm. Miền Bắc được giải phóng, nhiệm vụ thống nhất còn tiếp tục. Đặt kết quả trong quá trình chấm dứt chế độ thực dân Pháp ở Đông Dương và sự phát triển của phong trào giải phóng dân tộc.',
    '3 điểm. Dùng xây dựng hậu phương để giải thích kháng chiến gắn với kiến quốc. Dùng quan hệ đối ngoại từ năm 1950 và đàm phán 1954 để giải thích tự lực gắn với tranh thủ đồng tình quốc tế.'],
  ['II.3 · Sự phát triển đường lối 1954–1975 · 30 phút',
    'Viết một đoạn cho mỗi chặng 1954–1960, 1961–1968 và 1969–1975. Trong mỗi đoạn nối một thay đổi hoàn cảnh với quyết định và kết quả ở hai miền.',
    '3 điểm. Sau Genève, miền Bắc khôi phục kinh tế, miền Nam đấu tranh yêu cầu thực hiện hiệp định. Giải thích bối cảnh Hội nghị 15 năm 1959, Đồng khởi và sự khái quát hai nhiệm vụ tại Đại hội III.',
    '4 điểm. Nêu kế hoạch 5 năm lần thứ nhất ở miền Bắc, phong trào miền Nam và thay đổi quy mô can thiệp của Mỹ. Gắn Hội nghị 11 và 12 năm 1965 với tình thế cả nước có chiến tranh. Nêu tác động của năm 1968 tới đàm phán và cả tổn thất.',
    '3 điểm. Đặt khôi phục miền Bắc và sự thay đổi chính sách của Mỹ bên cạnh đàm phán Paris. Phân biệt ký hiệp định năm 1973, Hội nghị 21 và kết quả ngày 30/4/1975.'],
  ['II.4 · Hai miền, một mục tiêu · 20 phút',
    'Phân tích nét đặc thù của thời kỳ 1954–1975, ý nghĩa và kinh nghiệm theo giáo trình. Giải thích sự khác nhau giữa “quyết định nhất” và “quyết định trực tiếp”.',
    '4 điểm. Đất nước tạm thời bị chia cắt. Đại hội III xác định miền Bắc xây dựng chủ nghĩa xã hội, có vai trò quyết định nhất với sự phát triển toàn bộ cách mạng. Cách mạng dân tộc dân chủ nhân dân ở miền Nam quyết định trực tiếp việc giải phóng miền Nam. Hai nhận định có đối tượng khác nhau.',
    '3 điểm. Năm 1975 kết thúc chiến tranh, mở điều kiện thống nhất nhà nước và xây dựng trên cả nước. Nêu tác động tới khu vực, phong trào độc lập dân tộc, cùng tổn thất và công việc tái thiết.',
    '3 điểm. Trình bày hai kinh nghiệm kèm dẫn chứng, chẳng hạn phối hợp nhiệm vụ hai miền qua kế hoạch 1961–1965 và kết hợp nội lực với quan hệ quốc tế trong tiến trình dẫn đến Paris.'],
  ['II.5 · Miền Bắc thay đổi ra sao? · 25 phút',
    'Dựng ba lát cắt đời sống miền Bắc qua nông nghiệp, công nghiệp, giáo dục và vai trò hậu phương. Chỉ ra ít nhất một sai lầm và quá trình khắc phục.',
    '3 điểm. Giai đoạn 1954–1960 có tiếp quản, khôi phục sản xuất, cải cách ruộng đất, sửa sai và cải tạo quan hệ sản xuất. Tách mục tiêu phân phối ruộng với sai lầm về quy thành phần và xử lý cán bộ, người dân.',
    '3 điểm. Trong kế hoạch 1961–1965, liên hệ cơ sở công nghiệp và hợp tác hóa với trường học, y tế, đào tạo lao động. Phân biệt mục tiêu kế hoạch, kết quả đạt được và hạn chế quản lý.',
    '4 điểm. Sau 1965, nêu điều kiện sơ tán, bảo đảm học tập và sản xuất, chi viện miền Nam, các khoảng khôi phục sau 1968 và 1973. Đánh giá vai trò hậu phương trên cả nhân lực, vật lực và duy trì xã hội, kể cả thiệt hại chiến tranh.']
);
practicum.lsd.push(
  ['III.1 · Vì sao đổi mới trở thành yêu cầu? · 25 phút',
    'Từ năm 1975 đến trước Đại hội VI, phân biệt việc thống nhất về nhà nước, mô hình phát triển dự kiến và những điều chỉnh do thực tiễn đặt ra.',
    '3 điểm. Từ kết thúc chiến tranh đến hiệp thương, bầu cử và kỳ họp Quốc hội năm 1976. Giải thích vì sao một bộ máy chung chưa thể tự xóa chênh lệch kinh tế, hậu quả chiến tranh và sức ép đối ngoại.',
    '3 điểm. Đối chiếu chủ trương công nghiệp hóa của Đại hội IV với sự điều chỉnh ở Đại hội V, nhất là vị trí nông nghiệp. Tách khó khăn khách quan khỏi hạn chế chủ quan về quy mô đầu tư, quản lý và động lực sản xuất.',
    '4 điểm. Nêu vấn đề cần giải quyết của từng bước tháng 8/1979, tháng 6/1985 và tháng 8/1986. Dẫn Khoán 100 và hệ quả bất lợi của điều chỉnh giá, lương, tiền để cho thấy quá trình tìm tòi có cả thành công lẫn thất bại.'],
  ['III.2 · Đường lối Đại hội VI trong thực tế · 25 phút',
    'Lập luận vì sao Đổi mới là toàn diện và có trọng tâm. Dùng một thay đổi trong nông nghiệp và một thay đổi ngoài nông nghiệp giai đoạn 1986–1991 để minh họa.',
    '3 điểm. Đặt Đại hội VI tháng 12/1986 trong khủng hoảng kinh tế, xã hội. Nêu tinh thần đánh giá đúng thực tế, thừa nhận sai lầm và bốn bài học. Phân biệt đổi mới cách thực hiện với từ bỏ mục tiêu lâu dài.',
    '4 điểm. Nêu ba chương trình lương thực và thực phẩm, hàng tiêu dùng, hàng xuất khẩu. Liên hệ đổi cơ chế quản lý và thừa nhận nhiều thành phần kinh tế với chính sách xã hội, đối ngoại, xây dựng Đảng và đổi mới hệ thống chính trị.',
    '3 điểm. Nghị quyết 10 năm 1988 tăng quyền tự chủ của hộ, Luật Đầu tư nước ngoài năm 1987 mở kênh huy động vốn. Dùng kết quả xuất khẩu gạo năm 1989 làm một chỉ báo, tránh quy toàn bộ kết quả cho một văn kiện.'],
  ['III.3 · Hai bản Cương lĩnh · 25 phút',
    'Đối chiếu Cương lĩnh 1991 với bản bổ sung, phát triển năm 2011. Làm rõ một điểm kế thừa và hai thay đổi bằng các tiêu chí giống nhau.',
    '3 điểm. Đặt Đại hội VII trong biến động quốc tế và những năm đầu Đổi mới. Đại hội XI nhìn lại 20 năm thực hiện Cương lĩnh. Phân biệt văn kiện định hướng lâu dài với chương trình một nhiệm kỳ.',
    '4 điểm. Cả hai đều đặt vấn đề quyền làm chủ và phát triển con người. So sánh cách diễn đạt về chủ thể từ nhân dân lao động đến nhân dân, về kinh tế từ công hữu tư liệu sản xuất chủ yếu đến quan hệ sản xuất tiến bộ, phù hợp. Nêu đặc trưng về Nhà nước pháp quyền ở bản 2011.',
    '3 điểm. Phân biệt sáu đặc trưng, bảy phương hướng năm 1991 với tám đặc trưng, tám phương hướng và tám quan hệ lớn năm 2011. Minh họa bằng quan hệ giữa tăng trưởng với văn hóa, tiến bộ và công bằng xã hội.'],
  ['III.4 · Công nghiệp hóa gắn với hội nhập · 25 phút',
    'Một doanh nghiệp muốn đổi công nghệ và bán sản phẩm ra nước ngoài. Qua trường hợp này, giải thích quan hệ giữa đổi mới trong nước và mở rộng quan hệ quốc tế từ thập niên 1990.',
    '3 điểm. Nối vượt khủng hoảng với yêu cầu đẩy mạnh công nghiệp hóa, hiện đại hóa tại Đại hội VIII. Đại hội IX làm rõ mô hình kinh tế thị trường định hướng xã hội chủ nghĩa và chủ trương chủ động hội nhập kinh tế quốc tế.',
    '4 điểm. Đặt gia nhập ASEAN năm 1995, thành viên WTO năm 2007 và chủ trương hội nhập quốc tế ở Đại hội XI trên một trục. Phân biệt quyết định chính sách, đàm phán và thời điểm tư cách thành viên có hiệu lực.',
    '3 điểm. Tiếp cận thị trường có thể mở rộng đầu ra, song tiêu chuẩn mới đòi hỏi kỹ năng, hạ tầng và thể chế thực thi. Dùng ba đột phá để giải thích điều kiện trong nước, nêu sức ép cạnh tranh và yêu cầu tự chủ.'],
  ['III.5 · Đánh giá một quá trình dài · 25 phút',
    'Hãy viết một kết luận cân bằng về Đổi mới theo phạm vi giáo trình. Với mỗi nhận định, ghi chỉ báo hoặc sự kiện, thời gian, giới hạn suy luận và bài học.',
    '4 điểm. Chọn hai lĩnh vực như an ninh lương thực và quan hệ quốc tế. So sánh khó khăn ban đầu với xuất khẩu gạo năm 1989, mở rộng quan hệ năm 1995 hay gia nhập WTO. Phân biệt sự kiện đơn lẻ với xu thế nhiều năm.',
    '3 điểm. Nêu ý nghĩa đối với đời sống, khả năng phát triển và vị thế đối ngoại. Đặt cạnh hạn chế về chất lượng tăng trưởng, môi trường, chênh lệch mức sống hoặc năng lực quản lý. Một tỷ lệ tăng GDP cả nước chưa cho biết thu nhập từng hộ.',
    '3 điểm. Rút hai kinh nghiệm có dẫn chứng như tôn trọng sáng kiến người dân qua khoán, phối hợp đổi mới trong nước với hội nhập. Phân biệt kinh nghiệm tổng kết đã qua với mục tiêu tương lai mà Đại hội XIII đề ra.']
);
