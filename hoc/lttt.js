register('lttt', String.raw`
##1 · Nhập môn truyền tin|AT18 Chương 1, tr. 1–43 · AT16 C1 · Bài mở đầu
#Thông tin, tin và tín hiệu
@1.1–1.2.1 · tr. 8–15|Hiện tượng / nhiệt độ|Thông tin / vượt ngưỡng|Tin / ký tự H|Tín hiệu / xung điện
Một cảm biến của nhà kính báo nhiệt độ vượt 30 °C. Trước khi nhận báo cáo, Lan còn phân vân giữa hai khả năng. Sau khi đọc chữ H, Lan biết nên mở cửa thông gió. Điều Lan mới biết là thông tin. Tin là hình thức biểu diễn cụ thể theo một quy ước, ở đây là chữ H. Tín hiệu là đại lượng vật lý biến đổi mang biểu diễn ấy đến nơi nhận.
Nếu màn hình hiển thị H còn còi phát một tiếng dài, hai tín hiệu khác nhau có thể cùng chuyển một nội dung. Ngược lại, cùng một tiếng dài chỉ có nghĩa khi hai bên thống nhất quy ước. Phải xác định tập tin có thể phát trước khi hỏi mỗi tin mang bao nhiêu thông tin.
Hartley nghiên cứu cách đếm khả năng lựa chọn. Với M khả năng đồng xác suất, số bit thông tin là $\log_2 M$. Shannon mở rộng cách đo cho các xác suất khác nhau và mô tả giới hạn nén, truyền qua nhiễu. Môn này tập trung vào mô hình thống kê và vật lý của quá trình truyền. Mức quan trọng đối với người nhận còn tùy ngữ cảnh.
>Một báo cáo có bốn mức nhiệt đồng khả năng. Có thể gán 00, 01, 10, 11. Hỏi hai câu có hoặc không, mỗi câu loại một nửa khả năng, ta xác định được mức nhiệt. Đổi hai mức điện áp thành hai màu đèn vẫn giữ bảng bit.
!Một bản tin viết dài có thể rất dễ đoán. Số ký tự lưu trữ, lượng tin thống kê và giá trị sử dụng cần được đánh giá riêng.
?Có 8 ô trồng cây, đúng một ô cần tưới và mỗi ô đồng khả năng. Cần tối thiểu bao nhiêu câu hỏi nhị phân trong trường hợp xấu nhất? Nếu biết sẵn ô cần tưới thì sao?
=Hai câu phân biệt được tối đa 4 trường hợp. Ba câu đủ vì 2³ = 8. Chia đôi tập ô sau mỗi lần hỏi. Khi đã chắc chắn, bất định còn lại bằng 0 dù thiết bị vẫn phát một khung báo cáo.
*Trong ví dụ cảm biến, đại lượng nào là tín hiệu trên dây?|Điện áp biến đổi theo thời gian|Ý nghĩa vượt ngưỡng|Tên nhóm cây|Danh sách quy tắc|Điện áp là đại lượng vật lý có thể quan sát tại đầu thu.
*Có 32 khả năng đồng xác suất. Xác định được một khả năng cho bao nhiêu bit thông tin?|5|32|4|16|Vì 2⁵ = 32, năm lần chia đôi đủ phân biệt các khả năng.
#Nguồn, máy phát, đường truyền và nơi nhận
@1.2.2 · tr. 16–23|Nguồn / sinh tin|Máy phát / tạo sóng|Đường truyền / biến dạng và nhiễu|Máy thu / ước lượng|Đích / sử dụng
Nguồn sinh ra chuỗi tin theo một quy luật. Cảm biến có thể cho điện áp liên tục hoặc chỉ báo một trong bốn mức. Máy phát chuyển biểu diễn của nguồn thành dạng thích hợp cho đường truyền. Dây dẫn, sợi quang và môi trường vô tuyến có cơ chế lan truyền khác nhau.
Máy thu quan sát tín hiệu đã bị thay đổi, ước lượng tin ban đầu rồi giao cho nơi nhận để lưu, xử lý hoặc hiển thị. Việc phát hiện đúng một ký hiệu và việc ứng dụng hiểu đúng nội dung là hai lần kiểm tra độc lập.
Kênh được xác định bởi hai đầu mút ta chọn khảo sát. Kênh dạng sóng có thể nhận x(t) và trả y(t). Nếu đặt hai mốc trước điều chế và sau quyết định ký hiệu, cả hệ tương đương một kênh rời rạc với xác suất chuyển. Phải vẽ mốc đo trước khi lập ma trận kênh.
>Quy ước bit 0 phát −1 V và bit 1 phát +1 V. Máy thu quyết định 1 khi y ≥ 0. Với y = 0,4x + n, phát +1 và n = −0,6 cho y = −0,2 V. Sai xuất hiện tại bước quyết định. Nếu chỉ suy hao mà không nhiễu, +0,4 vẫn dương.
!Nhiễu là tác động không mong muốn đối với phép thu đang xét. Tín hiệu của người dùng khác có thể là nhiễu ở đầu thu của Lan.
?Máy phát −1 V, hệ số đường truyền 0,5 và nhiễu cộng +0,3 V. Máy thu quyết định gì? Nhiễu nhỏ nhất khiến nó chuyển sang 1 là bao nhiêu?
=y = −0,5 + 0,3 = −0,2 nên quyết định 0. Điều kiện −0,5 + n ≥ 0 cho n ≥ 0,5 V. Kết quả ở đúng ngưỡng phụ thuộc quy tắc xử lý trường hợp bằng nhau.
*Muốn lập xác suất thu nhầm ký hiệu, nên chọn hai đầu mút nào?|Ký hiệu phát và ký hiệu đã quyết định|Hai đầu nguồn cấp điện|Chỉ điện áp ở anten|Hai lần hiển thị cùng dữ liệu|Một hàng xác suất mô tả các kết quả quyết định khi giữ nguyên ký hiệu đầu vào.
*Suy hao dương đơn thuần làm gì với dấu của mẫu khác 0?|Giữ nguyên dấu|Luôn đảo dấu|Luôn tạo bit lỗi|Tự thêm bit kiểm tra|Nhân với số dương giữ dấu nhưng có thể làm mẫu gần ngưỡng hơn.
#Chuỗi xử lý của hệ thống truyền tin số
@1.3.1–2 · tr. 24–30|Nguồn / bỏ dư thống kê|Mã kênh / thêm bit kiểm tra|Điều chế / chọn sóng|Thu / làm ngược
Từ tín hiệu tương tự sang dãy bit có ba quyết định. Lấy mẫu chọn các thời điểm. Lượng tử hóa thay mỗi giá trị bằng một mức đại diện. Gán mã đặt nhãn bit cho từng mức. Sau lấy mẫu, biên độ vẫn có thể liên tục. Sai số làm tròn phát sinh khi lượng tử hóa.
Mã nguồn tận dụng sự lặp lại hoặc xác suất lệch để giảm số bit bình quân. Mã mật bảo vệ nội dung theo quy ước có khóa. Mã kênh thêm những ràng buộc có thể kiểm tra sau khi nhận. Vì đặt ở các tầng khác nhau, nén rồi thêm bit kiểm tra là một thiết kế hợp lý. Phía thu cần giải mã kênh trước khi diễn giải dữ liệu nén.
Nguồn chọn một bản tin trong tập khả năng. Mã hóa nguồn biểu diễn gọn, mã hóa kênh thêm cấu trúc dư để chống sai, điều chế ánh xạ ký hiệu lên dạng sóng. Sau kênh truyền và nhiễu, máy thu quyết định ký hiệu rồi giải mã theo thứ tự ngược. Tín hiệu là vật mang tin, một bản tin có thể truyền bằng nhiều dạng sóng.
>Gửi văn bản 8000 bit, nén còn 4000 bit rồi dùng mã kênh tốc độ 1/2. Có 8000 bit đưa đến bộ điều chế. Với 4 trạng thái mang 2 bit mỗi ký hiệu, cần 4000 ký hiệu. Ở 1000 baud, thời gian lý tưởng 4 giây.
!Bit/s đo tốc độ bit, baud đo ký hiệu mỗi giây. Không đồng nhất tính trung thực, tốc độ và bảo mật. Dự phòng có chủ đích làm tăng số bit truyền.
?Nguồn 6 kbit/s, mã kênh 3/4, điều chế 16 trạng thái. Bỏ qua đồng bộ, cần tốc độ ký hiệu bao nhiêu?
=Mỗi 3 bit thông tin thành 4 bit mã nên cần 8 kbit/s. Mỗi ký hiệu chở log₂16 = 4 bit mã, do đó cần 2000 baud.
*Khối nào chủ động thêm dư để phát hiện lỗi?|Mã hóa kênh|Nén nguồn|Bộ hiển thị|Lấy mẫu|Mã kênh giới hạn các chuỗi hợp lệ để có thể nhận ra chuỗi sai.
*Bước nào làm cho biên độ chỉ còn một tập hữu hạn mức?|Lượng tử hóa|Lấy mẫu theo thời gian|Ghép kênh|Đồng bộ khung|Chọn các thời điểm chưa giới hạn giá trị biên độ tại những thời điểm đó.
#Điều chế, ghép kênh và đồng bộ
@1.3.2 · tr. 30–33|Bit / chia nhóm|Ký hiệu / chọn trạng thái|Tài nguyên / chia thời gian hoặc tần số|Đồng bộ / xác định ranh giới
Bộ điều chế ánh xạ từng ký hiệu sang một dạng sóng. Có thể đổi biên độ, tần số hoặc pha của sóng mang. Nếu mỗi ký hiệu chọn một trong M = 2ᵏ trạng thái theo ánh xạ cố định, mỗi lần chọn chuyển k bit mã. Tăng M ở công suất cố định thường làm nhiều điểm tín hiệu nằm gần nhau hơn, khó phân biệt khi có nhiễu.
Ghép kênh chia tài nguyên chung cho nhiều luồng. TDM xen các khe thời gian, FDM đặt luồng ở các dải tần khác nhau. Đa truy nhập giải quyết việc nhiều đầu cuối cùng dùng môi trường. Chẳng hạn nhiều cảm biến độc lập phải thống nhất lịch phát để không chiếm cùng khe.
Trải phổ dùng một chuỗi biến đổi nhanh hơn dữ liệu để phân bố năng lượng trên dải rộng. Máy thu cần đúng chuỗi và đúng thời điểm để gom lại thành phần mong muốn. Đồng bộ còn gồm khôi phục nhịp ký hiệu, pha hoặc tần số sóng mang và ranh giới khung.
>Bốn cảm biến, mỗi cảm biến gửi 8 bit trong một khung 10 ms. Thêm 8 bit đồng bộ chung thành 40 bit/khung. Có 100 khung/s nên đường truyền mang 4.000 bit/s, trong đó 3.200 bit/s là dữ liệu. Với QPSK có bốn trạng thái, tốc độ là 2.000 baud.
!Tốc độ ký hiệu và bề rộng phổ có liên hệ qua dạng xung và bộ lọc. Đơn vị baud không tự cho biết chính xác số Hz cần dùng.
?Một dãy 001011 ghép hai bit mỗi ký hiệu. Nếu máy thu bắt đầu trễ một bit, cách tách thay đổi thế nào? Sai lệch đó có cần nhiễu biên độ không?
=Tách đúng được 00, 10, 11. Bắt đầu từ bit thứ hai được 01, 01 và thừa một bit 1. Lệch khung đã đủ làm thay đổi cách hiểu dãy bit.
*Có 8 trạng thái phân biệt, mỗi ký hiệu cố định mang bao nhiêu bit?|3|4|8|64|Cần ba bit để đánh số tám trạng thái.
*Ba luồng luân phiên chiếm từng khe trên cùng đường truyền là ví dụ nào?|TDM|FDM|Mã Hamming|Lượng tử hóa|Tài nguyên được chia theo thời gian.
#Đo chất lượng bằng tốc độ, độ tin cậy và chi phí
@1.4 · tr. 34–36|Tổng số bit / đếm đầu vào|Bit hữu ích / trừ phần phụ|Sai bit / so bản gốc|Chi phí / công suất và băng
Tính hữu hiệu gắn với tốc độ truyền tin có ích. Độ tin cậy mô tả mức độ khớp giữa tin phát và tin thu. Với dữ liệu số, tỉ lệ lỗi bit đo được là số bit sai chia số bit đã đối chiếu. Với dạng sóng có thể xét sai số bình phương trung bình sau khi căn chỉnh độ trễ.
Tính kinh tế liên quan đến băng tần, công suất, thời gian và chi phí thiết bị. Chỉ tiêu an toàn trong bài mở đầu liên quan đến việc giữ kín nội dung đối với người không có quyền nhận. Một bản tin nhận rất chính xác vẫn cần được xem xét riêng về tính bí mật.
Với các lỗi bit độc lập cùng xác suất p, khung dài n bit không có lỗi với xác suất $(1-p)^n$. Biến cố có ít nhất một lỗi là phần bù. Khi lỗi xuất hiện thành cụm, cần thông tin về sự phụ thuộc giữa các bit.
>Đối chiếu một triệu bit thấy 20 bit sai. BER thực nghiệm là 0,00002. Nếu dùng giá trị đó làm p và giả thiết độc lập, khung 1.000 bit có xác suất chứa lỗi khoảng 1 − 0,99998¹⁰⁰⁰ ≈ 1,98%. Một bit hiếm sai vẫn có thể làm hỏng cả khung dài.
!BER đo trước và sau bộ giải mã có thể rất khác. Khi so hai hệ thống cần ghi rõ cùng vị trí đo, điều kiện kênh và độ dài phép đo.
?Mỗi giây gửi 100 khung, mỗi khung 1.000 bit có 800 bit dữ liệu. Bỏ 5 khung lỗi, không phát lại. Tốc độ đường truyền và tốc độ dữ liệu được chấp nhận là bao nhiêu?
=Đường truyền mang 100.000 bit/s. Có 95 × 800 = 76.000 bit/s dữ liệu được chấp nhận. Hiệu suất theo cách đếm này là 76%.
*Quan sát 12 lỗi trong 60.000 bit. BER thực nghiệm là bao nhiêu?|0,0002|0,002|0,02|0,2|Lấy 12 chia 60.000 rồi mới đổi sang phần trăm nếu đề yêu cầu.
*Đánh giá khả năng giữ kín nội dung thuộc chỉ tiêu nào của bài mở đầu?|An toàn|Độ rộng phổ|Tốc độ baud|Độ phân giải biên độ|Độ tin cậy của phép thu và tính bí mật là hai yêu cầu riêng.
#Từ sóng ngắn đến thiết bị đầu cuối số
@1.5 · tr. 37–43|Nhu cầu / khoảng cách|Môi trường / đường lan truyền|Thiết bị / xử lý|Kiểm tra / chất lượng nhận
Với sóng điện từ trong không gian tự do, bước sóng bằng vận tốc ánh sáng chia tần số. Tần số cao hơn ứng với bước sóng ngắn hơn. Cơ chế lan truyền, kích thước anten và mức ảnh hưởng của vật cản có thể thay đổi theo dải tần.
Trong các ví dụ ở slide, sóng ngắn có thể liên lạc xa nhờ đường truyền qua tầng điện ly và phụ thuộc điều kiện theo thời gian. Sóng cực ngắn thường được xét trên đường truyền trực tiếp. Tuyến vi ba mặt đất thường dùng anten định hướng và quan tâm đến khoảng nhìn thông thoáng. Không thể suy chất lượng chỉ từ tần số.
Thiết bị đầu cuối có xu hướng tích hợp nhiều chức năng, xử lý số và trao đổi nhiều loại dữ liệu. Với thoại trực tiếp cần chú ý độ trễ. Với tệp dữ liệu cần khôi phục chính xác từng bit. Cùng một hạ tầng có thể ưu tiên các chỉ tiêu khác nhau theo ứng dụng.
>Lấy c ≈ 3 × 10⁸ m/s. Ở 10 MHz, bước sóng khoảng 30 m. Ở 3 GHz, bước sóng khoảng 0,1 m. Tần số tăng 300 lần làm bước sóng giảm 300 lần. Hai con số chưa đủ để tính tốc độ bit.
!Tần số sóng mang cho biết vị trí phổ. Băng thông cho biết độ rộng phần phổ sử dụng. Hai đại lượng cùng đo bằng Hz.
?Một tín hiệu chiếm từ 99,9 đến 100,1 MHz, đối xứng quanh tần số trung tâm. Tìm tần số trung tâm, băng thông và bước sóng gần đúng tại tâm.
=Trung bình hai mép là 100 MHz. Hiệu hai mép là 0,2 MHz hay 200 kHz. Tại tâm, bước sóng gần 3 m. Chỉ biết ba đại lượng này chưa xác định mức nhiễu.
*Dải từ 2,40 đến 2,42 GHz rộng bao nhiêu?|20 MHz|2,41 GHz|2 MHz|200 kHz|Lấy hiệu bằng 0,02 GHz và đổi đơn vị.
*Khi tần số tăng gấp đôi trong cùng môi trường không tán sắc, bước sóng thay đổi ra sao?|Giảm một nửa|Tăng gấp đôi|Giữ nguyên|Tăng bốn lần|Tích của tần số và bước sóng bằng vận tốc truyền.
##2 · Cơ sở lý thuyết thông tin|AT18 Chương 2, tr. 1–99 · AT16 C2 · Bộ câu hỏi lý thuyết và Đề 4
#Vì sao lượng tin lại dùng logarit?
@2.1.1–4 · tr. 4–11, 91–93|Trước khi biết / xác suất p|Quan sát / biến cố xảy ra|Lượng tin / −log₂ p
Tin trời nóng vào một ngày hè thường ít gây bất ngờ hơn cùng tin đó giữa một đợt lạnh. Độ bất ngờ gắn với xác suất người nhận gán cho sự kiện trước khi biết kết quả. Nếu đã biết chắc thì nhận thêm 0 bit. Sự kiện càng hiếm, lượng tin riêng càng lớn.
Muốn lượng tin của hai sự kiện độc lập cộng được, cần hàm liên tục thỏa $J(pq)=J(p)+J(q)$. Logarit biến phép nhân thành phép cộng. Chọn dấu âm để J giảm theo p và lấy J(1/2) = 1 bit cho $J(p)=-\log_2 p$. Dùng log tự nhiên cho nat, log cơ số 10 cho hartley. Một nat bằng $1/\ln 2$ bit.
Nếu hai biến cố phụ thuộc, lấy xác suất có điều kiện cho bước sau. $P(A,B)=P(A)P(B\mid A)$ nên bất ngờ của cặp bằng bất ngờ của A cộng bất ngờ của B sau khi đã biết A. Phím log của máy tính cho phép tính log₂ p bằng log p chia log 2.
>Biết xác suất một cảm biến báo nóng là 1/4 và trong các lần báo nóng có 1/8 lần kèm báo ẩm. Xác suất cả hai là 1/32. Lần lượt biết nóng rồi biết ẩm cho 2 + 3 = 5 bit, đúng bằng −log₂(1/32).
!Sự kiện xác suất 0 không xảy ra trong mô hình rời rạc. Lượng tin riêng tiến tới vô hạn khi p tiến về 0, nhưng đóng góp trung bình −p log₂p tiến về 0.
?Một cảm biến có xác suất hỏng 0,02. Tin báo hỏng hay tin báo tốt chứa nhiều thông tin riêng hơn? Tính cả hai.
=Hỏng cho −log₂0,02 ≈ 5,644 bit. Tốt cho −log₂0,98 ≈ 0,029 bit. Phải nhân từng kết quả với xác suất tương ứng nếu đề yêu cầu lượng tin trung bình.
*Hai biến cố độc lập có xác suất 1/2 và 1/8. Quan sát đồng thời cả hai cho bao nhiêu bit?|4|3|2|16|Xác suất đồng thời là 1/16. Lượng tin là 1 + 3 bit.
*Lượng tin của một tin chắc chắn bằng gì?|0 bit|1 bit|Vô hạn|Tùy độ dài văn bản|Logarit của 1 bằng 0 ở mọi cơ số hợp lệ.
#Entropy và độ dư của nguồn
@2.2.1–4 · tr. 14–21, 49–51|Mỗi tin / xác suất xuất hiện|Tin riêng / độ bất ngờ|Trung bình / nhân rồi cộng|So sánh / với nguồn đều
Đếm 100 báo cáo có 50 lần A, 25 lần B và 25 lần C. Nếu xem tần suất này là phân phối, mỗi lần A cho 1 bit và mỗi lần B, C cho 2 bit. Tổng lượng tin riêng của 100 lần là 150 bit. Chia cho 100 cho 1,5 bit/ký hiệu. Đó là lý do phải tính trung bình có trọng số.
Nguồn nhị phân có entropy $h_2(p)=-p\log_2p-(1-p)\log_2(1-p)$. Đổi tên hai tin không đổi entropy nên đồ thị đối xứng qua p = 1/2. Hai đầu tương ứng nguồn chắc chắn. Ở giữa không có kết quả nào được ưu tiên, mỗi câu trả lời làm rõ trọn một bit.
Ký hiệu xác suất p có lượng tin $-\log_2p$ bit. Entropy là kỳ vọng $H=-\sum p_i\log_2p_i$. Giá trị lớn nhất của nguồn m ký hiệu là log₂m khi đồng xác suất. Độ dư tương đối $1-H/\log_2m$ với m > 1 cho biết phần bất định còn thiếu so với cực đại.
>Phân phối (1/2,1/4,1/8,1/8) cho H = 0,5·1 + 0,25·2 + 2·0,125·3 = 1,75 bit/ký hiệu. H cực đại 2 nên dư 12,5%. Nếu nguồn không nhớ phát đều 400 ký hiệu/s, tốc độ tin là 700 bit/s.
!Với thời gian phát khác nhau dùng thời lượng trung bình $\bar t=\sum p_i t_i$. Với nguồn có nhớ, entropy một ký hiệu có thể lớn hơn tốc độ entropy tính trên mỗi ký hiệu.
?Hai ký hiệu đồng khả năng, kéo dài 1 ms và 3 ms. Tính tốc độ tin nếu các lần phát độc lập.
=H = 1 bit/ký hiệu. Thời lượng kỳ vọng là 2 ms, do đó tốc độ bằng 1/0,002 = 500 bit/s.
*Lượng tin của riêng ký hiệu p = 1/16 bằng bao nhiêu?|4 bit|16 bit|0,25 bit|1 bit|−log₂(1/16) = 4. Giá trị 0,25 chỉ là đóng góp vào entropy trung bình.
*Trong tổng entropy, một tin có xác suất 1/8 đóng góp bao nhiêu bit?|0,375|3|0,125|8|Tin riêng bằng 3, nhưng trọng số của tin chỉ là 1/8.
#Nguồn có nhớ, độ dài khối và tốc độ phát tin
@2.2 và 2.3.4 · tr. 15–18, 38–39 · 2.5.1 tr. 45–51|Một tin / H₁|Hai tin / H chung|Quá khứ / giảm bất định|Thời gian / bit mỗi giây
Nguồn không nhớ chọn tin tiếp theo độc lập với quá khứ. Với chuỗi độc lập cùng phân phối, xác suất chuỗi là tích các xác suất và entropy khối n tin bằng nH₁. Với nguồn có nhớ, biết tin vừa phát có thể làm thay đổi dự đoán tin sau.
Quy tắc chuỗi cho $H(X_1,\ldots,X_n)=\sum_i H(X_i\mid X_1,\ldots,X_{i-1})$. Chia entropy cả khối cho n để đo bình quân mỗi ký hiệu. Giới hạn khi n lớn, nếu tồn tại, là tốc độ entropy theo ký hiệu. Với nguồn Markov bậc một dừng, chỉ cần biết trạng thái liền trước để tính giới hạn này.
Tốc độ phát ký hiệu $V_n=1/\bar T$ với $\bar T=\sum_i p_i T_i$. Tốc độ thông tin là Vₙ nhân lượng tin bình quân mỗi ký hiệu đã xét sự phụ thuộc. Độ dư do lệch xác suất và khả năng dự đoán từ quá khứ là hai nguồn tiết kiệm khi nén.
>Bắt đầu bằng một bit công bằng rồi luôn đảo bit trước đó. Nhìn riêng bất kỳ thời điểm nào cũng có hai giá trị đồng xác suất. Nhưng 100 bit chỉ có hai chuỗi 0101… và 1010…. Entropy cả khối là 1 bit, trung bình 0,01 bit/ký hiệu.
!H₁, entropy chung của hai tin và một nửa entropy chung có đơn vị quy chiếu khác nhau. Hãy kiểm tra xem đề đang hỏi cả khối, mỗi tin hay mỗi giây.
?Một nguồn nhị phân dừng có xác suất lặp lại bit trước là 0,9 ở cả hai trạng thái, chỉ phụ thuộc bit liền trước. Mỗi giây phát 1.000 ký hiệu. Tìm tốc độ tin dài hạn.
=Mỗi hàng chuyển có entropy h₂(0,1) ≈ 0,469. Trung bình hai hàng vẫn bằng 0,469 bit/ký hiệu nên tốc độ gần 469 bit/s. Tốc độ phát ký hiệu vẫn là 1.000 mỗi giây.
*Với ba tin độc lập cùng entropy 1,5 bit, H của cả bộ ba là bao nhiêu?|4,5 bit|1,5 bit|0,5 bit|3 bit|Các entropy cộng được với các biến độc lập.
*Hai tin đồng khả năng dài 1 và 5 ms. Tốc độ phát ký hiệu xấp xỉ bao nhiêu?|333,33 mỗi giây|600 mỗi giây|1.000 mỗi giây|200 mỗi giây|Thời gian trung bình là 3 ms. Lấy nghịch đảo thời gian trung bình.
#Từ bảng xác suất chuyển đến công thức Bayes
@2.2.5–2.3.1 · tr. 22–34 · 2.5.2 tr. 52–55|Đầu vào / p(x)|Chuyển / W(y theo x)|Ô chung / p(x,y)|Đầu ra / cộng cột|Đảo chiều / chia cột
Hãy tưởng tượng 1.000 lần truyền trong cùng điều kiện. Nếu phát 0 khoảng 600 lần, xác suất thu nhầm ở hàng đó là 10% thì có khoảng 60 lần phát 0 nhưng thu 1. Khi người nhận chỉ nhìn thấy 1, mẫu số phải là tất cả lần thu 1, gồm cả những lần phát 1 đúng.
Quy ước hàng i là tin phát $x_i$, cột j là tin thu $y_j$. Ma trận chuyển $W_{ij}=P(y_j\mid x_i)$ có mỗi hàng tổng 1. Nhân từng hàng với xác suất phát được bảng đồng thời. Cộng theo cột cho xác suất thu. Muốn đảo điều kiện, chia ô chung cho tổng cột khác 0.
>Phát 0 với 0,6, phát 1 với 0,4. Hai hàng kênh là (0,9, 0,1) và (0,2, 0,8). Bảng chung gồm (0,54, 0,06) và (0,08, 0,32). Nhận 1 có xác suất 0,38. Khi nhận 1, xác suất đã phát 0 là 0,06/0,38 ≈ 0,158.
!Kiểm tra hướng của điều kiện trước khi nhân. Nếu đề đặt đầu vào theo cột, phải chuẩn hóa theo cột tương ứng.
?Với kênh trên, xác suất sai bit và xác suất đã phát 1 khi nhận 0 là bao nhiêu?
=Sai khi 0 thành 1 hoặc 1 thành 0, nên P sai = 0,06 + 0,08 = 0,14. Xác suất hậu nghiệm cần tìm là 0,08/(0,54 + 0,08) ≈ 0,129.
*Biết xác suất phát 0 là 0,8 và P(thu 1 khi phát 0) = 0,1. Xác suất đồng thời này là gì?|0,08|0,125|0,9|0,7|Nhân xác suất đầu vào với xác suất chuyển tương ứng.
*Trong bảng xác suất đồng thời, tổng của toàn bộ các ô bằng bao nhiêu?|1|Số hàng|Số cột|Tổng xác suất sai|Các cặp đầu vào và đầu ra tạo thành những trường hợp loại trừ nhau và bao hết mọi khả năng.
#Entropy chung và entropy có điều kiện
@2.2.5–2.3.4 · tr. 22–39|Bảng chung / bốn ô|Quan sát y / một cột|Hậu nghiệm / chuẩn hóa|Trung bình / theo p(y)
Đo bất định của cả cặp bằng cách coi từng ô có xác suất p(x,y) là một biến cố riêng. Phân tích p(x,y) thành p(y)p(x theo y) rồi lấy logarit và trung bình cho $H(X,Y)=H(Y)+H(X\mid Y)$. Đảo thứ tự cũng được $H(X,Y)=H(X)+H(Y\mid X)$.
Một cột đã chuẩn hóa mô tả X khi biết một kết quả cụ thể y. Tính entropy của cột đó cho $H(X\mid Y=y)$. Để biết sau một lần thu bất kỳ còn bao nhiêu bất định, phải lấy $\sum_y p(y)H(X\mid Y=y)$. Bỏ qua cột có xác suất 0 vì không thể điều kiện hóa theo nó.
Với ma trận chuyển đã cho theo hàng, tạp tin $H(Y\mid X)$ tính nhanh bằng trung bình entropy từng hàng với trọng số p(x). Tổn hao $H(X\mid Y)$ dùng các cột hậu nghiệm hoặc lấy entropy chung trừ H(Y). Hai phép tính trùng nhau là một kiểm tra độc lập.
>Cho bảng chung có hàng đầu (0,5 và 0,25), hàng sau (0 và 0,25). Cột 0 xác định chắc X = 0. Cột 1 chia đều hai giá trị. Hai cột cùng tổng 0,5 nên H(X theo Y) = 0,5 × 0 + 0,5 × 1 = 0,5 bit. H(Y) = 1 và H(X,Y) = 1,5 bit.
!Biết một kết quả y hiếm có thể làm ta phân vân hơn trước. Bất đẳng thức không tăng bất định khi thêm điều kiện áp dụng cho giá trị trung bình.
?Ở bảng trên, tính H(X), H(Y theo X) và xác suất đã phát 1 khi thu 1.
=H(X) = h₂(0,25) ≈ 0,8113. H(Y theo X) = 1,5 − 0,8113 = 0,6887 bit. P(X=1 khi Y=1) = 0,25/0,5 = 0,5.
*H(X,Y)=2,5 và H(Y)=1,2. H(X theo Y) bằng bao nhiêu?|1,3|3,7|2,5|1,2|Theo quy tắc chuỗi lấy entropy chung trừ entropy của biến đã biết.
*Khi thu y luôn suy ra đúng x, tổn hao trung bình là bao nhiêu?|0|H(Y) trong mọi trường hợp|1|H(X) trong mọi trường hợp|Từng cột có xác suất dương chỉ còn một đầu vào khả dĩ.
#Tin tương hỗ của một cặp và của cả kênh
@2.1.5 · tr. 12–13 · 2.4 tr. 40–44|Trước thu / p(x)|Sau thu / p(x theo y)|Tỉ số / cập nhật|Trung bình / I(X và Y)
Nếu thấy y khiến một giả thuyết x có xác suất tăng gấp bốn thì y mang 2 bit ủng hộ x. Với một cặp có xác suất dương, $i(x,y)=\log_2\frac{p(x\mid y)}{p(x)}=\log_2\frac{p(y\mid x)}{p(y)}$. Tỉ số nhỏ hơn 1 cho giá trị âm, nghĩa là quan sát làm giả thuyết ấy kém khả dĩ hơn.
Lượng tin tương hỗ trung bình là tổng i(x,y) nhân xác suất ô tương ứng. Viết lại bằng logarit của xác suất chung chia tích hai xác suất biên sẽ thấy tính đối xứng giữa đầu phát và đầu thu. Trung bình luôn không âm, bằng 0 đúng khi hai biến độc lập.
Gọi X là nguồn phát và Y là nguồn thu. $H(X\mid Y)$ đo phần chưa biết về đầu vào sau khi thu. $H(Y\mid X)$ đo ngẫu nhiên đầu ra khi biết đầu vào. Từ quy tắc dây chuyền có $I(X;Y)=H(X)-H(X\mid Y)=H(Y)-H(Y\mid X)$.
>Kênh nhị phân lật mọi bit một cách chắc chắn. Nếu đầu vào đều, đầu ra vẫn đều. Biết đầu ra suy ngược chính xác nên H(X|Y) = 0 và I = 1 bit/lần dùng. Nếu lật ngẫu nhiên độc lập với xác suất 1/2, hai hàng giống nhau, I = 0.
!Sai bit nhiều không đồng nghĩa mất mọi thông tin. Luôn kiểm tra I không âm và không vượt entropy nhỏ hơn.
?Cho H(X) = 2, H(Y) = 1,7 và H(X,Y) = 2,4 bit. Tính hai entropy có điều kiện và I.
=H(X|Y) = 2,4−1,7 = 0,7. H(Y|X) = 2,4−2 = 0,4. I = 2−0,7 = 1,3 bit, cũng bằng 1,7−0,4.
*Với X và Y độc lập thì H(X theo Y) bằng gì?|H(X)|0 luôn đúng|H(X,Y)|H(Y) luôn đúng|Biết Y không làm cập nhật phân phối X.
*Một kết quả làm xác suất của giả thuyết tăng từ 0,1 lên 0,4. Tin tương hỗ riêng bằng bao nhiêu?|2 bit|4 bit|0,3 bit|−2 bit|Lấy log₂ của tỉ số 0,4/0,1 bằng 2.
#Kênh rời rạc và thông lượng cực đại
@2.5.2–4 · tr. 52–59|Chọn đầu vào / phân phối p|Truyền / ma trận W|Tính I / bit mỗi lần|Cực đại / dung lượng
Kênh rời rạc có tập ký hiệu vào và ra rời rạc. Kênh đồng nhất dùng cùng quy luật chuyển qua thời gian. Với kênh không nhớ, khi cố định chuỗi phát, xác suất của chuỗi thu phân tích thành tích xác suất chuyển từng lần. Đồng nhất và không nhớ mô tả hai thuộc tính khác nhau.
Trong kênh đối xứng m ngôi của slide, mỗi hàng có một xác suất đúng và m − 1 xác suất sai bằng nhau. Nếu tổng xác suất sai là p thì mỗi đích sai có xác suất p/(m − 1). Với đầu vào đều, đầu ra đều. Mỗi hàng có entropy như nhau nên cực đại H(Y) cũng làm cực đại I.
Dung lượng kênh rời rạc là giá trị I lớn nhất khi chọn phân phối đầu vào. Kênh nhị phân đối xứng xác suất đảo p có $C=1-h_2(p)$ bit/lần dùng với $h_2(p)=-p\log_2p-(1-p)\log_2(1-p)$. Đầu vào đều làm cực đại entropy đầu ra.
>Với p = 0,1 có h₂ ≈ 0,469 nên C ≈ 0,531 bit/lần. Nếu dùng 2000 lần/s thì giới hạn khoảng 1062 bit/s. Chính phân phối phát quyết định lượng tin thực tế. Nếu đầu phát luôn gửi 0 thì I = 0 dù C vẫn dương.
!Trong đề, thông lượng có thể tính theo bit/lần hoặc bit/s. Kiểm xem đã nhân tốc độ sử dụng kênh hay chưa.
?Kênh BSC có xác suất đảo 0,9. Có ít thông tin hơn kênh đảo 0,1 không? Xét khi p = 1.
=h₂ đối xứng nên hai kênh có cùng C. Khi p = 1, đầu ra chính là bit đảo chắc chắn, đảo lại để khôi phục. C đạt 1 bit/lần.
*Kênh nhị phân đối xứng p = 0,5 có dung lượng bao nhiêu?|0|0,5|1|2|Hai hàng xác suất ra trùng nhau nên không thể suy ra đầu vào từ đầu ra.
*Kênh ba ngôi có xác suất sai toàn phần 0,2 chia đều hai đích còn lại. Một phần tử ngoài đường chéo bằng bao nhiêu?|0,1|0,2|0,4|0,8|Mỗi hàng phải cộng thành 1, sau phần đúng 0,8 còn 0,2 chia hai.
#Kênh có xóa và kênh vừa xóa vừa đảo
@2.5.2–4 · tr. 52–59, bài 6 tr. 95|Gửi bit / 0 hoặc 1|Nhận dấu xóa / chưa biết bit|Không xóa / đúng hoặc đảo|Cộng có trọng số / lượng tin
Kênh xóa nhị phân trả đúng bit hoặc trả dấu ? cho biết không đưa ra quyết định. Nếu xác suất xóa e giống nhau cho hai đầu vào, nhìn dấu ? không làm thay đổi phân phối ban đầu. Mỗi lần không xóa biết chắc bit. Vì vậy tổn hao là eH(X) và dung lượng là 1 − e bit/lần.
Nếu còn có đảo bit, gọi a là xác suất đúng và b là xác suất đảo tính trên mọi lần phát. Mỗi hàng có a + b + e = 1. Trong những lần không xóa, tỉ lệ đảo là $q=b/(1-e)$. Với hai hàng đối xứng và e < 1, dung lượng $C=(1-e)[1-h_2(q)]$ vì chỉ phần 1 − e có khả năng đưa tin.
Khi đầu vào lệch, tính xác suất ra bằng bảng chung rồi lấy H(Y) trừ entropy một hàng. Đầu ra có ba khả năng, nên dùng h₂ cho cả đầu ra sẽ bỏ sót dấu xóa. Khi e = 1 thì mọi quan sát đều giống nhau, C = 0.
>Trong 100 lần gửi có 10 lần xóa, 9 lần đảo. Tổng tỉ lệ đảo là 0,09. Trong 90 lần còn quyết định bit, tỉ lệ đảo 9/90 = 0,1. Dung lượng mô hình đối xứng là 0,9 × (1 − 0,469) ≈ 0,478 bit/lần.
!Phải đọc kỹ đề xem xác suất sai tính trên mọi lần gửi hay chỉ trên những lần không bị xóa. Hai cách cho hai mẫu số.
?Nguồn có P(0) = 1/4 đi qua kênh chỉ xóa với e = 0,2. Tính I, dung lượng và phần bất định còn lại.
=H(X) ≈ 0,8113. Tổn hao bằng 0,1623. I = 0,8 × 0,8113 ≈ 0,649 bit/lần. Dung lượng 0,8 bit/lần đạt khi thay nguồn bằng đầu vào đều.
*Kênh chỉ xóa 25% số lần, đầu vào đều. Dung lượng là bao nhiêu?|0,75 bit/lần|0,25 bit/lần|1 bit/lần|0 bit/lần|Ba phần tư số lần trả bit chính xác.
*Đúng 0,85 và xóa 0,1 trên mọi lần phát. Xác suất đảo trên mọi lần là gì?|0,05|0,15|0,85|0,10|Ba kết quả loại trừ nhau nên lấy 1 trừ hai xác suất đã biết.
#Định lý mã hóa kênh và bài toán ghép nguồn
@2.5.3–4 · tr. 56–59|Nguồn / bit mỗi giây|Kênh / số lần dùng|Giới hạn / tốc độ cực đại|Thiết kế / chọn mã
Một kênh có thể chuyển ít hơn một bit thông tin mỗi lần dù mỗi đầu vào vẫn là một bit vật lý. Nếu dùng Vₖ lần/s và dung lượng là C bit/lần, giới hạn theo giây là VₖC. Với nguồn đang cho, lượng tin thực tế qua kênh chưa mã hóa là VₖI(X,Y).
Định lý mã hóa kênh của Shannon cho kênh rời rạc không nhớ nói rằng ở tốc độ thông tin nhỏ hơn C, có những dãy mã khối đủ dài làm xác suất lỗi khối nhỏ tùy ý. Vượt C thì không thể làm xác suất lỗi tiến tới 0. Mệnh đề tồn tại này chưa chỉ ra mã ngắn nào đáp ứng một độ trễ cụ thể.
So nguồn với kênh theo cùng đơn vị. Khi nguồn có dư, có thể nén trước để tiến gần tốc độ entropy rồi dùng phần tài nguyên còn lại tạo dư chống lỗi. Với mã kênh nhị phân (n,k), mỗi n lần dùng mang k bit đầu vào bộ mã.
>Kênh BSC đảo 10%, Vₖ = 2.000 lần/s, C ≈ 0,531 bit/lần. Nguồn có 800 ký hiệu/s, H = 1,2 bit/ký hiệu nên cần khoảng 960 bit/s sau nén lý tưởng. Tỉ lệ cần 0,48 bit/lần nhỏ hơn C. Nếu dùng 2 bit cố định mỗi ký hiệu thì riêng dữ liệu đã cần 1.600 bit/s.
!Chưa thể cam kết một mã cụ thể cho lỗi bằng 0 chỉ vì tốc độ dưới C. Cần xét độ dài khối, cấu trúc mã, thuật toán thu và trễ.
?Một kênh có C = 0,6 bit/lần và dùng 3.000 lần/s. Nguồn 2.500 ký hiệu/s, entropy 0,8. Giảm tốc độ nguồn xuống 2.000 ký hiệu/s có tác dụng gì?
=Giới hạn 1.800 bit/s. Trước khi giảm cần 2.000 bit/s, vượt giới hạn. Sau khi giảm cần khoảng 1.600 bit/s nên còn khoảng trống lý thuyết cho truyền tin cậy.
*Điều gì cần làm trước khi so H tính theo bit/ký hiệu với C tính theo bit/lần?|Đưa hai vế về cùng đơn vị thời gian|Cộng H với C|Đổi cả hai thành xác suất|Bình phương C|Tốc độ phát ký hiệu có thể khác tốc độ sử dụng kênh.
*Mã (7,4) truyền một bit mã mỗi lần dùng. Tốc độ thông tin theo lần bằng gì?|4/7|7/4|3/7|7|Chỉ 4 trong 7 bit là dữ liệu đi vào bộ mã.
#Từ mật độ đến entropy vi phân
@2.6.1–2 · tr. 60–69|Biên độ / giá trị thực|Khoảng nhỏ / rộng Δ|Xác suất / diện tích|Giới hạn / h vi phân
Với biến liên tục có mật độ f, xác suất của một khoảng bằng diện tích dưới đường mật độ trên khoảng đó. Mật độ có thể lớn hơn 1. Xác suất tại đúng một điểm bằng 0. Muốn chuyển sang bài toán đếm được, chia trục biên độ thành các khoảng rồi gán nhãn.
Khi Δ giảm một nửa, số ô trên cùng dải tăng gấp đôi. Với mật độ đủ đều đặn, mô tả vị trí chính xác thêm một mức như vậy cần xấp xỉ một bit nữa. Tách phần phụ thuộc bước lượng tử ra khỏi H cho đại lượng h. Đổi đơn vị đo làm thay đổi giá trị h.
Đại lượng liên tục có entropy vi phân $h(X)=-\int f(x)\log_2 f(x)\,dx$. Nếu chia ô nhỏ rộng Δ, xác suất ô xấp xỉ f(x)Δ nên entropy sau lượng tử hóa xấp xỉ $h(X)-\log_2\Delta$. Với cùng phương sai, Gaussian có entropy vi phân lớn nhất, bằng $\frac12\log_2(2\pi e\sigma^2)$.
>Y = X + Z, X và Z độc lập Gaussian có phương sai 3 và 1. Biết X thì Y chỉ còn bất định do Z. Phương sai Y bằng 4. I = h(Y)−h(Z) = ½ log₂(4/1) = 1 bit trên một mẫu thực.
!Công thức một mẫu thực có hệ số 1/2. Đổi sang kênh băng B cần tính số bậc tự do theo thời gian. h âm là hợp lệ.
?Lượng tử đều nguồn đều [0,1] thành 256 khoảng. Tính h trước và H sau.
=Mật độ bằng 1 cho h = 0. Mỗi khoảng có xác suất 1/256 nên entropy rời rạc bằng 8 bit. Hai đáp số mô tả hai đại lượng khác nhau.
*Khi nhân biên độ biến liên tục với 2, h tính theo bit thay đổi thế nào?|Tăng 1|Tăng 2|Giữ nguyên|Giảm 1|Quy tắc đổi thang cho h(2X) = h(X) + log₂2.
*Nguồn đều trên khoảng dài 1/4 có entropy vi phân theo log₂ là bao nhiêu?|−2|2|0,25|4|Mật độ bằng 4 trên khoảng. Tích phân cho −log₂4 = −2.
#Vì sao phân bố Gauss và phân bố mũ đạt cực đại?
@2.6.2 · tr. 69 · bài 7–8 tr. 96–97|Ràng buộc / đại lượng đã biết|Chọn g / mật độ ứng viên|So với f / phân kỳ|Kết luận / điều kiện bằng
Khi chỉ biết vài đặc trưng của nguồn, ta có thể chặn trên entropy mà không đo toàn bộ mật độ. Dùng phân kỳ $D(f\Vert g)=\int f\log_2(f/g)$ với g dương trên miền f có khối lượng. Bất đẳng thức $\ln u\le u-1$ áp dụng cho u = g/f rồi lấy trung bình cho D không âm. D bằng 0 khi hai mật độ trùng hầu khắp nơi.
Từ đó $h(f)\le-\int f\log_2g$. Chọn g sao cho vế phải chỉ phụ thuộc các đại lượng đã biết. Với trung bình μ và phương sai σ² cố định, log mật độ Gauss là hằng số trừ một bội của $(x-\mu)^2$. Thay kỳ vọng bình phương đó bằng σ² cho $h(f)\le\frac12\log_2(2\pi e\sigma^2)$.
Nếu X không âm và có trung bình m > 0, chọn $g(x)=\lambda e^{-\lambda x}$ trên nửa trục dương với λ = 1/m. Khi đó $-\int f\log_2g=-\log_2\lambda+\lambda m\log_2 e=\log_2(em)$. Phân bố mũ thỏa điều kiện và đạt dấu bằng.
>Nguồn không âm trung bình 2 có h tối đa log₂(2e) ≈ 2,443 bit. Phân bố đều trên [0,4] cũng có trung bình 2 nhưng h = log₂4 = 2 bit. Hiệu hai giá trị là phân kỳ của nguồn đều so với ứng viên mũ.
!Mỗi cực đại đi kèm một miền và một ràng buộc. Chỉ biết trung bình trên cả trục thực chưa đủ chặn phương sai.
?Chứng minh nguồn có giá trị trong đoạn rộng L có h không vượt log₂ L. Trường hợp bằng xảy ra khi nào?
=Chọn g = 1/L trên đoạn. Vế phải bằng −log₂(1/L) nhân tích phân f, tức log₂ L. D bằng 0 khi f cũng đều trên đoạn đó.
*Với biến thực có phương sai cố định, phân bố nào đạt entropy vi phân lớn nhất?|Gauss|Mũ một phía|Đều trên một đoạn|Nhị phân|Log mật độ Gauss chứa đúng số hạng bình phương đã biết kỳ vọng.
*Biến không âm có trung bình 4. Tham số tốc độ của phân bố mũ cực đại entropy bằng gì?|1/4|4|2|1/16|Kỳ vọng của phân bố mũ có tốc độ λ là 1/λ.
#Kênh liên tục có nhiễu cộng
@2.6.3–4 · tr. 70–77|Đầu vào / X|Nhiễu / Z độc lập|Quan sát / Y = X + Z|Thông tin / h(Y) trừ h(Z)
Mật độ chuyển cho biết đầu ra phân tán thế nào khi đầu vào cố định. Với Y = X + Z và nhiễu độc lập, $f_{Y\mid X}(y\mid x)=f_Z(y-x)$. Trộn các phiên bản dịch theo mật độ đầu vào cho tích chập $f_Y(y)=\int f_X(x)f_Z(y-x)dx$.
Biết X chỉ làm cố định lượng dịch nên $h(Y\mid X)=h(Z)$. Do đó $I(X,Y)=h(Y)-h(Z)$. Hai entropy vi phân đều phụ thuộc đơn vị, nhưng nếu đổi cùng thang đầu ra thì các phần tăng thêm triệt tiêu. Với hai biến độc lập cùng quy tâm, phương sai đầu ra bằng tổng phương sai.
Khi Z Gauss phương sai N và công suất đầu vào bị chặn bởi S, h(Y) lớn nhất nếu Y Gauss. Đầu vào Gauss quy tâm độc lập dùng đủ S đạt điều đó. Trừ hai biểu thức cực đại cho dung lượng một mẫu thực $\frac12\log_2(1+S/N)$.
>X và Z độc lập, đều trên [0,1]. Với 0 ≤ y ≤ 1, giao giữa [0,1] và [y−1,y] dài y. Với 1 ≤ y ≤ 2, phần giao dài 2−y. Mật độ Y là tam giác. Ví dụ này cho thấy tổng hai biến đều không còn đều.
!Khi nhiễu phụ thuộc X, không thể mặc định thay entropy có điều kiện bằng h(Z). Chỉ biết phương sai của nhiễu cũng chưa xác định được mật độ.
?Đầu vào và nhiễu Gauss độc lập có phương sai lần lượt 15 và 1. Tính thông tin qua một mẫu thực. Nếu tín hiệu bị nhân 1/2 trước khi cộng nhiễu thì sao?
=Ban đầu I = ½ log₂16 = 2 bit. Giảm biên độ còn nửa làm phương sai tín hiệu còn 15/4. Khi đó I = ½ log₂4,75 ≈ 1,124 bit.
*Dịch một mật độ đi 5 đơn vị làm entropy vi phân thay đổi thế nào?|Giữ nguyên|Tăng 5 bit|Giảm 5 bit|Tăng log₂5 bit|Phép đổi biến y = z + 5 giữ nguyên độ rộng và hình dạng mật độ.
*Nếu X và Z độc lập thì mật độ tổng của chúng được tính bằng phép nào?|Tích chập|Nhân từng điểm|Chia từng điểm|Lấy mật độ lớn hơn|Cộng đóng góp của các cặp giá trị có tổng đúng bằng y.
#Công thức Shannon–Hartley và bài toán ngược
@2.6.5 · tr. 78–85|Băng B / Hz|Tỉ số công suất / S chia N|Mỗi mẫu / nửa log₂|Mỗi giây / nhân 2B
Kênh thông thấp thực giới hạn băng B có xấp xỉ 2B bậc tự do thực mỗi giây. Nhân với giới hạn trên một mẫu ở bài 18 cho $C=B\log_2(1+S/N)$ bit/s khi có nhiễu trắng Gauss cộng và ràng buộc công suất trung bình. N là tổng công suất nhiễu trong băng đang xét.
Tỉ số S/N là số thuần. Nếu đề cho γ dB theo công suất thì S/N bằng $10^{\gamma/10}$. Khi đề cho tỉ số điện áp trên cùng trở kháng, phải bình phương tỉ số biên độ. Hai công suất đều đo theo dBm thì hiệu của chúng là tỉ số theo dB.
Đặt tốc độ mục tiêu R. Viết lại $R/B\le\log_2(1+S/N)$ cho $S/N\ge 2^{R/B}-1$. Đại lượng R/B gọi là hiệu suất phổ, đo theo bit/s/Hz. Số mũ cho thấy tăng gấp đôi tốc độ trên cùng băng có thể cần tăng công suất hơn gấp đôi.
>B = 4 kHz, R = 12 kbit/s. Mỗi Hz phải mang 3 bit/s nên ngưỡng S/N là 2³ − 1 = 7 hay khoảng 8,45 dB. Với nhiễu 2 mW cần ít nhất 14 mW tín hiệu theo giới hạn lý tưởng.
!Đáp số tại dấu bằng là biên lý thuyết. Muốn kết luận có khoảng dự phòng phải so tốc độ mục tiêu với giới hạn tính ở điều kiện thực tế.
?Công suất tín hiệu −60 dBm, nhiễu trong băng −80 dBm, B = 1 kHz. Tính C và xem mức 7 kbit/s có khả thi theo mô hình này không.
=Hiệu 20 dB tương ứng S/N = 100. C = 1.000 log₂101 ≈ 6.658 bit/s. Mục tiêu vượt giới hạn. Cần tỉ số ít nhất 127 nếu giữ nguyên băng.
*Tỉ số công suất 30 dB bằng bao nhiêu theo thang tuyến tính?|1.000|30|100|10.000|10 mũ 3 bằng 1.000.
*Hiệu suất phổ cần 4 bit/s/Hz. S/N tối thiểu trên lý thuyết là gì?|15|16|4|3|Giải log₂(1 + S/N) = 4.
#Băng thông tăng mãi có truyền nhanh vô hạn?
@2.6.5 · tr. 85–90 · bài 10 tr. 99|Giữ S / công suất cố định|Tăng B / thêm mẫu|Nhiễu / tăng theo B|Giới hạn / hữu hạn
Giữ S/N cố định khi tăng B làm C tăng tuyến tính. Trong một bài toán vật lý khác, ta giữ công suất phát S và mật độ phổ nhiễu trắng hai phía N₀/2 cố định. Diện tích từ −B đến B bằng N₀B, nên S/N giảm khi B tăng. Phải đọc rõ điều kiện giữ cố định.
Thay N vào công thức được $C(B)=B\log_2(1+S/(N_0B))$. Đặt u = S/(N₀B). Khi B lớn, u nhỏ, $\ln(1+u)/u$ tiến tới 1. Do đó giới hạn là $S/(N_0\ln 2)$, xấp xỉ 1,443 S/N₀. Ở đầu ngược lại, B tiến tới 0 thì C cũng tiến tới 0 vì logarit tăng chậm hơn nghịch đảo băng.
Với tạp âm khác Gauss, công suất chưa nói hết mức bất định. Có thể so bằng công suất entropy $N_e=2^{2h(Z)}/(2\pi e)$ của một mẫu thực. Đây là phương sai Gauss có cùng entropy. Ở tỉ số tín hiệu trên nhiễu lớn, h(Y) gần h(X) với đầu vào Gauss đủ rộng, cho một xấp xỉ để so các kênh trong bài cuối chương.
>S/N₀ = 1.000 Hz. Với B = 1.000 Hz có C = 1.000 bit/s. Tăng lên 10.000 Hz cho khoảng 1.375 bit/s. Băng rất rộng vẫn chỉ tiến tới khoảng 1.443 bit/s.
!Nếu slide ký hiệu mật độ hai phía bằng một hằng số khác N₀/2, hãy tích phân trên đúng dải để tìm N trước. Không nhân đôi thêm sau khi đã cộng cả hai phía.
?Giữ S và N₀ như ví dụ. Tốc độ 1.600 bit/s có thể đạt chỉ bằng cách tăng B không? Tính C ở B = 500 Hz.
=1.600 lớn hơn trần khoảng 1.443 bit/s nên không thể. Ở 500 Hz, S/N = 2 và C = 500 log₂3 ≈ 792,48 bit/s.
*Với mật độ hai phía N₀/2, công suất nhiễu trong dải từ −B đến B là gì?|N₀B|N₀/2|2N₀B|N₀/B|Chiều rộng 2B nhân chiều cao N₀/2.
*Tăng B gấp đôi khi S và N₀ cố định. Tỉ số công suất thay đổi ra sao?|Giảm một nửa|Giữ nguyên|Tăng gấp đôi|Giảm bốn lần|Công suất nhiễu trong băng tăng gấp đôi.
##3 · Cơ sở lý thuyết mã|AT18 Chương 3, tr. 1–88 · AT16 C3 · Kiến thức cần nhớ · Đề 4 và AT17
#Bảng mã, hàm cấu trúc và độ dư mã đều
@3.1.1–4 · tr. 4–24|Nguồn / s tin|Bảng dấu / m ký hiệu|Độ dài / n vị trí|Không gian / mⁿ tổ hợp
Nguồn có s loại tin. Bộ mã dùng m dấu khác nhau để viết mỗi tin thành một từ. Với n vị trí có mⁿ chuỗi. Mã đều dùng cùng n cho mọi từ nên phải có $m^n\ge s$ để gán phân biệt. Mã không đều cho phép tin thường gặp dùng ít dấu hơn. Mã nhị phân có m = 2.
Độ dư mã đều theo slide là $D_m=1-\log_m(s)/n$. Tử số logₘs là độ dài lý tưởng khi xét số tin khác nhau. Với 4 tin dùng 3 bit, dư bằng 1/3. Tỉ lệ chuỗi không dùng là 4/8 = 1/2. Hai tỉ số trả lời hai câu hỏi khác nhau. Độ dư của nguồn ở bài 8 còn xét phân phối xác suất.
Để mô tả một bộ mã có thể lập bảng tin–từ mã, vẽ cây từ gốc đến lá, dùng đồ hình trạng thái khi đọc từng dấu hoặc đếm bằng hàm cấu trúc G(n). Mặt tọa độ mã dùng cặp độ dài và giá trị số tính theo thứ tự bit đã quy ước. Giá trị số khác trọng số Hamming là số bit 1.
>Với {1, 00, 011, 0100, 0101}, có G(1)=1, G(2)=1, G(3)=1 và G(4)=2. Tổng các G bằng 5. Đọc bit trái là bậc cao, 0101 có tọa độ (4,5) và trọng số 2. Đổi chiều đánh chỉ số thì giá trị số có thể khác.
!Một bộ mã có nhiều tổ hợp chưa dùng vẫn có thể chứa hai từ hợp lệ chỉ cách nhau một bit. Khả năng bảo đảm sửa lỗi phụ thuộc cách chọn từ.
?Cần mã hóa 9 tin bằng mã đều nhị phân. Chọn n nhỏ nhất, đếm số tổ hợp chưa dùng và tính độ dư theo slide.
=2³ < 9 ≤ 2⁴ nên cần 4 bit. Còn 16 − 9 = 7 tổ hợp. Độ dư 1 − log₂9/4 ≈ 0,2075.
*Hàm G(3) của bộ mã đếm gì?|Số từ dài đúng 3 dấu|Số bit 1 của từ thứ ba|Số từ dài tối đa 3|Số tin có xác suất 1/3|G là bảng tần số theo độ dài.
*Mã đều tam phân dài 3 có tối đa bao nhiêu từ khác nhau?|27|8|9|6|Mỗi vị trí có ba lựa chọn độc lập về cách lập chuỗi.
#Từ cây mã đến bất đẳng thức Kraft
@3.1.1, 3.1.4 và 3.2.2 · tr. 11–15, 20–24, 33–34|Gốc / bắt đầu|Nhánh / một dấu|Lá / xong một tin|Quay lại / đọc tin tiếp
Tại độ sâu L, cây nhị phân đầy đủ có 2ᴸ lá. Chọn một từ dài l làm lá thì mọi hậu duệ của nó phải bỏ đi, mất $2^{L-l}$ vị trí ở tầng L. Chia cho tổng số vị trí thu được chi phí $2^{-l}$. Vì các phần bị chiếm không chồng nhau, tổng không vượt 1.
Chiều ngược lại, xếp độ dài từ nhỏ đến lớn. Chọn lần lượt một nút còn trống ở đúng tầng, khóa các hậu duệ rồi đi tiếp. Khi tổng chi phí không vượt 1, tại mỗi bước còn ít nhất một nút cần dùng. Đây là cách biến điều kiện tồn tại thành thao tác dựng cây.
Mã không suy biến gán các từ khác nhau cho các tin. Giải mã duy nhất đòi mọi chuỗi ghép hợp lệ có đúng một cách tách. Mã tiền tố chặt hơn, không từ nào là đoạn đầu của từ khác. Có thể dừng ngay khi gặp lá trên cây mã.
>Mã {0,10,110,111} tách 010111 thành 0,10,111. Với độ dài $l_i$ trên bảng D ký hiệu, tồn tại một mã tiền tố có các độ dài đó khi $\sum D^{-l_i}\le1$. Ở đây 1/2 + 1/4 + 1/8 + 1/8 = 1.
!Kraft xét bộ độ dài. Bộ {0,01,11} cũng có tổng Kraft 1 nhưng riêng cách gán này không tiền tố vì 0 đứng đầu 01.
?Độ dài nhị phân 1,2,2,3 có lập được mã tiền tố không? Sửa độ dài cuối có đủ không?
=Kraft bằng 1,125 nên không. Ba từ đầu đã dùng hết cây, tăng riêng từ cuối đến bất kỳ độ dài hữu hạn nào vẫn vượt 1. Có thể đổi thành 1,2,3,3.
*Từ nào là tiền tố thực sự của 1101001?|1101|01001|1010|1001|Bốn bit đầu là 1101. Hậu tố nằm cuối chuỗi.
*Khi chọn một lá dài 2 trong cây nhị phân, nó chiếm mấy phần của tầng sâu hơn?|1/4|1/2|1/8|2|Hai quyết định nhị phân liên tiếp xác định một phần tư số nhánh.
#Giải mã duy nhất và cách tìm chuỗi nhập nhằng
@3.1.1 · tr. 11–15, bài 1 tr. 86 · Bổ trợ kiểm tra hậu tố|So cặp / tìm tiền tố|Bỏ phần trùng / còn đuôi|So tiếp / hai cách tách|Kết luận / gặp rỗng hoặc lặp
Nếu hai tin dùng đúng cùng từ thì mất khả năng phân biệt ngay. Nếu các từ khác nhau, vẫn phải xét chuỗi nối tiếp. Bộ {0,01,10} cho 010 = 0·10 = 01·0. Bộ {0,01} có 0 là đầu của 01 nhưng giải mã duy nhất, vì mỗi chữ số 1 buộc ghép với số 0 ngay trước nó.
Để kiểm tra tổng quát một bộ hữu hạn không có từ rỗng và không có từ trùng, dùng cách so đuôi Sardinas–Patterson. So hai từ khác nhau. Khi một từ là đầu của từ kia, bỏ phần đầu chung và ghi đuôi còn lại vào tập S₁. Hai cách đọc một chuỗi có thể lệch nhau đúng đoạn đuôi đó.
Ở mỗi vòng, so từng đuôi với mọi từ mã theo cả hai chiều tiền tố. Các phần còn lại tạo tập mới. Gặp đuôi rỗng nghĩa là hai cách ghép đã trùng hẳn nên mã nhập nhằng. Nếu tập rỗng hoặc cả tập lặp lại mà chưa sinh đuôi rỗng thì giải mã duy nhất. Quá trình dừng vì chỉ có hữu hạn đuôi của bộ mã.
>Với {0,01,10}, S₁ gồm 1 do 01 bỏ 0. So 1 với 10 còn 0. So 0 với từ 0 cho chuỗi rỗng. Lần ngược các bước thu lại hai cách tách của 010. Với {0,01}, S₁ cũng gồm 1 nhưng vòng sau không so khớp được gì.
!Tập không chứa phần tử nào và tập chứa chuỗi rỗng là hai trường hợp đối lập. Khi đề yêu cầu giải mã tức thời, kiểm riêng tính tiền tố.
?Bộ {0,01,11} có phải mã tiền tố hay giải mã duy nhất không? Thử với 011.
=0 mở đầu 01 nên không tiền tố. S₁ gồm 1, so với 11 lại còn 1. Tập lặp, không có đuôi rỗng nên giải mã duy nhất. Chuỗi 011 tách 0·11, còn 01·1 không kết thúc được.
*Chứng cứ trực tiếp của mã nhập nhằng là gì?|Một chuỗi có hai cách ghép hoàn chỉnh|Hai từ có cùng độ dài|Hai từ cùng bit cuối|Kraft bằng 1|Hai dãy tin khác nhau tạo đúng cùng chuỗi nhận.
*Bộ nào giải mã tức thời?|0,10,11|0,01,1|1,11,111|00,0,10|Ở bộ đầu tiên không từ nào làm tiền tố của từ khác.
#Giới hạn độ dài và cách lập mã Shannon
@3.2.1–3 · tr. 28–36|Tính p / xác suất|Độ dài lý tưởng / log nghịch đảo|Làm tròn lên / độ dài nguyên|Kiểm tra / Kraft và L
Một ký hiệu có xác suất 1/8 lý tưởng chiếm 1/8 cây, tức độ sâu 3. Tổng quát ta muốn từ của tin i có độ dài gần $-\log_m p_i$. Trung bình có trọng số của các độ dài lý tưởng là entropy theo cơ số m. Bất đẳng thức Kraft kết hợp tính không âm của phân kỳ cho giới hạn dưới $\bar L\ge H_m(X)$.
Chọn $l_i=\lceil-\log_m p_i\rceil$ với các tin có xác suất dương. Khi ấy $m^{-l_i}\le p_i$ nên Kraft thỏa. Mỗi lần làm tròn tăng ít hơn một dấu, suy ra $H_m\le\bar L<H_m+1$ cho mã vừa dựng. Dấu bằng phía dưới xảy ra khi các xác suất khớp chính xác trọng lượng lá.
Muốn viết mã Shannon nhị phân, sắp xác suất giảm dần. Với mỗi tin lấy tổng xác suất các tin đứng trước, viết phần lẻ ở hệ hai rồi giữ lᵢ chữ số đầu. Nhân liên tiếp với 2 và ghi phần nguyên mỗi lần để đổi phần lẻ. Với số có biểu diễn hữu hạn, nối các số 0 khi cần.
>Với 0,5 và 0,3 và 0,2, độ dài lần lượt 1, 2, 3. Tổng tích lũy trước mỗi tin là 0, 0,5 và 0,8. Các từ 0, 10 và 110 có trung bình 1,7 bit/ký hiệu. Huffman có thể dùng 0, 10, 11 cho trung bình 1,5.
!Giới hạn trên H + 1 ở đây áp cho cách dựng Shannon và mã tối ưu. Mã tiền tố tùy ý có thể dài hơn rất nhiều.
?Nguồn (1/2, 1/4, 1/4) có thể đạt đúng entropy bằng mã từng ký hiệu không? Viết mã và kiểm tra.
=Độ dài 1, 2, 2. Mã 0, 10, 11 thỏa Kraft bằng 1 và có L = 1,5 đúng bằng H. Không còn chi phí do làm tròn.
*Mã Shannon nhị phân cho tin p = 0,2 chọn độ dài nào?|3|2|5|1|−log₂0,2 ≈ 2,322 nên làm tròn lên 3.
*Độ dài bình quân của một mã tam phân cần đối chiếu với entropy tính theo cơ số nào?|3|2 luôn đúng|10|Số tin nguồn|Mỗi dấu có ba khả năng, cần cùng đơn vị đo với độ dài.
#Huffman, dựng cây và giải ngược chuỗi
@3.2.4 · tr. 37–41, bài 2 tr. 87|Hai tin nhẹ nhất / ghép thành nút|Lặp / xếp lại|Gốc xuống lá / ghi từ mã|Nhận bit / tách theo cây
Trong một cây tối ưu ta có thể đặt hai tin ít gặp nhất ở hai lá anh em sâu nhất. Nếu một tin thường gặp nằm sâu hơn một tin hiếm, đổi chỗ chúng không làm độ dài trung bình tăng. Gộp hai lá anh em thành một tin ảo làm bài toán nhỏ đi một tin.
Khi mở lại cặp lá, mỗi tin trong cặp dài thêm một bit. Chi phí tăng đúng bằng tổng xác suất vừa gộp. Vì vậy cộng tất cả trọng số nút ghép cho đúng độ dài trung bình. Đây cũng là phép kiểm nhanh khi đề chỉ hỏi L. Khi giải chuỗi, mỗi lần chạm lá ghi ký hiệu rồi trở về gốc.
Cách Shannon chọn $l_i=\lceil-\log_2p_i\rceil$. Huffman tối thiểu hóa độ dài trung bình của mã tiền tố nhị phân từng ký hiệu. Mỗi bước ghép hai trọng số nhỏ nhất, đưa tổng trở lại đúng thứ tự. Gắn bit 0 và 1 rồi đọc từ gốc ra lá.
>Xác suất A,B,C,D là 0,4, 0,3, 0,2, 0,1. Ghép D+C = 0,3, rồi ghép với B thành 0,6, ghép A được 1. Một mã là A=0, B=10, C=110, D=111. Độ dài trung bình 1,9 bằng tổng các trọng số ghép 0,3+0,6+1. H ≈ 1,8464 nên hiệu suất H/L ≈ 97,18%.
!Đảo nhánh có thể cho chuỗi bit khác mà cùng độ dài. Với mã tối ưu nhị phân cho nguồn có ít nhất hai tin xác suất dương, $H\le\bar L<H+1$.
?Nguồn gồm năm ký hiệu đồng khả năng. Tìm L tối ưu mà không cần vẽ cây.
=Ghép 0,2+0,2 hai lần được 0,4 và 0,4. Sau đó 0,2+0,4 = 0,6, cuối cùng 0,4+0,6 = 1. Tổng chi phí 2,4 bit/ký hiệu. Độ dài 2,2,2,3,3 thỏa Kraft.
*Bốn tin đồng khả năng có L Huffman bằng bao nhiêu?|2|1|2,5|4|Cây cân bằng có bốn lá ở độ sâu 2, đạt đúng entropy.
*Sau khi ghép hai trọng số nhỏ nhất, cần làm gì trước lần ghép tiếp?|Đưa tổng vào và xếp lại|Luôn ghép tổng với tin thứ ba ban đầu|Bỏ tổng ra ngoài|Nhân đôi mọi xác suất|Hai trọng số nhỏ nhất ở lượt tiếp có thể đều là tin chưa ghép.
#Hiệu suất, mã khối nguồn và tính kinh tế
@3.2.1–4 · tr. 29–41, 87|Nguồn / H bit mỗi tin|Mã / L dấu mỗi tin|Hiệu suất / H chia sức chứa|Mã khối / giảm phần lẻ
Khi các dấu mã có cùng thời lượng, độ dài trung bình bằng $\bar L=\sum_i p_i l_i$. Với bảng m dấu, mỗi dấu có thể biểu diễn tối đa log₂m bit. Hiệu suất nguồn $\eta=H_2(X)/(\bar L\log_2m)$. Độ dư tương đối theo cách đo hiệu suất là 1 − η. Nếu thời lượng dấu khác nhau cần tính thời gian trung bình thay cho số dấu.
Gộp b ký hiệu nguồn độc lập thành một tin khối cho entropy bH. Mã Shannon nhị phân cho cả khối có độ dài dưới bH + 1. Chia cho b, chi phí làm tròn trên mỗi ký hiệu dưới 1/b. Cái giá là số mục trong bảng có thể tăng thành sᵇ và máy phát phải đợi đủ một khối.
>Với P(A)=0,9 và P(B)=0,1, mã từng tin vẫn phải dùng một bit. Ghép đôi có các xác suất 0,81, 0,09, 0,09 và 0,01. Huffman ghép 0,10 rồi 0,19 rồi 1. L = 1,29 bit/cặp hay 0,645 bit/ký hiệu. So với H ≈ 0,469 thì hiệu suất tăng từ 46,9% lên khoảng 72,7%.
!Khi đề đưa dãy bit để giải mã, cần đúng bảng mã hoặc quy tắc phá hòa và gán nhánh hai bên đã thống nhất. Chỉ biết các xác suất chưa chắc cho duy nhất một chuỗi tin.
?Nguồn có H = 1,8 bit/ký hiệu. Mã nhị phân cho từng cặp đạt 3,8 bit/cặp. Tính hiệu suất nếu nguồn độc lập và tiết kiệm so với mã cố định 2 bit/ký hiệu.
=L mỗi ký hiệu = 1,9. Hiệu suất 1,8/1,9 ≈ 94,74%. Tiết kiệm so với mốc cố định là (2−1,9)/2 = 5%. Hai phần trăm dùng hai mẫu số khác nhau.
*Khi lập mã theo khối 4 ký hiệu độc lập, chi phí làm tròn bình quân của mã Shannon nhị phân nhỏ hơn bao nhiêu bit mỗi ký hiệu?|0,25|4|2|0,01|Mỗi khối thừa dưới một bit. Chia cho 4 để trở về từng ký hiệu.
*H = 2 bit/tin, L = 1,25 dấu/tin với 4 dấu mã. Hiệu suất là gì?|80%|160%|50%|62,5%|Mỗi dấu chứa tối đa 2 bit nên hiệu suất bằng 2/2,5.
#Khoảng cách, phát hiện và sửa lỗi
@3.1.5, 3.3.2–3 · tr. 25–27, 47–54|Phát / từ hợp lệ|Nhiễu / đổi một số dấu|Nhận / đo khoảng cách|Quyết định / chọn hoặc báo lỗi
Hãy vẽ mỗi từ mã như một điểm trong không gian các chuỗi n bit. Đổi đúng một bit là đi sang một điểm kề. Muốn phát hiện mọi lỗi đến s bit thì di chuyển s bước chưa thể tới từ mã hợp lệ khác. Muốn sửa t lỗi thì mỗi từ nhận cách không quá t phải chỉ có một tâm phù hợp.
Nếu cần sửa đến t và báo các lỗi nhiều hơn t đến s, với s ≥ t, cần $d_{\min}\ge s+t+1$. Đường đi dài s từ một tâm không được chạm vùng sửa bán kính t của tâm khác. Nếu chạm, bộ giải mã có thể sửa nhầm thay vì báo lỗi.
Trọng số là số bit 1. Khoảng cách giữa hai từ bằng trọng số XOR của chúng. Gọi d là khoảng cách nhỏ nhất giữa hai từ hợp lệ khác nhau. Mã phát hiện chắc chắn đến d−1 lỗi hoặc sửa chắc chắn đến $\lfloor(d-1)/2\rfloor$ lỗi vì các quả cầu sửa lỗi phải rời nhau.
>Mã {000,111} có d = 3. Nhận 101 cách 111 một bit, cách 000 hai bit nên giải thành 111 nếu giả sử tối đa một lỗi. Với M từ nhị phân dài n, sửa t lỗi đòi $M\sum_{i=0}^t\binom ni\le2^n$ theo cận Hamming.
!Không cộng hai mức đảm bảo độc lập. Cận Gilbert dùng việc chọn một từ rồi loại các từ cách nó dưới d, cho cận tồn tại $M\ge2^n/\sum_{i=0}^{d-1}\binom ni$ đối với một mã có thể xây dựng.
?Mã 16 từ dài 7 có thể thỏa cận Hamming cho một lỗi không? Hai lỗi thì sao?
=Một lỗi cần 16(1+7) = 128 đúng bằng 2⁷. Mã Hamming (7,4) đạt được. Hai lỗi cần 16(1+7+21) = 464, vượt không gian 128.
*Muốn sửa chắc hai lỗi, d nhỏ nhất là bao nhiêu?|5|2|3|4|Cần d ≥ 2t+1 để không có từ nhận cùng thuộc hai cầu bán kính t.
*Muốn sửa một lỗi đồng thời báo mọi lỗi hai bit, d tối thiểu là bao nhiêu?|4|3|2|5|Lấy 1 + 2 + 1. Với d bằng 3, hai lỗi có thể rơi vào vùng sửa của từ khác.
#Vectơ nhị phân, ma trận sinh và kiểm tra
@3.3.1–2 · tr. 43–51 · 3.4.2 tr. 68–71|Tin u / k bit|Sinh c / uG|Nhận r / c cộng e|Kiểm / Hr chuyển vị
Trong GF(2), 1 + 1 = 0. Cộng hai vectơ là XOR từng cặp bit. Tích vô hướng lấy tích từng cặp rồi cộng modulo 2. Mã tuyến tính chứa vectơ 0 và đóng với XOR. Khoảng cách giữa hai từ bằng trọng số tổng nên d nhỏ nhất chính là trọng số nhỏ nhất của một từ mã khác 0.
Dùng vectơ tin dạng hàng. Ma trận sinh G có k hàng độc lập, n cột. Tin 1 tại vị trí i chọn hàng i để XOR vào từ mã. Mã hệ thống có $G=[I_k\ P]$. Chọn $H=[P^T\ I_{n-k}]$ thì $GH^T=P+P=0$. Mỗi hàng H là một phép kiểm chẵn lẻ.
>G có hai hàng 1011 và 0110. Tin 11 cho 1011 XOR 0110 = 1101. H có hai hàng 1110 và 1001. Tích vô hướng với 1101 cho 1+1+0 và 1+1, cả hai chẵn. Nếu lật bit thứ hai thì phép kiểm thứ nhất đổi, thứ hai giữ nguyên.
!Một ma trận kiểm tra có thể đổi thứ tự hàng mà vẫn kiểm cùng một mã. Thứ tự các bit hội chứng thay đổi theo, vì vậy phải dùng bảng tra tương ứng.
?Liệt kê bốn từ mã sinh bởi G trên. Mã phát hiện được mọi lỗi đơn không? Có sửa được mọi lỗi đơn không?
=00 cho 0000, 10 cho 1011, 01 cho 0110, 11 cho 1101. Trọng số nhỏ nhất khác 0 là 2 nên phát hiện được một lỗi. Không sửa chắc một lỗi vì hai cột 2 và 3 của H bằng nhau.
*G có kích thước 4 × 7 và hạng 4 trên GF(2). Số từ mã là bao nhiêu?|16|7|28|128|Có 2⁴ cách chọn hệ số cho bốn hàng độc lập.
*Tích vô hướng modulo 2 của 1101 với 1011 là gì?|0|1|2|3|Hai bit 1 trùng vị trí, cộng modulo 2 cho 0.
#Cận Gilbert, cận Hamming và số bit kiểm tra
@3.3.4 · tr. 55–59|Đếm lân cận / tổ hợp|Cầu sửa / không giao|Cầu loại trừ / phủ hết|Kẹp số từ / dưới và trên
Từ một chuỗi dài n, có $\binom ni$ cách chọn đúng i vị trí để đảo. Số điểm trong cầu bán kính r là $V(n,r)=\sum_{i=0}^{r}\binom ni$. Số hạng i = 0 là chính tâm. Với t lỗi cần sửa, M cầu bán kính t phải rời nhau nên $M\le\lfloor 2^n/V(n,t)\rfloor$.
Cách dựng Gilbert chọn một tâm rồi loại các điểm cách nó dưới d. Tiếp tục chọn trong phần còn lại. Khi không chọn thêm được, các cầu bán kính d−1 phủ toàn không gian. Mỗi lượt loại nhiều nhất V(n,d−1) điểm. Suy ra tồn tại mã có ít nhất $\lceil 2^n/V(n,d-1)\rceil$ từ.
Với k bit tin và r bit kiểm tra, n = k+r. Để phân biệt không lỗi và n lỗi đơn cần $2^r\ge 1+k+r$. Phải thử lại vì tăng r cũng làm tăng chiều dài n. Để phân biệt T mẫu lỗi khác 0 đã chỉ định, cần ít nhất T + 1 hội chứng.
>n = 7, d = 3. Gilbert cho ít nhất ⌈128/29⌉ = 5 từ, Hamming cho tối đa 128/8 = 16 từ. Mã Hamming ở bài sau đạt đúng 16. Hai cận không mâu thuẫn, một bên là bảo đảm tồn tại, bên kia là giới hạn trên.
!Cận trên cho biết cấu hình nào chắc chắn bất khả thi. Thỏa một bất đẳng thức cần chưa xây dựng được mã tổng quát.
?Muốn gửi 11 bit dữ liệu và sửa mọi lỗi đơn. Tìm r nhỏ nhất thỏa cận. Khi r đó được dùng thì còn bao nhiêu hội chứng chưa phân công?
=r = 3 có 8 < 15. r = 4 cho 16 = 11 + 4 + 1. Gán một hội chứng cho không lỗi và 15 cho lỗi đơn thì không còn hội chứng trống.
*Cầu nhị phân dài 5 bán kính 2 có bao nhiêu điểm?|16|10|15|32|Cộng 1 + 5 + 10, gồm cả tâm.
*Để dựng mã có d tối thiểu 5, Gilbert loại các từ trong bán kính bao nhiêu?|4|2|5|1|Cần loại mọi điểm có khoảng cách nhỏ hơn 5.
#Mã Hamming (7,4) và hội chứng
@3.3.4 · tr. 57–59, 85 · Minh họa mã tuyến tính|Tin / đặt 3, 5, 6, 7|Kiểm / đặt 1, 2, 4|Nhận / tính ba tổng|Sửa / tra cột
Viết chỉ số 1 đến 7 bằng ba bit. Vị trí 6 có nhãn 110 nên thuộc nhóm kiểm 4 và 2. Vị trí 7 có nhãn 111 nên thuộc cả ba. Đặt bit kiểm tại 1, 2, 4 để mỗi bit ấy chỉ tham gia một phương trình, giúp tính lần lượt mà không cần giải hệ.
Mã tuyến tính nhị phân sinh từ $c=uG$ và kiểm tra bằng $Hc^T=0$ trên GF(2). Nhận r = c + e thì hội chứng $s=Hr^T=He^T$. Nếu sai một bit i, s chính là cột i của H. Chọn các cột là biểu diễn nhị phân của chỉ số 1 đến 7.
>Đánh vị trí từ trái sang phải, kiểm tra chẵn tại 1,2,4. Đặt dữ liệu 1011 vào 3,5,6,7. Nhóm 1 kiểm 1,3,5,7 cho p₁=0. Nhóm 2 kiểm 2,3,6,7 cho p₂=1. Nhóm 4 kiểm 4,5,6,7 cho p₄=0. Từ mã 0110011.
!Đọc vị trí theo 4s₄+2s₂+s₁. Hội chứng 0 chỉ kết luận từ nhận thuộc mã. Nhiều lỗi có thể biến một từ hợp lệ thành từ hợp lệ khác.
?Nhận 0110001 theo quy ước trên. Sửa và lấy lại dữ liệu nếu sai tối đa một bit.
=Nhóm 1 chẵn, nhóm 2 lẻ, nhóm 4 lẻ. Giá trị 4+2 = 6. Đảo bit 6 thành 1, thu 0110011, đọc 3,5,6,7 được 1011.
*Với s₁=1, s₂=0, s₄=1, bit nghi sai là vị trí nào?|5|3|6|4|Tổng trọng số 1+4 = 5.
*Hai lỗi ở vị trí 1 và 2 cho hội chứng trùng lỗi đơn nào?|3|4|7|Không lỗi|001 XOR 010 = 011. Nếu mặc định chỉ có một lỗi thì bộ giải mã sẽ lật nhầm bit 3.
#Từ dãy bit đến đa thức cyclic
@3.4.1–2 · tr. 60–67|Bit / hệ số|XOR / cộng đa thức|Nhân x / tăng bậc|Lấy dư / dịch vòng
Quy ước của khóa học là viết bit bậc cao bên trái. Chuỗi 10011 biểu diễn $x^4+x+1$. Dấu trừ và dấu cộng trùng nhau vì 1 + 1 = 0. Nhân với x khi chưa rút gọn thì chèn 0 bên phải. Nếu tài liệu ghi hệ số tự do trước, hãy đảo cách đọc trước khi so đáp số.
Mã cyclic nhị phân là mã tuyến tính đóng với phép dịch vòng. Trong các chuỗi dài n, tính theo modulo $x^n+1$ cho $x^n=1$. Do đó hạng tử vượt mép trái quay về vị trí tự do. Đa thức sinh g bậc r phải là ước của $x^n+1$, tức chia $x^n+1$ cho g dư 0. Có k = n − r bit thông tin.
>Với n = 7, từ 1010011 dịch vòng trái thành 0100111. Ta có $(x^3+x+1)(x^4+x^2+x+1)=x^7+1$. Các số hạng xuất hiện hai lần triệt tiêu. Vậy 1011 là đa thức sinh hợp lệ cho độ dài 7.
!Phải giữ đủ n ô khi xoay. Chuỗi 0100111 và 100111 cho cùng đa thức nhưng thao tác dịch vòng theo 7 ô và 6 ô sẽ khác.
?Đọc 1101 thành đa thức. Tính 1101 XOR 1011 và giải thích hệ số bị triệt tiêu.
=1101 ứng với x³+x²+1. XOR 1011 tức cộng x³+x+1. Hệ số tại bậc 3 và 0 cùng biến mất, còn 0110 ứng với x²+x.
*Đa thức của 0100101 theo quy ước bậc cao bên trái là gì?|x⁵+x²+1|x⁶+x³+x|x⁵+x+1|x²+x|Đếm từ phải với chỉ số nhỏ nhất 0.
*Với phép dịch vòng trái một bit của 10001 trên năm vị trí, kết quả là gì?|00011|00010|11000|100010|Bit trái nhất quay về cuối bên phải.
#Mã hóa hệ thống bằng phép chia XOR
@3.4.3 · tr. 72–77, bài 3 tr. 88|Dữ liệu u / k bit|Thêm r số 0 / nhân x mũ r|Chia g / lấy dư|Ghép / u và dư
Cần đặt k bit dữ liệu ở đầu và tìm r bit cuối làm cả chuỗi chia hết cho g. Viết $x^r u=qg+s$, với s có bậc dưới r. Cộng s lần nữa cho $c=x^ru+s=qg$ vì s + s = 0. Đó là lý do có thể chép thẳng số dư vào các ô 0 vừa thêm.
Quy ước bit trái ứng với bậc cao. Trên GF(2), cộng và trừ cùng là XOR. Với mã cyclic độ dài n, đa thức sinh g bậc r chia $x^n-1$. Mã hóa hệ thống bằng cách dịch thông tin r bit, chia cho g, rồi ghép phần dư đúng r bit vào thông tin gốc.
>Thông tin 1101, g = 1011. Dịch được 1101000. XOR với 1011000 còn 0110000, tiếp với 0101100 còn 0011100, với 0010110 còn 0001010, với 0001011 còn 0000001. Dư 001. Từ mã 1101001 chia hết cho g.
!Cần giữ cả số 0 đầu phần dư. Dư khác 0 báo lỗi. Để sửa cần ánh xạ hội chứng với mẫu lỗi được phép, không tự coi giá trị dư là số thứ tự bit.
?Lật bit cuối của ví dụ. Dư kiểm tra là gì? Mẫu lỗi nào không bị phát hiện?
=Lật bit cuối là cộng đa thức 1. Vì từ mã cũ dư 0 nên dư mới 001. Một mẫu lỗi khác 0 chia hết cho g, chẳng hạn 0001011, sẽ cho dư 0.
*Đa thức sinh bậc 4 trong mã hệ thống thêm bao nhiêu bit kiểm tra?|4|5|3|16|Dư có bậc nhỏ hơn 4, biểu diễn đủ bằng 4 hệ số.
*Tin 1010 với g = 1011 có dư 011 sau khi nối ba số 0. Từ mã hệ thống là gì?|1010011|0111010|1010000|1010101|Giữ nguyên bốn bit dữ liệu rồi điền đủ ba bit dư.
#Dựng G và H từ đa thức sinh
@3.4.2 · tr. 68–71|Sinh g / bậc r|Chia / h = (xⁿ+1) chia g|Đảo / hệ số h|Dịch / lập hai ma trận
Mọi bội ag với a có bậc nhỏ hơn k là một từ mã. Nhân g với 1, x, … đến $x^{k-1}$ cho k hàng độc lập của G. Mã hóa bằng nhân trực tiếp và bằng chia hệ thống tạo cùng tập từ mã, nhưng cùng một nhãn dữ liệu có thể đi tới hai từ khác nhau.
Tìm đa thức kiểm tra $h=(x^n+1)/g$ rồi đảo thứ tự hệ số thành $h^*(x)=x^k h(1/x)$. Dùng r bản dịch thích hợp của h* làm hàng H. Phép đảo xuất hiện vì tích vô hướng ghép các cột cùng vị trí, còn hệ số tích đa thức ghép các bậc có tổng cố định. Kiểm lại bằng từng tích hàng của G với hàng của H.
>Với g = 1011, h = 10111, h* = 11101. Chọn G từ trên xuống là 1011000, 0101100, 0010110, 0001011. Chọn H là 1110100, 0111010, 0011101. Hàng đầu G có hai bit 1 trùng với hàng đầu H nên tích bằng 0. Cả 12 tích đều bằng 0.
!Đảo bit bên trong hàng và đổi thứ tự các hàng là hai thao tác khác nhau. Cần nhất quán quy ước cột dữ liệu, thứ tự hàng và cách viết đa thức.
?Với G trên, tính uG khi u = 1010. So với mã hệ thống 1010011. Cả hai có hợp lệ không?
=Chọn hàng 1 và 3 cho 1011000 XOR 0010110 = 1001110. Đây là bội của g, cũng như 1010011. Đọc bốn bit đầu để lấy u chỉ hợp lệ với cách mã hóa hệ thống đã chọn.
*Với n = 7 và g bậc 3, h có bậc nào?|4|3|7|10|Bậc của tích gh bằng 7 nên h có bậc 4.
*Điều kiện ghép đúng hai ma trận sinh và kiểm là gì?|GH chuyển vị bằng ma trận 0|G bằng H|G cộng H bằng 1|Mọi hàng chứa đúng một bit 1|Mỗi từ do G sinh đều phải thỏa mọi phép kiểm của H.
#Theo dõi thanh ghi chia từng xung
@3.4.3 · tr. 74–77|Trạng thái / dư cũ|Đọc bit b / tính 2R+b trên chuỗi|Bit tràn / XOR g|Lưu / dư mới
Ở mỗi thời điểm chỉ cần giữ phần dư của đoạn đã đọc. Nếu tiền tố cũ bằng qg + R, nối bit b tạo $x(qg+R)+b$. Phần xqg vẫn chia hết cho g nên chỉ cần tính phần dư mới từ xR + b. Thanh ghi lưu r bit, các bộ cộng modulo 2 thực hiện XOR theo các hệ số khác 0.
Với g = 1011, dịch R sang trái rồi chèn bit vào cuối. Nếu có bit tràn 1 thì XOR với 1011 để khử bậc 3. Nếu bit tràn 0 thì giữ ba bit vừa dịch. Mã hóa hệ thống bằng cách đưa k bit dữ liệu rồi r bit 0 vào sơ đồ chia trực tiếp này. Khi kiểm tra từ nhận thì chỉ đưa đúng n bit.
>Đưa 1010000 vào từ trạng thái 000. Sau bảy xung lần lượt có 001, 010, 101, 001, 010, 100, 011. Ở xung 4, từ 101 chèn 0 thành 1010, XOR 1011 còn 001. Cuối cùng ghép dữ liệu 1010 với dư 011.
!Có mạch đưa bit mới vào nhánh hồi tiếp và chỉ chạy k xung. Muốn so bảng trạng thái cần kiểm kiểu sơ đồ, chiều dịch, thứ tự đọc và thời điểm lấy trạng thái.
?Trạng thái đang là 100, bit vào bằng 1. Tính trạng thái kế tiếp với g = 1011 và với g = 1101.
=Dịch rồi chèn được 1001. XOR 1011 còn 0010, lưu 010. XOR 1101 còn 0100, lưu 100. Cùng đầu vào nhưng các nhánh hồi tiếp khác nhau.
*Cần bao nhiêu ô nhớ phần dư của đa thức sinh bậc 3?|3|4|7|8|Dư chỉ có các hệ số bậc 0 đến 2.
*Trong phép chia trực tiếp để kiểm một từ nhận dài 7 bit, đưa vào bao nhiêu bit?|7|4|10|3|Nối số 0 là bước dành chỗ cho mã hóa. Từ nhận đã có các ô kiểm tra.
#Suy ra vectơ lỗi từ hội chứng cyclic
@3.4.4 · tr. 78–79, 88|Nhận y / c cộng e|Chia g / hội chứng|Tra phần dư / vị trí lỗi|XOR / khôi phục
Từ nhận y = c + e có cùng phần dư với e vì c là bội của g. Với giả thiết nhiều nhất một lỗi, chỉ cần xét các mẫu $1,x,x^2,\ldots,x^{n-1}$. Lập bảng một lần cho mỗi đa thức sinh. Nếu hai lỗi được phép có cùng hội chứng thì chỉ nhìn hội chứng chưa thể phân biệt chúng.
Với g = 1011, dư của x⁰ đến x⁶ lần lượt là 001, 010, 100, 011, 110, 111, 101. Tạo dòng tiếp theo bằng phép dịch với đầu vào 0 của bài 34. Vị trí đánh từ trái bằng n trừ số mũ. Với g = 1101, dãy dư đổi thành 001, 010, 100, 101, 111, 011, 110.
>Nhận 1010010. Chia 1011 được dư 001, ứng với x⁰, lật bit cuối cho 1010011. Nếu dùng bộ mã có g = 1101, cùng dãy nhận lại cho dư 011, ứng với x⁵, lật bit thứ hai từ trái cho 1110010. Cả hai kết luận đều cần biết đúng bộ mã đã dùng.
!Không lấy giá trị thập phân của dư làm số thứ tự lỗi. Quy tắc nhanh ở bài Hamming dựa vào cách sắp cột H đặc biệt.
?Nhận 1001100 với g = 1101. Dư đo được 111. Tìm vectơ sai, từ mã và tin gốc nếu dùng mã hệ thống và có một lỗi.
=Bảng cho x⁴ nên e = 0010000. XOR thu 1011100. Chia lại cho 1101 dư 000. Đọc bốn bit đầu được 1011.
*Với g = 1011, dư của x³ là gì?|011|100|101|111|1000 XOR 1011 còn 0011, lấy đủ ba bit thấp.
*Từ mã hợp lệ bị cộng một mẫu sai là bội khác 0 của g. Dư thu được là gì?|000|001 luôn đúng|Số bit 1|Bậc g|Cả hai số hạng đều chia hết nên tổng cũng chia hết.
#Giải mã ngưỡng và chia dịch vòng
@3.4.4 · tr. 80–85|Kiểm tra / tính phần dư|Xoay / đưa lỗi về đuôi|Sửa / XOR khi đủ điều kiện|Xoay ngược / trả đúng thứ tự
Giải mã theo ngưỡng dùng các phương trình kiểm tra liên quan đến bit cần quyết định. Nếu các phương trình được thiết kế để ít chia sẻ những vị trí khác, nhiều kiểm tra cùng bất đồng là bằng chứng về bit chung. Ngưỡng và họ phương trình phải được suy ra cho bộ mã đang xét.
Chia dịch vòng tận dụng tính đóng của mã cyclic. Giả sử trọng số lỗi không vượt t mà mã sửa được. Nếu dư có trọng số không quá t, đệm 0 bên trái rồi XOR để khử dư. Kết quả là từ hợp lệ trong bán kính sửa. Nếu chưa đủ điều kiện, xoay cả từ một bit rồi thử lại. Sau khi sửa cần xoay ngược đủ số bước. Dừng sau tối đa n tư thế khác nhau.
>Nhận 0101010, g = 1011 và t = 1. Dư 110 có trọng số 2. Xoay phải lần lượt được 0010101 dư 011 và 1001010 dư 100. Sửa bằng XOR 0000100 được 1001110. Xoay trái hai lần trả về 0111010. Hiệu với từ nhận là 0010000.
!Nếu giả thiết số lỗi sai, chia lại hết chỉ xác nhận kết quả là một từ mã. Nếu xoay hết vòng chưa đạt điều kiện thì cách tìm này chưa cho nghiệm bảo đảm.
?Nhận 1110110 với g = 1011, dư là 010. Có phải xoay không? Sửa theo giả thiết một lỗi.
=Dư trọng số 1, khỏi xoay. XOR 0000010 cho 1110100, tương ứng lỗi tại bit thứ hai từ phải. Kiểm tra lại chia hết cho g.
*Sau khi xoay phải ba lần rồi sửa, cần làm gì?|Xoay trái ba lần|Bỏ ba bit cuối|Đảo cả dãy|XOR thêm g|Cần phục hồi thứ tự tọa độ ban đầu.
*Với t = 1, dư nào có thể dùng trực tiếp làm lỗi đơn ở phần đuôi?|100|110|111|101|Trọng số của 100 bằng 1. Các mẫu kia có ít nhất hai bit 1.
##4 · Cơ sở lý thuyết tín hiệu|AT18 Chương 4, tr. 1–72 · AT16 C4 · Ghi chú Chương 4.docx
#Trực giao, năng lượng và công suất
@4.1.1 · tr. 4–6, bài 3 tr. 70|Tín hiệu / trên một khoảng|Tích vô hướng / tích phân|Chiếu / lấy hệ số|Bình phương chuẩn / năng lượng
Xem dạng sóng như một vectơ mà mỗi thời điểm là một tọa độ. Trên khoảng xét, tích vô hướng $\langle x,y\rangle=\int x(t)y^*(t)dt$. Dấu sao chỉ liên hợp phức. Hai tín hiệu khác 0 trực giao nếu tích này bằng 0. Trực chuẩn đòi thêm mỗi hàm cơ sở có năng lượng bằng 1.
Hệ số chiếu lên hàm cơ sở φ là $\langle x,\phi\rangle/\langle\phi,\phi\rangle$. Với hệ trực chuẩn mẫu số bằng 1. Khi bình phương tổng các thành phần trực giao rồi tích phân, các tích chéo biến mất. Năng lượng bằng tổng năng lượng các thành phần. Nếu chỉ giữ vài hệ số, phần còn thiếu là năng lượng sai số xấp xỉ.
Năng lượng chuẩn hóa $E=\int_{-\infty}^{\infty}|x(t)|^2dt$. Công suất trung bình lấy tích phân trên đoạn dài T, chia T rồi lấy giới hạn khi T tăng vô hạn. Xung hữu hạn năng lượng có công suất trung bình dài hạn bằng 0. Với tín hiệu tuần hoàn chỉ cần chia năng lượng một chu kỳ cho độ dài chu kỳ.
>Trên [0,1], lấy φ₁ luôn bằng 1, φ₂ bằng 1 ở nửa đầu và −1 ở nửa sau. Tích vô hướng bằng 0, mỗi chuẩn bằng 1. Tín hiệu có hai mức 3 và 1 cho hệ số 2 và 1. Năng lượng 2² + 1² = 5, đúng bằng (9+1)/2.
!Chuẩn là căn bậc hai của năng lượng. Nếu x là điện áp trên điện trở R, năng lượng vật lý còn có hệ số 1/R.
?Xung tam giác cao 1 tại 0, giảm tuyến tính về 0 ở ±1 và bằng 0 bên ngoài. Tính E và công suất trung bình dài hạn.
=Vì x chẵn, E bằng hai lần tích phân (1−t)² từ 0 đến 1, tức 2/3. Chia năng lượng hữu hạn cho T tiến tới vô hạn cho công suất trung bình 0.
*Hai hàm trực chuẩn khác nhau có tích vô hướng bằng bao nhiêu?|0|1|−1|Tích hai chu kỳ|Trực giao làm tích chéo triệt tiêu sau tích phân.
*Năng lượng một chu kỳ bằng 6, chu kỳ 2 giây. Công suất trung bình bằng bao nhiêu?|3|12|6|0|Mỗi giây trung bình có 6/2 đơn vị năng lượng.
#Từ sóng tuần hoàn đến các vạch Fourier
@4.1.2–3 · tr. 7–14|Chu kỳ / T|Tần số cơ bản / 1 chia T|Chiếu / từng họa âm|Phổ / hệ số phức
Hãy thử nhân sóng cần phân tích với một sóng chuẩn rồi lấy trung bình đủ một chu kỳ. Thành phần cùng tần số có phần tích lũy, thành phần khác họa âm triệt tiêu do trực giao. Các sóng chuẩn phức $e^{j2\pi kt/T}$ cho phép giữ cả biên độ và pha của từng thành phần.
Tổng hợp lại bằng $x(t)=\sum_k c_k e^{j2\pi kt/T}$. Hệ số c₀ là giá trị trung bình. Với tín hiệu thực, c₋ₖ là liên hợp của cₖ. Biên độ cosin của họa âm dương bằng 2 lần môđun cₖ, pha là góc cₖ. Ở bước nhảy thông thường, tổng chuỗi hội tụ về trung bình hai giới hạn bên.
Tín hiệu tuần hoàn chu kỳ T có các vạch phổ tại k/T với hệ số $c_k=\frac1T\int_0^T x(t)e^{-j2\pi kt/T}dt$. Với tín hiệu hữu hạn năng lượng, dùng $X(f)=\int_{-\infty}^{\infty}x(t)e^{-j2\pi ft}dt$. Biến đổi ngược tích phân theo f với dấu mũ dương.
>Cosin biên độ 4 ở 50 Hz có hai vạch tại ±50 Hz, mỗi hệ số 2. Công suất trung bình là 2²+2² = 8 theo Parseval. Trễ τ nhân phổ với $e^{-j2\pi f\tau}$, giữ nguyên biên độ. Co thời gian x(at) cho phổ $X(f/a)/\lvert a\rvert$.
!Với tín hiệu hữu hạn năng lượng, $\int |x|^2dt=\int |X|^2df$. Sóng sin tồn tại vô hạn có năng lượng vô hạn nhưng công suất hữu hạn. Phân biệt f (Hz) và ω (rad/s).
?Xung cao 2 kéo dài 3 giây có năng lượng bao nhiêu? Nén thời gian thành x(2t) thì sao?
=E = 2²·3 = 12. Biên độ giữ nguyên còn thời lượng giảm một nửa nên E mới = 6. Phổ rộng ra hai lần theo trục tần số.
*Tần số cơ bản của tín hiệu có chu kỳ cơ bản 0,02 giây là gì?|50 Hz|20 Hz|100 Hz|0,02 Hz|f₀ bằng nghịch đảo T.
*Hệ số c₀ của chuỗi Fourier phức biểu diễn điều gì?|Giá trị trung bình|Đỉnh biên độ|Tần số cao nhất|Tổng số họa âm|Với k bằng 0, hàm mũ bằng 1 nên hệ số là trung bình theo chu kỳ.
#Phổ chuỗi xung chữ nhật và hàm sinc
@4.1.2 · tr. 7–12, bài 1 tr. 68|Xung / cao A, rộng τ|Lặp / chu kỳ T|Hệ số lấp đầy / D = τ chia T|Phổ / vạch dưới đường sinc
Xét xung chữ nhật cao A tâm 0, rộng τ, lặp chu kỳ T. Trên một chu kỳ chỉ khoảng từ −τ/2 đến τ/2 có tín hiệu. Với k khác 0, tích phân hàm mũ trên đoạn đó cho $c_k=A\sin(\pi kD)/(\pi k)$ với D = τ/T. Thành phần một chiều c₀ = AD chính là diện tích một xung chia T.
Đặt $\mathrm{sinc}(u)=\sin(\pi u)/(\pi u)$ và sinc(0) = 1. Cùng một biểu thức $c_k=AD\,\mathrm{sinc}(kD)$ dùng được cho mọi k. Khoảng vạch bằng 1/T, điểm không đầu tiên của đường bao liên tục ở 1/τ. Nếu 1/D không nguyên, có thể không có vạch nào trùng điểm không đầu tiên.
>Cho A = 2, T = 4 ms, τ = 2 ms. D = 1/2 nên c₀ = 1, c₁ = 2/π và c₂ = 0. Các họa âm chẵn khác 0 triệt tiêu. Phổ hai phía đặt vạch ở bội của 250 Hz. Công suất trung bình bằng A²D = 2.
!Khi đề hỏi phổ biên độ, ghi rõ đang vẽ môđun hệ số hai phía hay biên độ cosin một phía. Không nhân đôi thành phần một chiều.
?Giữ A và T như trên, thu hẹp xung còn 1 ms. Tìm c₀, vị trí vạch dương đầu tiên bằng 0 và công suất trung bình.
=D = 1/4. Hệ số c₀ bằng 0,5. Số nguyên dương đầu tiên có kD bằng 1 là k = 4, tức 1.000 Hz. Công suất bằng 4 × 1/4 = 1.
*Đổi chu kỳ từ 2 ms thành 4 ms làm khoảng vạch bằng bao nhiêu?|250 Hz|500 Hz|4 Hz|4 kHz|Khoảng vạch là nghịch đảo chu kỳ mới 0,004 giây.
*Giá trị sinc chuẩn hóa tại 0 bằng bao nhiêu?|1|0|π|Không tồn tại giới hạn|Giới hạn sin v chia v khi v tiến tới 0 bằng 1.
#Biến đổi Fourier, trễ và đổi thang
@4.1.3–4 · tr. 13–20|Tín hiệu đơn / không lặp|Biến đổi / phổ liên tục|Tác động / dịch hoặc co|Nghịch biến đổi / về thời gian
Với f tính bằng Hz, cặp biến đổi là $X(f)=\int x(t)e^{-j2\pi ft}dt$ và $x(t)=\int X(f)e^{j2\pi ft}df$ trên toàn trục. Nếu dùng ω = 2πf, mũ viết ±jωt và tích phân ngược theo ω có hệ số 1/(2π) do đổi biến. Cần dùng cùng cặp từ đầu đến cuối.
Tuyến tính cho phép tách tổng thành các phần dễ tính. Đổi biến u = t − τ cho thấy trễ τ nhân phổ với pha $e^{-j2\pi f\tau}$. Đổi u = at cho phổ $X(f/a)/|a|$ với a khác 0. Tín hiệu thực có phần thực của phổ chẵn và phần ảo lẻ vì X(−f) là liên hợp của X(f).
>Xung đơn cao 1 rộng 2 giây tâm 0 có phổ 2 sinc(2f). Dịch tâm đến 3 giây thì nhân thêm exp(−j6πf), điểm 0 đầu vẫn ở 0,5 Hz. Nén xung gốc thành x(2t) cho phổ sinc(f). Điểm 0 đầu chuyển đến 1 Hz, diện tích xung giảm một nửa.
!Một xung riêng có phổ liên tục. Khi lặp thành chuỗi tuần hoàn, các hệ số chính là mẫu phổ xung đơn tại k/T chia thêm T.
?Cho y(t) = 3x(2(t−1)). Viết Y(f) và tỉ số năng lượng của y so với x.
=Co thời gian trước rồi dịch một giây. Y(f) = 1,5 X(f/2) exp(−j2πf). Bình phương biên độ tăng 9 lần, độ dài giảm nửa nên năng lượng tăng 4,5 lần.
*Trễ 2 giây tác động thế nào tới môđun phổ?|Giữ nguyên|Tăng gấp đôi|Giảm một nửa|Dịch tần 2 Hz|Thừa số pha phức có môđun 1.
*Với tín hiệu thực và chẵn, biến đổi Fourier có tính chất nào?|Thực và chẵn|Thuần ảo và lẻ|Chỉ có tần số dương|Luôn không âm|Phần chứa sin triệt tiêu vì lẻ. Phần cos còn lại chẵn và có thể âm.
#Quá trình ngẫu nhiên và năm cách phân loại nhiễu
@4.2.1–3 · tr. 21–28|Một lần đo / một đường|Giữ thời điểm / nhiều giá trị|Hai thời điểm / phân bố chung|Mô hình / nhiễu tác động
Xem 100 lần ghi điện áp của cảm biến trong cùng điều kiện. Mỗi lần là một thể hiện x(t). Cắt dọc ở thời điểm t được 100 quan sát của biến ngẫu nhiên X(t). Hàm phân bố một chiều $F(x,t)=P(X(t)\le x)$ mô tả khả năng dưới ngưỡng. Nếu có mật độ, lấy đạo hàm theo x để được mật độ.
Chọn hai thời điểm sẽ có phân bố chung của hai giá trị. Phân bố chung cho biết chúng có liên hệ thế nào. Mở rộng tới n thời điểm cho phân bố nhiều chiều. Hai quá trình có cùng phân bố một chiều có thể có mức biến thiên theo thời gian hoàn toàn khác nhau.
Slide phân loại nhiễu theo độ rộng phổ so với dải quan sát, nguồn gốc như công nghiệp hoặc vũ trụ, phương thức bức xạ tích cực hoặc tiêu cực, quy luật theo thời gian như dạng xung hoặc liên tục và cách tác động. Mô hình cộng là y = x+n, nhân là y = ax, hỗn hợp là y = ax+n với a có thể ngẫu nhiên. Trắng mô tả mật độ phổ phẳng, màu mô tả phổ không phẳng.
>Hai nguồn cùng cho +1 và −1 đồng khả năng tại mỗi thời điểm. Nguồn A chọn một dấu rồi giữ suốt phiên. Nguồn B chọn độc lập ở mỗi nhịp. Xác suất hai mẫu liên tiếp trùng nhau là 1 với A và 1/2 với B. Chỉ nhìn biểu đồ mức đơn lẻ sẽ không thấy khác biệt.
!Dải rộng chưa đủ khẳng định nhiễu trắng. Phân bố Gauss mô tả giá trị biên độ, phổ trắng mô tả sự phân bố công suất theo tần số.
?Đầu thu đo y = 0,8x + n, trong đó hệ số 0,8 là cố định. Thành phần nào là suy hao và thành phần nào là nhiễu ngẫu nhiên? Nếu hệ số cũng biến đổi ngẫu nhiên thì sao?
=0,8 cố định là suy hao xác định. n là nhiễu cộng. Khi hệ số trở thành biến ngẫu nhiên, mô hình có cả biến động nhân và nhiễu cộng.
*Giữ một lần thử và quan sát theo thời gian cho ta gì?|Một thể hiện|Tập mọi mật độ|Toàn bộ các lần thử|Một giá trị kỳ vọng duy nhất|Giữ kết quả phép thử thì quá trình trở thành một hàm thời gian cụ thể.
*Muốn mô tả quan hệ giữa hai mẫu cách nhau T, cần thêm thông tin gì?|Phân bố chung hai mẫu|Chỉ mật độ một mẫu|Chỉ giá trị cực đại|Tên thiết bị|Hai nguồn có cùng xác suất biên vẫn có thể phụ thuộc khác nhau.
#Kỳ vọng, phương sai, tính dừng và ergodic
@4.2.4 · tr. 29–32, bài 2 tr. 69|Trung bình / μ|Trừ mức nền / X − μ|Bình phương / độ lệch|Lấy kỳ vọng / phương sai
Kỳ vọng tại t là trung bình có trọng số của X(t) qua tập các thể hiện. Phương sai $\sigma^2=E[(X-\mu)^2]=E[X^2]-\mu^2$. Quy tâm biến X thành X − μ. Bình phương trung bình chứa cả công suất của mức nền và công suất của phần dao động.
Dừng nghĩa chặt yêu cầu mọi phân bố hữu hạn chiều bất biến khi cùng dịch các thời điểm. Dừng nghĩa rộng chỉ yêu cầu moment bậc hai hữu hạn, kỳ vọng hằng và tự tương quan chỉ tùy độ trễ. Ergodic theo trung bình cho phép dùng trung bình thời gian một thể hiện dài để suy ra kỳ vọng tập hợp. Muốn suy ra tương quan cũng cần điều kiện tương ứng.
>Nguồn chọn một dấu ±2 đồng khả năng rồi giữ nguyên suốt lần thử. Kỳ vọng tập hợp bằng 0, phương sai 4. Trung bình thời gian của một lần thử luôn là 2 hoặc −2. Quá trình dừng nhưng không ergodic theo trung bình.
!Một đường đo lâu có thể vẫn thiếu thông tin về các trạng thái khác. Không đồng nhất kỳ vọng với hàm tương quan, hai đại lượng có cả đơn vị khác nhau.
?X nhận +3 với xác suất 3/4 hoặc −3 với xác suất 1/4. Tìm kỳ vọng, bình phương trung bình và phương sai.
=μ = 3 × 0,75 − 3 × 0,25 = 1,5. X² luôn bằng 9. Phương sai bằng 9 − 1,5² = 6,75. Sau quy tâm kỳ vọng bằng 0 và phương sai không đổi.
*Quy tâm một quá trình làm đại lượng nào bằng 0?|Kỳ vọng|Phương sai|Mọi giá trị mẫu|Mật độ phổ tại mọi tần số|Trừ đi kỳ vọng chỉ bỏ mức trung bình.
*Dừng nghĩa rộng đòi tự tương quan phụ thuộc vào gì?|Độ trễ giữa hai thời điểm|Thời điểm đầu tuyệt đối|Số lần thực hiện thí nghiệm|Thứ tự các tệp đo|Cùng dịch hai thời điểm giữ nguyên độ trễ và tự tương quan.
#Tự tương quan, hiệp phương sai và phổ công suất
@4.2.4–4.3.2 · tr. 29–43|Tạo bản trễ / τ|Nhân / hai mẫu|Trung bình / R(τ)|Fourier / phổ công suất
Hãy dịch một bản ghi đi τ rồi so nó với bản gốc. Nếu hai giá trị hay cùng dấu, trung bình tích dương. Nếu thường trái dấu, nó âm. Tại trễ 0, mỗi giá trị được nhân với chính nó. Với quá trình thực dừng nghĩa rộng, R chẵn và $|R(\tau)|\le R(0)$.
Cần xem kỹ quy ước trong đề. Tại một số trang slide, tích hai độ lệch đã trừ trung bình cũng được ký hiệu R. Trong bài này dùng $K(\tau)=E[(X(t)-\mu)(X(t+\tau)-\mu)]=R(\tau)-\mu^2$ cho hiệp phương sai. K(0) là phương sai, R(0) là tổng công suất. Hai hàm trùng khi μ = 0.
Một quá trình ngẫu nhiên là họ biến ngẫu nhiên theo thời gian. Chọn một kết quả ta được một thể hiện. Dừng nghĩa rộng đòi trung bình không đổi và tự tương quan chỉ phụ thuộc độ trễ. Ergodic theo một đại lượng cho phép thay trung bình tập hợp bằng trung bình thời gian trên một thể hiện đủ dài cho đại lượng ấy.
>Với quá trình thực dừng nghĩa rộng, $R_X(\tau)=E[X(t)X(t+\tau)]$. Tại 0 có $R_X(0)=\sigma^2+\mu^2$. Định lý Wiener–Khinchin cho mật độ phổ công suất là biến đổi Fourier của R. Diện tích phổ hai phía bằng R(0).
!Trung bình bằng 0 chỉ nói quá trình đã quy tâm. Nhiễu trắng mô tả phổ phẳng, Gaussian mô tả phân phối. Hai thuộc tính khác nhau.
?Biết R(0) = 13 và μ = 3. Tính phương sai. Nếu phổ hai phía phẳng bằng 0,5 trên [−10,10] Hz và bằng 0 ngoài dải, công suất của quá trình thứ hai là gì?
=Phương sai = 13−9 = 4. Công suất quá trình thứ hai bằng diện tích 0,5·20 = 10. Không nhân đôi thêm vì đã lấy cả hai phía.
*Quá trình có trung bình 0 và R(0)=9 thì độ lệch chuẩn bằng bao nhiêu?|3|9|81|0|Phương sai bằng 9, độ lệch chuẩn là căn bậc hai.
*Hai mẫu độc lập có cùng trung bình 2. Kỳ vọng tích của chúng là gì?|4|0|2|1|Độc lập cho phép tách kỳ vọng tích thành tích kỳ vọng. Hiệp phương sai của chúng bằng 0.
#Độ rộng phổ công suất và pha ngẫu nhiên
@4.3.1–3 · tr. 34–45, bài 5 tr. 72|Giới hạn quan sát / T giây|Bình phương phổ / chia T|Trung bình / phổ công suất|Băng tương đương / diện tích chia đỉnh
Với tín hiệu công suất tồn tại lâu dài, lấy một đoạn dài T có biến đổi Xₜ(f). Trung bình $|X_T(f)|^2/T$ theo tập hợp rồi xét giới hạn thích hợp để mô tả mật độ phổ công suất. Theo Wiener–Khinchin, biến đổi của R cho phổ toàn phần. Biến đổi của K chỉ xét phần dao động. Mức trung bình khác 0 tạo vạch tại tần số 0.
Theo Hz, $S(f)=\int R(\tau)e^{-j2\pi f\tau}d\tau$ và $\int S(f)df=R(0)$. Khi dùng phổ góc G(ω) theo cách biến đổi của slide, $R(0)=\int G(\omega)d\omega/(2\pi)$. Bề rộng phổ tương đương trên trục đã chọn là diện tích dưới đường phổ chia giá trị cực đại hữu hạn của nó.
>Phổ hai phía tam giác cao 4, từ −100 đến 100 Hz. Diện tích 200 × 4/2 = 400, nên công suất 400. Băng chữ nhật tương đương rộng 400/4 = 100 Hz. Độ rộng toàn đáy tam giác lại là 200 Hz.
>Với $X(t)=A\cos(2\pi f_0t+\Phi)$ và pha đều trên một vòng, trung bình bằng 0. Dùng công thức tích hai cosin, số hạng có 2Φ trung bình bằng 0. Còn R(τ) = (A²/2)cos(2πf₀τ), phổ gồm hai vạch tại ±f₀, mỗi vạch mang A²/4.
!Phổ vạch dùng trọng lượng xung Dirac để tính diện tích. Không dùng chiều cao vẽ minh họa của mũi tên làm đỉnh hữu hạn.
?Nếu A = 4 và f₀ = 100 Hz, tìm R(0), R(5 ms) và tổng trọng lượng hai vạch.
=R(0) = 8. Trễ 5 ms là nửa chu kỳ nên R = −8. Mỗi vạch mang 4, cộng lại bằng 8 đúng bằng R(0).
*Bề rộng tương đương của phổ có diện tích 60 và đỉnh 3 trên trục Hz bằng gì?|20 Hz|180 Hz|60 Hz|3 Hz|Hình chữ nhật cùng diện tích và cùng chiều cao có đáy bằng 60/3.
*Phổ của một mức trung bình cố định khác 0 có vạch ở đâu?|0 Hz|Tần số lấy mẫu|Nửa tần số lấy mẫu|Mọi tần số với cùng trọng lượng|Thành phần không đổi chính là thành phần một chiều.
#Số phức quay và biến đổi Hilbert
@4.4.1–2 · tr. 47–55|Tín hiệu thực / hai phía phổ|Hilbert / thành phần vuông pha|Nhân j / ghép phức|Tín hiệu giải tích / giữ phía dương
Viết cos θ = (exp(jθ)+exp(−jθ))/2. Một cosin thực gồm hai thành phần quay ngược chiều. Để theo dõi riêng chiều quay dương, cần thêm một tọa độ vuông pha. Hilbert cho tọa độ ấy bằng cách dịch pha −π/2 ở tần số dương và +π/2 ở tần số âm, thành phần một chiều cho 0.
Với quy ước này, Hilbert của cos là sin và của sin là −cos khi tần số dương. Tính tuyến tính cho phép xử lý từng họa âm rồi cộng lại. Áp dụng hai lần cho phần không chứa DC nhân nó với −1. Trong miền thời gian có thể biểu diễn phép biến đổi bằng tích chập với 1/(πt) theo nghĩa giá trị chính.
Với tín hiệu thực x(t), lập $z(t)=x(t)+j\hat x(t)$ với ký hiệu có dấu mũ chỉ biến đổi Hilbert. Theo quy ước phổ nhân $-j\,\mathrm{sgn}(f)$, phần tần số âm của z triệt tiêu. Đường bao là môđun z, pha tức thời là góc z, tần số tức thời là tốc độ biến thiên của pha liên tục chia 2π.
>Với $x(t)=3\cos(200\pi t)$, thành phần vuông pha là $3\sin(200\pi t)$, suy ra $z(t)=3e^{j200\pi t}$. Đường bao 3, tần số góc 200π rad/s và tần số 100 Hz.
!Góc pha bị cuộn ở ±π cần được tháo cuộn trước khi tính đạo hàm. Tại điểm biên độ bằng 0 pha không xác định.
?Tại một thời điểm z = 3 + 4j. Tìm đường bao và góc pha.
=Đường bao bằng căn của 9+16, tức 5. Pha atan2(4,3) ≈ 0,927 rad. Dùng atan2 để giữ đúng góc phần tư.
*Pha tăng đều 6π rad mỗi giây tương ứng tần số nào?|3 Hz|6 Hz|6π Hz|12 Hz|Một chu kỳ ứng với 2π rad.
*Hilbert của sin(2πft) với f dương theo quy ước bài học là gì?|−cos(2πft)|cos(2πft)|sin(2πft)|0|Dịch pha của sin đi −π/2 cho −cos.
#Đường bao, pha chạy và tần số tức thời
@4.4.3 · tr. 56–59, bài 4 tr. 71|Hai tọa độ / x và y|Độ dài / đường bao|Góc / pha liên tục|Đạo hàm / tần số góc
Viết $z=x+jy=Ae^{j\theta}$ với y là liên hợp Hilbert của x. Nhân z với liên hợp phức z* cho $zz^*=x^2+y^2=A^2$. Do A không âm, đường bao bằng căn bậc hai tích đó và luôn lớn hơn hoặc bằng trị tuyệt đối của x.
Tại nơi A khác 0, lấy góc bằng atan2(y,x) và tháo cuộn pha để giữ liên tục. Tần số góc $\omega_i=d\theta/dt$ tính bằng rad/s, tần số $f_i=\omega_i/(2\pi)$ tính bằng Hz. Từ đạo hàm hai tọa độ suy ra $\omega_i=(xy'-yx')/(x^2+y^2)$. Độ dài có thể đổi trong khi tốc độ quay giữ nguyên.
>Cho z(t) = 2 exp(j(40πt + 6πt²)). Đường bao bằng 2. Pha có phần bậc hai, nên ωᵢ = 40π + 12πt và fᵢ = 20 + 6t Hz. Tại t = 2 giây, tần số là 32 Hz. Chia pha cho t sẽ cho một giá trị khác.
!Dùng arctan(y/x) làm mất góc phần tư. Chẳng hạn (1,1) và (−1,−1) có cùng tỉ số nhưng góc cách nhau π.
?Hai góc hiển thị liên tiếp là 179° và −179°, cách nhau 1 ms. Giả sử vectơ quay thuận rất ít. Ước tính tốc độ quay theo Hz.
=Tháo cuộn −179° thành 181°, chênh 2°. Trong 0,001 giây quay 2/360 vòng nên tốc độ khoảng 5,56 Hz. Lấy hiệu góc hiển thị trực tiếp sẽ cho bước nhảy giả.
*Với x = −3 và y = 4, đường bao là bao nhiêu?|5|1|7|25|Độ dài vectơ là căn 25.
*Tốc độ thay đổi pha đo bằng rad/s là đại lượng nào?|Tần số góc tức thời|Tần số theo Hz|Đường bao|Công suất|Muốn đổi từ rad/s sang Hz phải chia 2π.
#Lấy mẫu và hiện tượng chồng phổ
@4.4.4 · tr. 60–62 · Chương 2 tr. 81–84, 98|Giới hạn băng / B|Lấy mẫu / cách 1 chia fₛ|Lặp phổ / cách fₛ|Khôi phục / lọc dải gốc
Lấy mẫu đều tương đương nhân với một dãy xung trong miền thời gian. Trong miền tần số xuất hiện các bản sao của phổ gốc cách nhau fₛ. Nếu phổ ban đầu nằm trong khoảng −B đến B, bản sao bên phải bắt đầu ở fₛ−B. Muốn có khoảng trống cần fₛ−B lớn hơn B.
Ở thời điểm n/fₛ, tăng tần số thêm kfₛ chỉ thêm 2πkn vào góc nên không thay mẫu. Với cosin thực còn có tính chẵn, do đó có thể gấp tần số về dải từ 0 đến fₛ/2. Một khi đã trùng mẫu thì chỉ nhìn dãy số không thể suy ra tần số gốc duy nhất.
Tín hiệu thực thông thấp giới hạn băng B Hz được tái tạo lý tưởng từ mẫu đều với $f_s>2B$. Phổ lặp theo chu kỳ fₛ. Khi các bản sao chồng nhau, tần số khác nhau có thể cho cùng dãy mẫu. Nội suy lý tưởng dùng tổng các hàm sinc dịch đến từng mẫu, còn hệ thật cần lọc trước lấy mẫu.
>Thành phần 900 Hz lấy mẫu ở 1000 Hz cho dãy cosin trùng với 100 Hz. Với cơ sở trực chuẩn, các hệ số tín hiệu tạo một vectơ. Bình phương chuẩn bằng tổng bình phương hệ số, cũng là năng lượng. Khoảng cách giữa hai vectơ đo mức khác nhau của hai tín hiệu.
!Mốc 2B là giới hạn lý thuyết. Lấy đúng 2B có thể gặp pha làm mất thành phần ở biên. Số bậc tự do xấp xỉ 2BT khi quan sát T giây.
?Âm thanh giới hạn 3,4 kHz, lấy 8000 mẫu/s, 8 bit/mẫu, một kênh. Kiểm tra lấy mẫu và tốc độ bit. Tính khoảng cách hai vectơ (1,2) và (4,6).
=8000 > 6800 nên đủ theo mô hình. Tốc độ chưa nén 64 kbit/s. Hiệu hai vectơ có độ lớn từng thành phần 3,4 nên khoảng cách là 5.
*Lấy mẫu 10 kHz, tần số Nyquist bằng bao nhiêu?|5 kHz|10 kHz|20 kHz|2,5 kHz|Tần số Nyquist của một bộ lấy mẫu bằng một nửa tốc độ lấy mẫu.
*Cosin 750 Hz lấy mẫu ở 1.000 Hz sẽ trùng với cosin nào trong dải cơ sở?|250 Hz|375 Hz|500 Hz|75 Hz|Lấy 1.000 trừ 750 do hai tần số đối xứng quanh nửa tốc độ lấy mẫu.
#Chuỗi Kotelnikov (Kachennhicov) và năng lượng từ các mẫu
@4.4.4–5 · tr. 60–64 · Chương 2 bài 9 tr. 98|Mẫu / xₖ|Tâm kTₛ / đặt sinc|Biên độ / nhân xₖ|Cộng / phục hồi
Định lý lấy mẫu Kotelnikov–Shannon cho biểu diễn $x(t)=\sum_{k=-\infty}^{\infty}x(kT_s)\,\mathrm{sinc}(t/T_s-k)$ với sinc chuẩn hóa. Chọn phổ nằm trong dải Nyquist và không có thành phần gây nhập nhằng ở mép. Mỗi hàm sinc tại nút của chính nó bằng 1, ở mọi nút nguyên khác bằng 0. Vì vậy tổng đi qua tất cả các mẫu.
Đi qua đúng mẫu chưa chứng minh trùng ở giữa. Bước quyết định là các bản sao phổ không chồng lấn. Bộ lọc thông thấp lý tưởng có độ lợi Tₛ trên dải |f| < 1/(2Tₛ) giữ đúng bản gốc và bù hệ số 1/Tₛ khi lấy mẫu. Đáp ứng xung của bộ lọc là sinc(t/Tₛ). Lọc từng xung mẫu rồi cộng cho công thức trên.
Các sinc dịch cách nhau Tₛ trực giao trên toàn trục, năng lượng mỗi hàm bằng Tₛ. Vì vậy $E=T_s\sum_k|x_k|^2$. Ở cách ký hiệu của slide Tₛ = 1/(2f_c). Nếu chỉ lấy một đoạn mẫu của tín hiệu kéo dài, tổng hữu hạn chỉ cho một ước lượng hoặc năng lượng của chuỗi sinc đã cắt.
>Ba hệ số khác 0 là 2, −1, 2 tại k = −1, 0, 1. Ở tâm t = 0, chỉ hệ số −1 còn đóng góp. Với Tₛ = 0,01 giây, năng lượng toàn chuỗi là 0,01 × (4+1+4) = 0,09 theo chuẩn hóa.
!Máy thu hữu hạn chỉ tính được một số thùy sinc. Sai số do cắt chuỗi khác sai số do chồng phổ gây ra từ lúc lấy mẫu.
?Tín hiệu có hai mẫu khác 0 là x₀ = 1, x₁ = 1. Giá trị ở giữa hai nút là bao nhiêu? So với nối thẳng.
=Hai hàm sinc cho sinc(1/2)+sinc(−1/2) = 4/π ≈ 1,273. Nối thẳng cho 1. Hai phép nội suy cùng đi qua hai mẫu nhưng khác nhau ở giữa.
*Ở nút k = 2, thùy sinc của mẫu k = 0 đóng góp bao nhiêu?|0|1|2|1/2|sinc(2) bằng 0.
*Tổng bình phương toàn bộ mẫu là 100, Tₛ = 0,002 s. Năng lượng tín hiệu nội suy lý tưởng bằng gì?|0,2|100|50.000|2|Hệ số Tₛ xuất hiện vì chuẩn bình phương của sinc dịch là Tₛ.
#Không gian tín hiệu, chuẩn và khoảng cách
@4.4.6 · tr. 65–67|Mẫu / n tọa độ|Chuẩn / độ dài|Đáy / f_c T|Khoảng cách / phân biệt hai tin
Lập vectơ mẫu thô $v=(x_1,\ldots,x_n)$. Bình phương chuẩn Euclid là tổng bình phương các mẫu. Với Tₛ = 1/(2f_c) và mô hình lấy mẫu của slide, $\Vert v\Vert^2=2f_c E$. Nếu chọn tọa độ trên cơ sở sinc đã chuẩn hóa, nhân từng mẫu với căn Tₛ. Khi đó bình phương chuẩn bằng đúng E.
Trong khoảng T, số mẫu xấp xỉ n = 2f_cT. Gọi P là công suất bình quân trên khoảng đó và B là đáy tín hiệu theo slide, B = f_cT. Do E = PT, ta được $\Vert v\Vert=\sqrt{nP}=\sqrt{2BP}$ theo mô hình mẫu thô. Ở bài dung lượng B lại là băng thông đo bằng Hz. Hãy xét đơn vị để biết nghĩa.
Trong không gian tọa độ trực chuẩn, bình phương khoảng cách là năng lượng của hiệu hai dạng sóng. Khi các tin đồng xác suất và nhiễu Gauss trắng, chọn điểm tín hiệu gần quan sát nhất là quy tắc hợp lý cực đại. Hình cầu nhiễu quanh hai điểm càng chồng lấn, việc quyết định càng khó.
>Hai điểm A = (0,0), B = (4,0). Quan sát r = (3,1) có khoảng cách bình phương tới A bằng 10 và tới B bằng 2. Chọn B. Mọi điểm trên đường x = 2 cách đều hai tâm. Dọc trục ngang chỉ cần so r₁ với 2.
!Đừng áp dụng công thức chuẩn của vectơ mẫu thô cho hệ số khai triển trực chuẩn. Có thể phân biệt bằng việc xem tổng bình phương còn phải nhân Tₛ hay không.
?Cho f_c = 2 kHz, T = 0,01 giây và P = 10. Tìm đáy, số mẫu theo slide, năng lượng và chuẩn vectơ mẫu thô.
=B = 20, n = 40, E = 0,1. Bình phương chuẩn thô là 40 × 10 = 400 nên chuẩn bằng 20. Nhân 400 với Tₛ = 1/4.000 cho lại 0,1.
*Đáy tín hiệu theo bài 4.4.6 được tính thế nào?|Tích tần số giới hạn và thời gian quan sát|Hiệu hai biên độ|Thương công suất và điện áp|Tổng hai tần số|Tích Hz và giây cho đại lượng không thứ nguyên.
*Trong hệ trực chuẩn, vectơ (3,4) có năng lượng bao nhiêu?|25|5|7|12|Năng lượng là bình phương chuẩn, bằng 9+16.
#Tổng hợp từ cảm biến đến bộ quyết định
@Ôn tập · Chương 1 tr. 24–36, Chương 2 tr. 56–90, Chương 3 tr. 37–85, Chương 4 tr. 60–67|Cảm biến / mẫu mỗi giây|Nén / bit mỗi mẫu|Mã kênh / bit mỗi khối|Sóng / baud|Bộ thu / sai số
Khi gặp đề nhiều tầng, hãy ghi một hàng cho mỗi điểm đo. Đầu tiên kiểm băng của tín hiệu cần lấy mẫu. Tiếp theo kiểm xác suất và entropy của các nhãn sau lượng tử hóa. Tính độ dài thật của mã nguồn. Đổi số bit dữ liệu sang số bit mã bằng cách chia tốc độ mã k/n. Cuối cùng chia cho số bit mã mỗi ký hiệu điều chế.
Dùng băng thông đường truyền để tính giới hạn thông tin của kênh. Băng của tín hiệu cảm biến và băng được cấp cho đường truyền là hai dữ kiện riêng. Để xem có vượt giới hạn hay không, cần so tốc độ thông tin hữu ích với dung lượng. Để xem phần cứng có phát kịp hay không, cần tính cả bit dư và đồng bộ.
>Nhà kính đo tín hiệu có tần số cao nhất 300 Hz, lấy 800 mẫu/s. Nhãn lượng tử có xác suất 1/2, 1/4, 1/8, 1/8 và độc lập. Mã 0, 10, 110, 111 đạt 1,75 bit/mẫu. Sau nén có 1.400 bit/s. Hamming (7,4) tạo 2.450 bit mã/s. QPSK mang 2 bit/ký hiệu nên cần trung bình 1.225 baud.
!Có thể khôi phục đúng nhãn mà vẫn có sai số so với điện áp gốc vì lượng tử hóa đã làm tròn. Mã sửa lỗi bảo vệ dãy bit ở phần đường truyền.
?Thêm 50 bit đồng bộ mỗi giây sau mã kênh. Tính số baud mới. Kênh Gauss có B = 1 kHz, S/N = 3. Dữ liệu nguồn có vượt giới hạn không? Có thể kết luận hệ thống thực chắc chắn chạy được chưa?
=Tổng 2.500 bit/s nên cần 1.250 baud. C = 1.000 log₂4 = 2.000 bit/s, lớn hơn 1.400 bit thông tin/s. Chưa thể bảo đảm mã khối cụ thể đủ tốt. Cần kiểm dạng xung, băng chiếm dụng, BER, đồng bộ và độ trễ.
*Nguồn 2.000 bit/s qua mã tốc độ 1/2, ghép 4 bit mã mỗi ký hiệu. Tốc độ ký hiệu là gì?|1.000 baud|250 baud|2.000 baud|8.000 baud|4.000 bit mã/s chia cho 4.
*Khâu nào có thể làm mất chi tiết biên độ trước khi bit đi vào kênh?|Lượng tử hóa|Ghép các từ mã tiền tố đúng|Sắp các bit thành khung|Ghép nhãn nhị phân một một|Nhiều biên độ khác nhau cùng ánh xạ vào một mức đại diện.
`);
retainLessons('lttt',[3, 8, 10, 12, 13, 16, 22, 25, 27, 30, 32, 38, 43, 45, 47]);
