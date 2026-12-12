register('ttattt', String.raw`
##Số học nhiều từ máy|Thuat_Toan_Trong_ATTT_Bai_Giang ver 3.pptx, slide 6–74 · Bài thực hành 18, 31–33, 38, 41–44
#Biểu diễn số lớn và cộng trừ có nhớ
Mỗi từ W bit biểu diễn một chữ số cơ số $b=2^W$. Với p nguyên tố, phần tử của Fₚ là các lớp dư modulo p. Để chứa 0 đến p−1 cần $t=\lceil\log_2p/W\rceil$ từ. Giá trị $a=\sum_{i=0}^{t-1}a_i b^i$. Khi viết số thường ta đặt từ cao bên trái, còn trong vòng lặp nên đặt a[0] là từ thấp.
>W = 8, 1000 = 3·256 + 232 và 500 = 1·256 + 244. Cộng từ thấp 232 + 244 = 476 cho 220 nhớ 1. Từ cao 3 + 1 + 1 = 5. Hai từ (5,220) biểu diễn 1500. Khi trừ, nếu hiệu âm cộng b rồi mượn 1 ở từ kế.
!Tổng nguyên cần giữ nhớ cuối. Nếu làm trong Fₚ và 0 ≤ a,b < p, sau cộng phải trừ p khi tổng ≥ p, sau trừ phải cộng p khi hiệu âm. Tràn cơ số máy khác giảm theo p.
?W = 4, t = 2. Tính 250 + 17 dưới dạng từ cao trước và tính kết quả modulo 251.
=250 = (15,10), 17 = (1,1). Tổng thấp 11, cao 16 thành 0 nhớ 1. Giá trị nguyên (1,0,11) là 267. Trừ 251 còn 16, tức (1,0).
*W = 8, số 256 cần ít nhất bao nhiêu từ?|2|1|8|3|Một từ chỉ chứa từ 0 đến 255, nên phải dùng (1,0).
#Nhân, bình phương và giảm theo môđun
Tích $a_i b_j$ đóng góp ở vị trí i+j. Cộng vào ô hiện có cùng nhớ, lấy phần dư theo cơ số làm chữ số và chuyển thương lên. Nhân thông thường t từ cần t² tích con và tối đa 2t từ kết quả. Khi bình phương, chỉ tính một lần từng tích chéo rồi nhân đôi.
>Trong cơ số 10, 23·14 có các hệ số từ thấp là 12, 11, 2. Tách 12 giữ 2 nhớ 1, hàng chục thành 12 giữ 2 nhớ 1, hàng trăm thành 3. Kết quả 322. Trong cơ số máy, phép tách tương tự.
!Ô trung gian phải đủ rộng cho tích, giá trị cũ và nhớ. Với môđun đặc biệt $p=2^k-c$, phần cao có thể gấp về bằng $2^k\equiv c\pmod p$ rồi chuẩn hóa.
?Rút gọn 1000 modulo 31 bằng cách gấp phần cao. Giải thích vì sao có thể lặp.
=31 = 2⁵−1. Viết 1000 = 31·32 + 8, thay 32 bằng 1 còn 39. Lặp 39 = 1·32 + 7 thành 8. Mỗi bước giữ cùng lớp dư và làm số nhỏ đi nếu có phần cao.
*Bình phương một số có 4 từ cần bao nhiêu tích từ khác nhau nếu tận dụng đối xứng?|10|16|8|6|Có 4 tích đường chéo và 6 cặp chỉ số khác nhau.
#Hai cách tránh chia lặp lại
Barrett tiền tính gần đúng nghịch đảo của p bằng số nguyên cố định. Với $0\le z<B$, dùng $\mu=\lfloor B/p\rfloor$, $q=\lfloor z\mu/B\rfloor$. Vì sai số thương nhỏ hơn 1 nên $z-qp$ nằm trong [0,2p). Trừ p thêm một lần nếu cần. Đây là dạng đơn giản để hiểu phép xấp xỉ thương.
>Chọn B = 256, p = 13, z = 143. μ = 19, q = 10, dư tạm 13, chỉnh về 0. Montgomery chọn R > p, gcd(R,p)=1, $p'=-p^{-1}\bmod R$. Với $0\le T<pR$, lấy $m=Tp'\bmod R$, $u=(T+mp)/R$. Tử chia hết R, kết quả đồng dư $TR^{-1}$ modulo p. Nếu u ≥ p thì trừ p.
!Trong miền Montgomery, x được lưu dạng xR mod p. Nhân hai biểu diễn rồi giảm một lần vẫn còn đúng một thừa số R. Phải đổi về khi xuất.
?Với p = 13, R = 16 và T = 20, tính REDC(T).
=13·5 ≡ 1 (mod 16), nên p′ = 11. m = 220 mod 16 = 12. u = (20+156)/16 = 11. Kiểm 11·16 ≡ 20 (mod 13).
*Để R là lũy thừa 2 trong Montgomery, p > 1 phải thế nào?|Lẻ|Chẵn|Là bình phương|Chia hết cho R|p và R phải nguyên tố cùng nhau để nghịch đảo tồn tại.
#Euclid mở rộng và nghịch đảo hàng loạt
Trong Euclid mở rộng, theo dõi mỗi dư dưới dạng ax+by. Nếu r mới bằng dư trước trừ q lần dư hiện tại thì cặp hệ số cũng cập nhật như vậy. Khi dư cuối d = 1, hệ số của a là nghịch đảo modulo b. Chuẩn hóa về khoảng 0 đến b−1.
>Đảo 7 modulo 26. 26 = 3·7 + 5, 7 = 5 + 2, 5 = 2·2 + 1. Thế ngược được 1 = 3·26 − 11·7, nên nghịch đảo là 15. Tích 7·15 dư 1.
!Đảo nhiều phần tử khác 0 trong Fₚ có thể lập tích tiền tố, đảo tổng tích một lần rồi đi lùi. Tại i, lấy nghịch đảo tích đến i nhân với tích trước i để thu nghịch đảo riêng. Bỏ qua và báo riêng số 0.
?Đảo [2,3,4] trong F₇ chỉ với một phép nghịch đảo.
=Tích tiền tố 2,6,3. Đảo 3 được 5. Nghịch đảo của 4 là 5·6 mod 7 = 2. Cập nhật 5·4 mod 7 = 6. Nghịch đảo 3 là 6·2 mod 7 = 5. Cập nhật 6·3 mod 7 = 4, chính là nghịch đảo 2. Kết quả [4,5,2].
*Số nào không có nghịch đảo modulo 15?|6|2|4|7|ƯCLN(6,15) = 3 khác 1.
#Bình phương và nhân qua một ví dụ RSA nhỏ
Để tính $a^k\bmod n$, duy trì kết quả r = 1 và cơ số b = a mod n. Khi k lẻ, nhân r với b. Sau mỗi lượt bình phương b và lấy phần nguyên k/2. Mọi tích đều giảm modulo n. Đại lượng $r b^k$ luôn cùng lớp dư với lũy thừa ban đầu, số lượt tăng theo số bit của k.
>7¹³ mod 23. Các lũy thừa 1,2,4,8 có dư lần lượt 7,3,9,12. Vì 13 = 8+4+1, lấy 12·9·7 mod 23 = 20. Trong ví dụ RSA học số học, p=5, q=11 cho n=55, φ=40. Chọn e=3, d=27 vì 3·27 ≡ 1 mod 40. Với m=8, c=8³ mod 55 = 17, rồi 17²⁷ mod 55 = 8.
!Ví dụ nhỏ chỉ minh họa phép toán. Câu 43 trong bản bài tập ghi a mũ p nhưng thiếu p. Khi viết hàm hãy để p là tham số và ghi rõ giá trị thử.
?Tính $3^{13}\bmod17$ bằng các bình phương liên tiếp và xác định kết quả có nguyên tố không.
=Dư của 3,3²,3⁴,3⁸ là 3,9,13,16. Tích 16·13·3 dư 12. Vì 12 chia hết cho 2 và lớn hơn 2 nên là hợp số.
*Với k = 0, n > 1 và a khác 0, trả về gì?|1|0|a|n|Tích rỗng bằng 1, không cần vào vòng lặp.
#Đa thức trên GF(2³)
Dùng ba bit làm hệ số của $x^2,x,1$. Cộng và trừ bằng XOR vì 1+1 = 0 trên GF(2). Muốn nhân, nhân đa thức không nhớ rồi chia lấy dư cho đa thức bất khả quy g bậc 3. Euclid mở rộng trên đa thức cũng tìm được nghịch đảo khi ƯCLN bằng 1.
>Chọn $g=x^3+x+1$. Khi đó $x^3=x+1$ trong trường. Tích $(x^2+1)(x+1)=x^3+x^2+x+1$ rút thành $x^2$. Do $x(x^2+1)=x^3+x=1$ nên 101 là nghịch đảo của 010.
!GF(2³) không phải số nguyên modulo 8. Phép nhân 010 với 010 cho 100, nhưng 100 với 010 giảm thành 011.
?Tìm nghịch đảo của x+1 cùng g bằng cách chia có dư.
=$g=(x+1)(x^2+x)+1$. Trong đặc số 2, chuyển vế không đổi dấu nên $(x+1)(x^2+x)\equiv1$. Kết quả 110.
*101 cộng 111 trong trường này bằng gì?|010|100|1100|001|Thực hiện XOR theo từng vị trí, không truyền nhớ.
##Số nguyên tố và bài lập trình|Slide 75–153 · Thuật-toán-Trong-ATTT-_Gui-Sinh-vien.docx, câu 1–30 và 39–45
#Sàng Eratosthenes và truy vấn đoạn
Thử một n bằng cách loại n < 2, thử các ước i từ 2 tới khi i² > n. Với nhiều truy vấn, lập bảng nguyên tố đến N. Khi gặp p chưa gạch, gạch từ p² theo bước p vì mọi bội nhỏ hơn đã có ước nguyên tố nhỏ hơn. Sàng mất $O(N\log\log N)$ thời gian và O(N) bộ nhớ.
>Đến 20, gạch bội 2 từ 4, bội 3 từ 9 rồi dừng. Còn 2,3,5,7,11,13,17,19. Tạo mảng đếm và tổng tiền tố. Đoạn [10,17] có tổng bằng tổng tới 17 trừ tổng tới 9, tức 41.
!Sàng đoạn [L,R] dùng các p ≤ √R, gạch từ $\max(p^2,\lceil L/p\rceil p)$. Loại mọi phần tử dưới 2. Để kiểm tra một tổng các số nguyên tố có thể phải vượt cỡ bảng.
?Liệt kê số nguyên tố sinh đôi không vượt 20 và tìm cặp cách nhau ít nhất trong danh sách tất cả nguyên tố đến 20.
=Cặp sinh đôi là (3,5),(5,7),(11,13),(17,19). Khi đã sắp, khoảng cách nhỏ nhất xuất hiện giữa hai phần tử kề. 2 và 3 cách nhau 1. Với mảng cho phép trùng, khoảng cách nhỏ nhất có thể là 0.
*Sàng đến 100, bắt đầu gạch bội của 7 chưa cần xử lý trước đó tại đâu?|49|7|14|42|Mọi bội kp với 2 ≤ k < p đã có thừa số nguyên tố nhỏ hơn p.
#Nhận dạng qua số ước và xử lý cặp
Nếu $n=\prod p_i^{e_i}$ thì số ước là tích (eᵢ+1). Đúng ba ước khi n=p², đúng bốn ước khi n=p³ hoặc pq với p,q nguyên tố khác nhau. Số mạnh mẽ đòi mọi nguyên tố chia n đều có số mũ ít nhất 2. Khi cần các ước thực sự hãy trừ chính n khỏi tổng ước.
>Với 24 = 2³·3, số ước 8, tổng ước 15·4 = 60, hai ước nguyên tố khác nhau có tổng 5. Biểu thức câu 3 cho 24+60+8−5−2 = 85. Với bài cặp chỉ số, duyệt i < j và thử nguyên tố của ƯCLN hai giá trị.
!Giá trị bằng nhau ở hai vị trí vẫn tạo một cặp chỉ số. Đề yêu cầu các cặp giá trị khác nhau thì phải loại trùng theo giá trị.
?Liệt kê số có đúng bốn ước đến 20. Đếm cặp có ƯCLN nguyên tố của [6,10,15,21].
=Các số là 6,8,10,14,15. Sáu ƯCLN theo thứ tự cặp là 2,3,3,5,1,3. Có 5 cặp đạt, loại cặp (10,21).
*Đâu là số có đúng 3 ước dương?|49|27|6|16|49 = 7² có các ước 1,7,49. Số 27 là lập phương nguyên tố nên có 4 ước.
#Tổng, phân tích và tìm chu kỳ
Ở câu 22 đặt $v_i=F(i)$. Khi đi tới j, phần mới của tổng cặp bằng $v_j$ nhân tổng mọi giá trị trước j. Cập nhật tổng tiền tố sau khi cộng đóng góp. Ở câu 25, đặt trạng thái (k,s) có thể dùng k số nguyên tố tạo tổng s. Bắt đầu từ (0,0), thêm từng nguyên tố và lưu lựa chọn để truy vết.
>Đoạn [2,5] cho 2,3,0,5. Tổng cặp = 2·3 + 5·(2+3) = 31. Khi phân tích thừa số nhỏ, thử chia lặp để lấy đủ số mũ. Ý tưởng ρ của Pollard là xét dãy lặp hữu hạn, chạy Floyd một bước và hai bước, rồi tính ƯCLN hiệu với n để tìm ước không tầm thường.
!Nếu ƯCLN bằng n, lần thử ρ không tách được thừa số. Với bài tổng M nguyên tố phải ghi có cho lặp không. Ví dụ 10 = 2+3+5 trong đề không tự quyết định điều này.
?Dùng f(x) = (x²+1) mod 91, bắt đầu hai con trỏ cùng bằng 2. Tính ƯCLN sau lượt đầu. Tìm cách viết 9 thành tổng ba nguyên tố khác nhau nếu có.
=Chậm tới 5, nhanh tới 26. ƯCLN(21,91) = 7 nên 91 = 7·13. Ba số nguyên tố khác nhau nhỏ nhất là 2,3,5 đã có tổng 10. Cho lặp thì 9 = 3+3+3.
*Trong tổng các cặp i < j, lúc nào cộng vⱼ vào tổng tiền tố?|Sau khi tính đóng góp j|Trước khi nhân với vⱼ|Sau khi hết mảng|Chỉ khi j chẵn|Thêm trước sẽ tính thừa cặp (j,j).
#Fermat, Carmichael và Miller–Rabin
Với n lẻ > 3 và 2 ≤ a ≤ n−2, nếu $a^{n-1}\not\equiv1\pmod n$ thì n hợp số. Chiều ngược lại không đúng. Hợp số Carmichael qua Fermat với mọi cơ sở nguyên tố cùng nhau với nó. Theo tiêu chuẩn Korselt, n hợp số phải không chứa bình phương nguyên tố và p−1 chia n−1 với mọi p nguyên tố chia n.
>Miller–Rabin viết n−1 = 2ˢd với d lẻ. Tính x = aᵈ mod n. Qua vòng nếu x = 1 hoặc −1 modulo n, hoặc có lần bình phương tiếp theo trong s−1 lần ra −1. Với n=57, a=2, ta có 56=8·7. Dãy 14,25,55 không có 56 và không bắt đầu bằng 1, nên 57 hợp số.
!Với một hợp số lẻ cố định, t vòng chọn cơ sở đều độc lập cho xác suất lọt qua tối đa $4^{-t}$. Đây không phải xác suất hậu nghiệm n là hợp số. Xử lý riêng 2,3, số chẵn và n < 2.
?Xác nhận 561 là Carmichael và tính số vòng đủ cho cận một phần triệu.
=561 = 3·11·17, ba thừa số phân biệt. 2,10,16 cùng chia 560. Vì 4¹⁰ = 1 048 576 và 4⁹ = 262 144, cần 10 vòng cho cận đã nêu.
*Với n = 97, cặp (s,d) đúng là gì?|(5,3)|(3,12)|(4,6)|(6,1)|96 = 32·3, d phải lẻ.
##Đối sánh mẫu|Slide 154–208 · Bài 36–37 · testcase-BoyerMoore.txt và ghi chú KMP
#Vét cạn và bảng tiền tố KMP
Với văn bản dài n và mẫu dài m > 0, vét cạn thử n−m+1 độ lệch nếu n ≥ m, tệ nhất O(nm). KMP lưu π[i], độ dài tiền tố thực sự dài nhất của mẫu cũng là hậu tố của đoạn từ 0 tới i. Khi sai sau j ký tự đã khớp, thay j bằng π[j−1] và thử lại chính ký tự văn bản này.
>Mẫu ABABAC có π = [0,0,1,2,3,0]. Với đoạn ABABA đã khớp nhưng gặp B thay cho C, giữ hậu tố ABA độ dài 3. B khớp vị trí 3 của mẫu, không đọc lùi văn bản. Tổng thời gian dựng và tìm O(m+n).
!Sau khi khớp đủ mẫu, nếu muốn tìm cả lần chồng lấp thì đặt j = π[m−1]. Một số bảng trong bài giảng dùng chỉ số −1 cho trạng thái rỗng, cần dùng quy ước nhất quán.
?Tính π của AAA và mọi vị trí bắt đầu trong AAAAA, đếm từ 0.
=π = [0,1,2]. Tìm thấy ở 0 rồi giữ lại 2 ký tự khớp để phát hiện tiếp ở 1 và 2. Tổng 3 lần.
*π cuối của ABABA bằng bao nhiêu?|3|5|2|0|ABA vừa là tiền tố vừa là hậu tố, còn cả chuỗi không phải tiền tố thực sự.
#Boyer–Moore và luật ký tự xấu
So mẫu từ phải sang trái. Nếu sai tại chỉ số j với ký tự văn bản c, gọi last(c) là vị trí phải nhất của c trong mẫu, −1 nếu vắng. Luật ký tự xấu cho bước $\max(1,j-last(c))$. Bản đầy đủ kết hợp luật hậu tố tốt để giữ lại đoạn cuối đã khớp khi có thể.
>Mẫu ABCA, cửa sổ XBCX. Sai cuối tại j = 3, X không có nên dịch 4. Nếu cửa sổ XBCB thì B ở vị trí 1 của mẫu, dịch 2. Với biến thể Horspool, tính bảng theo ký tự cuối cửa sổ và bỏ vị trí cuối mẫu khi lập bảng.
!Không trộn bảng delta của một biến thể với quy tắc cập nhật của biến thể khác. Trên văn bản lặp, bản chỉ dùng ký tự xấu có thể mất O(nm).
?Mẫu NEEDLE, cửa sổ ABCDLE. Đoạn nào khớp từ phải và luật ký tự xấu cho bước nào?
=Khớp E,L,D. Sai ở j = 2 với C thay vì E. last(C) = −1. Dịch 3 theo luật ký tự xấu.
*Vì sao chặn bước dịch dưới bởi 1?|Để luôn tiến khi last(c) ≥ j|Để bỏ luôn mẫu đầu|Để khớp không phân biệt hoa thường|Để giảm độ dài mẫu|Nếu c nằm ở bên phải j, hiệu có thể âm hoặc 0. Cần đảm bảo tiến.
#Nhiều mẫu với Aho–Corasick và Wu–Manber
Aho–Corasick đưa các mẫu vào cây tiền tố. Mỗi nút có liên kết thất bại đến hậu tố thực sự dài nhất cũng là tiền tố trong cây. Dựng liên kết theo BFS rồi kế thừa danh sách kết quả. Khi đọc một ký tự không có cạnh, đi theo liên kết đến khi đi được hoặc về gốc.
>Với HE, SHE, HIS, HERS trong USHERS, tại E kết thúc SHE và cả HE qua liên kết thất bại. Tiếp tục từ HE theo R,S được HERS. Vị trí đầu đếm từ 0 là 1,2,2 tương ứng SHE, HE, HERS.
!Wu–Manber xét khối ký tự ở cuối cửa sổ, dùng SHIFT để bỏ qua, HASH để chọn ứng viên khi bước bằng 0. Vẫn phải so chuỗi thật do va chạm. KMP phù hợp khi chỉ có một mẫu.
?Với A, AA, AAA trong AAA, bao nhiêu kết quả kể cả lồng nhau?
=Sau ký tự thứ nhất báo A. Sau ký tự thứ hai báo AA và A. Sau ký tự thứ ba báo AAA, AA và A. Tổng 1+2+3 = 6.
*Liên kết thất bại từ nút SHE trong bộ mẫu HE, SHE, HIS, HERS về đâu?|HE|S|HERS|Gốc|HE là hậu tố dài nhất của SHE có nút trong cây tiền tố.
`);
