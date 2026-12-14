register('csdl', String.raw`
##1 · Dữ liệu và hệ quản trị|Slide 01 · tr. 4–31
#Từ một con số đến cơ sở dữ liệu
@01 · tr. 4–12|Sự kiện / An thi môn A|Dữ liệu / S1, A, K2, 8|Thông tin / An đã đạt|Quyết định / Không cần thi lại
Số 8 có thể là điểm, số tín chỉ hoặc mã phòng. Muốn người khác hiểu, phải nói rõ đo cái gì, của ai, vào lúc nào và theo thang nào. Dữ liệu là các giá trị ta ghi lại. Đặt chúng vào đúng ngữ cảnh và diễn giải theo một quy tắc, ta thu được thông tin có ích.
Xuyên suốt môn này, ta xây hệ thống học vụ. Mỗi người có mã sinh viên (S), mỗi môn có mã môn (M), mỗi học kỳ có mã K kèm năm học. Khi xét một kỳ cố định, ta sẽ lược K. Quy ước mỗi sinh viên đăng ký một môn tối đa một lần trong cùng kỳ. Một dòng đăng ký biểu thị đúng một lượt như vậy.
Cơ sở dữ liệu (CSDL) là tập dữ liệu liên quan được tổ chức theo mục đích sử dụng, phản ánh một phần thế giới thực. Quản lý dữ liệu gồm thu thập, kiểm tra, lưu, cập nhật, tìm kiếm và khai thác. Muốn biết An đã đỗ chưa còn cần quy chế và trạng thái chốt điểm.
>SV(S1, An), MON(A, CSDL) và DK(S1, A, 2026K2, 8) cho phép trả lời cả “An học gì?” lẫn “Ai học CSDL?”. Với ngưỡng đạt 5 và điểm đã chốt, ta kết luận An đạt.
!Tên có thể trùng hoặc đổi. Dùng tên để ghép hai sổ sẽ có lúc gán điểm cho nhầm người.
?Bản ghi “An, CSDL, 8” thiếu gì nếu có hai An và cho phép học lại?
=Cần mã người, mã môn và kỳ để xác định lượt. Nếu nhiều lượt trong kỳ, bổ sung số lần. Cần định nghĩa 8 là loại điểm nào và thang điểm.
*Thông tin nào rút được khi biết điểm tổng kết là 8 và ngưỡng đạt là 5?|Đã đạt môn theo ngưỡng này|Đứng đầu lớp|Đã học đúng một lần|Học đủ số tín chỉ cả năm|Chỉ phép so sánh với ngưỡng có đủ dữ kiện.
*Hai sinh viên trùng tên, phân biệt bằng gì trong ví dụ?|Mã sinh viên duy nhất|Tên môn|Điểm|Kỳ học|Những giá trị khác đều có thể giống nhau.
#Vì sao sổ riêng dễ lệch nhau?
@01 · tr. 5–9, 13–15|Hai tệp / Hai bản địa chỉ|Đổi chỗ ở / Sửa một tệp|Mâu thuẫn / Hai câu trả lời|Tổ chức lại / Một nơi cập nhật
Một ứng dụng nhỏ, một người nhập và một mẫu sổ ổn định có thể triển khai nhanh bằng tệp. Khó khăn xuất hiện khi nhiều bên cần dùng chung. Giả sử phòng đào tạo và thư viện tự lưu tên, địa chỉ theo mã sinh viên. Từng tệp có thể hoàn toàn hợp lệ, nhưng sửa địa chỉ ở một nơi làm hai câu trả lời mâu thuẫn. Lưu cùng một sự kiện ở nhiều nơi là dư thừa. Khi các bản sao nói khác nhau ta có sự thiếu nhất quán.
Cách quản lý theo tệp còn gắn chương trình với vị trí cột, định dạng và quy ước riêng. Muốn hỏi “ai đang nợ sách và sắp tốt nghiệp” phải ghép hai nguồn, xử lý chênh lệch mã và quyền đọc. Hai người sửa đồng thời có thể ghi đè công việc của nhau.
Tổ chức một nơi quản lý hồ sơ gốc, các lượt mượn và đăng ký chỉ lưu mã tham chiếu. Có thể sao lưu hoặc tạo bản đọc nhanh khi đã xác định bản gốc, lịch đồng bộ và cách xử lý sai lệch.
>Ba lượt mượn của S1 và hai lượt đăng ký của S1 cần năm lần nhắc mã S1 để thể hiện năm sự kiện. Địa chỉ hiện tại của S1 chỉ cần sửa ở một hồ sơ.
!Địa chỉ nhận hàng tại thời điểm mua là một sự kiện lịch sử. Thay mọi địa chỉ cũ bằng địa chỉ hiện tại sẽ làm sai hóa đơn cũ.
?Hai người cùng đọc còn 1 chỗ, cả hai cùng ghi còn 0. Có thể kết luận chỉ một người đã đăng ký không?
=Không. Nếu cả hai lượt đều được chấp nhận, đã vượt sức chứa. Kiểm tra chỗ và ghi nhận lượt phải phối hợp trong cùng giao dịch với kiểm soát đồng thời thích hợp.
*Hai sổ lưu hai địa chỉ hiện tại khác nhau cho cùng mã là gì?|Thiếu nhất quán|Khóa ghép|Tính nguyên tử|Độc lập vật lý|Hai giá trị mâu thuẫn về cùng sự kiện tại cùng thời điểm.
*Dữ kiện nào nên giữ theo từng lần bán?|Giá tại lúc bán|Tên hiện tại của cửa hàng dùng chung|Tổng số đơn toàn hệ thống hôm nay|Số khách đang trực tuyến|Giá có thể thay đổi sau khi lập hóa đơn.
#Hệ quản trị, người dùng và giao dịch
@01 · tr. 11–15, 27–29|Người học / Gửi đăng ký|Ứng dụng / Gửi yêu cầu|Hệ quản trị / Kiểm tra và ghi|CSDL / Trạng thái mới
CSDL là phần dữ liệu. Hệ quản trị CSDL (DBMS) là phần mềm để định nghĩa cấu trúc, lưu, đọc, sửa và kiểm soát truy cập. Một hệ CSDL bao gồm dữ liệu và hệ quản trị, trong vận hành còn có ứng dụng, con người và hạ tầng. PostgreSQL là ví dụ DBMS. Kho đăng ký của trường là một CSDL do nó quản lý.
Người dùng cuối làm nghiệp vụ. Người thiết kế xác định thông tin cần lưu và các quy tắc đúng sai. Lập trình viên hiện thực thao tác. Người quản trị (DBA) thiết lập quyền, sao lưu, phục hồi, theo dõi tải và tranh chấp. Quyền trả lời “ai được làm”, ràng buộc trả lời “trạng thái nào hợp lệ”.
Một giao dịch gom các bước cần thành công cùng nhau. Xác nhận (commit) giữ kết quả. Hoàn tác (rollback) hủy các thay đổi chưa xác nhận của giao dịch. Tính nguyên tử giúp tránh trạng thái nửa chừng. Tính cô lập chi phối những gì các giao dịch đồng thời nhìn thấy.
>Đổi nhóm thực hành gồm giữ chỗ ở nhóm mới và bỏ chỗ ở nhóm cũ. Nếu nhóm mới hết chỗ, hủy cả giao dịch để An còn nhóm cũ. Phải xử lý cả trường hợp hai người tranh suất cuối.
!Hệ quản trị chỉ cưỡng chế các điều kiện đã được khai báo hoặc lập trình đúng. Cột số thông thường vẫn có thể nhận 15 dù điểm tối đa là 10.
?Giao việc định nghĩa miền điểm, nhập điểm, khôi phục bản sao cho ba vai nào?
=Người thiết kế quy định miền, giảng viên được cấp quyền nhập, DBA tổ chức khôi phục và kiểm tra bản phục hồi.
*Phần mềm nào thuộc nhóm DBMS?|PostgreSQL|Tệp danh sách lớp|Bảng điểm|Biên lai|DBMS quản lý và cho phép khai thác các CSDL.
*Muốn hủy toàn bộ phần đổi lớp chưa xác nhận dùng thao tác nào?|Rollback|Commit|Đổi tên lớp|In báo cáo|Hoàn tác đưa các thay đổi chưa xác nhận của giao dịch về trước thao tác.
#Ba mức biểu diễn và hai loại độc lập dữ liệu
@01 · tr. 16–19|Mức ngoài / Phiếu cá nhân|Mức quan niệm / SV, MON, DK|Mức trong / Tệp và chỉ mục
Dữ liệu là các giá trị được ghi nhận, lược đồ mô tả cấu trúc và ràng buộc, còn thể hiện là trạng thái dữ liệu ở một thời điểm. Hệ quản trị CSDL tổ chức lưu trữ, truy vấn, kiểm soát truy cập, giao dịch và khôi phục để nhiều ứng dụng cùng sử dụng.
Mức ngoài là từng cách nhìn, mức quan niệm là mô hình logic chung, mức trong là cách tổ chức vật lý. Độc lập vật lý nghĩa là thay cách lưu mà không phải đổi lược đồ quan niệm. Độc lập logic cho phép đổi lược đồ quan niệm mà giữ được các khung nhìn cũ.
>Giảng viên xem bảng điểm lớp, sinh viên xem kết quả cá nhân. Cả hai lấy từ cùng quan hệ KETQUA. Tạo chỉ mục trên mã lớp là thay đổi vật lý. Tách thông tin giảng viên ra bảng riêng rồi ghép lại qua khung nhìn giữ tương thích là ví dụ độc lập logic.
!Thêm một sinh viên đổi thể hiện. Thêm một thuộc tính đổi lược đồ.
?Thiết kế hai cách nhìn cho hệ thống thư viện và giải thích lợi ích của việc dùng một kho dữ liệu chung.
=Bạn đọc xem nhan đề và số bản sẵn có. Thủ thư xem thêm người mượn, hạn trả và mã bản. Khi trả sách, cập nhật một giao dịch thay vì sửa hai tệp độc lập có nguy cơ lệch nhau.
*Đổi tổ chức tệp trong khi giữ cấu trúc bảng là ví dụ gì?|Độc lập vật lý|Độc lập logic|Thêm thực thể|Đổi khóa chính|Tổ chức tệp thuộc mức trong. Biên được bảo toàn là mức quan niệm.
Giữa mỗi cặp mức có một ánh xạ. Khi đổi mức dưới, ta chỉnh ánh xạ để mức trên vẫn nhận cùng ý nghĩa và định dạng. Một hệ có thể có nhiều lược đồ ngoài cùng quy về một lược đồ quan niệm chung. Cùng một người cũng có thể dùng nhiều cách nhìn.
>Thử đổi cột Ten thành Ho và TenRieng. Nếu ứng dụng cũ vẫn gọi được cột Ten nhờ khung nhìn ghép chuỗi, ranh giới ngoài–quan niệm đã được giữ. Nếu ứng dụng phải sửa từng màn hình, thay đổi này chưa đạt độc lập logic.
*Tách bảng và duy trì giao diện truy vấn cũ thể hiện gì?|Độc lập logic|Độc lập vật lý|Đổi thể hiện đơn thuần|Thêm quyền ghi|Cấu trúc logic thay đổi trong khi khung nhìn vẫn được bảo toàn.
#Chọn mô hình và xây hệ thống từ yêu cầu
@01 · tr. 20–31|Khảo sát / Câu hỏi và quy tắc|Khái niệm / Thực thể, liên kết|Logic / Bảng, khóa|Vật lý / Lưu và truy xuất
Một mô hình dữ liệu cho ta cách biểu diễn cấu trúc, ràng buộc và phép thao tác. Mô hình phân cấp xếp bản ghi thành cây, mỗi nút con có một cha trong cây. Mô hình mạng cho phép nhiều đường nối giữa bản ghi. Cả hai thường đòi hỏi suy nghĩ về đường đi khi truy xuất.
ER diễn đạt đối tượng và quan hệ trong nghiệp vụ. Mô hình quan hệ dùng tập các bộ và phép toán trên chúng. Mô hình hướng đối tượng tổ chức đối tượng có định danh, trạng thái và hành vi, có thể dùng lớp và kế thừa. Một thiết kế ER có thể được hiện thực bằng các bảng quan hệ.
Ba giai đoạn trên sơ đồ bài giảng là phân tích, thiết kế và cài đặt. Khi khảo sát hãy thu biểu mẫu, hỏi ai cập nhật và viết điều gì luôn đúng. Sau thiết kế khái niệm và logic mới chọn cách lưu, chỉ mục, triển khai, nạp dữ liệu, kiểm thử rồi bảo trì. Luôn chạy lại các câu hỏi ban đầu với dữ liệu mẫu và tình huống bị cấm.
>Một cây Khoa → Lớp → SV mô tả tốt lớp hành chính. Nếu xếp SV dưới từng môn, một sinh viên học ba môn sẽ xuất hiện ở ba nhánh. Dùng SV, MON và liên kết ĐăngKý giúp lưu người một lần và mô tả đủ ba lượt.
!Một chỉ mục giúp tìm nhanh trên bảng đã có. Nó không thay thế quyết định một lượt đăng ký cần phân biệt bởi những thuộc tính nào.
?Chọn mức thiết kế cho ba việc “mỗi sinh viên học nhiều môn”, “tạo DK có khóa ghép”, “tra nhanh theo mã môn”.
=Lần lượt là mô hình khái niệm, thiết kế logic quan hệ và thiết kế vật lý nếu dựng chỉ mục phục vụ truy vấn.
*Mô hình nào biểu diễn bản ghi chủ yếu theo cấu trúc cây?|Phân cấp|Quan hệ|ER|Mạng tổng quát|Cây phân cấp giới hạn một cha cho mỗi nút con.
*Trước khi đặt khóa cho lượt học lại cần biết gì?|Quy tắc về số lượt trong một kỳ|Màu giao diện|Kích thước tệp sao lưu|Tên máy chủ|Quy tắc này quyết định bộ thuộc tính nào phân biệt được các lượt.
##2 · Mô hình thực thể liên kết ER và EER|Slide 02.1 và 02.2 · Bộ bài tập mô hình ER và EER, câu 1–5
#Đọc đề và vẽ ký hiệu Chen
@02.1 · tr. 4–12, 35–37|Danh từ / Sinh viên|Định danh / S1|Động từ / Đăng ký|Đối tượng còn lại / Môn A
Một thực thể là một đối tượng cụ thể cần theo dõi, chẳng hạn An có mã S1. Kiểu thực thể mô tả những đặc trưng chung của mọi sinh viên. Tập thực thể là những sinh viên có mặt ở thời điểm đang xét. Hai sinh viên cùng họ tên vẫn là hai thực thể nếu định danh khác nhau.
Theo Chen, vẽ hình chữ nhật cho kiểu thực thể, hình thoi cho kiểu liên kết, elip cho thuộc tính. Gạch dưới thuộc tính khóa. Một đường nối biểu thị sự tham gia, ý nghĩa phải đọc kèm số lượng. Một hình thoi ĐĂNG KÝ đại diện cho loại sự kiện. Cặp S1 học A trong một kỳ là một lần xuất hiện.
Đọc đề qua ba lượt. Khoanh đối tượng có đời sống riêng, gạch chân từ xác định duy nhất và các lượng từ, cuối cùng gắn mỗi dữ kiện vào nơi quyết định nó. Kiểm tra bằng cách đọc ngược sơ đồ thành câu tiếng Việt.
>“Khoa có mã, tên và nhiều sinh viên.” Nếu phải lưu cả khoa chưa có ai, KHOA có định danh và tồn tại độc lập. Nếu chỉ cần ghi một chuỗi quê quán cho từng người, quê có thể là thuộc tính.
!Danh từ không tự động trở thành hình chữ nhật. “Điểm” thường mô tả kết quả một lượt học. Nếu phải quản lý nhiều đầu điểm, mỗi đầu có hệ số, đề bài đã thay đổi.
?Trong câu “An học môn A được 8, Bình học A được 6”, điểm treo vào đâu?
=Trong một kỳ và mỗi cặp chỉ có một kết quả, treo vào liên kết HỌC. Điểm không riêng của môn A và cũng không riêng của An.
*Hình thoi trong ký pháp Chen chỉ gì?|Kiểu liên kết|Kiểu thực thể|Thuộc tính đơn|Miền điểm|Hình thoi nối các vai tham gia sự kiện.
*An mang mã S1 là gì so với kiểu SINHVIÊN?|Một thể hiện cụ thể|Một kiểu liên kết|Một miền dữ liệu|Một tập thuộc tính|S1 nhận diện một đối tượng trong tập sinh viên.
#Thuộc tính và định danh
@02.1 · tr. 11–19|Tách cấu trúc / Họ, tên|Đếm giá trị / Nhiều số máy|Tìm nguồn / Ngày sinh|Nhận diện / Mã SV
Phân loại theo ba câu hỏi độc lập. Có cần tách nhỏ để xử lý không? Một đối tượng nhận bao nhiêu giá trị tại cùng thời điểm? Giá trị này do ta ghi nhận hay tính được từ thông tin khác?
Thuộc tính đơn có thể dùng nguyên khối. Thuộc tính phức hợp nối tới các elip thành phần, chẳng hạn địa chỉ gồm tỉnh, phố, số nhà. Thuộc tính đơn trị có tối đa một giá trị cho một đối tượng. Thuộc tính đa trị vẽ elip kép. Thuộc tính suy dẫn vẽ elip nét đứt. Tuổi suy ra từ ngày sinh và ngày xét, cần kiểm tra sinh nhật đã qua chưa.
Khóa có thể gồm một hoặc nhiều thuộc tính cùng phân biệt đối tượng. Ghi mã dưới dạng chuỗi nếu cần giữ số 0 đầu. Khi dùng khóa ghép, phải nói rõ tổ hợp là duy nhất, từng phần vẫn có thể lặp.
>Nhân viên có nhiều bằng, mỗi bằng có loại và năm cấp. “Bằng” vừa đa trị vừa phức hợp nếu chỉ lưu nhóm thông tin này. Nếu từng bằng có mã duy nhất và nơi cấp cần quản lý riêng, ta có thể mô hình thành thực thể.
!Hai cột So1, So2 làm lộ giả định tối đa hai số và không diễn đạt được số thứ ba.
?Một đơn vị có nhiều địa điểm và hai đơn vị có thể cùng địa điểm. Địa điểm có là khóa đơn vị không? Vẽ thế nào nếu chỉ lưu chuỗi?
=Không. Vẽ elip kép DiaDiem cạnh DONVI. Dùng MaDV riêng để phân biệt. Khi quản lý thêm sức chứa mỗi nơi, cân nhắc kiểu DIADIEM.
*Thuộc tính dùng elip nét đứt là gì?|Suy dẫn|Đa trị|Khóa bộ phận|Đơn trị bắt buộc|Có thể tính giá trị từ dữ kiện khác.
*Địa chỉ tách thành phố và số nhà, mỗi người có một địa chỉ. Phân loại thế nào?|Phức hợp, đơn trị|Đa trị vì có hai phần|Suy dẫn, đa trị|Đơn và đa trị|Số thành phần và số địa chỉ của một người là hai đại lượng khác nhau.
#Đọc đúng hai đầu liên kết
@02.1 · tr. 20–23, 27–34|Giữ một SV / Hỏi số khoa|Giữ một khoa / Hỏi số SV|Lấy cực đại / 1 với N|Xét cực tiểu / Bắt buộc hay không
Khoanh danh từ có định danh riêng làm thực thể, động từ nối thực thể làm liên kết. Phân biệt thuộc tính đơn, phức hợp, đa trị và suy diễn. Để tìm min–max, đứng tại một đối tượng rồi hỏi nó bắt buộc tham gia mấy lần và tối đa bao nhiêu lần. Làm lại cho phía kia.
>Một khoa có thể chưa có sinh viên, mỗi sinh viên thuộc đúng một khoa. Đầu Khoa tham gia (0,N), đầu SinhVien (1,1), tạo quan hệ 1:N. Ngày nhập khoa gắn với lần tham gia. Nếu cần lưu nhiều lần chuyển khoa, thêm thực thể LichSu có thời điểm bắt đầu.
!Ký hiệu chân quạ ghi số lượng ở đầu đối diện với đối tượng đang xét. Khi dùng min–max kiểu Chen, ghi số lần tham gia cạnh chính đối tượng. Luôn kèm một câu diễn giải.
?Một độc giả có thể mượn nhiều bản sách qua thời gian, cùng bản có thể được mượn lại. Đặt ngày trả ở đâu và chọn khóa nào?
=Tạo LuotMuon(MaLuot, MaDG, MaBan, NgayMuon, HanTra, NgayTra). MaLuot là khóa. Ngày trả thuộc một lượt cụ thể. Cặp MaDG,MaBan có thể lặp nên chưa đủ để làm khóa.
*Thuộc tính nào thường suy ra được từ ngày sinh và ngày xét?|Tuổi|Họ tên|Mã sinh viên|Địa chỉ|Tuổi thay đổi theo thời gian. Lưu ngày sinh và tính tuổi tại ngày cần xem tránh cập nhật hàng loạt.
Cực đại 1 ở cả hai phía cho 1:1, một phía nhiều cho 1:N, cả hai nhiều cho M:N. Min bằng 0 cho phép tham gia bộ phận. Min từ 1 nghĩa là toàn bộ thực thể phía đó phải tham gia, thường dùng đường kép. Ký hiệu N nghĩa là có thể nhiều, không khẳng định hiện đang có nhiều.
>“Mỗi khoa có một trưởng khoa, mỗi giảng viên đứng đầu tối đa một khoa.” Viết KHOA (1,1) — ĐỨNG ĐẦU — (0,1) GV. Hãy thử thêm một giảng viên chưa đứng đầu khoa nào và một khoa chưa có trưởng để thấy hai min khác nhau.
*Phát biểu nào bắt buộc cận dưới bằng 1?|Mỗi lớp phải có ít nhất một người|Lớp có thể trống|Lớp có tối đa 40 người|Một người có thể dự nhiều lớp|Yêu cầu ít nhất một người trực tiếp cấm tập rỗng.
#Thực thể mạnh, thực thể yếu và khóa bộ phận
@02.1 · tr. 7–11, 38–39|Chủ / Tòa A|Khóa bộ phận / 201|Định danh / A cùng 201|Chủ khác / B cùng 201
Thực thể mạnh có khóa riêng. Thực thể yếu cần nhận diện thông qua chủ sở hữu. Phần phân biệt các thành viên trong phạm vi cùng chủ gọi là khóa bộ phận. Trong Chen thường dùng chữ nhật kép cho kiểu yếu, hình thoi kép cho liên kết định danh và gạch đứt dưới phần khóa bộ phận.
Mỗi phòng trong mô hình ký túc xá thuộc đúng một tòa. Nếu số 201 chỉ duy nhất trong một tòa, ta không thể gọi tên phòng bằng 201. Đầu PHÒNG bắt buộc tham gia liên kết định danh. Nếu cấp MaPhong toàn trường, phải đánh giá lại nhu cầu dùng thực thể yếu.
>Phòng A–201 và B–201 hợp lệ. Thêm một A–201 khác là sai. Khi có người chuyển từ A–201 sang B–201 phải thay cả cặp tham chiếu dù số phòng không đổi.
!Phụ thuộc tồn tại chưa đủ kết luận yếu về định danh. Sinh viên bắt buộc thuộc khoa vẫn có thể có MaSV độc lập toàn trường.
?Mỗi nhân viên khai thân nhân gồm tên, ngày sinh và quan hệ. Hai người cùng tên trong một nhà thì nên làm gì?
=Tìm tổ hợp được nghiệp vụ bảo đảm duy nhất hoặc cấp STT trong từng hồ sơ. Với cách sau, nhận diện bằng (MaNV, STT), không dựa vào phỏng đoán tên không trùng.
*Điều gì làm 201 chỉ là khóa bộ phận?|Có thể lặp ở tòa khác|Có ba chữ số|Có người ở|Luôn là số dương|201 chỉ xác định một phòng sau khi biết chủ.
*Phía yếu có thể bỏ trống chủ trong liên kết định danh không?|Không, cần chủ để định danh|Có nếu ít phòng|Có nếu đổi tên tòa|Có nếu phòng trống|Số người ở không thay đổi quy tắc định danh.
#Vai đệ quy và liên kết ba ngôi
@02.1 · tr. 20–26, 34, 39|Ai / Giảng viên G|Dạy gì / Môn A|Khi nào / Kỳ K1|Sự kiện / G dạy A vào K1
Theo cách đếm trong slide, bậc là số kiểu thực thể tham gia. Một kiểu tự liên kết là bậc một, hai kiểu là bậc hai, ba kiểu là bậc ba. Liên kết đệ quy dùng cùng một kiểu ở các vai khác nhau. Với NHÂNVIÊN giám sát NHÂNVIÊN, ghi rõ vai cấp trên (0,N) và cấp dưới (0,1). Muốn cấm tự giám sát hoặc vòng giám sát, phải ghi điều kiện riêng.
Khi ba đối tượng cùng định nghĩa một sự kiện, giữ cả ba vai. Muốn đặt giới hạn cho giảng viên, cố định môn và kỳ rồi hỏi có bao nhiêu giảng viên được phép dạy cặp đó. Câu trả lời khác với số môn một người được dạy.
>Chỉ có (G,A,K2), (G,B,K1), (H,A,K1). Từng cặp G–A, G–K1, A–K1 đều xuất hiện. Ghép ba danh sách cặp suy ra (G,A,K1), dù G chưa hề dạy A trong K1.
!Ba đường nối đôi không mặc nhiên thay thế được hình thoi ba ngôi. Các cặp có thể đúng ở những sự kiện khác nhau.
?Nhà cung cấp giao vật tư cho dự án với số lượng riêng. Nếu cùng bộ ba có nhiều lần giao thì ghi thế nào?
=Giữ cả ba tham chiếu. Tạo LẦN GIAO có mã riêng hoặc thêm số lần trong bộ ba. Số lượng thuộc lần giao. Cộng gộp theo ba mã chỉ phù hợp khi cần tổng.
*Khi kiểm tra mỗi môn mỗi kỳ có tối đa một giảng viên, cố định gì?|Môn và kỳ|Riêng môn|Riêng giảng viên|Giảng viên và kỳ|Cặp môn, kỳ xác định vai còn lại.
*Trong quan hệ giám sát, cần ghi gì để biết chiều?|Tên hai vai|Hai mã nhân viên hoàn toàn khác miền|Tên phòng ở cả hai đầu|Một kiểu nhân viên mới|Vẫn là cùng kiểu thực thể nhưng nhiệm vụ ở hai đầu khác nhau.
#Tự dựng ER cho ký túc xá
@02.1 · tr. 35–41|Chọn chủ / Tòa và phòng|Gắn sự kiện / Phân quản lý|Tính số chỗ / Đếm người ở|Thử biên / Phòng trống
Trước hết xác định phạm vi. Ta quản lý sinh viên đang ở, mỗi người đúng một phòng tại một thời điểm. Nếu quản lý cả người chờ, min ở phía sinh viên phải đổi thành 0. Giả sử một phòng có số riêng trong mỗi tòa, một tòa có thể được nhiều nhân viên phụ trách.
Vẽ TÒA 1:N PHÒNG, PHÒNG 1:N SV và NV M:N TÒA. Treo ngày phân công trên PHỤ TRÁCH vì ngày phụ thuộc cả người lẫn tòa. Điện thoại NV là đa trị. Lưu sức chứa của phòng, đếm số người đang ở rồi lấy sức chứa trừ số người để tính chỗ trống. Mức phí suy ra từ đối tượng và biểu phí đang áp dụng.
>Phòng 201 có 4 chỗ, đang có S1 và S2. Khi S1 chuyển sang 202, số trống ở 201 từ 2 lên 3, ở 202 giảm 1. Chỉ cần thay liên kết cư trú nếu đang theo dõi hiện trạng.
!Nối trực tiếp SV với TÒA ngoài đường SV → PHÒNG → TÒA tạo hai cách trả lời cùng câu hỏi và nguy cơ lệch nhau.
?Muốn in danh sách từng tháng, thêm gì để S1 không mất lịch sử chuyển phòng?
=Tạo LƯỢT Ở nối SV với PHÒNG, có ngày vào và ngày ra. Giả sử một người chỉ chuyển tối đa một lần mỗi ngày, có thể dùng (MaSV, NgayVao). Cấm khoảng ở chồng lấn, kiểm tra sức chứa theo từng thời điểm.
*Ngày phân công NV quản lý tòa thuộc đâu?|Liên kết phụ trách|Chỉ tòa|Chỉ nhân viên|Phòng|Một người được giao các tòa vào ngày khác nhau.
*Muốn tính số chỗ trống từ danh sách người ở còn thiếu gì?|Sức chứa|Mã tòa dài mấy chữ số|Địa chỉ nhà NV|Họ tên người ở|Số chỗ trống là sức chứa trừ số người đang ở.
#EER và sự kế thừa
@02.2 · tr. 4–14, 24|Tìm phần chung / Cán bộ|Tách đặc thù / Giảng viên|Giữ định danh / Mã cán bộ|Gắn vai riêng / Giảng dạy
Mô hình ER mở rộng (EER) thêm cách diễn đạt “là một loại”. Mọi GIẢNG VIÊN là CÁN BỘ trong phạm vi trường đang xét. Một người ở kiểu con vẫn là chính người đó ở kiểu cha và thừa hưởng định danh, thuộc tính, liên kết chung. Kiểu con có thể tham gia thêm liên kết mà kiểu cha nói chung không có.
Chuyên biệt hóa đi từ một kiểu cha xuống các nhóm có quy tắc riêng. Tổng quát hóa đi từ nhiều kiểu lên phần chung. Dùng phép thử bằng câu “mọi X đều là Y”. Nếu chỉ là “X có Y”, hãy cân nhắc liên kết thông thường.
>Từ SÁCH, BÀI BÁO và THƯ, kéo mã tài liệu, tựa, thời gian, nguồn và nơi cất lên TÀI LIỆU. Tên tạp chí, số và trang chỉ dành cho BÀI BÁO. Người gửi chỉ dành cho THƯ. Có thể gom tài liệu có tác giả thành một mức trung gian nếu cần quản lý chung.
!Một khoa có giảng viên, khoa không phải là kiểu cha của giảng viên. Tạo mã mới độc lập cho mỗi lần người đó đổi vai sẽ làm đứt định danh chung.
?Cán bộ hành chính cần ngày công, giảng viên cần chuyên môn và được dạy môn. Đặt họ tên, chuyên môn, liên kết DẠY ở đâu?
=Họ tên ở CÁN BỘ. Chuyên môn và DẠY chỉ gắn với GIẢNG VIÊN. Ngày công thuộc HÀNH CHÍNH theo giả thiết này.
*Gom các kiểu con để nhận ra kiểu cha gọi là gì?|Tổng quát hóa|Chuyên biệt hóa|Chiếu|Kết tự nhiên|Tiến trình đi từ các trường hợp riêng tới đặc trưng chung.
*Điều nào chứng tỏ quan hệ cha con EER?|Mọi sách đều là tài liệu|Mọi sách có tác giả|Mọi sách có tựa|Mọi sách được cất trong kho|Mọi phần tử của tập sách đều thuộc tập tài liệu.
#Đầy đủ, bộ phận, tách biệt và phủ lấp
@02.2 · tr. 15–24 · ER và EER câu 4–5|Hỏi cận dưới / Có được bỏ hết?|Hỏi cận trên / Có thể kiêm nhiệm?|Chọn ký hiệu / d hoặc o|Thử người thật / Đếm số vai
Thực thể yếu được nhận diện bằng khóa của chủ sở hữu cùng khóa bộ phận của nó. Trong EER, lớp con kế thừa định danh và thuộc tính của lớp cha. Hai trục độc lập là đầy đủ hay bộ phận và rời nhau hay chồng lấp. Đầy đủ buộc mỗi thực thể cha thuộc ít nhất một lớp con, rời nhau cấm thuộc hai lớp con cùng lúc.
>Phòng 201 có thể xuất hiện ở nhiều tòa. Khóa là (MaToa, SoPhong). Với Nguoi, một người có thể vừa là học viên vừa là nhân viên và khách ngoài có thể không thuộc nhóm nào. Mô hình này chồng lấp và bộ phận.
!Liên kết “giảng viên dạy môn trong học kỳ” có ba vai. Chỉ giữ ba cặp riêng lẻ có thể suy ra một bộ ba chưa hề tồn tại.
?Nêu một tình huống cho mô hình vừa đầy đủ vừa rời nhau. Cách ánh xạ lớp con sang bảng?
=Giả sử mỗi tài liệu trong kho chỉ có đúng một định dạng, sách giấy hoặc sách điện tử. Tạo TaiLieu(Ma,Ten), Giay(Ma,Ke), So(Ma,DungLuong). Ma trong mỗi bảng con vừa là khóa chính vừa tham chiếu bảng cha. Quy tắc đúng một lớp cần kiểm tra thêm ngoài khóa ngoại.
*Chuyên biệt hóa đầy đủ và chồng lấp cho phép một thực thể cha thuộc bao nhiêu lớp con?|Ít nhất một, có thể nhiều|Đúng một|Có thể không có|Tối đa một, kể cả không có|Đầy đủ đặt cận dưới 1. Chồng lấp cho phép đồng thời nhiều lớp.
Trong sơ đồ EER, đường kép từ cha tới vòng phân loại thường chỉ đầy đủ, đường đơn chỉ bộ phận. Chữ d (disjoint) chỉ tách biệt, o (overlap) chỉ phủ lấp. Với hai kiểu con, bốn phối hợp lần lượt cho số vai hợp lệ là {1}, {1,2}, {0,1}, {0,1,2}.
>Với tách biệt, một trường Loai có thể xác định vai. Khi nhân viên cũng được tài trợ, dùng nhiều cờ hoặc tập vai. Thử bốn người mang 0, 1, 2, 3 vai để kiểm tra mô hình tổ chức phi lợi nhuận.
*Cho phép người chưa có vai lẫn người có hai vai tương ứng gì?|Bộ phận và phủ lấp|Đầy đủ và tách biệt|Đầy đủ và phủ lấp|Bộ phận và tách biệt|Người chưa có vai bác bỏ đầy đủ. Hai vai đồng thời bác bỏ tách biệt.
#Quy tắc nghiệp vụ và giới hạn theo kỳ
@02.2 · tr. 25–30|Điều kiện trước / Đủ chuyên môn|Kiểm tra lịch / Môn đã mở|Tính theo kỳ / Đếm môn khác nhau|Quyết định / Nhận hoặc từ chối
Ràng buộc cấu trúc mô tả trạng thái hợp lệ, ví dụ mỗi môn thuộc một khoa. Ràng buộc tác vụ quy định khi nào được thực hiện một hành động. Với mỗi quy tắc hãy nêu đối tượng quy định, đối tượng bị quy định, điều kiện, thời điểm kiểm tra và cách xử lý khi sai.
Trong slide, R gợi quan hệ điều kiện trước, Lim biểu diễn giới hạn. Viết rõ bằng lời để người đọc biết đại lượng nào bị chặn trên hay dưới. Trước khi phân công (G,M,K), đòi hỏi G đủ chuyên môn M và M đã mở kỳ K. Sau phân công, số mã môn khác nhau theo (G,K) không quá 3.
>G dạy A nhóm 1, A nhóm 2 và B ở K1. Dạy thêm C được vì chỉ thành ba môn. Dạy D ở K1 vượt trần. Chuyển D sang K2 phải xét lịch và hạn mức K2 từ đầu.
!“Tối đa ba môn mỗi kỳ” khác “tối đa ba lớp” và “tối đa ba môn suốt đời”. Nối G với M và ghi số 3 sẽ đánh mất kỳ.
?Đã phân công rồi mới hủy lịch mở môn. Khi nào cần kiểm tra lại điều kiện?
=Nếu chỉ là điều kiện tại lúc giao việc, lưu chứng cứ lúc đó. Nếu phải luôn còn lịch, thao tác hủy lịch cũng phải kiểm tra và từ chối hoặc xử lý đồng thời các phân công liên quan.
*Đếm theo nhóm nào để áp trần 3 môn mỗi giảng viên mỗi kỳ?|Giảng viên và kỳ|Chỉ giảng viên|Chỉ môn|Môn và nhóm lớp|Hai giá trị này xác định phạm vi giới hạn.
*Đủ chuyên môn nhưng chưa mở môn thì sao theo ví dụ?|Chưa được phân công|Luôn được phân công|Chỉ cần trống lịch cá nhân|Bỏ điều kiện mở môn|Hai điều kiện phải cùng thỏa.
#Hoàn chỉnh EER của một trường
@02.2 · tr. 31–33|Khung chung / Khoa và cán bộ|Vai chuyên biệt / GV, hành chính|Liên kết / Chủ nhiệm, dạy, học|Kiểm định / Đọc ngược đề
Vẽ KHOA, CÁN BỘ, HỌC VIÊN và MÔN, mỗi kiểu có mã riêng. Nối khoa với cán bộ, học viên và môn theo 1:N, giả sử môn chỉ có một khoa cung cấp. Chuyên biệt hóa cán bộ thành giảng viên và hành chính. Cần xác nhận có ai kiêm nhiệm hoặc thuộc nhóm khác trước khi ghi d, o hay đường kép.
Mỗi khoa có đúng một chủ nhiệm thuộc kiểu GIẢNG VIÊN. Nếu đề yêu cầu “của chính khoa đó”, bổ sung điều kiện cặp (giảng viên, khoa) trong CHỦ NHIỆM cũng xuất hiện trong LÀM VIỆC. Mỗi GV dạy tối đa bốn môn ở ví dụ cuối chương. Đây là bài khác với giới hạn ba môn theo học kỳ ở bài trước.
>Nếu chỉ lưu một điểm cho mỗi học viên và môn, gắn Diem vào HỌC. Để lưu cả lần học lại như hệ học vụ đầu môn, thêm Kỳ vào sự kiện. Khi đó An học A ở hai kỳ có thể nhận 4 rồi 8.
!Có mã giảng viên hợp lệ chưa đảm bảo giảng viên ấy thuộc khoa mình quản lý. Thử thay người hợp lệ bằng người đến từ khoa khác.
?Nêu ba dữ liệu kiểm thử khiến mô hình sai nếu thiếu kiểm soát nghiệp vụ.
=Một cán bộ hành chính thuần túy đứng đầu khoa, một khoa có hai chủ nhiệm cùng lúc, một giảng viên nhận môn thứ năm. Cần lần lượt ràng buộc kiểu con, số lượng chủ nhiệm và giới hạn số môn.
*Chủ nhiệm bắt buộc là giảng viên. Đầu người của liên kết nên nối tới đâu?|GIẢNG VIÊN|Mọi cán bộ|Mọi học viên|Môn|Kiểu con giới hạn đúng tập người được phép tham gia.
*Điểm của cùng người cùng môn khác kỳ có thể khác. Thiếu gì ở liên kết hai vai đơn thuần?|Cách phân biệt kỳ học|Tên khoa|Ngày sinh|Địa chỉ trường|Cần nhận diện từng lượt để không ghi đè điểm cũ.
##3 · Mô hình quan hệ và đại số quan hệ|Slide 03.1 và 03.2 · Bộ bài tập mô hình quan hệ, câu 1–5
#Miền, bộ, lược đồ và quan hệ
@03.1 · tr. 4–14|Miền / Giá trị hợp lệ|Lược đồ R / Tên và cột|Bộ t / Một sự kiện|Quan hệ r / Các bộ hiện có
Mô hình quan hệ của E. F. Codd mô tả dữ liệu qua cấu trúc, ràng buộc toàn vẹn và phép thao tác. Lược đồ $R(A_1,\ldots,A_n)$ nêu tên và các thuộc tính, mỗi thuộc tính có miền $D_i$. Tích Descartes $D_1\times\cdots\times D_n$ chứa mọi cách lấy một giá trị từ mỗi miền.
Ở một thời điểm, quan hệ $r\subseteq D_1\times\cdots\times D_n$ chỉ chứa những tổ hợp thực sự xảy ra. Mỗi phần tử là một bộ t, ký hiệu t[A] lấy giá trị cột A. Quan hệ theo nghĩa tập hợp không có bộ trùng và không coi thứ tự hàng là thông tin. Khi ghi bộ bằng dãy, phải theo thứ tự thuộc tính đã công bố.
>Hai sinh viên S1, S2 và ba môn A, B, C cho 6 cặp khả dĩ. Nếu chỉ có (S1,A), (S1,B), (S2,A) thì r có 3 bộ, bậc 2. Dòng (S3,A) sai miền nếu miền sinh viên bị giới hạn đúng hai mã.
!Kiểu số nguyên có thể chứa 15. Miền điểm nguyên 0 đến 10 loại 15. Miền nghiệp vụ có thể hẹp hơn kiểu lưu trữ.
?Hai cột có miền kích thước 4 và 5. Tối đa bao nhiêu bộ phân biệt nếu không có điều kiện khác? Nếu cột đầu là khóa?
=Không thêm điều kiện thì có 4 × 5 = 20. Với khóa cột đầu, mỗi giá trị cột đầu xuất hiện tối đa một lần nên còn tối đa 4 bộ.
*Thêm một bộ hợp lệ vào r làm thay đổi đại lượng nào?|Lực lượng nếu bộ mới|Bậc|Số cột|Tên lược đồ|Số bộ tăng, danh sách thuộc tính giữ nguyên.
*Quan hệ r rỗng có thể có ba thuộc tính không?|Có, bậc do lược đồ quy định|Không, luôn bậc 0|Chỉ khi khóa rỗng|Chỉ khi có ba dòng|Chưa có sự kiện nào vẫn có thể đã quy định cấu trúc ba cột.
#Tân từ, khóa ứng viên và khóa ngoại
@03.1 · tr. 14–16|Tân từ / Điều phải đúng|Siêu khóa / Duy nhất|Khóa ứng viên / Không thừa cột|Khóa chính / Chọn một
Tân từ của DK(S,M,K,D) diễn đạt “sinh viên S học môn M vào kỳ K được điểm D”. Mỗi dòng khẳng định một sự kiện. Tân từ ràng buộc đặt điều kiện lên các bộ. Chẳng hạn $\forall t\in DK,\ \exists u\in SV: t[S]=u[S]$ nghĩa là mỗi đăng ký phải có người học tương ứng.
X là siêu khóa nếu hai bộ phân biệt bất kỳ phải khác nhau trên X. Khi bỏ bất kỳ một thuộc tính nào cũng mất bảo đảm ấy thì X là khóa ứng viên. Khóa chính (PK) được chọn từ các ứng viên, các cột của nó không được NULL. Khóa ngoại (FK) là nhóm cột tham chiếu đến khóa duy nhất của bảng đích, có thể ngay trong cùng bảng.
>Nếu cả S và Email được cam kết riêng rẽ duy nhất và bắt buộc, SV có hai khóa ứng viên. (S,Email) là siêu khóa thừa. Trong DK, S là khóa ngoại, nhiều lượt của S1 đều hợp lệ.
!Một cột tình cờ phân biệt được mọi người trong đợt thử không tự trở thành khóa của lược đồ. Cần yêu cầu đúng ở mọi trạng thái hợp lệ.
?Giả sử mã lớp chỉ duy nhất trong khoa. Vì sao hai khóa ngoại rời MaKhoa và MaLop chưa đủ kiểm tra người thuộc lớp nào?
=Có thể tồn tại khoa K1 và lớp L2 nhưng L2 chỉ mở ở K2. Cần một tham chiếu ghép (MaKhoa,MaLop) đến đúng cặp tồn tại.
*Duy nhất nhưng bỏ bớt một cột vẫn duy nhất thì tập ban đầu là gì?|Siêu khóa chưa tối thiểu|Khóa ứng viên|Khóa chính tối thiểu|Miền giá trị|Khóa ứng viên đòi hỏi không có tập con thực sự là siêu khóa.
*FK có bắt buộc duy nhất bên tham chiếu không?|Không, nhiều bộ có thể cùng tham chiếu|Luôn bắt buộc|Chỉ khi có hai cột|Luôn phải là toàn bộ PK|Nhiều sinh viên có thể cùng thuộc một khoa.
#Quy tắc 1–3 từ ER sang bảng
@03.1 · tr. 17–22|Mạnh / NV có mã riêng|Đa trị / Mỗi số một hàng|Yếu / Thêm khóa chủ|Kiểm tra / Thử hai chủ
Quy tắc 1. Tạo một lược đồ cho từng kiểu mạnh. Tách thuộc tính phức hợp thành phần cần dùng. Giữ các giá trị đơn, lưu trữ và chọn khóa. Với NV có họ tên, ngày sinh, hệ số, ta có NV(MaNV, Ho, TenDem, Ten, NgaySinh, HeSo). Tuổi tính từ ngày sinh và ngày tính.
Quy tắc 2. Thuộc tính đa trị thành bảng riêng chứa khóa chủ và giá trị. DT(MaNV, So) có khóa cả cặp nếu một người không lưu trùng số. Quy tắc 3. Thực thể yếu mang khóa chủ làm FK, khóa chính thường gồm khóa chủ và khóa bộ phận. THAN(MaNV, STT, Ten, NgaySinh) dùng cặp (MaNV, STT).
>N1 có hai số và ba thân nhân. Nếu ép chung hai tập vào một bảng ta cần 2 × 3 = 6 tổ hợp không có ý nghĩa ghép cặp. Tách riêng có 2 dòng DT, 3 dòng THAN, một dòng NV.
!Không đặt MaNV đơn độc làm khóa của DT. Làm vậy một nhân viên chỉ lưu được một số.
?Đơn vị có nhiều địa điểm, mỗi nhân viên biết nhiều ngoại ngữ kèm trình độ. Chuyển hai nhóm này sang bảng.
=DIADIEM(MaDV, Noi) khóa cả cặp. NGOAINGU(MaNV, Tieng, TrinhDo) khóa (MaNV, Tieng) nếu chỉ giữ mức hiện tại. Mỗi mã chủ tham chiếu bảng tương ứng.
*Điện thoại đa trị thuộc NV nên chuyển thế nào?|Bảng số kèm mã NV|Chỉ thêm một cột số thứ hai|Lấy số làm khóa NV|Bỏ hết số trùng giữa hai người|Bảng riêng cho phép số lượng tùy theo từng chủ.
*Khóa điển hình của PHONG yếu theo TOA là gì?|MaToa và SoPhong|Chỉ MaToa|Chỉ SoPhong|Sức chứa|Số chỉ duy nhất trong một tòa.
#Quy tắc 4–6 cho liên kết hai ngôi
@03.1 · tr. 23–25, 31–33|1 với 1 / FK duy nhất|1 với N / FK ở nhiều|M với N / Tạo bảng nối|Thời gian / Xét khóa lại
Một quan hệ là tập các bộ cùng lược đồ, mỗi thuộc tính có miền. Bậc là số thuộc tính, lực lượng là số bộ. Siêu khóa phân biệt được các bộ. Khóa ứng viên là siêu khóa tối thiểu theo bao hàm. Chọn một làm khóa chính, bắt buộc duy nhất và không rỗng.
>Với Khoa 1:N SinhVien, đặt MaKhoa làm khóa ngoại phía SinhVien và bắt buộc có giá trị nếu mỗi sinh viên phải có khoa. Với SinhVien M:N Mon, tạo DangKy(MaSV,MaMon,Ky,Diem). Nếu mỗi kỳ chỉ đăng ký một lần, khóa là bộ ba đầu. Điện thoại đa trị tách thành SDT(MaSV,So).
!Với 1:1 có thể đặt khóa ngoại ở phía tham gia toàn bộ kèm UNIQUE. Riêng khóa ngoại không đảm bảo một–một. Khi xóa cha phải chọn từ chối, xóa lan hoặc đặt rỗng theo nghiệp vụ.
?Một sinh viên đăng ký môn M ở kỳ 1 rồi học lại kỳ 2. Điều gì sai nếu khóa chỉ là (MaSV,MaMon)?
=Lần thứ hai vi phạm duy nhất dù nghiệp vụ hợp lệ. Thêm kỳ vào khóa, hoặc dùng mã lần đăng ký và đặt ràng buộc duy nhất thích hợp. Nếu có nhiều lần trong kỳ cần phân biệt thêm số lần.
*Quan hệ có 6 cột và 80 hàng phân biệt có bậc mấy?|6|80|480|74|Bậc đếm thuộc tính, lực lượng đếm các bộ.
Để nhớ hướng đặt FK, thử đặt MaSV vào KHOA. Khoa có 50 sinh viên sẽ cần 50 ô hoặc 50 bản sao. Đặt MaKhoa vào SV chỉ cần một giá trị mỗi dòng. Thuộc tính của liên kết như ngày vào khoa theo cùng khóa ngoại nếu chỉ giữ hiện tại.
>Với 1:1 cả hai phía tùy chọn, có thể tạo GHÉP(A,B) với A là PK, B bắt buộc duy nhất, cả hai là FK. Không có dòng nghĩa là chưa ghép. Nếu cả hai bắt buộc, phải kiểm tra thêm việc mọi đối tượng đều xuất hiện.
*Lớp có nhiều SV, mỗi SV một lớp, MaLop đặt ở đâu làm FK?|SV|Chỉ LOP|Từng cột trong LOP|Không cần lưu quan hệ|Một dòng SV chỉ cần một mã lớp.
#Quy tắc 7–8 cho nhiều vai và kiểu con
@03.1 · tr. 26–30|Nhiều vai / Giữ các FK|Khóa / Dựa vào giới hạn|Cha con / Chọn cách lưu|Kiểm tra / Người kiêm nhiệm
Với liên kết bậc trên hai, tạo lược đồ gồm khóa của các vai và thuộc tính liên kết. Thử bỏ từng vai để tìm khóa tối thiểu theo quy tắc nghiệp vụ. Với DAY(G,M,K,SoGio), nếu mỗi cặp môn và kỳ chỉ có một người dạy, (M,K) là khóa. Cho phép nhiều người thì thường cần thêm G.
Ba cách ánh xạ EER. Một là giữ bảng cha và mỗi con có PK đồng thời là FK về cha. Hai là chỉ tạo bảng cho từng con, sao lại phần chung. Cách hai thuận tiện nhất khi đầy đủ và tách biệt, vì sẽ thiếu người không thuộc nhóm nào hoặc lặp dữ kiện của người kiêm nhiệm. Ba là gộp một bảng, có thuộc tính phân loại và các cột riêng có thể trống.
>NGUOI(Id,Ten), NV(Id,NgayTuyen), TAITRO(Id,NgayDau) biểu diễn người P có hai vai bằng một dòng cha và một dòng trong mỗi con. Nếu gộp một bảng, cần hai cờ hoặc cách lưu nhiều vai.
!PK kiêm FK đảm bảo con có cha, không tự cấm cùng Id xuất hiện trong hai bảng con. Đầy đủ và tách biệt phải được kiểm tra riêng.
?Quản lý cả người chưa tham gia hoạt động và người kiêm nhiệm. Chọn cách nào để không mất người và chỉ sửa tên một chỗ?
=Giữ bảng cha NGUOI và các bảng con theo vai. Con dùng cùng Id. Người chưa có vai chỉ xuất hiện ở cha, người kiêm nhiệm xuất hiện thêm ở các con tương ứng.
*Điều nào cho phép bỏ G khỏi khóa DAY trong ví dụ?|Mỗi cặp M,K xác định duy nhất G|G có tên duy nhất|M có nhiều tên|K có nhiều tuần|Khi biết M,K đã biết G nên G thừa trong khóa ba cột.
*Chỉ giữ các bảng con sẽ mất ai khi chuyên biệt hóa bộ phận?|Người chưa thuộc con nào|Người có một vai|Tất cả người có mã|Không ai|Các bảng con không có chỗ cho người chỉ ở cha.
#Thêm, xóa và sửa một bộ
@03.2 · tr. 4–9|Đọc khóa / S1, A, K2|Lấy dòng cũ / Điểm 7|Thay bộ / Điểm 8|Soát lại / Miền và khóa
Nếu chỉ đọc, phép toán đại số trả về quan hệ mới để tiếp tục xử lý. Với thao tác cập nhật, ta thay trạng thái đang lưu. Chèn bộ t cho $r'=r\cup\{t\}$. Xóa t cho $r'=r-\{t\}$. Sửa t thành u cho $r'=(r-\{t\})\cup\{u\}$. Dấu ngoặc nhọn biến một bộ thành tập một phần tử.
Theo ký hiệu trong bài giảng, INSERT thêm bộ, DEL loại bỏ, CH chỉ rõ điều kiện xác định bộ cũ và phần giá trị mới. Nếu định sửa đúng một dòng hãy nêu đủ khóa. Kiểm tra việc cập nhật có vi phạm miền, duy nhất hay tham chiếu hay không.
>DK có (S1,A,K1,4), (S1,A,K2,7). Sửa điểm kỳ sau thành 8 bằng CH với S=S1, M=A, K=K2. Nếu quên K, điều kiện lọc cả hai dòng, làm mất dấu lần trượt trước.
!Hợp tập với đúng bộ đã có không tăng số phần tử. Lệnh chèn trong hệ quản trị có khóa duy nhất có thể báo lỗi nếu trùng khóa.
?Đang có (S1,A,K2,8). Thêm (S1,A,K2,9) có phải cách sửa điểm đúng không?
=Không. Hai bộ khác điểm nên khác nhau theo nghĩa tập hợp, nhưng trùng khóa (S,M,K). Phải thay bộ cũ trong một thao tác hợp lệ.
*Xóa bằng khóa đầy đủ khớp tối đa mấy dòng?|1|2|Số cột|Mọi dòng|Hai bộ khác nhau không thể cùng khóa.
*Sửa một thuộc tính khóa phải kiểm tra thêm điều gì?|Trùng khóa mới và tham chiếu|Chỉ độ dài tên bảng|Chỉ màu dòng|Không cần kiểm tra|Thay giá trị định danh có thể gây trùng hoặc làm dòng liên quan mất đích.
#Chọn dòng và chiếu cột
@03.2 · tr. 16–23|Đọc DK / Các lượt thi|Chọn σ / Điểm ≥ 8|Chiếu π / Chỉ lấy S|Loại trùng / Một mã một lần
Phép chọn $\sigma_P(r)$ giữ các bộ thỏa tân từ P, không đổi các cột. Có thể ghép so sánh bằng và (∧), hoặc (∨), phủ định (¬). Phép chiếu $\pi_X(r)$ lấy phần X của mỗi bộ, thu một tập nên các kết quả trùng nhau chỉ xuất hiện một lần.
Đọc biểu thức từ trong ra. Muốn biết ai được ít nhất 8 ở A, dùng $\pi_S(\sigma_{M='A'\land D\ge8}(DK))$. Có thể lọc hai điều kiện liên tiếp theo bất kỳ thứ tự nào. Chỉ được chiếu sớm nếu vẫn giữ các cột cần cho điều kiện sau.
>DK(S,M,D) một kỳ có (1,A,8), (1,B,9), (2,A,6), (3,B,8). Chọn D ≥ 8 cho ba bộ. Chiếu S còn {1,3}. Nếu yêu cầu thêm M=A, chỉ còn {1}. Có ba lượt điểm cao nhưng chỉ hai người đạt ít nhất một lần.
!Chiếu S trước rồi lọc D là biểu thức không xác định vì D đã biến mất. Lấy tên thay mã có thể vô tình gộp hai người trùng tên.
?Từ dữ liệu trên, tìm môn có ít nhất một điểm dưới 8. Viết cả biểu thức và kết quả.
=$\pi_M(\sigma_{D<8}(DK))$. Chỉ (2,A,6) qua phép chọn, kết quả là {A}. Điểm đúng 8 không thỏa điều kiện nhỏ hơn.
*Phép nào giữ nguyên danh sách thuộc tính?|Chọn theo điều kiện|Chiếu riêng một cột của bảng ba cột|Tích hai bảng không rỗng cột|Đổi tên một cột|Chọn chỉ quyết định bộ nào được giữ.
*Chiếu tên của hai người cùng tên trong đại số tập hợp cho mấy bộ?|1|2|0|4|Sau khi bỏ mã, hai bộ kết quả trở nên giống nhau.
#Hợp, giao, hiệu và câu hỏi phủ định
@03.2 · tr. 10–13, 30 · Quan hệ câu 2|Chốt tập gốc / Toàn bộ SV|Tạo tập loại / Người đã học A|Hiệu / Gốc trừ loại|Kiểm tra / Người chưa học gì
Phép chọn $\sigma$ giữ các hàng thỏa điều kiện. Phép chiếu $\pi$ giữ cột cần thiết và loại bộ trùng trong đại số tập hợp. Hợp, giao, hiệu yêu cầu lược đồ tương thích, có thể đổi tên bằng ρ trước. Hiệu có hướng nên luôn xác định tập gốc.
>SV(Ma,Ten), DK(Ma,Mon,Diem). Muốn tìm mã chưa đăng ký bất cứ môn nào, lấy $\pi_{Ma}(SV)-\pi_{Ma}(DK)$. Muốn tìm mã chưa đăng ký A thì trừ $\pi_{Ma}(\sigma_{Mon='A'}(DK))$. Người đã học B vẫn có thể thuộc đáp án thứ hai.
!Chọn Mon khác A sẽ lấy cả người học cả A và B, đồng thời bỏ sót người chưa học gì. Đây là lỗi đổi “không tồn tại” thành “tồn tại một dòng khác”.
?SV = {1,2,3}, DK = {(1,A),(1,B),(2,B)}. Ai chưa học A, ai chưa học bất kỳ môn nào?
=Tập học A = {1}, các mã trong DK = {1,2}. Lấy hiệu với SV lần lượt được {2,3} và {3}.
*Chiếu cột Ma của {(1,A),(1,B),(2,A)} trong đại số quan hệ có mấy bộ?|2|3|1|6|Hai dòng đầu cùng chiếu ra (1). Tập kết quả chỉ còn (1),(2).
Hai quan hệ khả hợp phải có cùng số thuộc tính và các miền tương ứng tương thích. Với ký hiệu theo tên, căn cả tên cột và ý nghĩa trước khi kết hợp. Hợp $R\cup S$ lấy phần tử thuộc ít nhất một bên. Giao $R\cap S$ lấy phần chung, cũng bằng $R-(R-S)$. Hiệu $R-S$ lấy phần chỉ thuộc R.
>Đợt 1 thưởng {1,2}, đợt 2 thưởng {2,3}. Hợp là {1,2,3}, giao là {2}. Đúng một đợt là hợp trừ giao, thu {1,3}. Việc cộng số người của hai đợt đã đếm mã 2 hai lần.
*Đã cung cấp hàng nhưng chưa cung cấp mã 15, tập gốc nên lấy gì?|Mã nhà cung cấp trong các lần cung cấp|Mọi nhà cung cấp kể cả chưa bán|Chỉ người bán mã 15|Tập mã mặt hàng|Cụm đã cung cấp loại người chưa hề bán khỏi tập gốc.
#Tích Descartes, kết theta và kết tự nhiên
@03.2 · tr. 14–15, 31–36|Tích / Mọi cặp|Theta / Giữ cặp thỏa|Kết bằng / So sánh bằng|Tự nhiên / Gộp cột chung
Tích Descartes ghép mọi cặp bộ. Kết theta là chọn trên tích theo điều kiện. Kết tự nhiên so bằng tất cả thuộc tính cùng tên và giữ một bản mỗi cột chung. Kết ngoài trái giữ cả hàng trái không khớp, điền NULL cho phần thiếu.
>Để tìm tên sinh viên đạt điểm ≥ 8 ở môn A, lọc DK trước, kết nối SV qua Ma rồi chiếu Ten. Để đếm số lượt của từng người kể cả 0, nối trái SV với DK, nhóm theo mã rồi đếm cột DK.Mon có giá trị.
!Sau nối trái, đếm mọi dòng sẽ cho 1 ngay cả với người không đăng ký. Hai cột trùng tên nhưng khác nghĩa phải đổi tên trước khi nối tự nhiên.
?Trái có các bộ (1,An),(2,Ba), phải có (1,A),(1,B),(3,C). Đếm số bộ của tích, nối trong và nối ngoài trái theo mã.
=Tích có 2·3 = 6 bộ. Nối trong có hai bộ mang mã 1. Nối ngoài trái thêm (2,Ba,NULL) thành 3. Mã 3 không được giữ trong phép nối trái.
*Muốn tìm hai nhân viên cùng phòng bằng tự kết, bước nào giúp phân biệt hai vai?|Đổi tên hai bản quan hệ|Chỉ chiếu phòng|Lấy hiệu với chính nó|Bỏ cột mã|Hai bí danh cho phép so cùng phòng và thêm điều kiện mã thứ nhất nhỏ hơn mã thứ hai để tránh cặp đảo.
Nếu hai đầu có m và n bộ thì có mn cặp trước lọc. Đổi tên cột trùng khi cần phân biệt. Kết theta $R\bowtie_P S=\sigma_P(R\times S)$ chấp nhận cả bất đẳng thức, chẳng hạn ghép điểm với khoảng xếp loại. Kết bằng dùng điều kiện đẳng thức. Kết tự nhiên không có cột chung sẽ trở thành tích.
>SV(Ma,Ten) và MON(Mon,Ten) có chung chữ Ten nhưng một bên chỉ người, bên kia chỉ môn. Muốn lấy cả hai tên phải đi qua DK, đổi thành TenSV và TenMon rồi mới nối tự nhiên theo Ma và Mon.
*Nối tự nhiên hai bảng không có tên cột chung, một bảng 2 bộ, một bảng 4 bộ. Kết quả có bao nhiêu bộ?|8|6|2|0|Không có cặp cột chung để loại tổ hợp nào nên có đủ 2 × 4.
#Gán, đổi tên và tự kết
@03.2 · tr. 29–35|Gán / Đặt tên trung gian|Đổi tên / Hai bộ cột|So sánh / Cùng lớp|Khử đối xứng / Mã trái nhỏ hơn
Phép gán $T\leftarrow E$ đặt tên cho kết quả biểu thức E để dùng lại. Phép đổi tên $\rho$ thay nhãn quan hệ hoặc thuộc tính, không làm đổi giá trị. Khi một bảng đóng hai vai, hãy viết đầy đủ tên cột mới trước khi lấy tích.
Cho SV(S,L) với L là lớp. Đặt $X\leftarrow\rho_{X(I,P)}(SV)$ và $Y\leftarrow\rho_{Y(J,Q)}(SV)$. Cặp cùng lớp không lặp là $\pi_{I,J}(\sigma_{P=Q\land I<J}(X\times Y))$. Điều kiện I < J vừa loại cặp tự ghép vừa giữ một trong hai thứ tự.
>Trong lớp H có 1, 2, 3. Lấy tích được 9 cặp. Bỏ ba cặp tự ghép còn 6 cặp có hướng. Giữ chiều tăng còn (1,2), (1,3), (2,3). Với n người cùng lớp có n(n−1)/2 cặp không thứ tự.
!Liên kết có hướng như quản lý trực tiếp không được ép mã sếp nhỏ hơn mã nhân viên. Chiều đã do vai quy định.
?NV(Id,Ten,Sep) trỏ Sep tới Id cùng bảng. Viết cách tìm tên nhân viên và tên sếp.
=Đổi bản thứ hai thành Q(MaQ,TenQ,CapTren). Nối NV với Q theo Sep=MaQ rồi chiếu Ten,TenQ. Muốn giữ cả người chưa có sếp, dùng kết ngoài trái theo cùng điều kiện.
*Chỉ dùng I khác J khi ghép 3 người cùng lớp còn mấy cặp có hướng?|6|3|9|0|Có 3 cách chọn người đầu và 2 cách chọn người thứ hai.
*Phép đổi tên làm đổi gì?|Nhãn thuộc tính hoặc quan hệ|Số bộ|Điểm số trong dòng|Miền nghiệp vụ|Bộ dữ liệu không bị cập nhật.
#Phép chia và lượng từ mọi
@03.2 · tr. 24–28 · Quan hệ câu 2, 3, 4|Ứng viên / Chọn miền X|Phải có / Ghép với mọi Y|Còn thiếu / Trừ thực tế|Đủ / Loại người thiếu
Với $R(X,Y)$ và $S(Y)$, thương gồm các x xuất hiện ở R sao cho với mọi y thuộc S đều có (x,y) trong R. Cách dựng là tạo mọi cặp phải có, tìm cặp còn thiếu, rồi bỏ các x thiếu ít nhất một cặp.
>$R\div S=\pi_X R-\pi_X((\pi_X R\times S)-R)$. Nếu R gồm (An,A),(An,B),(Bình,A) và S gồm A,B thì chỉ thiếu (Bình,B). Thương còn An.
!Nếu S rỗng, mọi ứng viên trong miền đang xét đều đạt. Khi đề hỏi toàn bộ sinh viên kể cả chưa đăng ký, miền ứng viên cần lấy từ SV thay vì DK.
?DK có (1,A),(1,B),(2,A),(3,B),(3,C). Tìm người học mọi môn trong {A,B} rồi trong {B}.
=Với {A,B}, mã 2 thiếu B và 3 thiếu A, còn 1. Với {B}, mã 1,3 thỏa. Học thêm môn C không loại mã 3.
*Cụm nào thường báo hiệu phép chia?|Học đủ tất cả môn bắt buộc|Học ít nhất một môn|Có điểm trên 8|Chưa đăng ký lần nào|Điều kiện áp lên mọi phần tử của một tập yêu cầu, có thể viết tương đương là không có môn bắt buộc nào bị thiếu.
Trước khi chia, chiếu đúng hai nhóm thuộc tính. Nếu giữ Diem trong DK(S,M,D) rồi chia cho MON(M), thương mang cả S và D. Ta vô tình đòi một sinh viên có cùng một điểm D cho mọi môn. Nếu đề hỏi đỗ tất cả, lọc D ≥ 5 trước khi chiếu (S,M).
>Muốn biết chính xác “ai thiếu môn nào”, dừng ở bảng cặp thiếu. Với U là mã SV và V là mã môn, bảng ấy là $(U\times V)-\pi_{S,M}(DK)$. Nối thêm SV và MON sau cùng để hiện tên.
*Chia DK(S,M,D) trực tiếp cho MON(M) thì còn cột nào?|S và D|Chỉ S|M và D|Chỉ M|Thuộc tính kết quả là phần còn lại của bên bị chia sau khi bỏ cột bên chia.
#Gom nhóm, hàm tập hợp và số đếm bằng 0
@03.2 · tr. 36–40|Chia nhóm / Cùng môn|Chọn đại lượng / Điểm|Tổng hợp / Đếm và tính TB|Lọc nhóm / Theo kết quả
Gom nhóm chia các dòng thành từng nhóm có cùng giá trị trên các cột chọn. Mỗi nhóm sinh một dòng kết quả. Không chỉ ra cột nhóm nghĩa là tính chung. Viết $\gamma_{M\,;\,\mathrm{AVG}(D),\mathrm{COUNT}(S)}(DK)$ cho phép gom theo môn, tương ứng ký hiệu hàm tập hợp F trong slide.
COUNT đếm, SUM cộng, AVG lấy trung bình, MIN và MAX lấy cực trị. Xác định một dòng biểu diễn người hay lượt trước khi đếm. Nếu có nhiều kỳ, để đếm số người khác nhau mỗi môn hãy chiếu (M,S) loại lặp rồi nhóm theo M.
>Điểm A là 8, 6, điểm B là 10. Hai nhóm có trung bình 7 và 10. Trung bình cả ba lượt là (8+6+10)/3 = 8. Lấy (7+10)/2 = 8,5 lại coi hai môn có trọng số bằng nhau.
!Môn C chưa ai học sẽ vắng trong DK. Để hiện C với số đếm 0, bắt đầu từ MON nối trái DK rồi đếm mã người học có giá trị. Không tự đặt điểm trung bình của nhóm trống bằng 0.
?Một người thi A hai kỳ, người khác thi A một lần. Lượt thi và số người là bao nhiêu? Nếu chiếu điểm trước khi tính trung bình có rủi ro gì?
=Ba lượt và hai người. Chiếu riêng D làm mất điểm trùng của hai lượt khác nhau, khiến trung bình lệch. Giữ khóa lượt tới lúc tính AVG.
*Lấy lương lớn nhất mỗi phòng cần nhóm theo gì?|Mã phòng|Lương|Họ tên|Mã nhân viên|Mỗi phòng cần một kết quả nên dùng định danh phòng.
*Hai nhóm có tổng điểm 20, 30 và số lượt 4, 6. Trung bình chung là bao nhiêu?|5|25|10|50|Cộng các tổng rồi chia tổng số lượt, 50 chia 10 bằng 5.
#Lập biểu thức nhiều bước từ đề văn
@03.2 · tr. 41–43 · Quan hệ câu 3–5|Cần in / Tên SV, tên môn|Tìm đường / SV qua DK tới MON|Rút cặp / Lọc theo đề|Xuất kết quả / Nối tên sau cùng
Gạch chân các cột phải in, khoanh các điều kiện và tìm liên kết bằng mã. Với từ “có”, lấy tập đã khớp. Với “không có”, lấy hiệu từ đúng tập gốc. Với “hoặc”, hợp hai đáp án cùng lược đồ. Với “mọi”, tìm phản ví dụ bị thiếu. Cuối cùng mới đổi mã thành thông tin hiển thị.
Dùng SV(S,TenSV,L), LOP(L,Khoa), DK(S,M,D), MON(M,TenMon). Cần phiếu điểm của khoa CNTT. Đầu tiên $T\leftarrow SV\bowtie\sigma_{Khoa='CNTT'}(LOP)$. Tiếp theo $P\leftarrow T\bowtie DK\bowtie MON$. Kết quả $\pi_{S,TenSV,TenMon,D}(P)$. Các tên cột chung ở đây đều có chủ đích.
>Muốn liệt kê cặp người–môn còn thiếu của khoa đó, lấy $Z\leftarrow(\pi_S T\times\pi_M MON)-\pi_{S,M}DK$. Kết quả $\pi_{S,TenSV,TenMon}(Z\bowtie SV\bowtie MON)$. Nếu chỉ cần người đã thi đủ, lấy $\pi_S T-\pi_S Z$.
!Trừ ngay hai bảng gốc nhiều cột khác nhau là sai lược đồ. Trừ theo tên có thể loại nhầm người trùng tên.
?Nhân viên NV(N,Ten), dự án DA(P,V), phân công PC(N,P,Gio). Tìm tên người làm mọi dự án đơn vị 5 kể cả khi đơn vị chưa có dự án.
=Đặt $U=\pi_N NV$, $V_5=\pi_P(\sigma_{V=5}DA)$. Lấy $Z=(U\times V_5)-\pi_{N,P}PC$. Đáp án $\pi_{Ten}((U-\pi_N Z)\bowtie NV)$. Khi tập yêu cầu rỗng, Z rỗng nên mọi nhân viên đều thỏa.
*Muốn liệt kê môn chưa thi cho từng người, nên giữ gì sau phép hiệu?|Cặp S,M còn thiếu|Chỉ S|Chỉ M|Điểm các môn đã thi|Cần cả hai mã để biết người nào thiếu môn nào.
*Tìm người làm dự án A hoặc B bằng hai tập mã thì dùng gì?|Hợp|Giao|Chia|Tích|Hợp giữ người thuộc ít nhất một tập.
#Từ đại số quan hệ đến SELECT
@Bổ trợ · Đề cương ôn tập, câu 1, 17, 29, 34 · Đối chiếu 03.2|FROM và JOIN / Tạo nguồn|WHERE / Lọc dòng|GROUP BY / Gom nhóm|SELECT / Trả cột
SQL (Structured Query Language) là ngôn ngữ truy vấn có cấu trúc. Để đọc một truy vấn, hình dung thứ tự logic tạo nguồn, lọc dòng, gom nhóm, lọc nhóm bằng HAVING rồi trả cột. Đây là cách hiểu ý nghĩa, hệ quản trị có thể chọn thứ tự thực thi vật lý khác.
SELECT DISTINCT S FROM DK WHERE M='A' AND D>=8 tương ứng chọn rồi chiếu theo tập hợp. Thiếu DISTINCT, SQL thường giữ dòng trùng. CROSS JOIN tạo tích, JOIN ... ON chỉ rõ điều kiện, LEFT JOIN giữ cả phía trái khi không khớp. Dùng IS NULL để kiểm tra giá trị thiếu. Điều kiện WHERE chỉ giữ kết quả đúng, không giữ kết quả chưa biết.
>SELECT M, AVG(D) FROM DK WHERE K=2 GROUP BY M HAVING COUNT(D)>=2 lấy điểm trung bình kỳ 2 của môn có ít nhất hai điểm đã ghi. COUNT(*) đếm cả dòng chưa có điểm. COUNT(D) và AVG(D) bỏ qua NULL.
!Sau LEFT JOIN, đặt điều kiện phía phải trong WHERE có thể xóa dòng trái không khớp. Để đếm cả người chưa có lượt đạt, lọc điểm trong ON rồi đếm cột mã ở phía phải.
?Viết truy vấn tìm sinh viên chưa có lượt học A với SV(S) và DK(S,M).
=SELECT S FROM SV WHERE NOT EXISTS (SELECT 1 FROM DK WHERE DK.S=SV.S AND DK.M='A'). Truy vấn con thử tìm một dòng làm bằng chứng. Chỉ khi không có bằng chứng mới giữ sinh viên.
*Điều kiện trung bình nhóm lớn hơn 8 nên viết ở đâu?|HAVING|WHERE trước GROUP BY|FROM|DISTINCT|Giá trị trung bình nhóm chỉ có sau khi nhóm.
*Có ba dòng mang điểm 7, NULL, 9. COUNT(D) bằng mấy?|2|3|0|16|Hai dòng mang điểm có giá trị, NULL không được đếm.
##4 · Thiết kế, phụ thuộc hàm và chuẩn hóa|Slide 04.1–04.3 · Bài tập thiết kế CSDL, câu 1–7 · Hướng dẫn tách lược đồ
#Ba bất thường cập nhật và bộ giả
@04.1 · tr. 4–11|Bảng gộp / Người và khoa|Thử thêm / Khoa trống|Thử sửa / Tên lặp|Thử xóa / Mất khoa
Xét DS(S,TenSV,K,TenKhoa) có (1,An,X,Toán) và (2,Bình,X,Toán). Một dòng vừa kể về người vừa mô tả khoa. Thông tin “X tên Toán” lặp theo số sinh viên. Càng nhiều người, càng nhiều nơi phải nhất trí khi đổi tên.
Thêm khoa trước khi có người sẽ thiếu S nếu S là khóa. Sửa tên một dòng gây mâu thuẫn. Xóa người cuối có thể mất cả thông tin khoa. Tách SV(S,TenSV,K) và KHOA(K,TenKhoa) để mỗi bảng nói một loại sự kiện, hạn chế NULL, tránh lặp và giữ mã nối đúng.
>Giả sử hai người cùng tên An, thuộc hai khoa khác nhau. Tách thành (S,TenSV) và (TenSV,K) rồi nối theo tên sẽ ghép mỗi An vào cả hai khoa. Từ hai dòng thành bốn, hai dòng mới là bộ giả.
!Mất thông tin sau tách có thể biểu hiện bằng nhiều dòng hơn. Thứ bị mất là khả năng phân biệt đúng cặp ban đầu.
?Trong DK(S,M,TenMon,D), chưa ai học môn B nên không thể lưu tên B nếu khóa là (S,M). Đây là bất thường gì? Sửa thế nào?
=Bất thường thêm. Tách MON(M,TenMon) và DK(S,M,D) cho một kỳ, tham chiếu mã M. Khi ấy lưu được môn chưa có người đăng ký.
*Xóa lượt học cuối làm mất tên môn là bất thường nào?|Xóa|Sửa|Thêm|Chiếu|Mất một sự kiện về môn khi chỉ định bỏ sự kiện học.
*Bộ giả sau nối thường xuất hiện khi nào?|Ghép qua thông tin chung không đủ phân biệt|Chỉ vì đã có khóa chính|Vì bảng đã được sắp xếp|Vì đổi thứ tự cột|Một giá trị chung ghép được nhiều cặp không thuộc dữ liệu ban đầu.
#Điều kiện, bối cảnh và tầm ảnh hưởng
@04.1 · tr. 12–16, 19–22|Điều kiện / Điểm từ 0 đến 10|Bối cảnh / DK|Có thể làm sai / Thêm, sửa điểm|An toàn / Xóa dòng
Ràng buộc toàn vẹn (RBTV) là mệnh đề phải đúng ở mọi trạng thái hợp lệ. Điều kiện mô tả điều phải đúng. Bối cảnh là các quan hệ cần đọc để kiểm tra. Tầm ảnh hưởng là những thao tác có thể biến một trạng thái đúng thành sai. Trong bảng ảnh hưởng, dấu + nghĩa là cần kiểm tra, dấu − nghĩa là thao tác không tự làm sai quy tắc đang xét.
Trong một quan hệ, ràng buộc miền xét một giá trị, liên thuộc tính so nhiều cột của một bộ, liên bộ so nhiều dòng. Viết một tình huống vi phạm nhỏ nhất giúp xác định loại. Với khóa, phải so hai bộ phân biệt, không so một dòng với chính nó.
>PHIEU(Id,Muon,Tra). Điều kiện Tra chưa có hoặc Tra ≥ Muon là liên thuộc tính. Theo thứ tự thêm, sửa, xóa ta ghi +, +(Muon,Tra), −. Với Id duy nhất, cũng là +, +(Id), − nhưng cần so với các bộ khác.
!Dấu + không khẳng định thao tác nào cũng sai. Nó cho biết tồn tại tình huống phải kiểm tra. Một thao tác an toàn với ràng buộc này có thể vi phạm ràng buộc khác.
?Mỗi lớp tối đa 40 người, SV(S,L). Điền bảng ảnh hưởng và chỉ rõ cột cần kiểm.
=Thêm +, sửa +(L), xóa −. Khi chuyển lớp phải đếm lại lớp đích. Sửa tên không tăng số người. Nếu thêm quy tắc tối thiểu một người thì xóa và chuyển đi cũng cần kiểm.
*Điều kiện đơn giá dương thuộc loại nào?|Miền giá trị|Liên bộ|Tham chiếu|Liên quan hệ|Xét riêng một giá trị của cột giá.
*So ngày giao với ngày đặt của cùng đơn là gì?|Liên thuộc tính|Liên bộ|Khóa ngoại|Đa trị|Điều kiện dùng hai cột của cùng một dòng.
#Toàn vẹn giữa nhiều bảng
@04.1 · tr. 16–24|Bảng cha / Hóa đơn|Bảng con / Chi tiết|Thử làm mất đích / Xóa cha|Thử tạo mồ côi / Thêm con
Phụ thuộc tồn tại yêu cầu mỗi mã được tham chiếu phải có đích. Với CT(H,M,SL) và HD(H,Ngay,Tong), điều kiện là $\pi_H CT\subseteq\pi_H HD$ khi mã bắt buộc. Thêm dòng CT có thể tạo tham chiếu mồ côi. Xóa HD có thể làm các dòng CT đang đúng mất đích.
Liên thuộc tính liên quan hệ so các giá trị thuộc nhiều bảng, như ngày xuất hóa đơn không trước ngày đặt hàng tương ứng. Liên bộ liên quan hệ có thể so với cả nhóm dòng, như tổng tiền HD bằng tổng SL × giá bán của các chi tiết cùng H. Một quy tắc tổng thường chịu tác động từ cả thêm lẫn xóa chi tiết.
>Riêng quy tắc tồn tại, theo thứ tự thêm, sửa, xóa, CT có +, +(H), −. HD có −, +(H), +. Chọn từ chối xóa cha nếu còn con hoặc xử lý lan truyền theo nghiệp vụ. Chỉ đặt NULL nếu cột và nghiệp vụ cho phép.
!FK từ CT đến HD chưa bảo đảm mọi hóa đơn có ít nhất một dòng chi tiết. Đó là chiều ngược, cần kiểm tra lúc chốt hóa đơn.
?Chi tiết gồm H, M, SL, GiaBan. Cột nào khi sửa có thể khiến tổng HD lưu sẵn sai? Nếu đổi H thì phải xét mấy hóa đơn?
=SL, GiaBan và H ảnh hưởng tổng theo công thức đã chọn. Đổi H phải kiểm cả hóa đơn nguồn lẫn đích. M riêng lẻ không ảnh hưởng nếu giá lịch sử được giữ tại dòng.
*Thao tác nào có thể làm sai riêng FK từ CT sang HD?|Xóa HD đang có CT|Thêm HD mới|Xóa một CT|Sửa số lượng CT|Dòng con còn tồn tại mà đích bị xóa.
*Muốn ngăn hóa đơn trống cần kiểm tra thêm điều gì?|Mỗi HD đã chốt có ít nhất một CT|Chỉ kiểm tra mọi CT có HD|Mọi SL là số|Tên hàng duy nhất|Phải kiểm theo chiều từ hóa đơn tới các chi tiết.
#Kiểm tra phụ thuộc hàm trên dữ liệu
@04.2 · tr. 4–7 · Thiết kế câu 1|Nhóm theo X / Tìm các bộ trùng|So Y / Đếm giá trị khác nhau|Có hai giá trị / Bác bỏ|Không thấy / Đúng trên mẫu
Với tập thuộc tính X,Y trên R, phụ thuộc hàm (PTH) $X\to Y$ đúng trên r khi bất kỳ hai bộ t,u của r đều thỏa $t[X]=u[X]\Rightarrow t[Y]=u[Y]$. X gọi là vế trái hay tập xác định. Nếu Y gồm nhiều cột thì tất cả phải trùng. Mệnh đề không hạn chế hai bộ khác X.
Để kiểm nhanh, xếp các dòng theo X rồi chỉ xét trong từng nhóm. Nhóm một dòng không thể gây vi phạm. Phụ thuộc đúng vì mỗi X chỉ xuất hiện một lần trên mẫu có thể sai khi thêm dòng. Chấp nhận một PTH cho lược đồ cần có quy tắc nghiệp vụ hoặc suy ra từ các ràng buộc đã biết.
>Ba bộ ABC là (1,x,7), (1,y,8), (2,x,7). A→C sai do hai bộ đầu. AB→C đúng trên mẫu. B→C đúng vì cả hai dòng x đều cho 7. Thêm (3,x,9) bác bỏ B→C nhưng vẫn giữ AB→C.
!Nhiều X cho cùng Y vẫn phù hợp. Mã sinh viên xác định ngày sinh, chiều ngược lại dễ sai.
?Ở bài tập 1, các bộ rút gọn ABD là (1,1,1), (1,2,2), (2,1,3), (2,1,3), (3,2,1). Kiểm A→D và AB→D.
=A→D sai ở hai bộ đầu. Với AB, chỉ nhóm (2,1) lặp, D đều bằng 3 nên AB→D đúng trên mẫu. Hai dòng trông giống nhau sau rút gọn có thể khác cột C trong bảng gốc.
*Phản ví dụ cho X→Y cần điều gì?|Cùng X khác Y|Khác X cùng Y|Khác cả X và Y|Cùng cả hai|Điều kiện ở vế trái phải đúng và kết luận ở vế phải phải sai.
*Nếu Y nằm trọn trong X thì X→Y gọi là gì?|Tầm thường|Vi phạm BCNF|Không thể đúng|Nghịch đảo|Trùng toàn bộ X đã bao gồm trùng mọi cột Y.
#Chứng minh bằng tiên đề Armstrong
@04.2 · tr. 8–10 · Thiết kế câu 2|Phản xạ / AB cho A|Gia tăng / Giữ thêm cột|Bắc cầu / Đi qua trung gian|Hợp và tách / Đúng đích
$X\to Y$ nghĩa là mỗi cặp bộ trùng X phải trùng Y. Một cặp phản ví dụ đủ bác bỏ. Việc đúng trên một mẫu chưa chứng minh đó là ràng buộc nghiệp vụ. Ba luật cơ sở là phản xạ nếu Y nằm trong X, tăng trưởng thêm cùng Z vào hai vế và bắc cầu qua thuộc tính trung gian.
>Cho AB→E, AG→I, E→G, GI→H. Từ AB→E→G được AB→G. Vì AB cũng cho A nên suy ra AG, rồi I. Ghép G,I suy ra H. Cuối cùng AB→GH.
!Từ AB→C không được tùy ý bỏ B. Vế phải có thể tách từng thuộc tính. Phụ thuộc hàm chỉ đi một chiều.
?AB→C, B→D, CD→E, CE→GH. Chứng minh AB→G.
=Từ AB suy ra C và B. B cho D, có CD nên thêm E. Ghép CE suy ra GH rồi tách lấy G. Mỗi bước đều dựa vào một vế trái đã biết đủ.
*Cặp bộ nào bác bỏ A→B trên lược đồ (A,B,C)?|(1,2,3) và (1,4,3)|(1,2,3) và (2,4,3)|(1,2,3) và (1,2,4)|(1,2,3) và (2,2,4)|Chỉ cặp (1,2,3) và (1,4,3) cùng A nhưng khác B.
Quy ước XY là hợp hai tập thuộc tính. Luật hợp ghép X→Y và X→Z thành X→YZ. Luật tách lấy X→Y từ X→YZ. Tựa bắc cầu dùng X→Y và WY→Z để suy ra WX→Z vì gia tăng W cho WX→WY rồi bắc cầu.
>Với XY→W, Y→Z, WZ→P, từ XY→Y suy ra XY→Z. Hợp với XY→W cho XY→WZ. Bắc cầu được XY→P. Mỗi mũi tên phải có căn cứ, nhất là khi cần đủ hai chữ ở vế trái.
*Biết A→B và BC→D, suy ra gì bằng tựa bắc cầu?|AC→D|A→D|C→D|D→A|Giữ C khi đi từ A qua B để đủ BC.
#Bao đóng thuộc tính, bao đóng F và bài toán thành viên
@04.2 · tr. 11–19 · Thiết kế câu 3|Khởi tạo / G bằng X|Áp luật / Trái nằm trong G|Lặp / Chỉ thêm, không bớt|So đích / Y nằm trong G?
$X_F^+$ là tập các thuộc tính xác định được khi biết X theo tập luật F. $F^+$ là tập tất cả các phụ thuộc suy diễn được, bao gồm cả các luật tầm thường. Mối liên hệ là $X\to Y\in F^+\iff Y\subseteq X_F^+$. Để xét một luật chỉ cần tính một bao đóng.
Bắt đầu G=X, với mỗi U→V mà U đã nằm trọn trong G, thêm V. Quét lại cho tới khi cả lượt không thêm gì. Mỗi lần thực sự thay đổi, số thuộc tính tăng và không thể vượt kích thước lược đồ. Mọi bước đều hợp lệ nhờ hợp và bắc cầu. Khi dừng, không còn luật nào có thể mở rộng kết quả.
>Với AB→E, BE→I, E→C, CI→D, đi từ AB sang ABE, ABEI, ABCEI, ABCDEI. Vậy AB→CD đúng. Nếu chỉ biết A, bước đầu chưa có B nên không áp được AB→E.
>Đối chiếu slide 04.2 trang 17. Nếu F chỉ gồm A→B và B→C thì B⁺ = BC. Không luật nào sinh A. Khi tự lập F⁺ trên ABC, xét cả 8 vế trái kể cả rỗng, tính X⁺ từng dòng rồi cho Y chạy qua các tập con của X⁺.
!Trước khi tính, kiểm tra mọi chữ trong F có thuộc U. Ở ví dụ 2 trang 15 có E→H nhưng U chưa liệt kê H. Hãy nêu rõ giả thiết bổ sung H vào U nếu dùng luật này. Quét một lượt cũng có thể thiếu nếu thứ tự luật ngược.
?Liệt kê các bao đóng trên ABC với hai luật A→B, B→C. Có suy ra BC→A không?
=Rỗng cho rỗng, A cho ABC, B cho BC, C cho C. AB và AC cho ABC, BC cho BC, ABC cho ABC. BC→A không suy ra vì A vắng trong BC⁺.
*Để kiểm X→YZ cần làm gì?|Kiểm Y và Z đều thuộc X⁺|Kiểm một trong Y,Z|Tính riêng Y⁺ rồi dừng|Đếm số luật|Đích nhiều thuộc tính cần được bao phủ toàn bộ.
*Với thứ tự B→C, A→B, từ A cần làm gì sau lượt đầu?|Quét lại để lấy C|Dừng ở AB|Bỏ B|Đảo C→B|B vừa xuất hiện sau khi luật đầu đã được xét.
#Phủ một chiều và tương đương hai chiều
@04.2 · tr. 20–22 · Thiết kế câu 4|Chọn chiều / F phủ G|Xét luật G / X → Y|Dùng F / Tính X⁺|Đổi chiều / G phủ F?
Theo quy ước của bài giảng, F phủ G nếu mỗi luật của G đều suy ra từ F. F và G tương đương khi $F^+=G^+$. Không cần liệt kê hai tập khổng lồ. Hãy lập hai cột kiểm tra, ghi mỗi vế trái cần thử và bao đóng theo tập bên kia.
Nếu F phủ G thì mọi quan hệ thỏa F cũng thỏa G. F có thể khắt khe hơn. Chỉ cần tìm một vế phải còn thiếu là bác bỏ được chiều đang xét. Nếu cả hai chiều đều đúng, thay tập luật không làm thay đổi các trạng thái hợp lệ.
>F={A→B, B→C}, G={A→C}. A⁺ theo F là ABC nên F phủ G. A⁺ theo G chỉ là AC nên G không phủ F. Hai dòng (1,x,7),(1,y,7) thỏa G nhưng vi phạm F.
!Cùng số luật, cùng tập chữ hoặc cùng một khóa không chứng minh tương đương.
?F={B→A, AB→CG, C→B}, H={AB→CG, C→ABG, B→C}. Hai tập tương đương không?
=Theo F, từ B lấy A rồi CG, từ C lấy B rồi AG. Vì vậy B→C, C→ABG và luật chung đều đúng. Theo H, B→C→ABG cho B→A, C→ABG cho C→B, luật AB→CG có sẵn. Hai chiều đều đạt.
*F phủ G thì tính vế trái của tập nào bằng luật nào?|Lấy vế trái ở G, dùng luật F|Lấy vế trái ở F, dùng luật G|Chỉ xét luật chung|Dùng hợp F và G|Mục tiêu là suy ra mọi luật G chỉ từ F.
*Một luật G thất bại khi kiểm bằng F có kết luận gì?|F không phủ G|G chắc chắn phủ F|Hai tập tương đương|F không có khóa|Một phản ví dụ đủ bác bỏ chiều ấy, chiều ngược cần kiểm riêng.
#Phủ tối thiểu và hai phép thử dư thừa
@04.2 · tr. 23–25 · Hướng dẫn tách tr. 4–5|Tách phải / Mỗi luật một đích|Rút trái / Giữ tập hiện hành|Bỏ luật / Thử khi thiếu luật|Kiểm lại / Hai chiều
Hai tập tương đương khi mỗi phụ thuộc của tập này suy ra được từ tập kia và ngược lại. Để lập phủ tối thiểu, tách vế phải thành đơn thuộc tính. Bỏ thuộc tính thừa ở trái nếu phần còn lại vẫn suy ra vế phải. Cuối cùng thử bỏ từng phụ thuộc và tính bao đóng bằng các luật còn lại.
>F = {A→BD, AD→C, C→B, AB→C}. Tách A→B, A→D. Vì A đã cho D nên trong AD→C bỏ được D, thu A→C. Khi ấy AB→C dư. A→B cũng dư do A→C→B. Còn A→D, A→C, C→B.
!Khi kiểm tra một phụ thuộc dư phải tạm bỏ chính nó. Kiểm lần lượt và cập nhật tập hiện hành để tránh xóa đồng thời hai luật thay thế nhau.
?F = {A→B, B→C} và G = {A→BC, B→C} có tương đương không?
=Có. F suy ra A→C bằng bắc cầu rồi hợp A→BC. G tách được A→B. B→C có sẵn ở cả hai phía.
*Với F = {A→B, B→C, A→C}, luật nào có thể bỏ và vẫn tương đương?|A→C|A→B|B→C|Bỏ cả ba|Bỏ A→C vẫn có đường A→B→C. Hai luật kia không có đường thay thế.
Để rút A khỏi AB→C, tính B⁺ với tập hiện hành và hỏi có C hay không. C là đích cần tìm. Để bỏ cả AB→C, phải tính (AB)⁺ trên tập đã gỡ luật đó. Phủ tối thiểu có thể khác nhau tùy thứ tự rút nhưng phải suy ra lẫn nhau.
>Với AB→CD, B→C, C→D, tách phải thành AB→C và AB→D cùng hai luật sau. B⁺ có cả C,D nên A thừa trong hai vế trái AB. Gộp luật lặp và bỏ B→D qua C. Kết quả B→C, C→D.
*Khi thử bỏ A khỏi AB→C cần tìm gì trong B⁺?|C|A nhất thiết phải có|Mọi thuộc tính của R|Chỉ B|C là kết luận phải còn suy ra được sau khi rút vế trái.
#Tìm một khóa rồi kiểm tính tối thiểu
@04.2 · tr. 26–30|Bắt đầu / Toàn bộ U|Thử bỏ / Mỗi lần một cột|Bao đóng / Còn phủ U?|Dừng / Không bỏ thêm được
Tập U của mọi thuộc tính luôn là siêu khóa. Thử bỏ từng thuộc tính, nếu phần còn lại vẫn suy ra U thì bỏ thật. Mỗi lần bỏ phải dùng kết quả đã cập nhật. Khi không bỏ được riêng từng cột, bỏ nhiều cột cũng không thể giúp suy ra thêm. Đây là tính đơn điệu của bao đóng.
Có thể bắt đầu gọn hơn bằng tập thuộc tính xuất hiện bên trái cộng các thuộc tính vắng cả hai vế. Thuộc tính chỉ có bên phải không cần để kích hoạt luật nào. Thuộc tính không có bên phải phải giữ vì không thể sinh ra nó từ phần còn lại.
>U=ABCDEG, F={AB→C,C→D,AD→E,G→A}. B,G buộc có. Từ BG thêm A, dùng AB lấy C, C lấy D, AD lấy E. BG đã đủ, thử bỏ B hoặc G đều không thể lấy lại. Vì mọi khóa chứa BG nên đây là khóa duy nhất.
!Có thể thu các khóa khác nhau nếu đổi thứ tự bỏ. Tìm một khóa chưa phải lời giải cho yêu cầu tìm tất cả.
?Với R(ABC), F={A→B,B→A}, thử bỏ A trước, sau đó làm lại và bỏ B trước.
=Bỏ A còn BC, từ B lấy lại A, bỏ tiếp B hay C đều hỏng. Bỏ B trước cho AC. C bắt buộc do không được sinh. Hai kết quả đều tối thiểu.
*Vì sao thuộc tính vắng cả hai vế phải có trong khóa?|Không thể sinh ra nó|Nó sinh mọi thuộc tính|Nó là khóa đơn|Nó luôn mang NULL|Chỉ có cách đưa vào ngay từ đầu.
*Kiểm tra tối thiểu của siêu khóa K bằng cách nào?|Lần lượt bỏ riêng từng phần tử khỏi K và thử bao đóng|Đếm số luật|Xem K có ít chữ nhất hay không|Chỉ thử một cột bất kỳ|Nếu bỏ bất cứ cột nào đều không còn phủ U thì mọi tập con thực sự cũng không đủ.
#Liệt kê mọi khóa bằng tập nguồn và trung gian
@04.2 · tr. 31–36 · Thiết kế câu 5|Nguồn TN / Buộc phải lấy|Trung gian TG / Thử tập con|Bao đóng / Đủ toàn bộ U|Cắt nhánh / Bỏ siêu tập của khóa
Khởi tạo $X^+=X$. Quét các phụ thuộc U→V, khi U nằm trong tập hiện có thì thêm V. Lặp tới khi không đổi. Nếu đủ toàn bộ thuộc tính, X là siêu khóa. Thử bỏ lần lượt một thuộc tính để kiểm tra tối thiểu. Thuộc tính không xuất hiện ở bất kỳ vế phải nào bắt buộc thuộc mọi khóa.
>R(ABCD), F = {AB→C, D→B, C→ABD}. C một mình là khóa. Nếu không có C, phải có A và một cách lấy B. Có thể chọn B trực tiếp hoặc D. Vậy toàn bộ khóa là C, AB, AD. Loại mọi tập chứa một trong ba khóa như tập con thực sự.
!Khóa có thể khác số cột. Nếu chỉ tìm khóa ngắn nhất sẽ bỏ sót thuộc tính khóa và xác định sai dạng chuẩn.
?R(ABCDEG), F = {B→C, C→B, A→GD}. Tìm mọi khóa.
=A,E vắng ở vế phải nên bắt buộc. AE cho AEGD, thiếu B,C. Chỉ cần một trong B hoặc C. Hai khóa ABE và ACE đều tối thiểu.
*Cho A→B, B→C trên ABCD. Bao đóng A là gì?|ABC|ABCD|AB|A|Thêm B rồi C. Không có luật sinh D.
Gọi L và P là hợp các vế trái và hợp các vế phải. Tập nguồn $TN=U-P$, tập trung gian $TG=L\cap P$. Thử TN ghép với từng tập con của TG theo số phần tử tăng dần, gồm rỗng và cả TG nếu cần. Bỏ qua mọi tập đã chứa một khóa tìm được. Cách vét cạn đơn giản hơn là thử các tập con của U rồi lọc tối thiểu.
>U=ABCDE, AB→C, B→D, D→B. TN=AE, TG=BD. AE⁺=AE. Ghép B được ABE, ghép D được ADE, cả hai phủ U. ABDE chứa khóa nên loại. C chỉ xuất hiện bên phải.
*Trong U=ABCD với A→B, B→A, C→D, tập nguồn là gì?|C|AB|CD|Rỗng|Hợp vế phải là A,B,D. C là thuộc tính duy nhất vắng ở đó.
#1NF và 2NF qua bảng điểm
@04.3 · tr. 4–13|1NF / Một giá trị mỗi ô|Mọi khóa / Tìm bằng bao đóng|Ngoài khóa / Xác định đích|2NF / Thử bỏ phần khóa
1NF đòi mỗi ô là một giá trị nguyên tử theo miền đang dùng. Nếu cần truy vấn từng môn, ô “A:8, B:9” chứa cả danh sách. Hãy chuyển thành hai dòng. Đạt 1NF vẫn có thể còn lặp tên người và tên môn.
Thuộc tính khóa là thuộc tính thuộc ít nhất một khóa ứng viên. Y phụ thuộc đầy đủ vào X nếu X→Y và không tập con thực sự nào của X còn suy ra Y. Muốn đạt 2NF, trước hết phải 1NF và mọi thuộc tính ngoài khóa phải phụ thuộc đầy đủ vào từng khóa ứng viên. Thử bỏ từng cột của mỗi khóa rồi xem bao đóng còn sinh thuộc tính ngoài khóa nào.
>Trong một kỳ, BANG(S,M,TenSV,TenMon,D) có khóa SM. S→TenSV, M→TenMon, SM→D. Biết S đã có tên người, biết M đã có tên môn. Hai phụ thuộc bộ phận gây lặp. Tách SV(S,TenSV), MON(M,TenMon) và DK(S,M,D).
!Dùng một mã dòng mới làm khóa chính không xóa quy tắc duy nhất theo (S,M). Vẫn phải xét khóa ứng viên cũ nếu nó còn tối thiểu.
?R(ABCD) có AB→C, B→D, BC→A, đã 1NF. Có đạt 2NF không?
=B bắt buộc, ghép A hoặc C đều đủ. Hai khóa AB, BC cho các thuộc tính khóa A,B,C. D ngoài khóa. B nằm trong cả hai khóa và B→D nên vi phạm 2NF.
*Thuộc tính khóa được lấy từ đâu?|Hợp mọi khóa ứng viên|Giao mọi khóa|Chỉ PK|Chỉ vế trái F|Chỉ cần thuộc một trong các khóa ứng viên.
*Trong ví dụ bảng điểm, phụ thuộc nào cần cả người lẫn môn?|SM→D|S→TenSV|M→TenMon|SM→S|Điểm thuộc sự kiện học một môn của một người.
#3NF và BCNF khác nhau ở đâu?
@04.3 · tr. 14–19 · Thiết kế câu 7a|Tách vế phải / X → A|Bỏ tầm thường / A đã thuộc X|Thử X / Là siêu khóa?|Thử A / Thuộc một khóa?
1NF yêu cầu giá trị nguyên tử theo miền. Thuộc tính khóa là thuộc tính nằm trong ít nhất một khóa ứng viên. 2NF loại phụ thuộc của thuộc tính ngoài khóa vào một phần thực sự của một khóa. 3NF yêu cầu với mọi X→A không tầm thường, X là siêu khóa hoặc A là thuộc tính khóa. BCNF chỉ chấp nhận nhánh X là siêu khóa.
>R(ABC), AB→C, C→B. Khóa AB, AC nên mọi thuộc tính đều là thuộc tính khóa. C→B thỏa 3NF nhờ B là thuộc tính khóa nhưng vi phạm BCNF vì C⁺ = BC. Dạng cao nhất là 3NF.
!Kiểm tra tất cả khóa. Đừng chỉ nhìn khóa chính và cũng đừng thấy khóa ghép là tự động kết luận vi phạm 2NF.
?R(ABCDE), AB→CE, E→AB, C→D. Giả sử 1NF, tìm dạng chuẩn cao nhất.
=Khóa AB và E. C,D ngoài khóa. Không có tập con thực sự nào của AB hoặc E quyết định C,D. Đạt 2NF. C→D vi phạm 3NF vì C không là siêu khóa và D ngoài mọi khóa.
*R(ABC) ở 1NF có khóa duy nhất AB, A→C. Dạng cao nhất?|1NF|2NF|3NF|BCNF|C ngoài khóa phụ thuộc vào riêng A, một phần thực sự của AB.
Hãy tách từng đích và xét các luật trong một phủ tương đương trên đúng lược đồ. Ví dụ A→B, B→C trên ABC có khóa A. B⁺=BC thiếu A, C ngoài khóa. B→C gây phụ thuộc bắc cầu từ khóa A qua B nên dừng ở 2NF. Sau tách thành bảng con phải dùng các luật chiếu.
>Với ABC có AB→C và C→B, việc chuyển khóa chính từ AB sang AC không làm đổi kết luận. Cả hai vẫn là khóa ứng viên. Đây là lý do 3NF có thể chấp nhận một vế trái chưa phải siêu khóa.
*Với luật X→A không tầm thường, khi nào 3NF cho qua mà BCNF không cho?|X không là siêu khóa nhưng A thuộc một khóa|X là khóa|X là siêu khóa|X và A đều ngoài khóa, X không là siêu khóa|BCNF luôn đòi vế trái là siêu khóa với luật không tầm thường.
#Tìm dạng chuẩn cao nhất trên đề nhiều khóa
@04.3 · tr. 12–19, 34 · Thiết kế câu 7|Liệt kê khóa / Đủ và tối thiểu|Đánh dấu / Thuộc tính khóa|Tìm vi phạm / Ghi X⁺|Kết luận / Nêu chuẩn đạt và trượt
Chỉ xét tiếp từ 1NF nếu đề xác nhận đạt 1NF hoặc các miền đều nguyên tử. Tìm đủ khóa. Nếu có luật không tầm thường với trái chưa là siêu khóa thì loại BCNF. Nếu thêm điều kiện đích ngoài mọi khóa thì loại 3NF. Sau đó phải xét riêng phụ thuộc bộ phận để phân biệt 1NF và 2NF. Nêu một nhân chứng khi bác bỏ và lý do bao quát khi khẳng định.
>R(ABCD), B→CD, AB→C, C→D. A,B vắng ở vế phải nên bắt buộc. AB⁺=ABCD, AC⁺=ACD thiếu B. Vì thế chỉ AB là khóa. Dòng ghi thêm AC trong hướng dẫn tách trang 5 không khớp với chính các luật đang xét. B→C vi phạm 2NF, kết quả là 1NF.
>So với R(ABCD) có AB→C, C→ABD. C là khóa đơn, AB cũng là khóa. Hai vế trái đều là khóa nên đạt BCNF. Có khóa ghép vẫn có thể đạt chuẩn cao nhất đang học.
!Nếu đề chỉ cho tên cột, chẳng hạn mã, họ tên và địa chỉ, hãy hỏi khóa và PTH nào được cam kết. Không thể suy ra chuẩn chỉ từ tên cột.
?R(ABCDEG), A→BC, C→DE, E→G. Giả sử 1NF và F cho đầy đủ các luật cơ sở. Tìm dạng chuẩn cao nhất.
=A bắt buộc và sinh tất cả. Khóa duy nhất A không có phần nhỏ hơn sinh thuộc tính ngoài khóa. C⁺=CDEG thiếu A, D ngoài khóa, nên C→D vi phạm 3NF. Cao nhất 2NF.
*Vì sao AC không phải khóa với B→CD, AB→C, C→D trên ABCD?|Không suy ra B|Vì có hai chữ|Vì C xuất hiện bên phải|Vì chỉ được có một khóa|Từ A,C chỉ thêm được D. B phải có từ đầu.
*Khẳng định nào đủ cho BCNF trên lược đồ 1NF?|Mọi PTH không tầm thường có vế trái là siêu khóa|Mọi khóa đều ghép|Không có NULL|Có ít nhất hai khóa|Điều kiện kiểm tra đúng mọi trái xác định một đích mới.
#Chiếu tập phụ thuộc lên từng mảnh
@04.3 · tr. 21–25 · Hướng dẫn tách tr. 1–3|Chọn mảnh / Các cột V|Chọn X / Tập con của V|Tính X⁺ / Dùng toàn bộ F|Cắt về V / Giữ đích mới
Một phép tách thay R bằng các lược đồ con có hợp thuộc tính bằng R. Với mảnh V, hình chiếu của F là tất cả PTH suy ra được từ F có cả hai vế thuộc V. Có thể trình bày một phủ gọn tương đương thay vì ghi mọi luật tầm thường.
Duyệt mỗi $X\subseteq V$, tính $X_F^+$ trên lược đồ gốc. Phần $(X_F^+\cap V)-X$ là các đích mới. Tạo luật rồi rút gọn. Chỉ lọc những luật ghi sẵn trong F dễ bỏ sót đường suy diễn qua thuộc tính đã bị tách đi.
>F={A→B,B→C,C→A}. Trên AB, A sinh B trực tiếp, B qua C sinh A. Phủ gọn có A→B, B→A. Trên BC có B→C, C→B. Hợp hai phủ vẫn suy ra C→A qua B nên bảo toàn.
!Khi tính hình chiếu, dùng đủ F. Khi kiểm bảo toàn, dùng hợp các hình chiếu. Nếu lẫn hai bước và kiểm bằng F gốc, mọi luật gốc hiển nhiên đều đạt.
?R(ABCD) với A→B, B→C, C→D. Tìm phủ gọn trên ACD, khóa của mảnh và luật vi phạm BCNF.
=A sinh C qua B, C sinh D. Phủ A→C, C→D đủ vì A→D suy ra được. A là khóa duy nhất. Trong ACD, C⁺=CD nên C→D vi phạm BCNF.
*Trên AC với A→B, B→C, hình chiếu có luật nào đáng kể?|A→C|C→A|A→B|Không có|B không thuộc mảnh nhưng vẫn là bước trung gian khi suy diễn.
*Sau khi ghép các hình chiếu thành G, để kiểm bảo toàn cần làm gì?|Dùng G suy ra từng luật F gốc|Chỉ đếm số bảng|Chỉ so số luật|Dùng F suy ra F|G vốn đã suy ra từ F, chiều còn thiếu là G phủ F.
#Nối không mất và bảo toàn phụ thuộc
@04.3 · tr. 21–28 · Thiết kế câu 6|Hai mảnh / Lấy giao|Tính bao đóng / Với F gốc|Kiểm nối / Phủ một mảnh?|Kiểm luật / Hợp hình chiếu
Với hai bảng con, phép tách không mất mát theo phụ thuộc hàm khi giao của chúng xác định trọn ít nhất một bảng con. Bảo toàn phụ thuộc nghĩa là hợp các luật chiếu lên từng bảng đủ suy ra F ban đầu. Đây là hai tiêu chí độc lập.
>R(ABC), F = {AB→C, C→B}. Tách CB và AC. Giao C xác định CB nên nối không mất. Luật chiếu đáng kể chỉ có C→B. Tính AB⁺ với các luật chiếu không thu được C, nên không bảo toàn AB→C.
!Nhiều bảng thì dùng bảng thử chase. Mỗi cột j ghi aⱼ ở hàng có thuộc tính đó, còn lại là ký hiệu b riêng. Khi hai hàng trùng vế trái, đồng nhất từng cột vế phải, ưu tiên aⱼ. Lặp đến ổn định. Có hàng toàn a là không mất mát.
?R(ABCD), A→B, B→C, A→D, D→C. Tách AB, AC, BD có giữ thông tin không?
=AB và AC nối không mất trên A vì A→B. Còn ABC và BD giao B nhưng B⁺ = BC, không suy được D hay A. Ví dụ hai bộ (1,b,c,d₁),(2,b,c,d₂) hợp lệ, khi nối lại sinh thêm hai bộ chéo. Các luật chiếu A→B, A→C không suy ra A→D nên cũng không bảo toàn.
*Phân rã AB, BC với B→C thỏa điều gì chắc chắn?|Nối không mất mát|Cả hai luôn BCNF|B là khóa của AB|Không có khóa ngoại|Giao B xác định toàn bộ BC, đủ cho tiêu chuẩn nhị phân.
Chiếu một quan hệ rồi nối lại luôn thu được các bộ gốc vì từng bộ tự cung cấp các phần khớp. Rủi ro là sinh thêm các tổ hợp chéo. Nếu giao xác định một phía, với cùng giá trị giao, phần phía đó là duy nhất, không còn cách ghép chéo sai. Tiêu chuẩn hai mảnh ở đây xét theo PTH.
>Chiều ngược cũng có thể xảy ra. Với R(ABC), F chỉ có A→B, tách AB và BC giữ được luật A→B. Giao B không suy ra A hay C. Hai bộ (1,b,x), (2,b,y) nối lại thành bốn. Vậy bảo toàn luật nhưng mất thông tin.
*Sau khi chiếu rồi nối tự nhiên trong mô hình tập hợp, dấu hiệu mất thông tin là gì?|Xuất hiện bộ giả|Mọi bộ gốc bắt buộc mất|Tên cột đổi màu|Các cột được sắp lại|Các phần của mỗi bộ gốc vẫn ghép được, nhưng có thể ghép sai với phần của bộ khác.
#Chase từng bước cho nhiều mảnh
@04.3 · tr. 26–30|Dựng bảng / Mỗi mảnh một hàng|Trùng vế trái / So các hàng|Đồng nhất / Ưu tiên a|Kết luận / Có hàng toàn a?
Bảng thử (chase) hình dung một bộ bất kỳ vừa được ghép ra. Mỗi hàng là một bộ gốc đã cung cấp phần tương ứng cho phép ghép. Cột thuộc mảnh ghi ký hiệu đích a của cột đó. Các ô chưa biết mang b riêng từng ô. Nếu luật buộc một hàng thành toàn ký hiệu đích thì bộ vừa ghép đã tồn tại ở nguồn.
Với X→Y, tìm các hàng trùng ký hiệu trên tất cả cột X. Đồng nhất ký hiệu ở từng cột Y trong nhóm, ưu tiên a của cột ấy. Nếu chỉ có các b thì chọn một đại diện chung và thay mọi lần xuất hiện của ký hiệu bị đổi trong cột. Lặp cho tới khi có hàng toàn a hoặc không còn thay đổi. Ở điểm dừng không có hàng đích, phép tách có mất mát theo F.
>R(ABCD), các mảnh AB, BC, CD. Với B→C và C→D, hai hàng đầu cùng a ở B, nên hàng AB nhận a ở C. Cả ba hàng giờ cùng a ở C, hàng AB và BC nhận a ở D. Hàng AB thành toàn a.
!Gán cùng một b cho nhiều ô chưa biết có thể tạo ra sự trùng giả. Chỉ một hàng toàn a đã đủ, không cần toàn bảng.
?Giữ ba mảnh trên nhưng chỉ có B→C. Dừng ở đâu? Hãy tìm hai dòng minh họa.
=Hàng AB điền được C nhưng vẫn thiếu D, hai hàng còn lại thiếu A. Không thể đi tiếp. Hai bộ (1,p,x,7), (2,q,x,8) thỏa B→C, nối qua C sinh thêm (1,p,x,8) và (2,q,x,7).
*Áp luật AB→C khi hai hàng chỉ giống A được không?|Không, phải giống cả B|Được nếu A mang a|Được nếu C khác|Luôn được|Vế trái là một tổ hợp, phải trùng đủ.
*Đồng nhất a và b ở cùng cột, giữ ký hiệu nào?|a của cột đó|b|Tạo cột mới|Xóa cả hàng|a biểu diễn chính giá trị đích của phép ghép.
#Tổng hợp 3NF từ phủ tối thiểu
@04.3 · tr. 33–36 · Hướng dẫn tách tr. 4–5|Rút phủ / Mỗi luật một đích|Gom trái / Mỗi nhóm một mảnh|Loại mảnh con / Tránh lặp|Tìm khóa / Bổ sung nếu thiếu
Tổng hợp 3NF từ phủ tối thiểu bằng cách gom luật cùng vế trái X thành bảng XY. Loại bảng nằm trọn trong bảng khác. Nếu chưa có bảng nào chứa một khóa của R, thêm một bảng khóa. Cách này bảo toàn phụ thuộc và nối không mất.
>R(ABCD), A→B, B→C. Phủ đã tối thiểu. Tạo AB, BC. D chưa có và AD là khóa nên thêm AD. Cả ba đạt BCNF trong ví dụ này. Ghép AB với AD qua A, rồi BC qua B đều không mất.
!Để tách BCNF theo luật vi phạm X→Y, lấy XY và $R-(Y-X)$. Xác định lại khóa và phụ thuộc chiếu trên từng mảnh rồi lặp. Đánh đổi có thể là mất bảo toàn phụ thuộc.
?Tách R(ABCDE) của bài dạng chuẩn theo C→D. Kiểm tra từng mảnh.
=Được CD và ABCE. C khóa CD. Trên ABCE, AB→CE và E→AB làm AB và E thành khóa, không còn luật vi phạm BCNF. Giao C xác định CD và mọi luật gốc kiểm được tại một mảnh.
*Vì sao cần thêm bảng chứa khóa khi tổng hợp 3NF nếu chưa có?|Bảo đảm nối không mất|Xóa tất cả khóa ngoại|Buộc chỉ có một khóa|Để tạo bảng có nhiều dòng nhất|Các bảng sinh từ luật có thể thiếu thuộc tính hoặc thiếu liên kết định danh toàn bộ bộ gốc.
Vì mỗi luật trong phủ được đặt trọn vào ít nhất một mảnh, các luật kiểm được tại chỗ đã đủ suy ra F. Nếu xóa mảnh nằm trong mảnh lớn hơn, luật ấy vẫn kiểm được ở mảnh lớn. Bảng chứa khóa cho phép xác định toàn bộ bộ gốc khi nối lại.
>Với B→CD, AB→C, C→D trên ABCD, phủ gọn là B→C và C→D. Hai mảnh BC, CD không chứa khóa AB. Thêm AB, được AB, BC, CD. Từ AB nối BC trên B rồi CD trên C, hai lần giao đều xác định được phía mới.
*Hai luật A→B, A→C trong phủ tối thiểu tạo mảnh nào khi gom cùng trái?|ABC|BC|AB duy nhất|AC duy nhất|Giữ A và mọi đích của A trong cùng mảnh.
#Phân rã BCNF theo luật vi phạm
@04.3 · tr. 31–32 · Hướng dẫn tách tr. 6|Chọn X → Y / X chưa đủ khóa|Mảnh thứ nhất / XY|Mảnh thứ hai / Bỏ Y ngoài X|Lặp / Tính lại hình chiếu
Với một mảnh V còn vi phạm BCNF, chọn X→Y không tầm thường mà X không là siêu khóa của V. Tách thành $V_1=X\cup Y$ và $V_2=V-(Y-X)$. Giao là X, X xác định mảnh đầu, nên bước tách không mất. Cả hai mảnh nhỏ đi vì có đích mới và X chưa đủ sinh cả V.
Lặp trên từng mảnh bằng các phụ thuộc chiếu. Để kết luận cần ghi khóa và những luật còn lại của từng mảnh. Cách làm này có thể khiến một ràng buộc cần nhiều bảng mới kiểm được. Sau cùng, thử suy ra lại từng luật ban đầu từ hợp hình chiếu.
>R(CSZ), CS→Z, Z→C có khóa CS và SZ. Z⁺=ZC thiếu S, tách ZC và SZ. Z khóa ZC. Trên SZ không có PTH không tầm thường. Cả hai đạt BCNF nhưng hợp hình chiếu chỉ còn Z→C đáng kể, không kiểm được CS→Z tại từng mảnh.
!Hai mảnh đều đạt BCNF chưa đủ khẳng định bảo toàn phụ thuộc. Nếu cần kiểm luật tại chỗ, hãy cân nhắc tổng hợp 3NF.
?R(ABCDEFG), B→A, D→C, D→EB, DF→G. Tách theo B→A rồi theo D→CEB.
=Tách AB và BCDEFG. Trên mảnh lớn, D sinh C,E,B nhưng không sinh F, nên tách tiếp BCDE và DFG. Khóa từng mảnh lần lượt B, D, DF. Mỗi luật được giữ, các giao B và D đảm bảo nối không mất ở từng bước.
*Vì sao không được bỏ X khỏi cả mảnh thứ hai?|Cần X làm phần giao quyết định mảnh đầu|X luôn là khóa của V|Mọi thuộc tính phải có hai bản|Y không còn tồn tại|Giữ X là cơ sở chứng minh giao xác định XY.
*Với CS→Z và Z→C, sau khi tách ZC, SZ thì luật nào khó kiểm tại chỗ?|CS→Z|Z→C|Z→Z|SZ→S|Không mảnh nào lưu cả C,S,Z và các luật chiếu không suy ra CS→Z.
#Hoàn thiện hệ học vụ từ đầu đến cuối
@Tổng hợp · 02.2 tr. 32, 03.2 tr. 27–28, 04.3 tr. 19–34|Nghiệp vụ / Một lượt mỗi kỳ|Lược đồ / SV, MON, DK|Kiểm chuẩn / Tách phần lặp|Truy vấn / Đã đỗ mọi môn?
Trường quản lý sinh viên S tên T, môn M tên N và điểm tổng kết D của lần học kỳ K. Trong một kỳ, sinh viên chỉ học một lần mỗi môn, có thể thi lại kỳ sau. Giả sử điểm đã chốt, tên lưu hiện tại. Vẽ SV, MON, KỲ với sự kiện HỌC có thuộc tính D. Khi vẽ lại, thử hỏi K có thể bỏ được không.
Bảng gộp R(STMNKD) có S→T, M→N, SMK→D. S,M,K bắt buộc và SMK⁺ đủ nên chỉ một khóa. Hai phụ thuộc bộ phận làm R trượt 2NF. Tách SV(ST), MON(MN), DK(SMKD). Các vế trái S, M, SMK là khóa ở từng mảnh, đạt BCNF. Hai bước nối qua S và M đều không mất. Mọi luật đều ở nguyên một mảnh.
>SV có 1,2,3. MON có A,B. DK có (1,A,1,4), (1,A,2,8), (1,B,2,7), (2,A,2,9). Đỗ nếu từng được ít nhất 5. Cặp đạt là (1,A),(1,B),(2,A). Thiếu (2,B),(3,A),(3,B). Chỉ 1 đỗ mọi môn, dù từng trượt A.
!Nếu đề đổi thành “điểm lần gần nhất”, phải chọn lượt mới nhất từng cặp trước khi xét đạt. Lọc điểm đạt trước sẽ che mất một lần trượt gần đây.
?Thêm (1,A,3,3). So hai quy tắc đánh giá và giải thích vì sao khóa vẫn hợp lệ. Làm thế nào tìm lần cuối?
=Khác K nên không trùng khóa. Theo từng đỗ, 1 vẫn đạt đủ. Theo lần gần nhất, 1 trượt A nên không ai đủ. Gom theo (S,M) lấy MAX(K) với K có thứ tự thời gian rồi nối lại DK theo cả ba cột để lấy D trước khi lọc.
*Muốn biết ai chưa đỗ đủ, miền người ban đầu lấy ở đâu?|SV|Các lượt đạt|Các lượt trượt|Mọi mã môn|Người chưa có lượt nào cũng có thể thiếu môn.
*Đổi tên môn A cần sửa ở đâu trong lược đồ đã tách?|Một dòng MON|Mọi dòng DK|Từng dòng SV|Mọi dòng kỳ|Tên môn do mã môn xác định và chỉ lưu ở MON.
`);
retainLessons('csdl',[4, 8, 13, 19, 23, 24, 26, 34, 39, 37, 41, 44, 46]);
