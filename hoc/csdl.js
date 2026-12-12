register('csdl', String.raw`
##Từ nghiệp vụ đến mô hình|Slide 01, 02.1 và 02.2 · Bài tập mô hình ER và EER.pdf
#Ba mức trừu tượng và độc lập dữ liệu
Dữ liệu là các giá trị được ghi nhận, lược đồ mô tả cấu trúc và ràng buộc, còn thể hiện là trạng thái dữ liệu ở một thời điểm. Hệ quản trị CSDL tổ chức lưu trữ, truy vấn, kiểm soát truy cập, giao dịch và khôi phục để nhiều ứng dụng cùng sử dụng.
Mức ngoài là từng cách nhìn, mức quan niệm là mô hình logic chung, mức trong là cách tổ chức vật lý. Độc lập vật lý nghĩa là thay cách lưu mà không phải đổi lược đồ quan niệm. Độc lập logic cho phép đổi lược đồ quan niệm mà giữ được các khung nhìn cũ.
>Giảng viên xem bảng điểm lớp, sinh viên xem kết quả cá nhân. Cả hai lấy từ cùng quan hệ KETQUA. Tạo chỉ mục trên mã lớp là thay đổi vật lý. Tách thông tin giảng viên ra bảng riêng rồi ghép lại qua khung nhìn giữ tương thích là ví dụ độc lập logic.
!Thêm một sinh viên đổi thể hiện. Thêm một thuộc tính đổi lược đồ.
?Thiết kế hai cách nhìn cho hệ thống thư viện và giải thích lợi ích của việc dùng một kho dữ liệu chung.
=Bạn đọc xem nhan đề và số bản sẵn có. Thủ thư xem thêm người mượn, hạn trả và mã bản. Khi trả sách, cập nhật một giao dịch thay vì sửa hai tệp độc lập có nguy cơ lệch nhau.
*Đổi tổ chức tệp trong khi giữ cấu trúc bảng là ví dụ gì?|Độc lập vật lý|Độc lập logic|Thêm thực thể|Đổi khóa chính|Tổ chức tệp thuộc mức trong. Biên được bảo toàn là mức quan niệm.
#ER và lực lượng tham gia
Khoanh danh từ có định danh riêng làm thực thể, động từ nối thực thể làm liên kết. Phân biệt thuộc tính đơn, phức hợp, đa trị và suy diễn. Để tìm min–max, đứng tại một đối tượng rồi hỏi nó bắt buộc tham gia mấy lần và tối đa bao nhiêu lần. Làm lại cho phía kia.
>Một khoa có thể chưa có sinh viên, mỗi sinh viên thuộc đúng một khoa. Đầu Khoa tham gia (0,N), đầu SinhVien (1,1), tạo quan hệ 1:N. Ngày nhập khoa gắn với lần tham gia. Nếu cần lưu nhiều lần chuyển khoa, thêm thực thể LichSu có thời điểm bắt đầu.
!Ký hiệu chân quạ ghi số lượng ở đầu đối diện với đối tượng đang xét. Khi dùng min–max kiểu Chen, ghi số lần tham gia cạnh chính đối tượng. Luôn kèm một câu diễn giải.
?Một độc giả có thể mượn nhiều bản sách qua thời gian, cùng bản có thể được mượn lại. Đặt ngày trả ở đâu và chọn khóa nào?
=Tạo LuotMuon(MaLuot, MaDG, MaBan, NgayMuon, HanTra, NgayTra). MaLuot là khóa. Ngày trả thuộc một lượt cụ thể. Cặp MaDG,MaBan có thể lặp nên chưa đủ để làm khóa.
*Thuộc tính nào thường suy ra được từ ngày sinh và ngày xét?|Tuổi|Họ tên|Mã sinh viên|Địa chỉ|Tuổi thay đổi theo thời gian. Lưu ngày sinh và tính tuổi tại ngày cần xem tránh cập nhật hàng loạt.
#Thực thể yếu, chuyên biệt hóa và liên kết ba ngôi
Thực thể yếu được nhận diện bằng khóa của chủ sở hữu cùng khóa bộ phận của nó. Trong EER, lớp con kế thừa định danh và thuộc tính của lớp cha. Hai trục độc lập là đầy đủ hay bộ phận và rời nhau hay chồng lấp. Đầy đủ buộc mỗi thực thể cha thuộc ít nhất một lớp con, rời nhau cấm thuộc hai lớp con cùng lúc.
>Phòng 201 có thể xuất hiện ở nhiều tòa. Khóa là (MaToa, SoPhong). Với Nguoi, một người có thể vừa là học viên vừa là nhân viên và khách ngoài có thể không thuộc nhóm nào. Mô hình này chồng lấp và bộ phận.
!Liên kết “giảng viên dạy môn trong học kỳ” có ba vai. Chỉ giữ ba cặp riêng lẻ có thể suy ra một bộ ba chưa hề tồn tại.
?Nêu một tình huống cho mô hình vừa đầy đủ vừa rời nhau. Cách ánh xạ lớp con sang bảng?
=Giả sử mỗi tài liệu trong kho chỉ có đúng một định dạng, sách giấy hoặc sách điện tử. Tạo TaiLieu(Ma,Ten), Giay(Ma,Ke), So(Ma,DungLuong). Ma trong mỗi bảng con vừa là khóa chính vừa tham chiếu bảng cha. Quy tắc đúng một lớp cần kiểm tra thêm ngoài khóa ngoại.
*Chuyên biệt hóa đầy đủ và chồng lấp cho phép một thực thể cha thuộc bao nhiêu lớp con?|Ít nhất một, có thể nhiều|Đúng một|Có thể không có|Tối đa một, kể cả không có|Đầy đủ đặt cận dưới 1. Chồng lấp cho phép đồng thời nhiều lớp.
##Mô hình quan hệ và truy vấn|Slide 03.1 và 03.2 · Bài tập mô hình quan hệ.pdf
#Ánh xạ ER và ràng buộc toàn vẹn
Một quan hệ là tập các bộ cùng lược đồ, mỗi thuộc tính có miền. Bậc là số thuộc tính, lực lượng là số bộ. Siêu khóa phân biệt được các bộ. Khóa ứng viên là siêu khóa tối thiểu theo bao hàm. Chọn một làm khóa chính, bắt buộc duy nhất và không rỗng.
>Với Khoa 1:N SinhVien, đặt MaKhoa làm khóa ngoại phía SinhVien và bắt buộc có giá trị nếu mỗi sinh viên phải có khoa. Với SinhVien M:N Mon, tạo DangKy(MaSV,MaMon,Ky,Diem). Nếu mỗi kỳ chỉ đăng ký một lần, khóa là bộ ba đầu. Điện thoại đa trị tách thành SDT(MaSV,So).
!Với 1:1 có thể đặt khóa ngoại ở phía tham gia toàn bộ kèm UNIQUE. Riêng khóa ngoại không đảm bảo một–một. Khi xóa cha phải chọn từ chối, xóa lan hoặc đặt rỗng theo nghiệp vụ.
?Một sinh viên đăng ký môn M ở kỳ 1 rồi học lại kỳ 2. Điều gì sai nếu khóa chỉ là (MaSV,MaMon)?
=Lần thứ hai vi phạm duy nhất dù nghiệp vụ hợp lệ. Thêm kỳ vào khóa, hoặc dùng mã lần đăng ký và đặt ràng buộc duy nhất thích hợp. Nếu có nhiều lần trong kỳ cần phân biệt thêm số lần.
*Quan hệ có 6 cột và 80 hàng phân biệt có bậc mấy?|6|80|480|74|Bậc đếm thuộc tính, lực lượng đếm các bộ.
#Chọn, chiếu, hợp, trừ và đổi tên
Phép chọn $\sigma$ giữ các hàng thỏa điều kiện. Phép chiếu $\pi$ giữ cột cần thiết và loại bộ trùng trong đại số tập hợp. Hợp, giao, hiệu yêu cầu lược đồ tương thích, có thể đổi tên bằng ρ trước. Hiệu có hướng nên luôn xác định tập gốc.
>SV(Ma,Ten), DK(Ma,Mon,Diem). Muốn tìm mã chưa đăng ký bất cứ môn nào, lấy $\pi_{Ma}(SV)-\pi_{Ma}(DK)$. Muốn tìm mã chưa đăng ký A thì trừ $\pi_{Ma}(\sigma_{Mon='A'}(DK))$. Người đã học B vẫn có thể thuộc đáp án thứ hai.
!Chọn Mon khác A sẽ lấy cả người học cả A và B, đồng thời bỏ sót người chưa học gì. Đây là lỗi đổi “không tồn tại” thành “tồn tại một dòng khác”.
?SV = {1,2,3}, DK = {(1,A),(1,B),(2,B)}. Ai chưa học A, ai chưa học bất kỳ môn nào?
=Tập học A = {1}, các mã trong DK = {1,2}. Lấy hiệu với SV lần lượt được {2,3} và {3}.
*Chiếu cột Ma của {(1,A),(1,B),(2,A)} trong đại số quan hệ có mấy bộ?|2|3|1|6|Hai dòng đầu cùng chiếu ra (1). Tập kết quả chỉ còn (1),(2).
#Tích, kết nối và gom nhóm
Tích Descartes ghép mọi cặp bộ. Kết theta là chọn trên tích theo điều kiện. Kết tự nhiên so bằng tất cả thuộc tính cùng tên và giữ một bản mỗi cột chung. Kết ngoài trái giữ cả hàng trái không khớp, điền NULL cho phần thiếu.
>Để tìm tên sinh viên đạt điểm ≥ 8 ở môn A, lọc DK trước, kết nối SV qua Ma rồi chiếu Ten. Để đếm số lượt của từng người kể cả 0, nối trái SV với DK, nhóm theo mã rồi đếm cột DK.Mon có giá trị.
!Sau nối trái, đếm mọi dòng sẽ cho 1 ngay cả với người không đăng ký. Hai cột trùng tên nhưng khác nghĩa phải đổi tên trước khi nối tự nhiên.
?Trái có các bộ (1,An),(2,Ba), phải có (1,A),(1,B),(3,C). Đếm số bộ của tích, nối trong và nối ngoài trái theo mã.
=Tích có 2·3 = 6 bộ. Nối trong có hai bộ mang mã 1. Nối ngoài trái thêm (2,Ba,NULL) thành 3. Mã 3 không được giữ trong phép nối trái.
*Muốn tìm hai nhân viên cùng phòng bằng tự kết, bước nào giúp phân biệt hai vai?|Đổi tên hai bản quan hệ|Chỉ chiếu phòng|Lấy hiệu với chính nó|Bỏ cột mã|Hai bí danh cho phép so cùng phòng và thêm điều kiện mã thứ nhất nhỏ hơn mã thứ hai để tránh cặp đảo.
#Phép chia và lượng từ mọi
Với $R(X,Y)$ và $S(Y)$, thương gồm các x xuất hiện ở R sao cho với mọi y thuộc S đều có (x,y) trong R. Cách dựng là tạo mọi cặp phải có, tìm cặp còn thiếu, rồi bỏ các x thiếu ít nhất một cặp.
>$R\div S=\pi_X R-\pi_X((\pi_X R\times S)-R)$. Nếu R gồm (An,A),(An,B),(Bình,A) và S gồm A,B thì chỉ thiếu (Bình,B). Thương còn An.
!Nếu S rỗng, mọi ứng viên trong miền đang xét đều đạt. Khi đề hỏi toàn bộ sinh viên kể cả chưa đăng ký, miền ứng viên cần lấy từ SV thay vì DK.
?DK có (1,A),(1,B),(2,A),(3,B),(3,C). Tìm người học mọi môn trong {A,B} rồi trong {B}.
=Với {A,B}, mã 2 thiếu B và 3 thiếu A, còn 1. Với {B}, mã 1,3 thỏa. Học thêm môn C không loại mã 3.
*Cụm nào thường báo hiệu phép chia?|Học đủ tất cả môn bắt buộc|Học ít nhất một môn|Có điểm trên 8|Chưa đăng ký lần nào|Điều kiện áp lên mọi phần tử của một tập yêu cầu, có thể viết tương đương là không có môn bắt buộc nào bị thiếu.
##Phụ thuộc hàm và khóa|Slide 04.1, 04.2 · Bài tập thiết kế CSDL.pdf, câu 1–5
#Phụ thuộc hàm và các tiên đề Armstrong
$X\to Y$ nghĩa là mỗi cặp bộ trùng X phải trùng Y. Một cặp phản ví dụ đủ bác bỏ. Việc đúng trên một mẫu chưa chứng minh đó là ràng buộc nghiệp vụ. Ba luật cơ sở là phản xạ nếu Y nằm trong X, tăng trưởng thêm cùng Z vào hai vế và bắc cầu qua thuộc tính trung gian.
>Cho AB→E, AG→I, E→G, GI→H. Từ AB→E→G được AB→G. Vì AB cũng cho A nên suy ra AG, rồi I. Ghép G,I suy ra H. Cuối cùng AB→GH.
!Từ AB→C không được tùy ý bỏ B. Vế phải có thể tách từng thuộc tính. Phụ thuộc hàm chỉ đi một chiều.
?AB→C, B→D, CD→E, CE→GH. Chứng minh AB→G.
=Từ AB suy ra C và B. B cho D, có CD nên thêm E. Ghép CE suy ra GH rồi tách lấy G. Mỗi bước đều dựa vào một vế trái đã biết đủ.
*Cặp bộ nào bác bỏ A→B trên lược đồ (A,B,C)?|(1,2,3) và (1,4,3)|(1,2,3) và (2,4,3)|(1,2,3) và (1,2,4)|(1,2,3) và (2,2,4)|Chỉ cặp thứ nhất cùng A nhưng khác B.
#Bao đóng và liệt kê mọi khóa
Khởi tạo $X^+=X$. Quét các phụ thuộc U→V, khi U nằm trong tập hiện có thì thêm V. Lặp tới khi không đổi. Nếu đủ toàn bộ thuộc tính, X là siêu khóa. Thử bỏ lần lượt một thuộc tính để kiểm tra tối thiểu. Thuộc tính không xuất hiện ở bất kỳ vế phải nào bắt buộc thuộc mọi khóa.
>R(ABCD), F = {AB→C, D→B, C→ABD}. C một mình là khóa. Nếu không có C, phải có A và một cách lấy B. Có thể chọn B trực tiếp hoặc D. Vậy toàn bộ khóa là C, AB, AD. Loại mọi tập chứa một trong ba khóa như tập con thực sự.
!Khóa có thể khác số cột. Nếu chỉ tìm khóa ngắn nhất sẽ bỏ sót thuộc tính khóa và xác định sai dạng chuẩn.
?R(ABCDEG), F = {B→C, C→B, A→GD}. Tìm mọi khóa.
=A,E vắng ở vế phải nên bắt buộc. AE cho AEGD, thiếu B,C. Chỉ cần một trong B hoặc C. Hai khóa ABE và ACE đều tối thiểu.
*Cho A→B, B→C trên ABCD. Bao đóng A là gì?|ABC|ABCD|AB|A|Thêm B rồi C. Không có luật sinh D.
#Phủ tối thiểu và tương đương
Hai tập tương đương khi mỗi phụ thuộc của tập này suy ra được từ tập kia và ngược lại. Để lập phủ tối thiểu, tách vế phải thành đơn thuộc tính. Bỏ thuộc tính thừa ở trái nếu phần còn lại vẫn suy ra vế phải. Cuối cùng thử bỏ từng phụ thuộc và tính bao đóng bằng các luật còn lại.
>F = {A→BD, AD→C, C→B, AB→C}. Tách A→B, A→D. Vì A đã cho D nên trong AD→C bỏ được D, thu A→C. Khi ấy AB→C dư. A→B cũng dư do A→C→B. Còn A→D, A→C, C→B.
!Khi kiểm tra một phụ thuộc dư phải tạm bỏ chính nó. Kiểm lần lượt và cập nhật tập hiện hành để tránh xóa đồng thời hai luật thay thế nhau.
?F = {A→B, B→C} và G = {A→BC, B→C} có tương đương không?
=Có. F suy ra A→C bằng bắc cầu rồi hợp A→BC. G tách được A→B. B→C có sẵn ở cả hai phía.
*Với F = {A→B, B→C, A→C}, luật nào có thể bỏ và vẫn tương đương?|A→C|A→B|B→C|Bỏ cả ba|Bỏ A→C vẫn có đường A→B→C. Hai luật kia không có đường thay thế.
##Chuẩn hóa và phân rã|Slide 04.3, tr. 7–36 · Bài tập thiết kế CSDL.pdf, câu 6–7 · Hướng dẫn tách lược đồ
#Phân biệt 1NF, 2NF, 3NF và BCNF
1NF yêu cầu giá trị nguyên tử theo miền. Thuộc tính khóa là thuộc tính nằm trong ít nhất một khóa ứng viên. 2NF loại phụ thuộc của thuộc tính ngoài khóa vào một phần thực sự của một khóa. 3NF yêu cầu với mọi X→A không tầm thường, X là siêu khóa hoặc A là thuộc tính khóa. BCNF chỉ chấp nhận nhánh X là siêu khóa.
>R(ABC), AB→C, C→B. Khóa AB, AC nên mọi thuộc tính đều là thuộc tính khóa. C→B thỏa 3NF nhờ B là thuộc tính khóa nhưng vi phạm BCNF vì C⁺ = BC. Dạng cao nhất là 3NF.
!Kiểm tra tất cả khóa. Đừng chỉ nhìn khóa chính và cũng đừng thấy khóa ghép là tự động kết luận vi phạm 2NF.
?R(ABCDE), AB→CE, E→AB, C→D. Giả sử 1NF, tìm dạng chuẩn cao nhất.
=Khóa AB và E. C,D ngoài khóa. Không có tập con thực sự nào của AB hoặc E quyết định C,D. Đạt 2NF. C→D vi phạm 3NF vì C không là siêu khóa và D ngoài mọi khóa.
*R(ABC) ở 1NF có khóa duy nhất AB, A→C. Dạng cao nhất?|1NF|2NF|3NF|BCNF|C ngoài khóa phụ thuộc vào riêng A, một phần thực sự của AB.
#Nối không mất mát và bảo toàn phụ thuộc
Với hai bảng con, phép tách không mất mát theo phụ thuộc hàm khi giao của chúng xác định trọn ít nhất một bảng con. Bảo toàn phụ thuộc nghĩa là hợp các luật chiếu lên từng bảng đủ suy ra F ban đầu. Đây là hai tiêu chí độc lập.
>R(ABC), F = {AB→C, C→B}. Tách CB và AC. Giao C xác định CB nên nối không mất. Luật chiếu đáng kể chỉ có C→B. Tính AB⁺ với các luật chiếu không thu được C, nên không bảo toàn AB→C.
!Nhiều bảng thì dùng bảng thử chase. Mỗi cột j ghi aⱼ ở hàng có thuộc tính đó, còn lại là ký hiệu b riêng. Khi hai hàng trùng vế trái, đồng nhất từng cột vế phải, ưu tiên aⱼ. Lặp đến ổn định. Có hàng toàn a là không mất mát.
?R(ABCD), A→B, B→C, A→D, D→C. Tách AB, AC, BD có giữ thông tin không?
=AB và AC nối không mất trên A vì A→B. Còn ABC và BD giao B nhưng B⁺ = BC, không suy được D hay A. Ví dụ hai bộ (1,b,c,d₁),(2,b,c,d₂) hợp lệ, khi nối lại sinh thêm hai bộ chéo. Các luật chiếu A→B, A→C không suy ra A→D nên cũng không bảo toàn.
*Phân rã AB, BC với B→C thỏa điều gì chắc chắn?|Nối không mất mát|Cả hai luôn BCNF|B là khóa của AB|Không có khóa ngoại|Giao B xác định toàn bộ BC, đủ cho tiêu chuẩn nhị phân.
#Thực hành tổng hợp 3NF và tách BCNF
Tổng hợp 3NF từ phủ tối thiểu bằng cách gom luật cùng vế trái X thành bảng XY. Loại bảng nằm trọn trong bảng khác. Nếu chưa có bảng nào chứa một khóa của R, thêm một bảng khóa. Cách này bảo toàn phụ thuộc và nối không mất.
>R(ABCD), A→B, B→C. Phủ đã tối thiểu. Tạo AB, BC. D chưa có và AD là khóa nên thêm AD. Cả ba đạt BCNF trong ví dụ này. Ghép AB với AD qua A, rồi BC qua B đều không mất.
!Để tách BCNF theo luật vi phạm X→Y, lấy XY và $R-(Y-X)$. Xác định lại khóa và phụ thuộc chiếu trên từng mảnh rồi lặp. Đánh đổi có thể là mất bảo toàn phụ thuộc.
?Tách R(ABCDE) của bài dạng chuẩn theo C→D. Kiểm tra từng mảnh.
=Được CD và ABCE. C khóa CD. Trên ABCE, AB→CE và E→AB làm AB và E thành khóa, không còn luật vi phạm BCNF. Giao C xác định CD và mọi luật gốc kiểm được tại một mảnh.
*Vì sao cần thêm bảng chứa khóa khi tổng hợp 3NF nếu chưa có?|Bảo đảm nối không mất|Xóa tất cả khóa ngoại|Buộc chỉ có một khóa|Để tạo bảng có nhiều dòng nhất|Các bảng sinh từ luật có thể thiếu thuộc tính hoặc thiếu liên kết định danh toàn bộ bộ gốc.
`);
