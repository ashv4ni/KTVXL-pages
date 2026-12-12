register('lttt', String.raw`
##Hệ thống và nguồn tin|Slide AT18, Chương 1 · Chương 2 tr. 1–36 · truyền-tin-lý-thuyết-1.pdf
#Từ bản tin đến tín hiệu
Nguồn chọn một bản tin trong tập khả năng. Mã hóa nguồn biểu diễn gọn, mã hóa kênh thêm cấu trúc dư để chống sai, điều chế ánh xạ ký hiệu lên dạng sóng. Sau kênh truyền và nhiễu, máy thu quyết định ký hiệu rồi giải mã theo thứ tự ngược. Tín hiệu là vật mang tin, một bản tin có thể truyền bằng nhiều dạng sóng.
>Gửi văn bản 8000 bit, nén còn 4000 bit rồi dùng mã kênh tốc độ 1/2. Có 8000 bit đưa đến bộ điều chế. Với 4 trạng thái mang 2 bit mỗi ký hiệu, cần 4000 ký hiệu. Ở 1000 baud, thời gian lý tưởng 4 giây.
!Bit/s đo tốc độ bit, baud đo ký hiệu mỗi giây. Không đồng nhất tính trung thực, tốc độ và bảo mật. Dự phòng có chủ đích làm tăng số bit truyền.
?Nguồn 6 kbit/s, mã kênh 3/4, điều chế 16 trạng thái. Bỏ qua đồng bộ, cần tốc độ ký hiệu bao nhiêu?
=Mỗi 3 bit thông tin thành 4 bit mã nên cần 8 kbit/s. Mỗi ký hiệu chở log₂16 = 4 bit mã, do đó cần 2000 baud.
*Khối nào chủ động thêm dư để phát hiện lỗi?|Mã hóa kênh|Nén nguồn|Bộ hiển thị|Lấy mẫu|Mã kênh giới hạn các chuỗi hợp lệ để có thể nhận ra chuỗi sai.
#Tin riêng, entropy và độ dư nguồn
Ký hiệu xác suất p có lượng tin $-\log_2p$ bit. Entropy là kỳ vọng $H=-\sum p_i\log_2p_i$. Giá trị lớn nhất của nguồn m ký hiệu là log₂m khi đồng xác suất. Độ dư tương đối $1-H/\log_2m$ với m > 1 cho biết phần bất định còn thiếu so với cực đại.
>Phân phối (1/2,1/4,1/8,1/8) cho H = 0,5·1 + 0,25·2 + 2·0,125·3 = 1,75 bit/ký hiệu. H cực đại 2 nên dư 12,5%. Nếu nguồn không nhớ phát đều 400 ký hiệu/s, tốc độ tin là 700 bit/s.
!Với thời gian phát khác nhau dùng thời lượng trung bình $\bar t=\sum p_i t_i$. Với nguồn có nhớ, entropy một ký hiệu có thể lớn hơn tốc độ entropy tính trên mỗi ký hiệu.
?Hai ký hiệu đồng khả năng, kéo dài 1 ms và 3 ms. Tính tốc độ tin nếu các lần phát độc lập.
=H = 1 bit/ký hiệu. Thời lượng kỳ vọng là 2 ms, do đó tốc độ bằng 1/0,002 = 500 bit/s.
*Lượng tin của riêng ký hiệu p = 1/16 bằng bao nhiêu?|4 bit|16 bit|0,25 bit|1 bit|−log₂(1/16) = 4. Giá trị 0,25 chỉ là đóng góp vào entropy trung bình.
#Ma trận kênh, xác suất hậu nghiệm
Quy ước hàng i là tin phát $x_i$, cột j là tin thu $y_j$. Ma trận chuyển $W_{ij}=P(y_j\mid x_i)$ có mỗi hàng tổng 1. Nhân từng hàng với xác suất phát được bảng đồng thời. Cộng theo cột cho xác suất thu. Muốn đảo điều kiện, chia ô chung cho tổng cột khác 0.
>Phát 0 với 0,6, phát 1 với 0,4. Hai hàng kênh là (0,9, 0,1) và (0,2, 0,8). Bảng chung gồm (0,54, 0,06) và (0,08, 0,32). Nhận 1 có xác suất 0,38. Khi nhận 1, xác suất đã phát 0 là 0,06/0,38 ≈ 0,158.
!Kiểm tra hướng của điều kiện trước khi nhân. Nếu đề đặt đầu vào theo cột, phải chuẩn hóa theo cột tương ứng.
?Với kênh trên, xác suất sai bit và xác suất đã phát 1 khi nhận 0 là bao nhiêu?
=Sai khi 0 thành 1 hoặc 1 thành 0, nên P sai = 0,06 + 0,08 = 0,14. Xác suất hậu nghiệm cần tìm là 0,08/(0,54 + 0,08) ≈ 0,129.
*Biết xác suất phát 0 là 0,8 và P(thu 1 khi phát 0) = 0,1. Xác suất đồng thời này là gì?|0,08|0,125|0,9|0,7|Nhân xác suất đầu vào với xác suất chuyển tương ứng.
#Tổn hao, tạp tin và lượng tin tương hỗ
Gọi X là nguồn phát và Y là nguồn thu. $H(X\mid Y)$ đo phần chưa biết về đầu vào sau khi thu. $H(Y\mid X)$ đo ngẫu nhiên đầu ra khi biết đầu vào. Từ quy tắc dây chuyền có $I(X;Y)=H(X)-H(X\mid Y)=H(Y)-H(Y\mid X)$.
>Kênh nhị phân lật mọi bit một cách chắc chắn. Nếu đầu vào đều, đầu ra vẫn đều. Biết đầu ra suy ngược chính xác nên H(X|Y) = 0 và I = 1 bit/lần dùng. Nếu lật ngẫu nhiên độc lập với xác suất 1/2, hai hàng giống nhau, I = 0.
!Sai bit nhiều không đồng nghĩa mất mọi thông tin. Luôn kiểm tra I không âm và không vượt entropy nhỏ hơn.
?Cho H(X) = 2, H(Y) = 1,7 và H(X,Y) = 2,4 bit. Tính hai entropy có điều kiện và I.
=H(X|Y) = 2,4−1,7 = 0,7. H(Y|X) = 2,4−2 = 0,4. I = 2−0,7 = 1,3 bit, cũng bằng 1,7−0,4.
*Với X và Y độc lập thì H(X|Y) bằng gì?|H(X)|0 luôn đúng|H(X,Y)|H(Y) luôn đúng|Biết Y không làm cập nhật phân phối X.
##Thông lượng và mã nguồn|Chương 2 tr. 37–99 · Chương 3 tr. 1–41 · Đề-4.pdf
#Dung lượng kênh rời rạc và Gaussian
Dung lượng kênh rời rạc là giá trị I lớn nhất khi chọn phân phối đầu vào. Kênh nhị phân đối xứng xác suất đảo p có $C=1-h_2(p)$ bit/lần dùng với $h_2(p)=-p\log_2p-(1-p)\log_2(1-p)$. Đầu vào đều làm cực đại entropy đầu ra.
>Với p = 0,1 có h₂ ≈ 0,469 nên C ≈ 0,531 bit/lần. Nếu dùng 2000 lần/s thì giới hạn khoảng 1062 bit/s. Với kênh liên tục băng B Hz nhiễu trắng Gaussian cộng, công suất tín hiệu S và nhiễu N trong băng, $C=B\log_2(1+S/N)$ bit/s.
!Đổi dB về tỉ số công suất bằng $10^{dB/10}$. Dung lượng là giới hạn lý thuyết. Tăng băng thông trong nhiễu có mật độ cố định còn làm thay đổi N.
?B = 3 kHz và SNR = 20 dB. Tốc độ 24 kbit/s có nằm dưới giới hạn Shannon không?
=S/N = 100. C = 3000 log₂101 ≈ 19 975 bit/s. 24 000 vượt giới hạn. Dưới giới hạn cũng cần mã và độ dài khối phù hợp.
*Kênh nhị phân đối xứng p = 0,5 có dung lượng bao nhiêu?|0|0,5|1|2|Hai hàng xác suất ra trùng nhau nên không thể suy ra đầu vào từ đầu ra.
#Entropy liên tục và nhiễu cộng
Đại lượng liên tục có entropy vi phân $h(X)=-\int f(x)\log_2 f(x)\,dx$. Nếu chia ô nhỏ rộng Δ, xác suất ô xấp xỉ f(x)Δ nên entropy sau lượng tử hóa xấp xỉ $h(X)-\log_2\Delta$. Với cùng phương sai, Gaussian có entropy vi phân lớn nhất, bằng $\frac12\log_2(2\pi e\sigma^2)$.
>Y = X + Z, X và Z độc lập Gaussian có phương sai 3 và 1. Biết X thì Y chỉ còn bất định do Z. Phương sai Y bằng 4. I = h(Y)−h(Z) = ½ log₂(4/1) = 1 bit trên một mẫu thực.
!Công thức một mẫu thực có hệ số 1/2. Đổi sang kênh băng B cần tính số bậc tự do theo thời gian. h âm là hợp lệ.
?Lượng tử đều nguồn đều [0,1] thành 256 khoảng. Tính h trước và H sau.
=Mật độ bằng 1 cho h = 0. Mỗi khoảng có xác suất 1/256 nên entropy rời rạc bằng 8 bit. Hai đáp số mô tả hai đại lượng khác nhau.
*Khi nhân biên độ biến liên tục với 2, h tính theo bit thay đổi thế nào?|Tăng 1|Tăng 2|Giữ nguyên|Giảm 1|Quy tắc đổi thang cho h(2X) = h(X) + log₂2.
#Mã tiền tố và bất đẳng thức Kraft
Mã không suy biến gán các từ khác nhau cho các tin. Giải mã duy nhất đòi mọi chuỗi ghép hợp lệ có đúng một cách tách. Mã tiền tố chặt hơn, không từ nào là đoạn đầu của từ khác. Có thể dừng ngay khi gặp lá trên cây mã.
>Mã {0,10,110,111} tách 010111 thành 0,10,111. Với độ dài $l_i$ trên bảng D ký hiệu, tồn tại một mã tiền tố có các độ dài đó khi $\sum D^{-l_i}\le1$. Ở đây 1/2 + 1/4 + 1/8 + 1/8 = 1.
!Kraft xét bộ độ dài. Bộ {0,01,11} cũng có tổng Kraft 1 nhưng riêng cách gán này không tiền tố vì 0 đứng đầu 01.
?Độ dài nhị phân 1,2,2,3 có lập được mã tiền tố không? Sửa độ dài cuối có đủ không?
=Kraft bằng 1,125 nên không. Ba từ đầu đã dùng hết cây, tăng riêng từ cuối đến bất kỳ độ dài hữu hạn nào vẫn vượt 1. Có thể đổi thành 1,2,3,3.
*Từ nào là tiền tố thực sự của 1101001?|1101|01001|1010|1001|Bốn bit đầu là 1101. Hậu tố nằm cuối chuỗi.
#Huffman và hiệu suất mã
Cách Shannon chọn $l_i=\lceil-\log_2p_i\rceil$. Huffman tối thiểu hóa độ dài trung bình của mã tiền tố nhị phân từng ký hiệu. Mỗi bước ghép hai trọng số nhỏ nhất, đưa tổng trở lại đúng thứ tự. Gắn bit 0 và 1 rồi đọc từ gốc ra lá.
>Xác suất A,B,C,D là 0,4, 0,3, 0,2, 0,1. Ghép D+C = 0,3, rồi ghép với B thành 0,6, ghép A được 1. Một mã là A=0, B=10, C=110, D=111. Độ dài trung bình 1,9 bằng tổng các trọng số ghép 0,3+0,6+1. H ≈ 1,8464 nên hiệu suất H/L ≈ 97,18%.
!Đảo nhánh có thể cho chuỗi bit khác mà cùng độ dài. Với mã tối ưu nhị phân cho nguồn có ít nhất hai tin xác suất dương, $H\le\bar L<H+1$.
?Nguồn gồm năm ký hiệu đồng khả năng. Tìm L tối ưu mà không cần vẽ cây.
=Ghép 0,2+0,2 hai lần được 0,4 và 0,4. Sau đó 0,2+0,4 = 0,6, cuối cùng 0,4+0,6 = 1. Tổng chi phí 2,4 bit/ký hiệu. Độ dài 2,2,2,3,3 thỏa Kraft.
*Bốn tin đồng khả năng có L Huffman bằng bao nhiêu?|2|1|2,5|4|Cây cân bằng có bốn lá ở độ sâu 2, đạt đúng entropy.
##Mã chống nhiễu|Chương 3 tr. 42–88 · Kiến thức cần nhớ.txt · Đề giữa kì AT17
#Khoảng cách Hamming và giới hạn sửa lỗi
Trọng số là số bit 1. Khoảng cách giữa hai từ bằng trọng số XOR của chúng. Gọi d là khoảng cách nhỏ nhất giữa hai từ hợp lệ khác nhau. Mã phát hiện chắc chắn đến d−1 lỗi hoặc sửa chắc chắn đến $\lfloor(d-1)/2\rfloor$ lỗi vì các quả cầu sửa lỗi phải rời nhau.
>Mã {000,111} có d = 3. Nhận 101 cách 111 một bit, cách 000 hai bit nên giải thành 111 nếu giả sử tối đa một lỗi. Với M từ nhị phân dài n, sửa t lỗi đòi $M\sum_{i=0}^t\binom ni\le2^n$ theo cận Hamming.
!Không cộng hai mức đảm bảo độc lập. Cận Gilbert dùng việc chọn một từ rồi loại các từ cách nó dưới d, cho cận tồn tại $M\ge2^n/\sum_{i=0}^{d-1}\binom ni$ đối với một mã có thể xây dựng.
?Mã 16 từ dài 7 có thể thỏa cận Hamming cho một lỗi không? Hai lỗi thì sao?
=Một lỗi cần 16(1+7) = 128 đúng bằng 2⁷. Mã Hamming (7,4) đạt được. Hai lỗi cần 16(1+7+21) = 464, vượt không gian 128.
*Muốn sửa chắc hai lỗi, d nhỏ nhất là bao nhiêu?|5|2|3|4|Cần d ≥ 2t+1 để không có từ nhận cùng thuộc hai cầu bán kính t.
#Hamming (7,4) và hội chứng
Mã tuyến tính nhị phân sinh từ $c=uG$ và kiểm tra bằng $Hc^T=0$ trên GF(2). Nhận r = c + e thì hội chứng $s=Hr^T=He^T$. Nếu sai một bit i, s chính là cột i của H. Chọn các cột là biểu diễn nhị phân của chỉ số 1 đến 7.
>Đánh vị trí từ trái sang phải, kiểm tra chẵn tại 1,2,4. Đặt dữ liệu 1011 vào 3,5,6,7. Nhóm 1 kiểm 1,3,5,7 cho p₁=0. Nhóm 2 kiểm 2,3,6,7 cho p₂=1. Nhóm 4 kiểm 4,5,6,7 cho p₄=0. Từ mã 0110011.
!Đọc vị trí theo 4s₄+2s₂+s₁. Hội chứng 0 chỉ kết luận từ nhận thuộc mã. Nhiều lỗi có thể biến một từ hợp lệ thành từ hợp lệ khác.
?Nhận 0110001 theo quy ước trên. Sửa và lấy lại dữ liệu nếu sai tối đa một bit.
=Nhóm 1 chẵn, nhóm 2 lẻ, nhóm 4 lẻ. Giá trị 4+2 = 6. Đảo bit 6 thành 1, thu 0110011, đọc 3,5,6,7 được 1011.
*Với s₁=1, s₂=0, s₄=1, bit nghi sai là vị trí nào?|5|3|6|4|Tổng trọng số 1+4 = 5.
#Mã cyclic và phép chia đa thức
Quy ước bit trái ứng với bậc cao. Trên GF(2), cộng và trừ cùng là XOR. Với mã cyclic độ dài n, đa thức sinh g bậc r chia $x^n-1$. Mã hóa hệ thống bằng cách dịch thông tin r bit, chia cho g, rồi ghép phần dư đúng r bit vào thông tin gốc.
>Thông tin 1101, g = 1011. Dịch được 1101000. XOR với 1011000 còn 0110000, tiếp với 0101100 còn 0011100, với 0010110 còn 0001010, với 0001011 còn 0000001. Dư 001. Từ mã 1101001 chia hết cho g.
!Cần giữ cả số 0 đầu phần dư. Dư khác 0 báo lỗi. Để sửa cần ánh xạ hội chứng với mẫu lỗi được phép, không tự coi giá trị dư là số thứ tự bit.
?Lật bit cuối của ví dụ. Dư kiểm tra là gì? Mẫu lỗi nào không bị phát hiện?
=Lật bit cuối là cộng đa thức 1. Vì từ mã cũ dư 0 nên dư mới 001. Một mẫu lỗi khác 0 chia hết cho g, chẳng hạn 0001011, sẽ cho dư 0.
*Đa thức sinh bậc 4 trong mã hệ thống thêm bao nhiêu bit kiểm tra?|4|5|3|16|Dư có bậc nhỏ hơn 4, biểu diễn đủ bằng 4 hệ số.
##Tín hiệu và phổ|Chương 4 tr. 1–72 · Chương 4.docx · Slide AT16 C4
#Chuỗi Fourier, biến đổi và năng lượng
Tín hiệu tuần hoàn chu kỳ T có các vạch phổ tại k/T với hệ số $c_k=\frac1T\int_0^T x(t)e^{-j2\pi kt/T}dt$. Với tín hiệu hữu hạn năng lượng, dùng $X(f)=\int_{-\infty}^{\infty}x(t)e^{-j2\pi ft}dt$. Biến đổi ngược tích phân theo f với dấu mũ dương.
>Cosin biên độ 4 ở 50 Hz có hai vạch tại ±50 Hz, mỗi hệ số 2. Công suất trung bình là 2²+2² = 8 theo Parseval. Trễ τ nhân phổ với $e^{-j2\pi f\tau}$, giữ nguyên biên độ. Co thời gian x(at) cho phổ $X(f/a)/\lvert a\rvert$.
!Với tín hiệu hữu hạn năng lượng, $\int |x|^2dt=\int |X|^2df$. Sóng sin tồn tại vô hạn có năng lượng vô hạn nhưng công suất hữu hạn. Phân biệt f (Hz) và ω (rad/s).
?Xung cao 2 kéo dài 3 giây có năng lượng bao nhiêu? Nén thời gian thành x(2t) thì sao?
=E = 2²·3 = 12. Biên độ giữ nguyên còn thời lượng giảm một nửa nên E mới = 6. Phổ rộng ra hai lần theo trục tần số.
*Tần số cơ bản của tín hiệu có chu kỳ cơ bản 0,02 giây là gì?|50 Hz|20 Hz|100 Hz|0,02 Hz|f₀ bằng nghịch đảo T.
#Quá trình ngẫu nhiên, tự tương quan và mật độ phổ
Một quá trình ngẫu nhiên là họ biến ngẫu nhiên theo thời gian. Chọn một kết quả ta được một thể hiện. Dừng nghĩa rộng đòi trung bình không đổi và tự tương quan chỉ phụ thuộc độ trễ. Ergodic theo một đại lượng cho phép thay trung bình tập hợp bằng trung bình thời gian trên một thể hiện đủ dài cho đại lượng ấy.
>Với quá trình thực dừng nghĩa rộng, $R_X(\tau)=E[X(t)X(t+\tau)]$. Tại 0 có $R_X(0)=\sigma^2+\mu^2$. Định lý Wiener–Khinchin cho mật độ phổ công suất là biến đổi Fourier của R. Diện tích phổ hai phía bằng R(0).
!Trung bình bằng 0 chỉ nói quá trình đã quy tâm. Nhiễu trắng mô tả phổ phẳng, Gaussian mô tả phân phối. Hai thuộc tính khác nhau.
?Biết R(0) = 13 và μ = 3. Tính phương sai. Nếu phổ hai phía phẳng bằng 0,5 trên [−10,10] Hz và bằng 0 ngoài dải, công suất của quá trình thứ hai là gì?
=Phương sai = 13−9 = 4. Công suất quá trình thứ hai bằng diện tích 0,5·20 = 10. Không nhân đôi thêm vì đã lấy cả hai phía.
*Quá trình có trung bình 0 và R(0)=9 thì độ lệch chuẩn bằng bao nhiêu?|3|9|81|0|Phương sai bằng 9, độ lệch chuẩn là căn bậc hai.
#Tín hiệu giải tích và biến đổi Hilbert
Với tín hiệu thực x(t), lập $z(t)=x(t)+j\hat x(t)$ với phần mũ là biến đổi Hilbert. Theo quy ước phổ nhân $-j\,\mathrm{sgn}(f)$, phần tần số âm của z triệt tiêu. Đường bao là môđun z, pha tức thời là góc z, tần số tức thời là tốc độ biến thiên của pha liên tục chia 2π.
>Với $x(t)=3\cos(200\pi t)$, thành phần vuông pha là $3\sin(200\pi t)$, suy ra $z(t)=3e^{j200\pi t}$. Đường bao 3, tần số góc 200π rad/s và tần số 100 Hz.
!Góc pha bị cuộn ở ±π cần được tháo cuộn trước khi tính đạo hàm. Tại điểm biên độ bằng 0 pha không xác định.
?Tại một thời điểm z = 3 + 4j. Tìm đường bao và góc pha.
=Đường bao bằng căn của 9+16, tức 5. Pha atan2(4,3) ≈ 0,927 rad. Dùng atan2 để giữ đúng góc phần tư.
*Pha tăng đều 6π rad mỗi giây tương ứng tần số nào?|3 Hz|6 Hz|6π Hz|12 Hz|Một chu kỳ ứng với 2π rad.
#Lấy mẫu và biểu diễn hình học
Tín hiệu thực thông thấp giới hạn băng B Hz được tái tạo lý tưởng từ mẫu đều với $f_s>2B$. Phổ lặp theo chu kỳ fₛ. Khi các bản sao chồng nhau, tần số khác nhau có thể cho cùng dãy mẫu. Nội suy lý tưởng dùng tổng các hàm sinc dịch đến từng mẫu, còn hệ thật cần lọc trước lấy mẫu.
>Thành phần 900 Hz lấy mẫu ở 1000 Hz cho dãy cosin trùng với 100 Hz. Với cơ sở trực chuẩn, các hệ số tín hiệu tạo một vectơ. Bình phương chuẩn bằng tổng bình phương hệ số, cũng là năng lượng. Khoảng cách giữa hai vectơ đo mức khác nhau của hai tín hiệu.
!Mốc 2B là giới hạn lý thuyết. Lấy đúng 2B có thể gặp pha làm mất thành phần ở biên. Số bậc tự do xấp xỉ 2BT khi quan sát T giây.
?Âm thanh giới hạn 3,4 kHz, lấy 8000 mẫu/s, 8 bit/mẫu, một kênh. Kiểm tra lấy mẫu và tốc độ bit. Tính khoảng cách hai vectơ (1,2) và (4,6).
=8000 > 6800 nên đủ theo mô hình. Tốc độ chưa nén 64 kbit/s. Hiệu hai vectơ có độ lớn từng thành phần 3,4 nên khoảng cách là 5.
*Lấy mẫu 10 kHz, tần số Nyquist bằng bao nhiêu?|5 kHz|10 kHz|20 kHz|2,5 kHz|Tần số Nyquist của một bộ lấy mẫu bằng một nửa tốc độ lấy mẫu.
`);
