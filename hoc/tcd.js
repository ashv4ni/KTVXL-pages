register('tcd', String.raw`
##Số nguyên và đồng dư|baigiangTCD.pdf, tr. 2–275 · BaiTapToanChuyenDe.pdf, tr. 1–2
#Chia Euclid và chứng minh chia hết
Với $b>0$, các bội của b chia trục số thành những khoảng dài b. Chọn bội lớn nhất không vượt a, ta được duy nhất $a=bq+r,\ 0\le r<b$. Hai số cùng phần dư khi và chỉ khi hiệu của chúng chia hết cho b. Đây là lý do ta có thể thay số lớn bằng số dư trong tổng hoặc tích.
>Chia −37 cho 5. Bội sát bên trái là −40 nên q = −8, r = 3. Khi chứng minh $n^3-n$ chia hết cho 6, phân tích thành $(n-1)n(n+1)$. Ba số liên tiếp luôn có một số chẵn và một bội của 3. Vì 2 và 3 nguyên tố cùng nhau, tích chia hết cho 6.
!Một số chia hết cho 4 và 6 chỉ chắc chắn chia hết cho BCNN là 12. Muốn nhân các môđun, cần xét ước chung.
?Chứng minh $n^2+3n+2$ luôn chẵn. Tìm dư của −85 khi chia cho 12.
=Biểu thức là $(n+1)(n+2)$, có một thừa số chẵn. Viết −85 = 12(−8) + 11, nên dư 11.
*Phần dư Euclid của −19 khi chia cho 7 bằng bao nhiêu?|2|−5|5|−2|Bội −21 đứng ngay bên trái −19. Hiệu là 2.
#ƯCLN, Bézout và phương trình nguyên
Nếu $a=qb+r$ thì mọi ước chung của a,b cũng chia r và ngược lại. Lặp cặp (b,r) tới khi dư 0. Dư khác 0 cuối là d = ƯCLN. Thế ngược cho $au+bv=d$. Vì mọi tổ hợp nguyên đều chia hết cho d, phương trình $ax+by=c$ có nghiệm nguyên đúng khi d chia c.
>Giải 84x + 30y = 18. Chia liên tiếp được 84 = 2·30 + 24, 30 = 24 + 6. Vậy 6 = 3·30 − 84. Nhân 3 cho nghiệm (−3,9). Tăng x thêm 30/6, giảm y đi 84/6 thì tổng bất biến. Mọi nghiệm là $(−3+5t,9−14t)$ với t nguyên.
!Nếu đề cần nghiệm không âm, giao hai miền điều kiện của t. Ở ví dụ trên t phải ≥ 1 và ≤ 0 nên không có.
?Tìm ƯCLN, BCNN của 252 và 105. Có nghiệm nguyên cho 252x + 105y = 14 không?
=252 = 2·105 + 42, 105 = 2·42 + 21, 42 = 2·21. ƯCLN 21, BCNN = 252·105/21 = 1260. Vì 21 không chia 14 nên vô nghiệm.
*Phương trình nào có nghiệm nguyên?|18x + 24y = 30|18x + 24y = 22|18x + 24y = 20|18x + 24y = 25|Các tổ hợp tạo đúng các bội của ƯCLN(18,24) = 6.
#Thừa số nguyên tố và hàm số học
Mỗi n > 1 có phân tích nguyên tố duy nhất, trừ thứ tự. Tìm ước bằng cách thử đến căn bậc hai vì trong một cặp tích bằng n phải có ít nhất một số không vượt căn. Với $n=\prod p_i^{a_i}$, mỗi ước chọn số mũ từ 0 tới $a_i$ độc lập.
Số ước $\tau(n)=\prod(a_i+1)$, tổng ước $\sigma(n)=\prod(1+p_i+\cdots+p_i^{a_i})$. Hàm Euler $\varphi(n)=n\prod(1-1/p_i)$ đếm các số từ 1 đến n nguyên tố cùng nhau với n. Công thức loại lần lượt bội của từng nguyên tố khác nhau.
>Với 72 = 2³·3² có 4·3 = 12 ước, tổng 15·13 = 195. Trong 72 số, bỏ bội 2 còn 36, bỏ tiếp phần chia hết cho 3 còn 24.
!Các hàm này nhân được trên hai đối số nguyên tố cùng nhau. Chẳng hạn φ(4) = 2 khác φ(2)².
?Tính cả ba hàm cho 60. Viết cách kiểm lại bằng liệt kê.
=60 = 2²·3·5 nên τ = 3·2·2 = 12, σ = 7·4·6 = 168, φ = 60·1/2·2/3·4/5 = 16. Các cặp ước là (1,60), (2,30), (3,20), (4,15), (5,12), (6,10).
*Bao nhiêu số từ 1 đến 45 nguyên tố cùng nhau với 45?|24|30|18|36|45 = 3²·5. Nhân 45 với 2/3 rồi với 4/5.
#Fermat, Euler và số mũ lớn
Trong hệ thặng dư nguyên tố cùng nhau với m, nhân mỗi phần tử với a khả nghịch chỉ hoán vị tập ấy. Nhân tất cả rồi khử tích cho $a^{\varphi(m)}\equiv1\pmod m$. Khi m là số nguyên tố p, φ(p) = p−1. Dạng $a^p\equiv a\pmod p$ đúng cả khi p chia a.
>Để tìm $3^{100}$ modulo 13, có 3³ ≡ 1 nên 100 = 3·33 + 1 cho dư 3. Với $2^{100}$ modulo 12, dãy từ số mũ 2 là 4, 8, 4, 8 nên dư 4. Không thể áp dụng Euler trực tiếp vì ƯCLN(2,12) = 2.
!Khi chưa thấy chu kỳ, bình phương liên tiếp rồi nhân các lũy thừa ứng với bit 1 của số mũ. Cách này luôn hợp lệ.
?Tìm hai chữ số cuối của $7^{123}$. Chứng minh $5\mid n^5-n$ với mọi n nguyên.
=7² = 49 và 7⁴ ≡ 1 modulo 100. Số mũ 123 dư 3 khi chia 4 nên kết quả là 343 dư 43. Phần sau dùng dạng Fermat với p = 5 cho mọi n.
*Dư của $11^{45}$ modulo 14 là gì?|1|11|9|13|11² ≡ 9 và 11³ ≡ 99 ≡ 1. Số mũ chia hết cho 3.
#Nghịch đảo và phương trình một ẩn
Chia cả hai vế của đồng dư bằng một số nghĩa là nhân với nghịch đảo. Nghịch đảo của a modulo m tồn tại đúng khi ƯCLN(a,m) = 1, do Bézout. Với $ax\equiv b\pmod m$, đặt d = ƯCLN(a,m). Nếu d không chia b thì vô nghiệm. Nếu chia hết, chia cả a, b, m cho d trước khi đảo.
>12x ≡ 6 (mod 9). Chia cho 3 được 4x ≡ 2 (mod 3), suy ra x ≡ 2 (mod 3). Trong khoảng từ 0 đến 8 có ba nghiệm 2,5,8. Thử 12·5 = 60 dư 6.
!Đề hỏi modulo ban đầu phải liệt kê đủ d lớp nghiệm. Viết duy nhất x ≡ 2 (mod 9) làm rơi hai lớp.
?Giải 10x ≡ 4 (mod 14), rồi đổi vế phải thành 5.
=Chia 2 được 5x ≡ 2 (mod 7). Nghịch đảo của 5 là 3 nên x ≡ 6 (mod 7). Hai lớp 6 và 13 modulo 14. Với 5 thì vô nghiệm vì 2 không chia 5.
*Nghịch đảo của 17 modulo 43 là số nào?|38|5|26|17|43 = 2·17 + 9, 17 = 9 + 8, 9 = 8 + 1. Thế ngược cho 1 = 2·43 − 5·17 nên lấy −5 ≡ 38.
#Ghép đồng dư và định lý phần dư Trung Hoa
Viết $x=a+mt$, thay vào điều kiện $x\equiv b\pmod n$. Bài toán trở về $mt\equiv b-a\pmod n$. Có nghiệm khi hai số dư bằng nhau modulo ƯCLN(m,n). Khi có nghiệm, chu kỳ mới là BCNN(m,n). Ghép tiếp từng phương trình còn lại.
>Hệ x ≡ 5 (mod 8), x ≡ 1 (mod 12), x ≡ 1 (mod 10). Đặt x = 5 + 8t, có 8t ≡ −4 (mod 12) nên t ≡ 1 (mod 3). Vậy x = 13 + 24u. Điều kiện cuối cho 4u ≡ −12 (mod 10), suy ra u ≡ 2 (mod 5). Kết quả x ≡ 61 (mod 120).
!Khi các môđun đôi một nguyên tố cùng nhau, có thể dùng $M=\prod m_i$, $M_i=M/m_i$ và cộng các $a_iM_i(M_i^{-1}\bmod m_i)$ rồi lấy dư theo M. Đảo riêng từng $M_i$ theo $m_i$.
?Một số chia 6 dư 4, chia 9 dư 7. Tìm số dương nhỏ nhất và chu kỳ.
=Đặt x = 4 + 6t. Có 6t ≡ 3 (mod 9), nên 2t ≡ 1 (mod 3) cho t ≡ 2 (mod 3). Suy ra x = 16 + 18k.
*Hệ x ≡ 2 (mod 6), x ≡ 5 (mod 8) có bao nhiêu nghiệm trong [0,23]?|0|1|2|4|Hai số dư khác tính chẵn lẻ. Điều kiện tương thích modulo 2 bị vi phạm.
##Logic và đại số Boole|baigiangTCD.pdf, tr. 276–444 · Bài tập, tr. 3–5
#Kéo theo, tương đương và dạng chuẩn
$P\to Q$ chỉ sai khi P đúng và Q sai. Do đó nó bằng $\neg P\lor Q$ và tương đương phản đảo $\neg Q\to\neg P$. Dạng chuẩn tuyển (DCTT) là tuyển các hội. Dạng chuẩn hội (DCTH) là hội các tuyển. Để chuyển, khử kéo theo, đẩy phủ định vào bằng De Morgan, rồi phân phối.
>Với $F=(p\lor q)\land\neg p$, biểu thức đã ở DCTH. Phân phối được $(p\land\neg p)\lor(q\land\neg p)$, rút gọn còn $q\land\neg p$. Chỉ hàng p = 0, q = 1 cho F đúng.
!Cần dạng đầy đủ thì mỗi hạng phải chứa đủ biến. DCTT lấy các hàng bằng 1, biến mang dấu phủ định nếu bit bằng 0. DCTH lấy hàng 0 và đảo quy ước dấu.
?Viết DCTT đầy đủ và DCTH đầy đủ cho $p\leftrightarrow q$.
=Các hàng 00 và 11 đúng nên DCTT là $(\neg p\land\neg q)\lor(p\land q)$. Các hàng 01 và 10 sai nên DCTH là $(p\lor\neg q)\land(\neg p\lor q)$.
*Phủ định của “nếu p thì q” là gì?|$p\land\neg q$|$\neg p\lor q$|$q\to p$|$\neg q\to\neg p$|Cần đúng tiền đề và sai kết luận để tạo phản ví dụ.
#Suy diễn và lượng từ
Một suy diễn hợp lệ khi mọi cách gán làm các giả thiết đúng đều làm kết luận đúng. Có thể chứng minh bằng luật tách (p và p → q cho q), phản chứng hoặc tìm một mô hình bác bỏ. Ký hiệu ∀ là mọi, ∃ là có ít nhất một. Miền xét quyết định chân lý.
>Trên số nguyên, $\forall x\exists y:y>x$ đúng vì lấy y = x + 1. Đổi thành $\exists y\forall x:y>x$ lại sai vì chọn x = y. Thứ tự cho biết y có được phụ thuộc vào x hay không.
!Phủ định đi qua lượng từ phải đổi ∀ và ∃. Từ q và p → q không suy ra p, vì p sai và q đúng vẫn thỏa cả hai.
?Phủ định “mọi sinh viên đều có một môn mình thích”. Từ $p\to q,\ q\to r,\ \neg r$ suy ra gì?
=Có ít nhất một sinh viên không thích bất kỳ môn nào, tức $\exists x\forall y:\neg L(x,y)$ với miền sinh viên và môn học. Dùng modus tollens hai lần suy ra ¬q rồi ¬p.
*Trên ℝ, phát biểu nào đúng?|∀x ∃y, x+y=0|∃y ∀x, x+y=0|∀x, x²>0|∃x, x²<0|Mỗi x có đối số y = −x. Một y cố định không thể làm được cho mọi x.
#Hàm Boole, cổng logic và Karnaugh
Một hàm n biến gán một bit cho từng hàng trong $2^n$ hàng nên có $2^{2^n}$ hàm. Trong biểu thức Boole, cộng là OR, nhân là AND, gạch trên là NOT. Bản đồ Karnaugh xếp cột theo Gray 00, 01, 11, 10 để mỗi cặp kề chỉ đổi một bit. Hai biên đối diện cũng kề nhau.
>Với thứ tự xyz, $F=\Sigma m(0,2,4,6,7)$. Bốn hàng chẵn có z = 0 cho $\bar z$. Ghép 6 (110) và 7 (111) cho xy. Mạch thực hiện $\bar z+xy$ bằng một NOT, một AND, một OR. Việc dùng lại ô 6 là hợp lệ.
!Nhóm phải là hình chữ nhật có 1,2,4,8… ô. Không ghép chéo. Chọn nhóm thiết yếu trước rồi phủ đủ các ô 1 còn lại.
?Rút gọn $F=\Sigma m(1,3,5,7)$ trên xyz. Thực hiện kết quả bằng một loại cổng NAND.
=Cả bốn chỉ số đều lẻ, tức z = 1, x và y tùy ý nên F = z. NAND(z,z) = ¬z, đưa kết quả vào cả hai đầu vào một NAND nữa để thu lại z.
*Có bao nhiêu hàm Boole hai biến?|16|4|8|32|Có 4 dòng đầu vào. Mỗi dòng chọn một trong hai giá trị độc lập.
##Thông tin toán|baigiangTCD.pdf, tr. 445–505 · Bài tập, tr. 5–7
#Lượng tin và entropy của phép thử
Một sự kiện càng hiếm càng gây bất ngờ. Muốn lượng tin của hai kết quả độc lập cộng được, ta lấy âm log xác suất vì xác suất chung là tích. $I(x)=-\log_2p(x)$ và $H(X)=\sum p(x)I(x)$. Quy ước $0\log 0=0$. Với n khả năng, $0\le H\le\log_2 n$, dấu bằng bên phải khi đồng xác suất.
>Nguồn phát ba ký hiệu với xác suất 1/2, 1/4, 1/4. Lượng tin lần lượt 1,2,2 bit, trung bình 1,5 bit. Nếu dùng log thập phân như một số ví dụ cuối slide thì kết quả là 1,5·log₁₀2 ≈ 0,4515 hartley.
!Phải ghi cơ số và đơn vị. Khi xác suất thay đổi, không lấy trung bình cộng các lượng tin.
?So sánh độ bất định của đồng xu cân bằng và đồng xu có xác suất ngửa 0,9.
=Đồng xu cân bằng cho 1 bit. Đồng xu lệch cho $-0{,}9\log_2 0{,}9-0{,}1\log_2 0{,}1\approx0{,}469$ bit. Một kết quả sấp hiếm có lượng tin lớn nhưng xuất hiện ít.
*Biết chắc kết quả trước khi thử thì H bằng bao nhiêu?|0 bit|1 bit|Vô hạn|−1 bit|Chỉ có một xác suất 1, nên −log₂1 = 0.
#Bảng phân phối chung và thông tin tương hỗ
Từ bảng $p_{ij}$, cộng hàng lấy phân phối X và cộng cột lấy Y. Tính H(X,Y) bằng cách coi mỗi ô là một kết quả. Quy tắc dây chuyền $H(X,Y)=H(X)+H(Y\mid X)$ xuất phát từ $p(x,y)=p(x)p(y\mid x)$. Lượng giảm bất định là $I(X;Y)=H(X)+H(Y)-H(X,Y)$.
>Hai hàng là (1/2, 1/4) và (0, 1/4). X có biên (3/4,1/4), Y có biên (1/2,1/2). Vậy H(X) ≈ 0,8113, H(Y) = 1, H(X,Y) = 1,5. H(X|Y) = 0,5, H(Y|X) ≈ 0,6887 và I ≈ 0,3113 bit.
!Hai entropy có điều kiện thường khác nhau. Kiểm tra $0\le I\le\min(H(X),H(Y))$ và tổng các ô bằng 1.
?Bảng có hai hàng (1/8, 1/4, 1/8) và (1/4, 1/8, 1/8). Tính I theo bit.
=Biên hàng (1/2,1/2) cho 1. Biên cột (3/8,3/8,1/4) cho 1,56128. Bốn ô 1/8 và hai ô 1/4 cho H chung = 2,5. I ≈ 0,06128 bit.
*X có H = 2 bit, Y là bản sao chính xác của X. H(X,Y) bằng bao nhiêu?|2 bit|4 bit|0 bit|1 bit|Y không mang thêm bất định khi đã biết X. Dùng quy tắc dây chuyền.
#Entropy vi phân
Với mật độ liên tục, trước hết kiểm tra $f\ge0$ và $\int f=1$. Đặt $h(X)=-\int f(x)\log_2 f(x)\,dx$. Mật độ có thể lớn hơn 1 nên h có thể âm. Đổi tỉ lệ đo $Y=aX+b$ với a khác 0 làm h tăng $\log_2\lvert a\rvert$.
>Bài 11 cuối tập bài tập cho $f(x)=2x/3$ trên [1,2]. Tích phân mật độ là $(4-1)/3=1$. Tách log và dùng $\int x\ln x\,dx=x^2\ln x/2-x^2/4$. Suy ra $h=\log_2(3/2)-4/3+1/(2\ln2)\approx-0{,}027$ bit.
!Đừng thay mật độ tại một điểm vào công thức xác suất rời rạc. Đại lượng liên tục phụ thuộc đơn vị đo.
?X đều trên [0,4], Y = X/8. Tính h(X) và h(Y).
=Mật độ đều trên đoạn dài L bằng 1/L, nên h = log₂L. Hai đoạn dài 4 và 1/2 cho 2 và −1 bit. Chênh lệch là −3 đúng bằng log₂(1/8).
*Dịch X thành X + 7 làm h thay đổi thế nào?|Giữ nguyên|Tăng 7|Tăng log₂7|Giảm 7|Dịch trục chỉ đổi vị trí mật độ. Độ rộng và tích phân không đổi.
`);
