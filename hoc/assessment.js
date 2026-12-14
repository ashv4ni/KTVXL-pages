// Separate from the examples and the in-lesson checks. Link every item back to its lesson.
function assessment(id, text) {
  const course=termCourses[id];
  course.assessment=text.trim().split('\n').map((row,i)=>{
    const [n,prompt,correct,b,c,d,reason]=row.split('|');
    return {id:id+'-test-'+i,lesson:Number(n),prompt,choices:[correct,b,c,d],reason};
  });
}
assessment('tcd',`
2|Biết 99x + 78y = 9. Nếu tăng x thêm số nguyên dương nhỏ nhất để vẫn có nghiệm nguyên y, x tăng bao nhiêu?|26|78|33|3|ƯCLN là 3. Hai nghiệm chênh nhau theo vectơ (78/3,−99/3). Số tăng nhỏ nhất là 26.
3|Có bao nhiêu ước lẻ dương của 360?|6|12|24|8|360 = 2³·3²·5. Ước lẻ không chọn thừa số 2, còn 3 cách chọn số mũ của 3 và 2 cách của 5.
4|Số dư của 5²⁰²⁶ khi chia cho 13 là gì?|12|1|5|8|5² ≡ −1 nên 5⁴ ≡ 1. Mũ 2026 dư 2 theo modulo 4.
5|Trong [0,29] có bao nhiêu nghiệm 12x ≡ 18 (mod 30)?|6|3|5|0|ƯCLN(12,30) = 6 chia 18. Rút gọn còn 2x ≡ 3 mod 5, tức x ≡ 4 mod 5. Có sáu lớp modulo 30.
6|Số nguyên dương nhỏ nhất chia 4 dư 3 và chia 6 dư 5 bằng bao nhiêu?|11|23|7|5|x+1 là bội của 4 và 6. BCNN là 12 nên x = 11 là nghiệm dương nhỏ nhất.
7|Có bao nhiêu hàng làm (p ∨ q) → r sai trong bảng ba biến?|3|1|2|4|Phải có r=0 và ít nhất một trong p,q bằng 1. Ba cặp 01,10,11 đều phù hợp.
8|Trên các số nguyên, phủ định đúng của “mọi x đều tồn tại y sao cho xy = 1” là gì?|Tồn tại x sao cho với mọi y, xy ≠ 1|Với mọi x, mọi y, xy ≠ 1|Tồn tại x,y sao cho xy = 1|Với mọi y tồn tại x sao cho xy ≠ 1|Đổi từng lượng từ theo đúng thứ tự rồi phủ định đẳng thức. Có thể chọn x = 0 làm chứng cứ.
9|Với thứ tự xyz, hàm bằng 1 tại 2,3,6,7 rút gọn thành gì?|y|x|z|¬y|010,011,110,111 đều giữ bit giữa bằng 1. Hai bit còn lại thay đổi đủ bốn cách.
11|Hai hàng của bảng xác suất chung là (0,25  0,25) và (0,25  0,25). I theo bit là bao nhiêu?|0|0,5|1|2|X và Y độc lập vì mỗi ô bằng tích hai biên 1/2. H chung bằng 2, mỗi biên bằng 1.
12|X đều trên [−2,2], Y = 3X + 1. h(Y) tính bằng bit bằng gì?|log₂12|log₂4|log₂3|3log₂4|Đoạn mới dài 12. Mật độ 1/12 trên đoạn nên h bằng log₂12.
`);
assessment('trr',`
1|Cặp giá trị nào bác bỏ suy diễn p→q, ¬p suy ra ¬q?|p=0, q=1|p=1, q=0|p=1, q=1|p=0, q=0|Cần p sai để ¬p đúng và q đúng để ¬q sai. Kéo theo khi ấy đúng.
4|Có bao nhiêu ánh xạ từ tập ba phần tử lên tập hai phần tử, bắt buộc toàn ánh?|6|8|4|2|Có 2³ ánh xạ, loại hai ánh xạ hằng bỏ sót một giá trị.
5|Có 10 màu. Cần ít nhất bao nhiêu viên bi để buộc một màu có 6 viên?|51|50|60|61|Mỗi ngăn còn có thể chứa 5 mà chưa đạt yêu cầu. Vượt 50 mới chắc chắn.
6|Dãy có a₀=1, a₁=2 và aₙ=3aₙ₋₁−2aₙ₋₂. a₅ bằng bao nhiêu?|32|16|13|64|Nghiệm đặc trưng 1 và 2. Điều kiện đầu cho hệ số của 1 bằng 0, aₙ = 2ⁿ.
7|Trên ba phần tử, số quan hệ vừa phản xạ vừa đối xứng là bao nhiêu?|8|64|16|512|Ba ô chéo bắt buộc và ba cặp ô đối xứng còn lại được chọn độc lập, có 2³ cách.
9|Một đơn đồ thị vô hướng 10 đỉnh đều bậc 3. Có bao nhiêu cạnh?|15|30|10|20|Tổng bậc 30 bằng hai lần số cạnh.
10|Một đơn đồ thị phẳng liên thông không có tam giác, n=7. Cận trên số cạnh từ công thức Euler là gì?|10|15|12|21|Mỗi miền có biên dài ít nhất 4 trong trường hợp này. Dùng 2m ≥ 4f và n−m+f=2 được 2n−4.
11|Với K₄, phát biểu nào đúng?|Có chu trình Hamilton, không có đường Euler|Có cả hai loại chu trình|Chỉ có chu trình Euler|Không có chu trình Hamilton|Có thể đi vòng qua cả bốn đỉnh. Cả bốn đỉnh đều bậc 3 nên không thể đi qua mỗi cạnh đúng một lần.
13|A→B giá 1, A→C giá 4, B→C giá 2, C→D giá 1, B→D giá 8. Đường ngắn nhất A đến D dài bao nhiêu?|4|5|9|3|Qua B rồi C đạt 1+2+1 = 4, tốt hơn đi thẳng tới C hoặc từ B tới D.
14|Hình vuông có bốn cạnh vòng lần lượt nặng 2,3,4,5 và hai đường chéo đều nặng 9. Cây khung nhẹ nhất nặng bao nhiêu?|9|14|10|7|Ba cạnh vòng rẻ nhất tạo đường nối cả bốn đỉnh, không chu trình. Tổng 2+3+4.
`);
assessment('csdl',`
8|Một bản sách bắt buộc thuộc một đầu sách. Một đầu sách có thể chưa có bản in. Cặp min–max ngay cạnh đầu sách theo Chen là gì?|(0,N)|(1,N)|(1,1)|(0,1)|Đứng tại đầu sách hỏi có thể có mấy bản. Ít nhất 0 và có thể nhiều.
13|Mỗi người phải là nhân viên hoặc học viên, được phép có cả hai vai. Ràng buộc đúng là gì?|Đầy đủ, chồng lấp|Bộ phận, rời nhau|Đầy đủ, rời nhau|Bộ phận, chồng lấp|Phải có một vai nên đầy đủ. Có thể có cả hai nên chồng lấp.
19|Mỗi hộ chiếu thuộc đúng một người, mỗi người có tối đa một hộ chiếu đang xét. Ràng buộc nào phù hợp nhất ở bảng hộ chiếu?|Mã người là khóa ngoại bắt buộc và duy nhất|Mã người là khóa ngoại có thể trùng|Mã người là thuộc tính đa trị|Không lưu mã người|Một hộ chiếu buộc có người. Duy nhất ngăn nhiều dòng hộ chiếu cùng trỏ một người.
24|Hai bảng có 3 và 4 bộ, mỗi bộ bên trái khớp đúng 2 bộ bên phải theo điều kiện nối. Kết theta có bao nhiêu cặp?|6|7|12|3|Mỗi bộ trái sinh hai cặp. Tích Descartes mới có 12.
26|R gồm (1,a),(1,b),(2,b),(3,a),(3,b),(3,c). Chia R cho tập {a,b} được gì?|{1,3}|{1}|{3}|{1,2,3}|1 và 3 đều đủ a,b, phần c dư ra không làm mất 3. Số 2 thiếu a.
39|R(ABCDE) có A→B, B→C, CD→E. Khóa duy nhất là gì?|AD|A|BD|CD|A và D vắng ở mọi vế phải. AD sinh B rồi C rồi E, đủ và tối thiểu.
37|Với F={A→B, AB→C}, phủ nào tương đương và tối thiểu với vế phải đơn?|A→B, A→C|A→B, B→C|AB→C|A→C, C→B|A tự sinh B nên B thừa ở vế trái AB→C. Từ A→C có thể tăng trưởng để suy lại AB→C.
41|R(ABC) ở 1NF, A→B và B→C, không có luật độc lập nào khác. Dạng chuẩn cao nhất?|2NF|1NF|3NF|BCNF|Khóa A đơn. B không là siêu khóa, C không thuộc khóa nên B→C vi phạm 3NF.
44|Tách R(ABC) thành AB và AC, F chỉ có B→C. Chọn kết luận đúng.|Mất thông tin và không bảo toàn B→C|Nối không mất và bảo toàn|Chỉ nối không mất|Chỉ bảo toàn|Giao A không xác định được bảng con nào. Không mảnh nào có luật không tầm thường suy ra B→C.
46|R(ABCD) có A→B và C→D. Tổng hợp được AB và CD, cần thêm bảng khóa nào?|AC|BD|AD|BC|A,C không xuất hiện ở vế phải. AC sinh toàn bộ R, hai bảng đã có chưa chứa khóa.
`);
assessment('lttt',`
3|Nguồn 9600 bit/s được mã kênh tốc độ 3/4 rồi điều chế 16 trạng thái. Số baud cần thiết là gì?|3200|2400|12 800|1800|Sau mã hóa có 12 800 bit/s. Chia 4 bit mỗi ký hiệu được 3200 baud.
8|Nguồn độc lập có bốn ký hiệu đồng xác suất, mỗi ký hiệu kéo dài 2 ms. Tốc độ tin là gì?|1000 bit/s|500 bit/s|2000 bit/s|8 bit/s|Mỗi tin mang 2 bit, mỗi giây phát 500 tin.
10|P(X=0)=0,75. P(Y=1 khi X=0)=0,2 và P(Y=1 khi X=1)=0,6. P(X=0 khi Y=1) bằng gì?|0,5|0,2|0,75|0,15|Hai ô tương ứng là 0,15 và 0,15. Chia 0,15 cho tổng cột 0,30.
12|H(X)=1,2, H(Y)=1,5, I=0,4 bit. H(X,Y) bằng gì?|2,3 bit|2,7 bit|1,1 bit|0,8 bit|Tổng entropy biên đếm phần thông tin chung hai lần, cần trừ I một lần.
19|Kênh Gaussian B = 2 kHz, S/N = 15 theo tỷ số công suất tuyến tính. C bằng bao nhiêu?|8 kbit/s|30 kbit/s|4 kbit/s|2 kbit/s|C = 2000 log₂16 = 8000 bit/s. Không đổi từ dB vì đề đã cho tỷ số.
22|Chọn bộ độ dài không thể dựng mã tiền tố nhị phân.|1,1,3|2,2,2,2|1,3,3,3|2,3,3,3|Hai từ dài 1 đã phủ cả cây. Tổng Kraft cho 1,1,3 vượt 1.
25|Huffman nhị phân cho (0,5  0,3  0,2) có độ dài trung bình nào?|1,5|1,3|2|1|Ghép 0,2+0,3 = 0,5 rồi ghép thành 1. Tổng trọng số ghép là 1,5.
27|Mã có khoảng cách nhỏ nhất 6. Số lỗi tối đa bảo đảm phát hiện khi chỉ phát hiện lỗi là gì?|5|2|3|6|Phát hiện d−1. Số 2 là mức đảm bảo nếu dùng để sửa.
30|Với chỉ số từ 1 và kiểm tra chẵn, hội chứng s₄s₂s₁ = 011 chỉ vị trí lỗi đơn nào?|3|6|2|1|Giá trị nhị phân 011 là 2+1 = 3.
47|Cosin 1300 Hz lấy mẫu 2000 Hz trùng với cosin tần số nào trong dải 0–1000 Hz?|700 Hz|300 Hz|1300 Hz|900 Hz|Tần số ảnh trong dải lấy bằng 2000−1300. Tại các thời điểm lấy mẫu, pha khác nhau theo bội 2π và phép đổi dấu của cosin.
`);
assessment('ttattt',`
1|Với W = 8, cộng hai số 65530 và 15 rồi chỉ giữ hai từ thấp. Cặp (nhớ cuối, giá trị giữ lại) bằng gì?|(1,9)|(0,9)|(1,10)|(1,65545)|Hai từ 8 bit chứa tối đa 65535. Tổng 65545 = 65536 + 9.
2|Tính 257 modulo 31 bằng phép gấp tại 5 bit. Kết quả là gì?|9|8|1|17|257=8·32+1 và 32 ≡ 1 nên còn 8+1.
3|Chọn R = 16 và p = 7. Biểu diễn Montgomery của x = 5 là gì?|3|5|2|1|Lưu xR mod p = 80 mod 7 = 3.
4|Nghịch đảo của 11 trong F₁₇ là gì?|14|3|6|12|11·14 = 154 = 9·17+1.
5|4⁵ mod 13 có kết quả nào?|10|4|1|3|4² dư 3, 4⁴ dư 9, nhân 4 cho 36 dư 10.
6|Trong GF(2³) theo g = x³+x+1, tích x²·x² biểu diễn ba bit thế nào?|110|100|011|001|x⁴ = x(x+1) trong trường nên x²+x, tương ứng 110.
7|Sàng đoạn [30,50], bội đầu cần gạch cho p = 7 theo công thức bắt đầu là gì?|49|35|42|28|Lấy max của 49 và 35. Hai bội 35 và 42 đã có ước nguyên tố nhỏ hơn.
8|Có bao nhiêu số có đúng ba ước dương trong khoảng 1 đến 50?|4|7|3|5|Đó là bình phương các nguyên tố 2,3,5,7, cho 4,9,25,49.
10|Trong Miller–Rabin, n=65 cho n−1 = 2ˢd. Sau lần tính aᵈ cần xét tối đa bao nhiêu lần bình phương bổ sung trong một vòng?|5|6|1|64|64 = 2⁶·1. Sau giá trị đầu có tối đa s−1 = 5 bước.
11|Mẫu ABCABCAB có π cuối theo cách đếm độ dài là bao nhiêu?|5|3|6|2|Tiền tố ABCAB trùng hậu tố dài 5. Không có tiền tố thực sự dài hơn thỏa mãn.
`);
assessment('qtm',`
6|Địa chỉ nào cùng mạng 192.168.8.75/26 và có thể gán cho máy khác?|192.168.8.126|192.168.8.64|192.168.8.127|192.168.8.129|Khối là .64–.127. Loại địa chỉ mạng .64 và quảng bá .127, .129 thuộc khối tiếp theo.
34|Một dịch vụ đổi máy nhưng muốn giữ tên thân thiện trỏ tới tên chính mới. Chọn loại bản ghi nào?|CNAME|PTR|MX|AAAA bắt buộc|CNAME cho tên bí danh trỏ tới tên chuẩn. PTR dùng tra cứu ngược.
36|Khi thuê địa chỉ lần đầu, sau khi chọn một đề nghị, máy khách gửi thông điệp gì?|DHCPREQUEST|DHCPOFFER|DHCPACK|DHCPDISCOVER|Thứ tự Discover, Offer, Request, ACK. Offer và ACK đến từ máy chủ.
3|Một máy cần nhận cấu hình riêng theo phòng học thông qua Computer Configuration. Nên bố trí đối tượng nào vào OU được liên kết?|Tài khoản máy của phòng|Chỉ tài khoản giảng viên|Chỉ nhóm phân phối|Bản ghi DNS của máy|Phạm vi chính sách máy dựa vào vị trí đối tượng máy cùng các điều kiện lọc.
15|Trong AGDLP, tài khoản vừa chuyển phòng nhưng vai trò ở phòng cũ đã hết. Thay đổi nào duy trì mô hình quản trị theo vai trò?|Cập nhật tư cách các nhóm Global tương ứng|Thêm ACL riêng ở từng tệp|Đổi địa chỉ IP|Chỉ sửa tên hiển thị|Gom người theo vai trò giúp thay đổi nhóm ở lớp tài khoản, không phải sửa ACL từng tài nguyên.
14|Yêu cầu một tài khoản chỉ đăng nhập trong các giờ đã định hằng tuần. Kiểm tra mục nào trước?|Logon Hours|Account expires|Log On To|Print priority|Lịch lặp hằng tuần được mô tả bằng Logon Hours. Log On To chỉ phạm vi máy.
18|Một GPO được tạo nhưng chưa liên kết với bất cứ site, domain hay OU nào. Kết quả thông thường?|Chưa tác động qua liên kết GPO|Tác động mọi OU|Chỉ tác động Global group|Tự áp dụng cho DC gần nhất|GPO trong kho cần liên kết và đối tượng phải thuộc phạm vi áp dụng.
24|Không có Deny. Share cấp Read qua nhóm X và Change qua nhóm Y, NTFS cho Modify. Người thuộc cả hai qua mạng có thể làm gì?|Sửa nội dung trong giới hạn hai lớp|Chỉ đọc vì X có Read|Tự động có Full Control|Không thể đọc vì ở hai nhóm|Trong cùng lớp, Allow được tổng hợp. Share có Change, NTFS có Modify nên thao tác sửa được cả hai lớp cho phép.
30|Cần xử lý tác vụ in của người khác mà không quản lý cấu hình thiết bị. Quyền nào sát nhất?|Manage Documents|Print|Manage this printer toàn bộ|Read permissions|Manage Documents hướng đến tác vụ trong hàng, khác với quyền cấu hình máy in.
33|Có bản đầy đủ tối Chủ nhật và các bản vi sai mỗi tối từ thứ Hai. Để trở về cuối thứ Tư cần tối thiểu những bản nào?|Đầy đủ Chủ nhật và vi sai thứ Tư|Chỉ vi sai thứ Tư|Chỉ vi sai thứ Hai và thứ Ba|Chỉ đầy đủ Chủ nhật|Bản vi sai chứa các thay đổi so với bản đầy đủ làm mốc. Chuỗi các bản tăng dần có quy tắc khác.
`);
assessment('ta2',`
1|My sister has lived here ___ she started university.|since|for|during|until|Mệnh đề quá khứ đơn tạo mốc bắt đầu. For cần độ dài khoảng thời gian.
2|The library ___ at the moment, so students are using the hall.|is being painted|has painting|painted|is painting itself|At the moment nhấn hành động đang diễn ra. Tòa nhà nhận hành động nên dùng is being + V3.
3|If they had checked the map yesterday, they ___ lost.|would not have got|will not get|would not getting|do not get|Giả định trái quá khứ đi với would have + V3. Got là dạng phân từ được dùng trong tiếng Anh Anh.
4|The student ___ laptop was damaged borrowed mine.|whose|which|who|that|Sau chỗ trống là danh từ laptop được sở hữu bởi student.
5|I only need ___ advice before I decide.|a little|a few|several|many|Advice không đếm được. A little diễn tả một lượng nhỏ nhưng có ích.
6|The train moved so ___ that we missed our stop.|quietly|quiet|quietness|quieter than|Bổ nghĩa cho moved cần trạng từ. Cấu trúc so + trạng từ + that.
7|Please remember ___ the lights before you leave tomorrow.|to turn off|turning off yesterday|turns off|turned off|Remember to do là nhớ làm việc chưa làm, còn remember doing là nhớ đã trải qua việc gì.
8|They arrived ___ the airport ___ Friday morning.|at / on|in / at|on / in|at / in|Dùng at cho một điểm đến cụ thể và on cho buổi của ngày xác định.
10|___ it was raining, the students continued their fieldwork.|Although|Despite|Because of|In spite of|It was raining là mệnh đề đầy đủ. Ý nhượng bộ cần although.
11|Which sentence is closest to “I found the instructions hard to understand”?|I had difficulty understanding the instructions.|I disliked writing the instructions.|I understood the instructions easily.|I never received the instructions.|Have difficulty + V-ing giữ đúng ý gặp khó khăn. Những phương án khác đổi nghĩa hoặc thêm chi tiết.
`);
assessment('lsd',`
7|Sự kiện nào diễn ra sau Đại hội Tours nhưng trước khi Đường Kách mệnh được xuất bản?|Thành lập Hội Việt Nam Cách mạng Thanh niên|Hội nghị hợp nhất|Gửi Yêu sách của nhân dân An Nam|Đại hội I|Khoảng cần xét sau 1920 và trước 1927. Hội thành lập tháng 6/1925.
8|Tổ chức nào gia nhập sau hội nghị hợp nhất ban đầu năm 1930?|Đông Dương Cộng sản Liên đoàn|An Nam Cộng sản Đảng|Đông Dương Cộng sản Đảng|Mặt trận Việt Minh|Đông Dương Cộng sản Liên đoàn được chấp nhận ngày 24/2/1930.
12|Cặp sự kiện và nhân vật nào phù hợp?|Đại hội I năm 1935 – Lê Hồng Phong|Luận cương tháng 10/1930 – Nguyễn Văn Linh|Đại hội VI – Trần Phú|Cương lĩnh đầu năm 1930 – Phan Bội Châu|Đại hội I tại Ma Cao bầu Lê Hồng Phong làm Tổng Bí thư.
13|Điều kiện quốc tế nào giúp giải thích sự thay đổi hình thức đấu tranh năm 1936?|Mặt trận Nhân dân lên cầm quyền tại Pháp|Nhật đầu hàng Đồng minh|Chiến tranh thế giới thứ hai kết thúc|Hiệp định Genève được ký|Điều kiện chính trị mới ở Pháp mở thêm khả năng vận động dân chủ công khai. Các sự kiện khác đến sau.
15|Cặp hội nghị – địa điểm nào đúng?|Trung ương 7 năm 1940 – Đình Bảng|Trung ương 6 năm 1939 – Pác Bó|Trung ương 8 năm 1941 – Bà Điểm|Đại hội I – Tân Trào|Trật tự cần nhớ là Bà Điểm 1939, Đình Bảng 1940 và Pác Bó 1941.
18|Sự kiện nào nằm giữa ngày Nhật đảo chính Pháp và ngày 19/8/1945?|Quốc dân Đại hội Tân Trào|Thành lập Việt Minh|Tổng tuyển cử đầu tiên|Hiệp định Sơ bộ|Quốc dân Đại hội họp 16–17/8/1945. Việt Minh thành lập năm 1941 và hai sự kiện còn lại thuộc năm 1946.
21|Trật tự đúng trong năm 1946 là gì?|Tổng tuyển cử, Hiệp định Sơ bộ, Tạm ước, Hiến pháp|Hiến pháp, Tạm ước, Tổng tuyển cử, Hiệp định Sơ bộ|Tạm ước, Hiệp định Sơ bộ, Tổng tuyển cử, Hiến pháp|Tổng tuyển cử, Hiến pháp, Tạm ước, Hiệp định Sơ bộ|Các mốc lần lượt là 6/1, 6/3, 14/9 và 9/11.
30|Theo Đại hội III, vai trò quyết định trực tiếp đối với giải phóng miền Nam thuộc về đâu?|Cách mạng miền Nam|Cách mạng miền Bắc|Phong trào dân chủ 1936–1939|Hoạt động ngoại giao năm 1946|Miền Bắc được xác định có vai trò quyết định nhất với cách mạng cả nước. Đề hỏi đối tượng trực tiếp ở miền Nam.
41|Chủ trương tháo gỡ để sản xuất phát triển tháng 8/1979 gắn với hội nghị nào?|Trung ương 6 khóa IV|Trung ương 8 khóa V|Đại hội VI|Đại hội VII|Trung ương 6 khóa IV là bước đột phá đầu tiên trong ba mốc chuẩn bị đổi mới được giáo trình nêu.
49|Mốc nào gắn trực tiếp với bản Cương lĩnh bổ sung, phát triển năm 2011?|Đại hội XI|Đại hội IX|Đại hội VII|Đại hội XII|Đại hội VII thông qua bản năm 1991. Hai mươi năm sau, Đại hội XI thông qua bản bổ sung.
`);
