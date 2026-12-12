register('trr', String.raw`
##Logic và đại số Boole|hoc lieu toan RR.pdf, tr. 4–77 · Roi_rac.pdf, chương 1 và 4
#Bảng chân trị và phản ví dụ
Một mệnh đề nhận đúng một trong hai giá trị đúng hoặc sai. Khi có n biến, bảng cần $2^n$ hàng. Đọc phép phủ định trước hội, hội trước tuyển, sau đó mới đến kéo theo. Với $p\to q$, p là điều kiện đủ của q, q là điều kiện cần của p.
>Kiểm tra $(p\to q)\land(q\to r)\Rightarrow(p\to r)$. Muốn kết luận sai phải có p đúng và r sai. Khi ấy giả thiết đầu buộc q đúng, giả thiết thứ hai buộc q sai. Mâu thuẫn, nên suy diễn hợp lệ.
!Chỉ cần một hàng có tất cả giả thiết đúng và kết luận sai để bác bỏ. Một hàng đúng không đủ chứng minh hằng đúng.
?Từ “nếu học đều thì nhớ lâu” và “nhớ lâu”, có kết luận học đều được không? Viết phép gán minh họa.
=Không. Đặt p = học đều, q = nhớ lâu. Chọn p = 0, q = 1 thì p → q và q cùng đúng nhưng p sai. Đây là lỗi khẳng định hậu quả.
*Biểu thức nào tương đương $p\to q$?|$\neg q\to\neg p$|$q\to p$|$p\land q$|$\neg p\to\neg q$|Phản đảo giữ nguyên hàng sai duy nhất p = 1, q = 0.
#Vị từ, phủ định và quy nạp
Vị từ có biến tự do trở thành mệnh đề khi gán giá trị hoặc lượng hóa. Phủ định ∀ bằng ∃ và ngược lại, đồng thời phủ định mệnh đề bên trong. Quy nạp trên n tự nhiên cần cơ sở và bước từ k sang k+1. Giả thiết chỉ được dùng tại chỉ số đã giả sử.
>Chứng minh tổng n số lẻ đầu bằng n². Với n = 1 đúng. Giả sử tổng tới số lẻ thứ k là k². Số lẻ kế là 2k + 1, tổng mới bằng k² + 2k + 1 = (k + 1)². Suy ra đúng với mọi n ≥ 1.
!Phủ định của “mọi x đều có y phù hợp” là “có một x mà mọi y đều không phù hợp”. Giữ nguyên thứ tự biến.
?Chứng minh $2^n\ge n+1$ với n nguyên không âm.
=Tại 0 cả hai bằng 1. Giả sử đúng cho k, nhân hai vế với 2 được $2^{k+1}\ge2k+2\ge k+2$ vì k ≥ 0. Hoàn tất bước quy nạp.
*Điều nào bác bỏ $∀x\,∃y\,P(x,y)$?|∃x ∀y ¬P(x,y)|∀x ∃y ¬P(x,y)|∀x ∀y P(x,y)|∃y ∀x P(x,y)|Phải tìm được cùng một x thất bại với mọi lựa chọn y.
#Từ bảng bit tới mạch tối giản
Dạng tổng các tích chuẩn lấy mỗi hàng đầu ra 1 làm một tích đủ biến. Bit 0 cho biến bù, bit 1 cho biến nguyên. Dùng luật hấp thụ $a+ab=a$ và ghép $ab+a\bar b=a$. Trên bản đồ Karnaugh, xếp theo mã Gray 00,01,11,10 và ghép hình chữ nhật gồm lũy thừa của 2 ô.
>Cho $F(x,y,z)=\Sigma m(0,1,2,3,5,7)$. Bốn ô 0–3 giữ x = 0. Bốn ô 1,3,5,7 giữ z = 1. Hai nhóm phủ hết nên $F=\bar x+z$. Mạch chỉ cần đảo x rồi OR với z.
!Biên trái và phải kề nhau, hai ô chéo không kề. Dùng lại một ô được. Đổi thứ tự bit sẽ đổi số thứ tự minterm.
?Rút gọn $xy+\bar xy+x\bar y$ và mô tả mạch.
=Ghép hai hạng đầu thành y. Sau đó $y+x\bar y=(y+x)(y+\bar y)=y+x$. Dùng một cổng OR hai đầu vào.
*Trên ba biến xyz, nhóm các ô 0,1,4,5 giữ lại gì?|$\bar y$|$y$|$\bar x$|$z$|Viết 000,001,100,101. Chỉ bit giữa luôn bằng 0.
##Kỹ thuật đếm|Roi_rac.pdf, tr. 2–5 · câu-hỏi-phần-dirichle.docx · slide tr. 78–82
#Quy tắc cộng, nhân và bao hàm loại trừ
Các nhánh rời nhau thì cộng. Các bước nối tiếp thì nhân số lựa chọn ở mỗi bước nếu số nhánh tiếp theo không đổi. Chọn k trong n phần tử phân biệt, có thứ tự cho $n!/(n-k)!$, bỏ thứ tự phải chia k!. Cho lặp có thứ tự thì có $n^k$.
>Đếm số từ 1 đến 100 chia hết cho 3 hoặc 5. Có 33 bội của 3 và 20 bội của 5. Sáu bội của 15 bị đếm hai lần, kết quả 33 + 20 − 6 = 47.
!Từ tập k phần tử tới tập n phần tử có $n^k$ ánh xạ. Đếm toàn ánh bằng cách loại các ánh xạ bỏ sót ít nhất một giá trị, dùng bao hàm loại trừ.
?Có bao nhiêu toàn ánh từ 4 phần tử đến 3 phần tử? Giải hai cách.
=$3^4-3\cdot2^4+3\cdot1^4=36$. Cách khác, chọn giá trị được dùng hai lần (3 cách), chọn hai vị trí của nó (6 cách), hoán vị hai giá trị còn lại (2 cách).
*Chọn 2 đại diện ngang vai từ 8 người có bao nhiêu cách?|28|56|64|16|Chọn có thứ tự 8·7 rồi chia 2! vì đổi chỗ không tạo nhóm mới.
#Dirichlet và chọn ngăn
Chia N vật vào k ngăn, có ngăn chứa ít nhất $\lceil N/k\rceil$ vật. Nếu mỗi ngăn chỉ chứa tối đa r−1 thì tổng tối đa k(r−1). Muốn buộc xuất hiện r vật chung ngăn cần thêm một vật. Khó nhất là xác định tiêu chí gộp.
>Trong 6 điểm, mỗi cặp được nối bằng cạnh đỏ hoặc xanh. Chọn A, trong 5 cạnh từ A có ít nhất 3 cùng màu, giả sử đỏ, tới B,C,D. Nếu một cạnh giữa B,C,D đỏ thì có tam giác đỏ với A. Nếu không, cả ba cạnh xanh tạo tam giác xanh.
!Muốn khẳng định ngưỡng nhỏ nhất phải dựng thêm trường hợp ít hơn một vật mà kết luận chưa đúng.
?Trong 101 điểm ở hình vuông đơn vị, chứng minh có 5 điểm nằm trong một đĩa bán kính 1/7.
=Chia thành 25 ô cạnh 1/5, quy ước biên thuộc một ô. Có ô chứa ít nhất 5 điểm. Khoảng cách từ tâm tới đỉnh bằng $\sqrt2/10<1/7$. Đĩa tâm ô bán kính 1/7 phủ hết ô đó.
*Ít nhất mấy người để chắc chắn có 4 người sinh cùng tháng?|37|36|48|13|12·3 = 36 vẫn có thể chia đều. Người thứ 37 buộc một tháng có ít nhất 4.
#Truy hồi tuyến tính và hệ đồng thời
Với $a_n=pa_{n-1}+qa_{n-2}$, thử $r^n$ để được $r^2-pr-q=0$. Hai nghiệm thực phân biệt cho $A r_1^n+B r_2^n$. Nghiệm kép khác 0 cho $(A+Bn)r^n$. Dùng hai giá trị đầu để giải A,B. Nếu có số hạng ngoài, tìm thêm nghiệm riêng rồi cộng với nghiệm thuần nhất.
>$a_n=5a_{n-1}-6a_{n-2}$, $a_0=2,a_1=5$. Nghiệm 2,3 cho A+B = 2 và 2A+3B = 5. Suy ra $a_n=2^n+3^n$. Kiểm tra n = 2 cho 13 từ cả hai cách.
!Với hệ hai dãy đối xứng, thử tổng và hiệu để tách hệ. Khi nghiệm riêng đoán trùng nghiệm thuần nhất, nhân thêm n theo bội.
?Cho $a_{n+1}=2a_n+b_n,\ b_{n+1}=a_n+2b_n$ với a₀ = 1, b₀ = 2. Tìm hai dãy.
=Tổng mỗi bước gấp ba nên $a_n+b_n=3^{n+1}$. Hiệu không đổi bằng −1. Cộng và trừ hai đẳng thức cho $a_n=(3^{n+1}-1)/2$ và $b_n=(3^{n+1}+1)/2$.
*Dãy $a_n=2a_{n-1}+1$ với a₀ = 0 có a₄ bằng bao nhiêu?|15|16|8|31|Đặt b = a+1 thì b mỗi bước gấp đôi. b₄ = 16 nên a₄ = 15.
##Quan hệ hai ngôi|hoc lieu toan RR.pdf, tr. 83–100 · Roi_rac.pdf, tr. 5–8
#Ma trận quan hệ và bao đóng
Quan hệ từ A đến B là tập con của A×B, nên có $2^{mn}$ quan hệ nếu kích thước hai tập là m,n. Điền 1 tại hàng a, cột b khi aRb. Quan hệ ngược lấy chuyển vị. Hợp thành dùng tích ma trận Boole, nhân là AND, cộng là OR.
>Trên {1,2,3}, cho 1R2 và 2R3. Đường dài hai buộc 1R3 khi lấy bao đóng bắc cầu. Thuật toán Warshall lần lượt cho phép đỉnh k làm trung gian, cập nhật $M_{ij}\gets M_{ij}\lor(M_{ik}\land M_{kj})$ với k là vòng ngoài cùng.
!Bao đóng bắc cầu chỉ thêm đường đi độ dài dương. Bao đóng phản xạ bắc cầu còn thêm mọi cặp đường chéo.
?R = {(1,2),(2,1),(2,3)}. Tìm các cặp mới trong bao đóng bắc cầu.
=Chu trình giữa 1 và 2 tạo (1,1) và (2,2). Qua 2 có thêm (1,3). Đỉnh 3 không có cạnh ra nên không phát sinh cặp khác.
*Có bao nhiêu quan hệ phản xạ trên tập 3 phần tử?|64|512|8|27|Cố định 3 ô đường chéo bằng 1, còn 6 ô chọn tự do.
#Tương đương, thứ tự và Hasse
Phản xạ cần mọi xRx. Đối xứng cần xRy kéo theo yRx. Phản đối xứng chỉ cho phép hai chiều khi x = y. Bắc cầu ghép xRy và yRz thành xRz. Quan hệ tương đương có phản xạ, đối xứng và bắc cầu, chia tập thành các lớp không giao. Đổi đối xứng thành phản đối xứng ta được thứ tự bộ phận.
>Với quan hệ chia hết trên {1,2,3,6}, vẽ 1 dưới cùng, 2 và 3 ngang hàng, 6 trên cùng. Bỏ cạnh 1–6 vì đã suy ra qua 2. Cận trên bé nhất của {2,3} là 6, cận dưới lớn nhất là 1.
!Phần tử tối đại chỉ cần không có phần tử lớn hơn nó. Phần tử lớn nhất phải so sánh được và lớn hơn hoặc bằng tất cả.
?Trên {2,3,6,10} với thứ tự chia hết, tìm các phần tử tối tiểu, tối đại và lớn nhất.
=Tối tiểu là 2,3. Tối đại là 6,10. Vì 6 không chia 10 và 10 không chia 6 nên không có phần tử lớn nhất.
*Quan hệ cùng dư modulo 3 trên ℤ tạo bao nhiêu lớp?|3|2|Vô hạn|1|Mọi số thuộc đúng một lớp dư 0,1 hoặc 2.
##Đồ thị và cây|hoc lieu toan RR.pdf, tr. 101–233 · Lý Thuyết Đồ Thị.docx · Bài tập tr. 9–13
#Bậc, đẳng cấu và đồ thị đặc biệt
Trong đồ thị vô hướng, tổng bậc bằng 2m vì mỗi cạnh có hai đầu, kể cả khuyên. Số đỉnh bậc lẻ luôn chẵn. Đồ thị có hướng có tổng bán bậc vào và tổng bán bậc ra cùng bằng m. Đơn đồ thị đủ $K_n$ có n(n−1)/2 cạnh, đồ thị hai phía đầy đủ $K_{p,q}$ có pq cạnh.
>Hai đồ thị cùng 6 đỉnh, mọi bậc đều 2. Một đồ thị là vòng C₆, đồ thị kia là hai tam giác rời nhau. Dãy bậc giống hệt nhưng số thành phần liên thông khác nên chúng không đẳng cấu.
!Để chứng minh đẳng cấu, đưa ra song ánh bảo toàn kề theo hai chiều. Muốn bác bỏ chỉ cần một bất biến khác nhau như số tam giác, bậc hay liên thông.
?Siêu lập phương Q₄ có đỉnh là các từ 4 bit, kề khi khác đúng một bit. Tính số đỉnh, bậc, số cạnh.
=Có 2⁴ = 16 đỉnh. Mỗi đỉnh có 4 cách lật một bit. Chia tổng bậc cho hai được 32 cạnh.
*Dãy bậc nào chắc chắn không thể là của một đơn đồ thị?|3,2,2,2|2,2,2,2|3,3,3,3|1,1,1,1|Tổng dãy đầu bằng 9 là số lẻ. Ba dãy kia lần lượt là C₄, K₄ và hai cạnh rời.
#Đồ thị phẳng và tô màu
Với hình vẽ phẳng liên thông có n đỉnh, m cạnh và f miền kể cả miền ngoài, $n-m+f=2$. Mỗi cạnh góp hai lần vào tổng độ dài biên. Đơn đồ thị phẳng n ≥ 3 thỏa m ≤ 3n−6. Nếu không có tam giác thì m ≤ 2n−4.
>$K_{3,3}$ hai phía nên không có tam giác. Nó có 6 đỉnh, 9 cạnh, vượt cận 8, do vậy không phẳng. Xếp lịch thi dùng đỉnh là môn, cạnh là có sinh viên chung. Mỗi màu là một ca, hai đầu cạnh phải khác màu.
!Thỏa cận chưa chứng minh phẳng. Muốn kết luận sắc số k, cần cả cách tô k màu và lý do không thể dùng ít hơn.
?Vòng 5 đỉnh cần mấy màu? Nếu thêm đỉnh tâm kề mọi đỉnh ngoài thì sao?
=Tô xen kẽ hai màu sẽ xung đột ở cạnh cuối của vòng lẻ. Ba màu đủ bằng cách 1,2,1,2,3. Tâm kề cả ba màu nên cần màu thứ tư.
*Một đồ thị phẳng liên thông có 8 đỉnh và 12 cạnh. Có bao nhiêu miền kể cả ngoài?|6|4|5|8|f = 2 − 8 + 12 = 6.
#Euler đi qua cạnh, Hamilton đi qua đỉnh
Bỏ đỉnh cô lập khi xét việc đi hết cạnh. Với đồ thị vô hướng còn lại liên thông, mọi bậc chẵn cho chu trình Euler. Đúng hai bậc lẻ cho đường Euler mở từ một đỉnh lẻ tới đỉnh kia. Mỗi lượt đi xuyên qua một đỉnh ghép được cạnh vào với cạnh ra.
>Hình vuông ABCD thêm đường chéo AC có A,C bậc 3. Đường A–B–C–D–A–C dùng mỗi cạnh một lần. Chu trình Hamilton A–B–C–D–A lại được bỏ đường chéo vì mục tiêu là qua mỗi đỉnh đúng một lần rồi trở lại.
!Định lý Dirac cho điều kiện đủ có chu trình Hamilton khi đồ thị đơn n ≥ 3 và bậc nhỏ nhất ≥ n/2. Không đạt cận chưa thể bác bỏ. Đỉnh cắt hoặc đỉnh bậc 1 thì loại được chu trình Hamilton.
?Xét hai tam giác chung đúng một đỉnh. Có chu trình Euler và Hamilton không?
=Đỉnh chung bậc 4, các đỉnh khác bậc 2 nên có chu trình Euler. Bỏ đỉnh chung tạo hai thành phần. Một chu trình Hamilton bỏ một đỉnh phải còn một đường nối mọi đỉnh còn lại nên không thể có.
*Đồ thị liên thông có đúng bốn đỉnh bậc lẻ có đường Euler không?|Không|Có chu trình|Có đường mở|Tùy số cạnh chẵn hay lẻ|Chỉ hai đầu của đường đi có thể để lẻ cạnh.
#BFS, DFS và cây khung
Cây là đồ thị vô hướng liên thông không chu trình. Giữa hai đỉnh có duy nhất một đường đơn, cây n đỉnh có n−1 cạnh. Duyệt từ gốc, mỗi lần phát hiện đỉnh mới giữ cạnh cha để tạo cây. BFS dùng hàng đợi, DFS đi sâu bằng đệ quy hoặc ngăn xếp.
>Cho cạnh AB, AC, BD, BE, CF, EF. Từ A, xét láng giềng theo alphabet. BFS đánh dấu ngay khi đưa vào hàng, ra theo A,B,C,D,E,F. DFS đệ quy thăm A,B,D,E,F,C vì từ E đi được tới F rồi tới C.
!BFS cho đường ít cạnh nhất khi các cạnh đồng giá. Cần ghi thứ tự ưu tiên đỉnh vì có thể có nhiều cây đúng.
?Một rừng gồm 15 đỉnh và 4 thành phần có bao nhiêu cạnh? Thêm cạnh giữa hai đỉnh cùng cây sẽ ra sao?
=Mỗi thành phần có nᵢ−1 cạnh, cộng được 15−4 = 11. Nối hai đỉnh chưa kề cùng cây tạo đúng một chu trình do đã có đúng một đường giữa chúng.
*Cấu trúc nào đảm bảo BFS xử lý đỉnh theo lớp?|Hàng đợi FIFO|Ngăn xếp LIFO|Cây nhị phân|Danh sách sắp theo tên toàn cục|Các đỉnh mới vào cuối hàng, đứng sau toàn bộ lớp đang xử lý.
#Đường đi ngắn nhất với Dijkstra và Bellman–Ford
Khởi tạo d(nguồn) = 0, các đỉnh còn lại vô cùng. Thư giãn cạnh u→v nếu d(u)+w nhỏ hơn d(v), đồng thời lưu cha v là u. Dijkstra chốt nhãn nhỏ nhất chưa chốt, đúng với cạnh không âm vì đi vòng qua nhãn lớn hơn không giúp giảm.
>Cho cung A→B giá 4, A→C giá 1, C→B giá 2, B→D giá 1, C→D giá 7. Từ A gán B=4,C=1. Chốt C cải thiện B=3,D=8. Chốt B hạ D=4. Lần cha D,B,C,A được đường A–C–B–D.
!Có cạnh âm thì dùng Bellman–Ford. Quét mọi cạnh tối đa n−1 lượt. Nếu còn giảm được từ một đỉnh tới được ở lượt n thì có chu trình âm tới được từ nguồn. Chỉ các đỉnh bị ảnh hưởng mất khoảng cách hữu hạn bên dưới.
?A→B giá 2, A→C giá 5, C→B giá −6. Tại sao chốt B sớm sai?
=Nhãn ban đầu 2 nhỏ hơn 5. Qua C lại cho 5−6 = −1. Bellman–Ford tiếp tục thư giãn nên tìm được −1 cho B. Đồ thị này không có chu trình.
*Đổi giá C→B ở ví dụ đầu thành 6. Khoảng cách A đến D là bao nhiêu?|5|8|4|7|Qua B trực tiếp tốn 4+1 = 5, qua C rồi B tốn 8, qua C thẳng tới D cũng tốn 8.
#Cây khung nhỏ nhất với Prim và Kruskal
Mục tiêu là nối toàn bộ đỉnh với tổng chi phí nhỏ nhất. Kruskal xét cạnh tăng dần, nhận nếu hai đầu ở hai thành phần khác nhau. Prim nuôi một cây từ gốc, luôn lấy cạnh nhẹ nhất đi ra ngoài cây. Tính chất lát cắt cho phép chọn cạnh nhẹ nhất qua một lát cắt phù hợp mà vẫn còn một lời giải tối ưu.
>AB = 1, BC = 2, AC = 3, CD = 4, BD = 6. Kruskal nhận AB, BC, bỏ AC vì khép tam giác, nhận CD. Tổng 7 và đủ 3 cạnh. Prim từ D nhận CD, CB, BA cũng cho 7.
!Prim so trọng số cạnh đi ra. Dijkstra so tổng đường từ nguồn. Nếu đồ thị không liên thông chỉ có rừng khung.
?Tam giác AB = 3, AC = 3, BC = 1. Có mấy cây tối ưu? Cây đường đi ngắn từ A nặng bao nhiêu?
=Chọn BC rồi một trong AB,AC cho hai cây tối ưu cùng nặng 4. Từ A hai cạnh trực tiếp giá 3 đều ngắn hơn đi vòng giá 4, nên cây đường đi ngắn nặng 6.
*Khi Kruskal đã nhận 8 cạnh trên đồ thị liên thông 9 đỉnh thì làm gì?|Dừng|Nhận cạnh rẻ thứ 9|Loại cạnh cuối|Chọn lại gốc|Rừng không chu trình 9 đỉnh 8 cạnh đã liên thông.
`);
