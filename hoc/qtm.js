register('qtm', String.raw`
##1 · Khái quát về quản trị mạng|Giáo trình tr. 1–22 · Slide Giới thiệu và Chương I
#Một lần mở tệp cần những gì?
@1.1 · tr. 1–7|Máy trạm / nhận cấu hình|DNS / tìm địa chỉ|Miền / xác nhận danh tính|Máy tệp / xét quyền
Mai vừa đến phòng Kế toán. Cô đăng nhập PC01 rồi mở tệp Quy.xlsx trên máy FS01. Những gì trông giống thao tác mở một tệp thực ra cần nhiều máy thống nhất về địa chỉ, tên, danh tính và quyền. Mạng là tập hợp các thiết bị trao đổi dữ liệu theo quy tắc chung gọi là giao thức. Dịch vụ là chức năng một bên cung cấp cho bên khác qua các giao thức ấy.
Dùng phòng thực hành xuyên suốt môn. PC01 là máy khách. DC01 lưu danh tính miền lop.example và phục vụ DNS. DHCP có thể cấp cấu hình mạng cho PC01. FS01 lưu tệp và cung cấp dịch vụ SMB. Đây là các vai trò, một máy có thể giữ vài vai trò. Máy khách có thể đã có địa chỉ, câu trả lời DNS hoặc vé xác thực trong bộ nhớ đệm nên mỗi lần mở tệp không nhất thiết lặp mọi bước.
Công việc quản trị bắt đầu bằng câu hỏi ai cần làm gì, ở đâu và gián đoạn bao lâu thì chấp nhận được. Từ đó lập sơ đồ, bảng địa chỉ và ma trận quyền. Thử trong phạm vi nhỏ, ghi trạng thái ban đầu, triển khai, đo lại và dự trù cách trở về trạng thái tốt. Khi nhu cầu tăng, dùng số đo để quyết định nâng cấp.
>Mai mở được thư mục và đọc báo cáo, nhưng không lưu được thay đổi. Việc đọc thành công là bằng chứng đường truyền và dịch vụ đã hoạt động cho lần đọc đó. Thử tạo tệp mẫu trong đúng thư mục. Nếu tạo được nhưng không thay thế được báo cáo, kiểm tra quyền trên tệp, thao tác đổi tên của ứng dụng và tình trạng tệp đang mở.
!Một triệu chứng có nhiều nguyên nhân. Mỗi phép thử nên loại bớt một giả thuyết và có kết quả mong đợi rõ ràng.
?Công ty muốn chỉ Kế toán được sửa báo cáo. Đề xuất tiêu chí nghiệm thu và cách phát hiện lỗi sau một tuần.
=Thử tài khoản Kế toán tạo, sửa và mở lại bản mẫu. Thử phòng khác đọc được nhưng không sửa được. Kiểm tra từ PC qua đường dẫn chia sẻ. Sau một tuần đối chiếu phản ánh, lỗi lưu, dung lượng trống và kết quả khôi phục thử với biên bản ban đầu.
*Máy mở được thư mục nhưng không lưu tệp. Nên phân biệt điều gì trước?|Quyền đọc và quyền ghi tại đích|Số cổng của switch|Số ký tự trong tên miền|Màu dây mạng|Đọc thành công không chứng minh thao tác ghi hoặc thay tệp được cho phép.
*Đo thời gian mở báo cáo trước khi nâng cấp nhằm mục đích gì?|Có mốc so sánh trong cùng điều kiện|Tự động tăng băng thông|Tạo tài khoản miền|Thay nhật ký hệ thống|Cần đo lại cùng thao tác và tải để biết thay đổi có ích hay không.
#Mạng ngang hàng và miền quản trị
@1.2.1–1.2.2 · tr. 7–9|Workgroup / từng máy giữ tài khoản|Domain / danh tính tập trung|Tài nguyên / quyền tại nơi lưu
Trong mạng ngang hàng, mỗi máy có thể vừa phục vụ vừa dùng tài nguyên của máy khác. Workgroup giúp tổ chức các máy độc lập. Mỗi máy Windows giữ cơ sở tài khoản cục bộ của mình. Một tên Mai xuất hiện ở hai máy chỉ là hai chuỗi ký tự giống nhau. Máy giữ tệp quyết định danh tính nào được truy cập.
Mô hình khách/chủ tách bên yêu cầu và bên cung cấp theo từng dịch vụ. Miền Windows tập trung quản lý danh tính và chính sách bằng Active Directory Domain Services (AD DS). Máy thành viên vẫn có thể có tài khoản cục bộ. Dịch vụ tệp căn cứ vào danh tính đã xác thực để đối chiếu quyền tại đối tượng.
Windows Server và Linux đều có thể cung cấp DNS, tệp, in và địa chỉ động. Công cụ quản lý, mô hình tài khoản và vị trí cấu hình khác nhau. Hãy chọn theo ứng dụng cần chạy, khả năng vận hành, chi phí và mức gián đoạn chấp nhận được.
>Hai máy cùng có người dùng Mai. PC01\Mai và FS01\Mai có mã định danh bảo mật (SID) khác nhau. Khi công ty chuyển sang miền, cấp quyền báo cáo cho nhóm miền và đưa LOP\Mai vào nhóm. Đổi máy trạm không đòi hỏi cấp lại quyền tại từng thư mục.
!Gia nhập cùng workgroup không đồng bộ tài khoản. Gia nhập cùng domain cũng không mặc nhiên cho phép đọc mọi tài nguyên.
?Chọn mô hình cho hai máy dùng tạm trong buổi học và cho 120 máy có nhân sự luân chuyển. Nêu một chi phí đi kèm mỗi phương án.
=Hai máy có thể dùng workgroup, chấp nhận quản lý tài khoản riêng. Với 120 máy, miền giảm công việc lặp và hỗ trợ thu hồi quyền tập trung. Cần vận hành DNS, máy điều khiển miền và dự phòng.
*Ai thẩm định quyền đọc tệp lưu trên FS01?|Dịch vụ và hệ thống tệp tại FS01|Máy chủ DHCP|Cổng mặc định|Máy in|Quyền được đối chiếu tại tài nguyên sau khi có danh tính.
*Điều gì làm quản trị workgroup tốn công khi số máy tăng?|Phải quản lý nhiều kho tài khoản cục bộ|Mỗi máy cần một ISP riêng|Không thể dùng TCP/IP|Bắt buộc có DC riêng mỗi máy|Tài khoản cục bộ gắn với máy lưu nó.
#Active Directory từ đối tượng đến rừng
@1.2.3 · tr. 9–15 · 2.2.2|Rừng / chung lược đồ|Cây / tên liên tục|Miền / dữ liệu miền|OU / quản trị|Đối tượng / thuộc tính
Hãy tách sơ đồ logic khỏi vị trí đặt máy. Lược đồ (schema) định nghĩa các lớp đối tượng và thuộc tính hợp lệ. Một forest chia sẻ lược đồ và cấu hình. Trong một tree, miền con tiếp nối tên miền cha. Hai cây có thể mang hai hậu tố khác nhau trong cùng rừng. Quan hệ tin cậy tạo đường xác thực, quyền truy cập vẫn do tài nguyên quyết định.
Site mô tả nhóm mạng con kết nối tốt để tổ chức vị trí dịch vụ và sao chép. Một miền có thể trải nhiều site. Một site có thể có DC của các miền khác nhau. Global Catalog giữ bản đầy đủ của miền mình và tập thuộc tính chọn lọc cho đối tượng các miền khác trong rừng, giúp tra cứu xuyên miền.
Trong AD DS, mỗi đối tượng có định danh và thuộc tính. OU gom đối tượng trong miền để quản trị, giao việc và liên kết chính sách. Dữ liệu miền được sao chép giữa các DC cùng miền. Đa số cập nhật có thể thực hiện ở nhiều DC ghi được, một số việc cần một máy giữ vai trò chuyên trách, chẳng hạn PDC Emulator của miền.
>Trong Server Manager của máy lab, thêm vai trò AD DS, dùng Promote this server để tạo forest thử nghiệm lop.example khi chưa có miền. Sau khởi động lại kiểm tra DNS nội bộ, mở Active Directory Users and Computers (ADUC), tạo OU Trường và hai OU con. Trên máy khách dùng DNS miền, gia nhập lop.example theo quyền được cấp rồi kiểm tra đối tượng máy trong ADUC.
!Cài vai trò AD DS và hoàn tất nâng cấp thành DC là hai bước khác nhau. Tài khoản cục bộ và tài khoản miền cùng tên vẫn là hai định danh khác nhau.
?Cần áp giao diện riêng cho máy phòng lab và cấp quyền đọc cho sinh viên nhiều khoa. Dùng OU hay nhóm?
=Đưa đối tượng máy vào OU của phòng lab để gắn chính sách máy. Tập hợp sinh viên vào nhóm bảo mật để cấp quyền đọc bất kể OU của họ. Một đối tượng chỉ nằm trực tiếp trong một vùng chứa nhưng có thể thuộc nhiều nhóm.
*Đối tượng nào dùng để tổ chức theo cơ cấu phòng ban và làm điểm liên kết GPO?|OU|Nhóm phân phối|Bản ghi A|Scope DHCP|OU vừa chứa đối tượng vừa là nơi có thể liên kết GPO và ủy quyền.
*Hà Nội và Đà Nẵng thuộc cùng miền, nối qua WAN. Thành phần nào mô tả hai vị trí mạng?|Site|Hai schema|Hai OU bắt buộc|Hai forest bắt buộc|Site gắn với cấu trúc kết nối và các subnet, còn OU phục vụ quản trị logic.
#Công cụ quản trị và hồ sơ thay đổi
@1.2.4–1.3 · tr. 15–22|Câu hỏi / cần biết gì|Công cụ / xem ở đâu|Minh chứng / trước và sau
Microsoft Management Console (MMC) là khung chứa các mô-đun quản trị gọi là snap-in. Tệp .msc lưu bố cục bảng điều khiển. Author mode cho phép thiết kế bảng, User mode giới hạn thao tác trên bố cục. Các dịch vụ vẫn kiểm tra quyền của người đang làm việc trên từng đối tượng.
Server Manager tổng hợp vai trò máy chủ. Active Directory Users and Computers (ADUC) cho thấy OU và tài khoản. Group Policy Management (GPMC) cho thấy chính sách và liên kết. Event Viewer cho biết chuyện gì xảy ra vào thời điểm nào. Performance Monitor ghi biến thiên. Remote Desktop dùng giao diện của máy đích trong phiên quản trị đã được cho phép.
>Trong máy ảo, mở MMC, vào File → Add/Remove Snap-in, thêm Event Viewer và Computer Management cho máy hiện tại. Lưu thành VanHanh.msc, mở lại và kiểm tên máy ở gốc từng cây. Làm tương tự trên máy khác có cùng công cụ chỉ tái tạo khung nhìn.
!Một cửa sổ quản trị mở được chưa chứng minh tài khoản có quyền thay đổi máy được quản lý.
?Người dùng phản ánh lúc 9 giờ mở tệp chậm. Phân công ba công cụ và ghi mẫu nhật ký bàn giao.
=Ghi máy, tài khoản mẫu, đường dẫn, thời gian và độ trễ. Dùng Event Viewer tìm sự kiện cùng mốc, Performance Monitor so với mẫu giờ bình thường, Computer Management xem tình trạng tài nguyên cục bộ. Ghi thay đổi, kết quả và phương án hoàn tác.
*Tệp .msc lưu gì trong bài thực hành?|Bố cục bảng điều khiển|Toàn bộ cơ sở dữ liệu AD|Bản sao mọi tệp|Tất cả quyền quản trị|MMC tập hợp các snap-in. Dữ liệu nằm ở hệ thống được quản trị.
*Muốn biết một GPO liên kết ở đâu, chọn công cụ nào?|GPMC|Disk Management|Print Management|DHCP Manager|GPMC quản lý chính sách, liên kết và phạm vi.
##2 · Thiết lập mạng Windows|Giáo trình tr. 23–44 · Lab 1–2 · Bổ trợ TCP/IP
#Từ dữ liệu đến khung Ethernet
@2.1.1 · tr. 23–26 · Nền tảng bổ sung|Ứng dụng / dữ liệu|Vận chuyển / cổng|IP / địa chỉ|Ethernet / MAC|Vật lý / tín hiệu
Một tệp được chia thành nhiều phần để các thiết bị dùng chung đường truyền. Ứng dụng xác định ý nghĩa dữ liệu. TCP chia dòng byte thành các đoạn hoặc UDP mang từng thông điệp. IP thêm thông tin định tuyến. Ethernet đặt gói IP vào khung có địa chỉ phần cứng và trường kiểm tra lỗi. Card mạng truyền chuỗi bit bằng tín hiệu. Bên nhận xử lý ngược từng lớp.
Mô hình OSI đặt vật lý ở lớp 1, liên kết dữ liệu 2, mạng 3, giao vận 4, phiên 5, trình diễn 6 và ứng dụng 7. Trong mô hình TCP/IP bốn lớp, hai lớp thấp được gộp vào liên kết, ba lớp cao thường nằm trong ứng dụng. Đây là các cách phân tích cùng một trao đổi.
Switch học địa chỉ MAC nguồn cùng cổng khung đi vào, riêng cho từng VLAN. Với MAC đích đã biết, nó chuyển đến cổng thích hợp. Với đích đơn chưa biết, nó phát ra các cổng đủ điều kiện còn lại trong VLAN. Điểm truy cập nối thiết bị Wi-Fi với mạng, còn router quyết định đường giữa các mạng IP.
>Khung A → B vào cổng 1 khi bảng MAC rỗng. Switch ghi A ở 1 và chuyển ra các cổng còn lại. B trả lời từ cổng 3. Switch ghi B ở 3 rồi chỉ chuyển về 1. Lần A gửi tiếp, cổng 3 đã biết.
!Tốc độ đường truyền tính bằng bit mỗi giây. Kích thước tệp thường tính bằng byte. Thời gian phát khung, thời gian lan truyền và thời gian chờ trong hàng là ba thành phần khác nhau.
?Gửi 10 MB qua đường 100 Mb/s, quy ước 1 MB = 10⁶ byte. Ước tính thời gian tối thiểu và giải thích vì sao đo thực tế dài hơn.
=Đổi thành 80 triệu bit. Chia 100 triệu bit/s được 0,8 giây. Khung, tiêu đề, tranh chấp đường truyền, hàng chờ và truyền lại làm giảm thông lượng dữ liệu hữu ích.
*Switch học địa chỉ nào từ khung vừa nhận?|MAC nguồn|MAC đích|IP cổng mặc định|Tên miền|Địa chỉ nguồn cho biết thiết bị nào có thể tới được qua cổng vào.
*Trường nào giúp chuyển dữ liệu tới đúng ứng dụng trên máy nhận?|Cổng đích TCP hoặc UDP|Độ dài cáp|Tên VLAN|MAC của router đầu tiên|Lớp giao vận phân biệt các điểm cuối dịch vụ trên cùng địa chỉ IP.
#IPv4, mặt nạ và cách chia mạng con
@2.1.1 · tr. 23–26 · Bổ trợ CIDR|IP / 192.168.20.130|Mặt nạ / 255.255.255.192|Mạng / 192.168.20.128|Quảng bá / .191
IPv4 dài 32 bit, chia thành bốn nhóm 8 bit. Tiền tố /26 giữ 26 bit đầu cho mạng, còn 6 bit cho máy. Mặt nạ có 26 bit 1 rồi 6 bit 0. Octet cuối 11000000 bằng 192. Phép AND từng bit với địa chỉ đưa các bit máy về 0 để lấy địa chỉ mạng. Đặt chúng thành 1 để được địa chỉ quảng bá của subnet thông thường.
Với .130, viết 10000010 AND 11000000 được 10000000, tức .128. Sáu bit còn lại cho 2⁶ = 64 địa chỉ. Các khối bắt đầu tại 0, 64, 128 và 192. Mạng LAN này có 62 địa chỉ gán cho giao diện, trong đó gateway cũng chiếm một nếu dùng. Quy tắc trừ hai không áp dụng máy móc cho /31 điểm nối điểm hay /32.
Khi chia VLSM, sắp nhu cầu từ lớn đến nhỏ, tính cả giao diện hạ tầng, chọn khối lũy thừa hai vừa đủ và đặt đúng biên. Trong /24, nhóm cần 100 địa chỉ dùng nửa đầu /25, nhóm cần 50 dùng .128/26, nhóm cần 20 dùng .192/27. Còn nguyên .224/27.
Khi nhận một địa chỉ, hãy kiểm tra ba điều. Địa chỉ máy phải thuộc dải dùng được và duy nhất trên liên kết. Gateway thông thường phải ở cùng mạng với giao diện. DNS phải là máy có thể tiếp cận và giải đáp được tên cần dùng, kể cả khi nó nằm ở mạng khác.
>Dựng hai máy ảo trong mạng học tập riêng. Đặt DC01 ở 192.168.20.10/24, PC01 ở 192.168.20.21/24. Mặt nạ 255.255.255.0 cho phần mạng 192.168.20.0, quảng bá .255. Hai máy cùng mạng có thể trao đổi nội bộ không cần cổng mặc định. Dùng DNS nội bộ cho máy khách khi học AD.
!Các slide dùng nhiều đời Windows Server. Tên menu có thể khác. Giữ tách biệt mạng thực hành, dùng dữ liệu giả, giữ tường lửa và tạo điểm khôi phục trước khi đổi vai trò.
?Một máy 192.168.20.130/26 có cùng mạng với 192.168.20.60/26 không? Xác định khoảng địa chỉ máy trạm của mạng thứ nhất.
=/26 cho khối 64 địa chỉ. .130 thuộc khối .128–.191, dải máy .129–.190. .60 thuộc .0–.63. Hai mạng cần định tuyến để trao đổi.
*Vì sao máy chủ DNS nội bộ thường cần địa chỉ ổn định?|Máy khách phải biết nơi gửi truy vấn|Để biến máy thành router|Để thay thế mọi bản ghi tên|Để tăng băng thông|Nếu địa chỉ DNS thay đổi mà máy khách vẫn dùng địa chỉ cũ, việc tìm tên có thể thất bại.
*LAN cần 30 máy trạm và một gateway. Tiền tố nhỏ nhất về dung lượng đáp ứng là gì?|/26|/27|/28|/30|Cần 31 địa chỉ gán được. /27 chỉ có 30, /26 có 62.
#ARP, VLAN và đường đi qua router
@2.1.1 · tr. 23–26 · Bổ trợ chuyển tiếp|PC01 / IP đích cuối|Switch / VLAN 20|Router / đổi khung|FS01 / nhận gói
Máy gửi tra bảng định tuyến, chọn đường có tiền tố khớp dài nhất. Với mạng nối trực tiếp, chặng kế là chính máy đích. Nếu đường đi qua router, chặng kế là giao diện router trên mạng cục bộ. Đường mặc định 0.0.0.0/0 khớp khi không có đường cụ thể hơn.
Trên Ethernet IPv4, ARP hỏi trong miền quảng bá để tìm MAC của IP chặng kế. Khi router nhận gói hợp lệ, nó bỏ khung cũ, giảm TTL, chọn đường tiếp và đóng khung mới. Nếu không dịch địa chỉ, IP nguồn và đích vẫn là hai máy đầu cuối. NAT có thể thay đổi IP, NAPT còn có thể đổi cổng để nhiều máy dùng chung một IP ra ngoài.
VLAN chia switch thành các miền quảng bá logic. Cổng access thường gắn thiết bị cuối với một VLAN, đường trunk có thể chở nhiều VLAN qua thẻ 802.1Q. Để qua VLAN khác cần chức năng định tuyến và đường về. IPv6 dùng địa chỉ 128 bit, thường viết hệ mười sáu, dùng Neighbor Discovery thay ARP và không có broadcast IPv4.
>PC01 ở 192.168.20.21/24 gửi tới 192.168.30.15. Gateway là 192.168.20.1. Khung đầu có MAC đích của gateway, còn gói bên trong mang IP đích .30.15. Khi máy chủ trả lời, nó cũng cần biết đường về .20.0/24.
!Hai máy cắm cùng switch nhưng ở hai VLAN khác nhau không tự nghe được ARP của nhau. Đặt sai mask có thể khiến một bên tìm máy đích ở sai nơi.
?Có đường 10.0.0.0/8 qua A, 10.2.0.0/16 qua B và mặc định qua C. Gói đến 10.2.8.9, 10.3.8.9, 192.0.2.8 đi đâu?
=Gói đầu khớp /16 và /8, chọn B. Gói hai chỉ khớp /8 ngoài đường mặc định, chọn A. Gói ba dùng C. Không so sánh độ lớn số địa chỉ gateway.
*Máy gửi tới mạng khác qua gateway. Nó thường ARP cho IP nào trên LAN?|IP gateway|IP đích ở xa|IP DNS bất kỳ|IP quảng bá của mạng đích|Khung cần tới giao diện cùng liên kết trước khi được router chuyển tiếp.
*Không có NAT, trường nào giảm khi router IPv4 chuyển tiếp?|TTL|Địa chỉ IP nguồn|Số cổng đích|Số thứ tự TCP|TTL giới hạn số chặng, ngăn gói đi lặp vô hạn.
#TCP, UDP và một lần mở trang web
@2.1.1 · tr. 23–26 · Bổ trợ giao vận và ứng dụng|DNS / địa chỉ|TCP / kết nối|TLS / kênh bảo vệ|HTTP / yêu cầu và đáp ứng
TCP cung cấp dòng byte đúng thứ tự. Khi tạo kết nối, bên mở gửi SYN với số thứ tự đầu, bên kia trả SYN và ACK, rồi bên mở xác nhận. ACK biểu diễn byte kế tiếp mong đợi. Mất dữ liệu có thể dẫn đến truyền lại. Cửa sổ nhận giúp bên gửi không dồn quá sức bộ đệm, điều khiển tắc nghẽn điều chỉnh lượng dữ liệu đang đi trên mạng.
UDP giữ ranh giới thông điệp và có ít cơ chế hơn. Ứng dụng quyết định cần bù mất, chờ hay bỏ qua. Với âm thanh trực tiếp, một gói quá muộn có thể kém hữu ích hơn gói mới. DNS thường dùng UDP và cũng hỗ trợ TCP. Một số giao thức như QUIC xây cơ chế tin cậy trên UDP.
Trong ví dụ HTTPS qua HTTP/1.1 với kết nối mới, trình duyệt tìm IP, mở TCP tới cổng 443, thương lượng TLS và kiểm tra chứng thư cho tên đích rồi gửi yêu cầu HTTP. Máy chủ trả mã trạng thái cùng nội dung. HTTP/3 đi qua QUIC nên không thể dùng một trình tự duy nhất cho mọi website.
>Hai máy cùng mở một dịch vụ. TCP phân biệt kết nối bằng IP và cổng ở cả hai đầu. Nếu PC01 dùng cổng nguồn 51001 rồi 51002 tới cùng địa chỉ và cổng 443, máy chủ vẫn trả dữ liệu đúng kết nối.
!Băng thông lớn giúp gửi nhiều byte. Độ trễ khứ hồi cao vẫn khiến chuỗi các yêu cầu phụ thuộc nhau chậm.
?Bên nhận đợi byte 1001. Đoạn có 500 byte từ 1001 đến 1500 đến đủ, sau đó nhận đoạn 2001–2500 nhưng thiếu 1501–2000. ACK tích lũy bằng bao nhiêu?
=Sau đoạn đầu, byte chờ tiếp là 1501. Đoạn đến sai thứ tự chưa lấp khoảng trống nên ACK tích lũy vẫn là 1501. Khi đoạn thiếu về và dữ liệu sau đã được giữ, ACK có thể nhảy tới 2501.
*Dịch vụ nhận đủ hai lần ghi TCP. Ứng dụng đọc thế nào?|Phải tự nhận biết ranh giới bản tin|Luôn đọc đúng hai đoạn bằng nhau|Mỗi lần ghi tạo đúng một lần đọc|Mỗi lần ghi đổi cổng|TCP là dòng byte. Giao thức ứng dụng cần quy tắc phân khung riêng.
*DNS trả đúng địa chỉ nhưng trình duyệt báo sai tên chứng thư. Xem lớp nào?|TLS|ARP|DHCP|Cấu hình máy in|Lỗi nằm ở kiểm tra danh tính dịch vụ khi thiết lập kênh bảo vệ.
#Dựng mạng ngang hàng trong phòng máy ảo
@2.1.1–2.1.2 · tr. 23–29|Mạng ảo riêng / LAB20|PC01 / .21|FS01 / .15|Thư mục thử / Mau
Bắt đầu với hai máy ảo trên cùng một switch ảo cô lập. Đặt tên khác nhau, gắn cùng mạng LAB20 và bật trạng thái kết nối của từng card ảo. Dùng địa chỉ 192.168.20.21 và 192.168.20.15 với mặt nạ 255.255.255.0. Nếu chỉ có hai máy và chưa có router, không cần tự đặt một gateway tưởng tượng.
Trong thuộc tính card Ethernet, chọn Internet Protocol Version 4, ghi địa chỉ và mặt nạ theo bảng. Ở System Properties → Computer Name → Change, chọn cùng tên workgroup THUCHANH, khởi động lại khi được yêu cầu. Trên FS01 tạo thư mục Mau có tệp thử và chia sẻ quyền đọc cho tài khoản thử hợp lệ tại FS01. Chỉ cho phép chức năng chia sẻ cần dùng trong phạm vi mạng riêng của lab.
>Đối chiếu ipconfig /all trên hai máy với bảng kế hoạch. Trên PC01 mở \\192.168.20.15\Mau, sau đó thử \\FS01\Mau khi đã có cơ chế phân giải tên. Mở tệp kiểm tra nội dung và thử lưu một bản sao ở máy khách.
!Danh sách Network của Explorer có thể trống dù đường dẫn trực tiếp vẫn hoạt động. Khả năng hiển thị máy, phân giải tên và cấp quyền tệp là ba việc khác nhau.
?Lập biên bản nếu mở đường dẫn IP thành công nhưng tên FS01 chưa dùng được.
=Ghi hai đường dẫn, IP thực của FS01, tên đã khai báo và kết quả từng bước. Kiểm tra dịch vụ tên được dùng trong mạng thử. Giữ nguyên quyền thư mục trong lần thử này để tránh thay đổi nhiều biến cùng lúc.
*Hai máy cùng LAB20 và cùng /24 cần gateway để mở thư mục nội bộ không?|Không cần nếu cùng liên kết và cấu hình đúng|Luôn cần|Cần hai gateway|Phải dùng NAT|Máy gửi trực tiếp tới máy cùng subnet trên liên kết.
*Hai card có IP hợp lệ nhưng gắn hai switch ảo cô lập. Thiếu gì?|Liên kết chung hoặc đường chuyển tiếp phù hợp|Tên workgroup dài hơn|Nhóm Universal|Quota|Địa chỉ cùng dải không nối hai mạng ảo rời nhau.
#Từ máy chủ độc lập đến DC đầu tiên
@2.2.1–2.2.2 · tr. 29–40 · Lab 1–2|Hệ điều hành / DC01|Địa chỉ tĩnh / .10|Vai trò / AD DS|Nâng cấp / lop.example
Máy cài Windows Server ban đầu chưa phải bộ điều khiển miền (DC). Thêm role cài các thành phần dịch vụ. Promotion tạo hoặc gia nhập cấu trúc thư mục, khởi tạo dữ liệu AD, vùng SYSVOL chứa phần tệp chính sách và cấu hình liên quan tới DNS. Miền đầu tiên cũng là gốc rừng mới.
Trong mạng riêng, chuẩn bị DC01 có IP 192.168.20.10/24, tên ổn định, đồng hồ đúng, đủ bộ nhớ và đĩa. Nếu DC đầu tiên kiêm DNS duy nhất của lab, sau khi thiết lập hãy xác nhận DNS của máy hướng về dịch vụ nội bộ đó. Chọn mức chức năng miền và rừng theo phiên bản DC dự kiến, không theo phiên bản PC.
>Giáo trình 2008 minh họa trình hướng dẫn dcpromo. Trong Lab 2 dùng Server Manager của 2012 → Add Roles and Features → AD DS → Promote this server → Add a new forest. Dùng lop.example, chọn DNS, hoàn tất các bước kiểm tra điều kiện, cài và khởi động lại. Xác nhận cây miền trong ADUC và bản ghi dịch vụ miền trong DNS Manager.
!Địa chỉ DNS Internet có thể phân giải tên công cộng nhưng thiếu dữ liệu riêng của lab. Không dùng cấu hình mẫu cũ làm hệ thống thật.
?Chọn bằng chứng phân biệt máy chỉ cài role với DC đã hoạt động.
=Ảnh danh sách vai trò chỉ xác nhận cài đặt. Bổ sung đối tượng DC trong miền, vùng DNS có bản ghi dịch vụ phù hợp và kết quả một máy thử gia nhập miền thành công. Đối chiếu thời gian và tên miền ở cả hai bên.
*Thao tác nào hình thành rừng mới khi đã có role AD DS?|Promotion với Add a new forest|Đặt tên workgroup|Chia sẻ SYSVOL bằng tay|Tạo thư mục Users|Trình nâng cấp khởi tạo cấu trúc thư mục và vai trò DC.
*Vì sao phải thống nhất thời gian máy trong miền?|Xác thực miền phụ thuộc thời gian hợp lệ|Để đổi MAC|Để tăng tốc switch|Để tạo subnet|Cơ chế xác thực dựa trên vé dùng các mốc hiệu lực. Đồng hồ lệch cũng gây khó đối chiếu log.
#Gia nhập miền, DC bổ sung và miền con
@2.2.3 · tr. 40–44 · Lab 2|PC01 / DNS nội bộ|DC01 / miền gốc|DC02 / cùng miền|hn.lop.example / miền con
Máy trạm dùng DNS nội bộ tìm bản ghi dịch vụ của DC. Khi gia nhập, một tài khoản máy tính trong miền được tạo hoặc sử dụng theo quyền đã cấp. Máy thiết lập quan hệ tin cậy với miền. Tạo sẵn biểu tượng Computer trong ADUC chỉ chuẩn bị đối tượng tương ứng.
Trên bản Windows khách hỗ trợ gia nhập miền, đặt DNS về DC01, kiểm IP và giờ. Trong System Properties → Computer Name → Change, chọn Domain, nhập lop.example và hoàn tất bằng tài khoản lab được ủy quyền. Khởi động lại. Chọn đăng nhập miền, kiểm tra đối tượng PC01 và chuyển vào OU máy theo thiết kế.
>Để dự phòng, trên DC02 chọn Add a domain controller to an existing domain, kiểm DNS và sự xuất hiện của một OU mẫu sau sao chép. Nếu cần miền con, chọn Add a new domain to an existing forest, loại Child Domain với tên con hn. Đây là một phân vùng dữ liệu miền riêng. Một phòng mới chỉ cần chính sách riêng thường dùng OU là đủ.
!DC thứ hai giúp dịch vụ tiếp tục khi một DC ngừng. Nó cũng có thể nhận thay đổi xóa nhầm qua sao chép. Vẫn cần sao lưu.
?Đặt ba yêu cầu vào đúng phương án. Tách chính sách phòng kế toán, tăng tính sẵn sàng của miền gốc, tạo miền con cho chi nhánh có yêu cầu quản trị miền độc lập.
=Tạo OU và liên kết chính sách cho phòng. Thêm DC cùng miền và bảo đảm máy khách có đường tìm DNS dự phòng. Với yêu cầu thứ ba, thiết kế child domain và DNS tương ứng, cân nhắc chi phí quản lý thêm miền.
*Muốn hai DC giữ dữ liệu của cùng miền, chọn gì?|Thêm DC vào miền hiện có|Tạo rừng thứ hai|Tạo workgroup|Chỉ tạo OU|Các DC cùng miền sao chép phân vùng miền cho nhau.
*Có sẵn đối tượng PC01, máy thật đã gia nhập chưa?|Chưa đủ bằng chứng|Chắc chắn đã gia nhập|Đã nhận mọi GPO|Đã có tài khoản người dùng|Cần xác nhận tư cách thành viên miền từ chính máy và hoạt động của quan hệ tin cậy.
##3 · Đối tượng và quyền quản trị|Giáo trình tr. 45–88 · Slide Chương II · Lab 3 · TH1 · Lab PowerShell
#Thiết kế cây OU và vòng đời đối tượng
@3.1 · tr. 45–48 · TH1|lop.example / miền|CongTy / OU cha|KeToan / OU con|Nguoi và May / hai nhánh
OU là thùng chứa logic trong miền. Vẽ cây theo nơi cần phân quyền quản lý và áp chính sách. Một đối tượng có một vị trí trực tiếp trong cây nhưng có thể tham gia nhiều nhóm. OU Nguoi và May giúp tách thiết lập theo người và máy nếu hai phạm vi khác nhau.
Trong ADUC trên lab, tại gốc miền chọn New → Organizational Unit, tạo CongTy rồi KeToan và KyThuat. Tạo các OU con theo nhu cầu. Khi đổi tên hoặc dùng Move trong cùng miền, đường dẫn phân biệt (DN) thay đổi. Tư cách nhóm và SID của tài khoản thường giữ nguyên. Chính sách kế thừa ở vị trí mới có thể khác.
>DN của Mai có thể là CN=Mai,OU=Nguoi,OU=KeToan,OU=CongTy,DC=lop,DC=example. Đọc từ trái sang phải đi từ lá lên gốc. CN chỉ tên đối tượng, OU ghi từng cấp và DC ở đây là thành phần tên miền.
!Trước khi loại bỏ một OU đã hết dùng, kiểm đối tượng con, liên kết GPO, các tác vụ dựa vào DN và kế hoạch khôi phục. Thực hành vòng đời với cây mẫu trống, giữ bảo vệ xóa nhầm trên cây đang dùng.
?Mai chuyển sang bộ phận khác. Cần cập nhật những gì ngoài thao tác Move?
=Kiểm GPO mới và quyền quản lý OU đích. Rà tư cách nhóm vai trò cũ, thêm vai trò mới đúng yêu cầu và kiểm lại quyền trên tài nguyên. Kiểm các tham chiếu bằng DN cũ trong quy trình nhập liệu.
*Đối tượng nằm trực tiếp trong bao nhiêu OU cùng lúc?|Tối đa một|Mỗi nhóm một OU|Hai OU|Không giới hạn|Vị trí cha trong cây là duy nhất. Một số đối tượng nằm trong container khác OU.
*Đại lượng nào chắc chắn đổi khi di chuyển người dùng sang OU khác?|DN|Mật khẩu|Ngày sinh|Toàn bộ nhóm|DN chứa đường dẫn tới vị trí trong cây.
#Tài khoản, SID và hồ sơ người dùng
@3.2 · tr. 48–60|Danh tính / SID|Đăng nhập / phiên làm việc|Hồ sơ / tùy chỉnh|Thư mục nhà / dữ liệu
Máy độc lập giữ người dùng cục bộ trong SAM. Tài khoản miền thuộc AD DS. Mỗi tài khoản bảo mật có SID dùng làm khóa tham chiếu trong danh sách quyền. Tên hiển thị giúp con người nhận biết. UPN như mai@lop.example là tên đăng nhập theo dạng có hậu tố. Cùng tên hiển thị chưa đủ xác định tài khoản.
Trên máy thành viên, Computer Management → Local Users and Groups quản lý tài khoản tại máy. Trong miền, vào OU thích hợp ở ADUC → New → User, đặt tên đăng nhập duy nhất và thông tin theo quy định. Dùng Properties để cập nhật và đối chiếu Member Of. Khi nhân sự tạm nghỉ, vô hiệu hóa theo quy trình giúp giữ tham chiếu và lịch sử tốt hơn xóa rồi tạo lại.
>Local profile giữ thiết lập trên máy. Roaming profile tải và đồng bộ hồ sơ qua máy chủ để dùng ở nhiều PC. Mandatory profile trả về cấu hình chuẩn ở phiên sau. Home folder là nơi lưu dữ liệu của người dùng. Một lớp muốn màn hình nền trở về mặc định nhưng bài nộp vẫn còn có thể kết hợp hồ sơ bắt buộc và vùng dữ liệu riêng.
!Tài khoản tạo lại với tên cũ có SID mới. Một quyền ghi cho SID trước đây không tự chuyển sang tài khoản vừa tạo.
?Đổi tên hiển thị Mai thành Mai Anh có làm mất quyền đọc trực tiếp trên tệp không? So với xóa và tạo lại.
=Đổi tên cùng đối tượng giữ SID nên mục quyền vẫn khớp. Khi tạo mới, SID khác. Cần rà nhóm và tái cấp quyền cần thiết theo quy trình. Kiểm riêng các đường dẫn hồ sơ dựa trên tên.
*Muốn tùy chỉnh giao diện bị bỏ sau khi kết thúc phiên, dùng kiểu hồ sơ nào?|Mandatory|Roaming thông thường|Home folder|DNS profile|Hồ sơ bắt buộc cung cấp môi trường chuẩn cho phiên mới.
*Quyền trên đối tượng Windows thường tham chiếu tài khoản qua gì?|SID|Màu biểu tượng|Vị trí vật lý|Tên đầy đủ bằng chữ|SID phân biệt được cả hai tài khoản có cùng tên.
#Giới hạn máy, giờ và ngày làm việc
@3.2.3 · tr. 56–60 · Đề 03, 07, 19|Đúng tài khoản / đang hiệu lực|Đúng máy / Log On To|Đúng giờ / Logon Hours|Đúng ngày / Expires
Chuyển đề thành bảng có một dòng cho mỗi người. Trong ADUC → Properties → Account, Log On To ghi tên máy được phép, Logon Hours chọn khối giờ theo ngày trong tuần, Account expires là hạn cuối của tài khoản. Đặt ngày hết hạn theo cách cửa sổ biểu diễn cuối ngày và kiểm lại múi giờ. Hết hạn tài khoản khác hết hạn mật khẩu hoặc tạm khóa do chính sách.
Ví dụ ca 07–20 giờ từ thứ Ba đến Chủ nhật được hiểu là [07,20), gồm 13 ô giờ mỗi ngày. Một người làm 50 ngày làm việc, tuần bốn ngày, cần 12 tuần trọn và 2 ngày làm tiếp theo nếu bỏ qua ngày lễ. Không thể suy ra ngày hết hạn chính xác khi thiếu ngày bắt đầu và quy tắc tính.
Đọc một ca vượt nửa đêm theo hai ngày lịch. Ca thứ Sáu 22 giờ đến thứ Bảy 02 giờ gồm hai ô cuối thứ Sáu và hai ô đầu thứ Bảy. Nếu đề yêu cầu nửa giờ, các ô một giờ của Logon Hours không biểu diễn chính xác được. Ghi rõ giới hạn này khi trình bày.
>Trong OU Thực tập tạo các OU con Thiết kế và Kế toán. Mỗi OU có một trưởng nhóm và hai thành viên. Ghi cặp người–máy theo đề. Đặt khung giờ trong Account và đối chiếu múi giờ. Qua Delegate Control trên đúng OU, chọn nhóm quản lý và giới hạn tác vụ theo loại đối tượng cần tạo.
!Không cấp quản trị toàn miền chỉ để quản lý một phòng. Giới hạn thời điểm đăng nhập không tự bảo đảm mọi phiên đang mở kết thúc đúng giờ.
?Yêu cầu trưởng phòng được tạo người dùng ở phòng A, không được thay đổi phòng B. Lập bộ minh chứng.
=Chụp đường dẫn OU A và tác vụ được ủy quyền cho nhóm trưởng phòng. Dùng vai trò thử được cấp để xác nhận tạo được đối tượng mẫu trong A và không có quyền tương ứng ở B. Kiểm tra tư cách nhóm nếu kết quả rộng hơn dự kiến.
*Thuộc tính nào phù hợp cho tài khoản thực tập chỉ có hiệu lực đến một ngày cụ thể?|Account expires|Logon Hours|Tên hiển thị|Thời hạn thuê DHCP|Ngày hết hạn giới hạn vòng đời tài khoản, khác với lịch giờ lặp hằng tuần.
*Ca từ 08 giờ đến trước 17 giờ cần mấy ô liên tiếp mỗi ngày?|9|8|10|17|Các ô bắt đầu từ 8 đến 16, mỗi ô một giờ.
#Nhóm bảo mật, phạm vi và AGDLP
@3.3.1–3.3.2 · tr. 60–64 · 3.3.6–7 · tr. 70–75|Accounts / người|Global / vai trò|Domain Local / tài nguyên|Permissions / thao tác
Loại nhóm trả lời nhóm được dùng để làm gì. Security group có thể nhận quyền trong ACL. Distribution group chủ yếu phục vụ phân phối thư. Phạm vi nhóm trả lời nhận thành viên nào và có thể được cấp quyền ở đâu.
Ở miền hỗ trợ lồng nhóm, Global nhận tài khoản và nhóm Global cùng miền, dùng được ở nơi tin cậy. Universal gom tài khoản, Global và Universal trong rừng. Domain Local nhận thành viên phù hợp từ các miền được tin cậy, cấp quyền cho tài nguyên trong miền chứa nó. Local group trên một máy thành viên có hiệu lực tại máy đó.
Trong ADUC, tạo nhóm tại OU bằng New → Group, chọn cả Type và Scope. Members liệt kê thành viên trực tiếp, Member Of chỉ các nhóm chứa đối tượng. Truy vết cả đường lồng nhau. Sau đổi nhóm cần phiên thử có thông tin thành viên cập nhật.
AGDLP viết theo thứ tự Accounts → Global → Domain Local → Permissions. Khi phải gom nhiều vai trò từ các miền khác nhau trong rừng, có thể thêm nhóm Universal ở giữa thành AGUDLP. Mỗi tầng cần có ý nghĩa để khi một người chuyển phòng chỉ cần sửa tư cách thành viên ở đầu chuỗi.
>Hai nhân viên kế toán thuộc G_KeToan. Nhóm này là thành viên DL_BaoCao_Read. Gán quyền đọc thư mục BaoCao cho DL_BaoCao_Read. Khi thêm người cùng vai trò, chỉ thêm thành viên vào G_KeToan. Tên nhóm biểu diễn rõ ai và được làm gì.
!Nhóm Global thường gom tài khoản cùng miền. Domain Local nhận thành viên phù hợp từ nhiều miền để cấp quyền trong miền chứa nhóm. Universal hữu ích khi tổng hợp vai trò xuyên miền trong forest. Không dùng nhóm phân phối làm chủ thể phân quyền.
?Phòng bán hàng và kế toán đều đọc báo cáo, chỉ kế toán được sửa. Hãy thiết kế nhóm.
=Tạo hai Global theo phòng. Đưa cả hai vào DL_BaoCao_Read, chỉ đưa G_KeToan vào DL_BaoCao_Modify. Phân quyền hai nhóm đích bằng Read và Modify. Kiểm tra thành viên không đúng vai trò cũng như người được phép.
*Chữ P cuối AGDLP chỉ gì?|Permissions|Printer|Policy duy nhất|Partition|Chuỗi là Accounts, Global, Domain Local, Permissions.
*Hai miền trong rừng cần gom các Global trước khi đưa vào Domain Local. Có thể chèn loại nào?|Universal|OU|Distribution bất kỳ|Nhóm cục bộ trên PC|Universal có thể tập hợp các Global thuộc nhiều miền trong cùng rừng.
#Nhóm dựng sẵn, quyền hệ thống và ủy quyền OU
@3.3.3–3.6 · tr. 64–88|Vai trò / nhóm phụ trách|Phạm vi / OU đích|Loại / User|Thao tác / tạo
User right cho phép hành động ở mức hệ thống, chẳng hạn đăng nhập cục bộ hoặc sao lưu theo chính sách. Permission gắn với một đối tượng như quyền đọc tệp và quyền tạo đối tượng con của OU. Một người có quyền quản lý người dùng chưa chắc mở được thư mục của họ.
Administrators trên máy thành viên có phạm vi tại máy. Domain Admins gắn với quản trị miền. Enterprise Admins và Schema Admins có chức năng cấp rừng. Backup Operators và Print Operators được dựng cho công việc chuyên biệt, có thể rộng hơn yêu cầu bài. Authenticated Users và Interactive biểu diễn danh tính theo trạng thái xác thực hoặc kiểu đăng nhập, không thêm người như một nhóm phòng ban.
>Muốn trưởng phòng tạo User trong OU Nguoi của phòng A, tạo nhóm phụ trách, vào đúng OU → Delegate Control → chọn nhóm → tác vụ tùy chỉnh → loại User → quyền tạo đối tượng con tương ứng. Nếu cần cho phép tạo Group, xét riêng loại Group. Ghi lại cả nhiệm vụ chưa được giao.
!Quyền trên OU cha có thể truyền tới OU con. Đặt tài khoản quản lý tách khỏi nhánh nhân viên nếu yêu cầu hỗ trợ chỉ áp dụng với nhân viên.
?Thiết kế bảng kiểm cho người được tạo User ở A nhưng không được tạo Group hay sửa đối tượng phòng B.
=Ba phép thử có kết quả dự kiến lần lượt là tạo User mẫu ở A thành công, tạo Group ở A bị từ chối, thay đổi User mẫu ở B bị từ chối. Dùng vai trò kiểm thử không thuộc nhóm quản trị rộng, đối chiếu mục quyền trên OU.
*Đâu là User right?|Đăng nhập cục bộ|Đọc một tệp|Đổi tên một OU|In trên một hàng đợi|Đăng nhập cục bộ là quyền hệ thống, ba trường hợp kia gắn với tài nguyên cụ thể.
*Muốn ủy quyền tại riêng một phòng, chọn điểm bắt đầu nào?|OU của phòng đó|Gốc toàn rừng|Máy DNS|Mọi thư mục chia sẻ|Phạm vi hẹp giúp kiểm chứng đúng nhiệm vụ và đối tượng.
#PowerShell và bảng nhập đối tượng
@Lab PowerShell tr. 1–16 · Lab 3|Bảng CSV / một dòng mỗi người|Rà dữ liệu / trùng tên và OU|Xem trước / số lượng|Đối chiếu / theo phòng
Khác bảng chữ thuần, PowerShell truyền các đối tượng có thuộc tính qua dấu ống. Mẫu CSV của bài gồm Ma, HoTen, Phong, May. Import-Csv biến mỗi hàng thành một đối tượng. Mã có số 0 đầu nên được giữ như chuỗi. Cần thống nhất dấu phân cách, bảng mã và tên cột trước khi nhập.
Quy trình theo thứ tự phụ thuộc. Lập danh sách OU, lập nhóm cho từng phòng, chuẩn bị người và máy, rồi mới ghép thành viên. Kiểm tên đăng nhập trùng và phòng chưa có trong danh mục. Chạy thử với bảng dữ liệu giả, xem trước danh sách dự kiến bằng Select-Object và đếm theo phòng bằng Group-Object Phong. Không đưa thông tin đăng nhập vào bảng.
PowerShell chuyển đối tượng qua pipeline. Cmdlet thường có tên hành động–danh từ. Get-Member cho biết thuộc tính và phương thức, Where-Object lọc bản ghi, Select-Object chọn thuộc tính, Sort-Object sắp xếp, Measure-Object tổng hợp. Hãy xác định kiểu dữ liệu trước khi lọc.
>Trên máy lab của mình, dùng Get-Service | Where-Object Status -eq Running | Sort-Object DisplayName | Select-Object -First 5 Name,DisplayName để đọc năm dịch vụ đang chạy đầu tiên theo tên hiển thị. Với đề tự động hóa, đối chiếu đầu vào và số đối tượng dự kiến trước khi thao tác.
!Format-Table phục vụ trình bày. Đặt nó cuối nếu còn cần thao tác trên thuộc tính. Không chạy tệp lệnh chưa kiểm tra từ thư mục nguồn.
?Cần biết số dịch vụ đang dừng trên máy thực hành. Viết một pipeline chỉ đọc và nêu cách kiểm chứng.
=Get-Service | Where-Object Status -eq Stopped | Measure-Object. Đọc trường Count. Bỏ bước đo và đối chiếu vài dòng Status để kiểm tra điều kiện lọc.
*Cmdlet nào chỉ chọn một số thuộc tính của mỗi đối tượng?|Select-Object|Where-Object|Sort-Object|Measure-Object|Select chọn cột. Where chọn các đối tượng thỏa điều kiện.
*Phát hiện hai hàng có cùng mã người dùng trước khi tạo hàng loạt. Nên làm gì?|Dừng hai hàng để đối chiếu định danh|Nhập đè theo thứ tự|Tự gộp quyền cả hai|Xóa ngẫu nhiên một hàng|Trùng mã có thể là hai người khác nhau. Cần xác minh trước khi gán vai trò.
##4 · Chính sách nhóm|Giáo trình tr. 89–118 · Slide Chương III · Lab 4 · TH2–3
#Một GPO từ lúc tạo đến khi có hiệu lực
@4.1–4.2 · tr. 89–101|GPO / hai nhánh|Liên kết / phạm vi|Bộ lọc / đủ điều kiện|Máy khách / áp dụng
GPO là tập thiết lập có phần thông tin trong thư mục và phần tệp trong SYSVOL. Một GPO có thể được liên kết nhiều nơi. Xóa một liên kết chỉ tách nó khỏi nơi đó. Xóa bản thân GPO ảnh hưởng đến mọi nơi đang dùng. Cấu hình cục bộ dùng Local Group Policy Editor, quản trị chính sách miền dùng GPMC.
Computer Configuration theo vị trí tài khoản máy, thường xử lý khi khởi động. User Configuration theo người, thường khi đăng nhập. Có làm mới nền nhưng một số phần mở rộng cần chu kỳ khởi động hay đăng nhập mới. Enabled và Disabled đều có thể là chỉ thị rõ ràng. Not Configured nghĩa là thiết lập này không đưa ra chỉ thị từ GPO đó.
Trong Group Policy Management, tạo GPO trong kho Group Policy Objects rồi liên kết tới site, domain hoặc OU thích hợp. Muốn người dùng thực sự nhận thiết lập, đối chiếu nơi liên kết, trạng thái liên kết, nhánh được bật và quyền đọc, áp dụng của đối tượng đích. Nếu có bộ lọc WMI, kiểm cả điều kiện của máy.
>Đề yêu cầu hình nền cho sinh viên phòng A. Đặt người dùng vào OU A, tạo GPO trong Group Policy Management, liên kết tới OU A, đặt thiết lập phía User. Đảm bảo tài nguyên hình có thể đọc được. Đăng nhập lại bằng người dùng mẫu và xem nhóm chính sách áp dụng qua gpresult /r.
!Chính sách mật khẩu mặc định của tài khoản miền thuộc cấp domain. Một GPO chỉ liên kết OU không tạo chính sách mật khẩu miền riêng cho người trong OU. Chính sách chi tiết áp cho người dùng hoặc nhóm bảo mật Global phù hợp.
?GPO đặt ở OU chứa máy nhưng cấu hình duy nhất thuộc User. Vì sao người ở OU khác chưa thấy kết quả?
=Thông thường nhánh User theo vị trí người dùng. Kiểm tra đối tượng, nhánh, liên kết, phạm vi đọc và áp dụng. Với bài theo phòng máy cần phân tích riêng chế độ loopback nếu đề yêu cầu.
*Không có ngoại lệ, GPO miền và OU con cùng đặt một giá trị đơn xung đột. Nơi nào thường thắng?|OU con|Local|Site|Máy DNS|OU con được xử lý sau trong thứ tự thông thường.
*Hai OU dùng chung một GPO. Muốn dừng áp dụng riêng ở một OU, làm gì?|Bỏ liên kết tại OU đó|Xóa GPO gốc|Xóa OU|Đổi tên máy|Đối tượng chính sách tách biệt với từng liên kết.
#Thứ tự áp dụng, kế thừa và loopback
@4.1–4.2 · tr. 89–101 · TH2–3|Local / máy|Site / vị trí|Domain / miền|OU cha / phòng|OU con / lớp
Với một thiết lập đơn, viết lần lượt các giá trị thực sự được cấu hình. Xét Local → Site → Domain → OU từ cha xuống con. Ở cùng nơi liên kết, Link Order 1 có độ ưu tiên cao nhất. Chỉ so sánh sau khi loại liên kết không hoạt động, nhánh tắt, đối tượng thiếu quyền đọc hoặc áp dụng và bộ lọc WMI không phù hợp.
Block Inheritance chặn liên kết thừa kế thông thường từ cấp trên. Liên kết Enforced từ cấp trên đi qua chặn và bảo vệ thiết lập của nó khỏi bị ghi đè ở cấp dưới. Cần phân biệt đây là thuộc tính liên kết và thuộc tính nơi nhận. Những chính sách cộng dồn hoặc cài phần mềm có quy tắc xử lý riêng.
Loopback dành cho máy có môi trường dùng chung. Merge xét danh sách người dùng thông thường rồi bổ sung phần User theo vị trí máy với ưu tiên cao hơn khi xung đột. Replace dùng danh sách theo máy thay danh sách thông thường của người dùng.
>Miền đặt màn hình chờ 15 phút, OU cha 10, OU con 5. Trường hợp thường cho 5. Nếu liên kết miền Enforced, giá trị là 15. Nếu chỉ chặn tại OU con và để thiết lập ở con chưa cấu hình, phải xét phần cục bộ còn lại hoặc mặc định.
!Dùng Group Policy Results hoặc gpresult /r trong máy thử để xem chính sách thực nhận. Thấy GPO trong danh sách áp dụng chưa chứng minh mọi thiết lập của nó đều thắng.
?Cùng OU có A thứ tự 1 đặt 8 và B thứ tự 2 đặt 12. Nếu A bị lọc khỏi đối tượng và không có thiết lập khác thì nhận mấy phút?
=Khi cả hai hợp lệ, A có ưu tiên cao hơn nên là 8. Khi chỉ B hợp lệ, là 12. Chỉ xếp ưu tiên giữa những GPO thật sự tham gia.
*Link Order 1 và 3 cùng đặt một giá trị ở một OU, không ngoại lệ. Ai thắng?|1|3|Cộng hai giá trị|Luôn chọn số phút nhỏ hơn|Link Order 1 được ưu tiên ở cùng vị trí liên kết.
*Muốn giao diện phụ thuộc máy phòng thi và thay danh sách GPO người dùng thông thường, chọn gì?|Loopback Replace|Loopback Merge|Thêm máy in|Đổi tên OU|Replace dựng danh sách phần User theo vị trí máy thay vì gộp.
#Chính sách tài khoản và bài toán phạm vi
@4.2 · tr. 96–101 · TH2 · Đề 04, 07|Đối tượng / local hay miền|Nguồn / GPO hay PSO|Thông số / đơn vị|Kiểm chứng / kết quả
Trong nhánh Computer Configuration → Policies → Windows Settings → Security Settings → Account Policies, phân biệt Password Policy và Account Lockout Policy. Độ dài là số ký tự, lịch sử là số mật khẩu cũ, tuổi tối đa là thời gian phải thay, tuổi tối thiểu là khoảng phải chờ trước một lần đổi thông thường. Yêu cầu phức tạp là điều kiện bổ sung.
Ngưỡng khóa tính số lần thất bại, thời gian khóa là bao lâu tài khoản ở trạng thái khóa, còn cửa sổ đặt lại bộ đếm xác định lúc xóa số lần sai tích lũy trước khi chạm ngưỡng. Đây là ba đại lượng riêng. Nội dung đề cũ là thông số bài toán, không phải khuyến nghị cho hệ thống thật.
Chính sách mặc định cho tài khoản miền được xác định ở cấp miền. Trên máy thành viên, chính sách tài khoản qua OU máy có thể tác động tài khoản cục bộ. Muốn quy tắc riêng cho một số người trong miền hỗ trợ chính sách chi tiết, dùng Password Settings Object (PSO) cho người hoặc nhóm bảo mật Global, kiểm chính sách kết quả trong AD Administrative Center.
>Đề mẫu nêu tối thiểu 9 ký tự, tuổi tối đa 90 ngày, ngưỡng 3, thời gian khóa 15 phút và đặt lại bộ đếm sau 2 phút. Lập bảng theo từng trường và đơn vị. Nếu đề đồng thời yêu cầu GPO gắn OU nhân viên, trình bày rõ giới hạn của liên kết và cách kiểm chính sách thật của tài khoản miền.
!Đặt lại bộ đếm sau 2 phút không có nghĩa một tài khoản đã bị khóa sẽ tự mở sau 2 phút. Tránh sao chép thiết lập lưu mật khẩu có thể đảo ngược từ hướng dẫn cũ.
?Một đề yêu cầu “trên 7 ký tự” và “khác 20 mật khẩu gần nhất”. Ghi thông số và đối tượng cần xét.
=Độ dài tối thiểu 8, lịch sử 20. Xác định đây là tài khoản miền hay local. Kiểm nguồn chính sách phù hợp và chính sách kết quả, không chỉ kiểm màn hình vừa nhập.
*PSO có thể gán trực tiếp cho gì trong bài miền?|Nhóm bảo mật Global|OU bất kỳ|Site|Nhóm phân phối|PSO hỗ trợ người dùng và nhóm bảo mật Global.
*Thông số nào quy định thời gian khóa sau khi chạm ngưỡng?|Account lockout duration|Maximum password age|Password history|Reset counter after|Cửa sổ bộ đếm xử lý số lần trước khi khóa, duration quản lý trạng thái khóa.
#Ủy quyền GPO, ánh xạ ổ và thiết lập người dùng
@4.3 · tr. 101–106, 117–118 · TH3|Nguồn / thư mục chia sẻ|Người / nhóm mục tiêu|GPO / Drive Maps|Phiên mới / ổ H và K
Có thể tách ba trách nhiệm. Người tạo đối tượng chính sách, người được sửa nội dung GPO và người được liên kết GPO vào OU không nhất thiết là một. Trong GPMC, đối chiếu Delegation của đối tượng và nơi liên kết riêng. Security Filtering quyết định ai nhận chính sách, không tự trao quyền sửa GPO.
Bài TH3 dùng một thư mục chung và thư mục cá nhân. Trong User Configuration → Preferences → Windows Settings → Drive Maps, khai báo ký tự ổ, hành động Update và đường dẫn UNC. Có thể lọc theo nhóm cho từng mục. Kịch bản đăng nhập là một cách khác trong học liệu cũ. Cần kiểm ký tự ổ đã dùng, quyền đọc đường dẫn và thời điểm có kết nối.
>Gán H cho \\FS01\BaoCao và K cho \\FS01\CaNhan\%USERNAME%. Đăng nhập bằng hai người mẫu. H phải cùng đích, K phải trỏ đến hai thư mục khác nhau. Với yêu cầu proxy, tách thiết lập địa chỉ máy chủ cho ứng dụng được hỗ trợ và quy tắc quản lý thay đổi. Kiểm chính ứng dụng đang dùng, vì thiết lập Internet Explorer cũ không đại diện cho mọi trình duyệt.
!Ổ hiện trong Explorer chỉ xác nhận ánh xạ. Máy chủ vẫn xét quyền truy cập. Một số Preferences có thể để lại kết quả khi đối tượng ra khỏi phạm vi.
?H xuất hiện nhưng Mai không mở được BaoCao. Nêu cách tách lỗi ánh xạ khỏi lỗi quyền.
=Đối chiếu H với UNC dự kiến. Dùng chính tài khoản Mai thử cùng đường dẫn trực tiếp trong lab. Nếu UNC cũng bị từ chối, xem thành viên nhóm, share và NTFS. Nếu UNC mở được, xem đích ánh xạ, ổ trùng và kết quả GPO.
*Có quyền sửa nội dung một GPO, suy ra được gì?|Vẫn phải kiểm quyền link tại OU|Được link mọi OU|Được sửa mọi GPO|Được toàn quyền thư mục|Quyền trên GPO và quyền tại nơi liên kết là hai phạm vi.
*Biến nào trong ví dụ khiến K khác nhau giữa hai người dùng?|%USERNAME%|Tên switch|Mặt nạ mạng|Số cổng|Giá trị được thay theo tài khoản đang đăng nhập.
#Phân bổ, quảng bá và vòng đời gói phần mềm
@4.4–4.6 · tr. 106–118|Kho MSI / đường dẫn UNC|GPO / chọn đích|Triển khai / kiểm phiên|Cập nhật / thu hồi
Group Policy Software Installation dùng gói Windows Installer, thường là MSI. Tạo điểm phân phối chỉ đọc cho đúng đối tượng nhận. Nếu máy cài lúc khởi động, tài khoản máy phải đọc được nguồn ngay cả khi chưa có người đăng nhập. Đường dẫn trên ổ cục bộ của quản trị viên không mô tả nguồn dùng chung.
Assigned cho máy được xử lý lúc khởi động. Assigned cho người có thể quảng hiện ứng dụng khi đăng nhập và hoàn tất khi dùng, hoặc cài lúc đăng nhập theo tùy chọn. Published cho người đưa ứng dụng vào danh sách có thể chọn cài. Không có cách Published tương ứng cho máy trong cơ chế này.
>Trong GPMC, chọn đúng nhánh → Policies → Software Settings → Software installation → New → Package. Chọn UNC tới MSI mẫu đã được duyệt, chỉ triển khai trên OU thử. Đối chiếu phiên bản sau chu kỳ khởi động hoặc đăng nhập. Khi thay gói, kiểm quan hệ nâng cấp, tùy chọn triển khai lại và cách gỡ. Thử trước cả trường hợp người dùng ra khỏi phạm vi.
!Ngừng phân phối cho lượt cài mới và gỡ bản đã cài là hai lựa chọn khác nhau. Lập kế hoạch giữ dữ liệu người dùng và khả năng quay lại phiên bản trước.
?Phòng máy bắt buộc có ứng dụng A trước khi sinh viên vào. Phần mềm B chỉ dành cho người có nhu cầu. Chọn cách triển khai.
=A phân bổ cho máy tại OU phòng máy, kiểm quyền đọc của máy và khởi động theo quy trình lab. B quảng bá cho người trong phạm vi, kiểm chương trình xuất hiện để họ chọn cài.
*Gói bắt buộc cho mọi PC trong phòng dù ai đăng nhập. Chọn gì?|Computer Assigned|Computer Published|User Published|Đổi profile|Chọn đối tượng máy vì yêu cầu theo thiết bị.
*Quản trị viên đọc được MSI nhưng triển khai lúc khởi động thất bại. Nên kiểm gì?|Tài khoản máy có đọc được nguồn UNC không|Tốc độ máy in|Nhóm thư tín|Ngày sinh người dùng|Trước phiên đăng nhập, máy tự cần quyền đọc gói.
##5 · Tệp, lưu trữ, in và khôi phục|Giáo trình tr. 119–192 · Slide Chương IV · Lab 5–6 · TH4, TH5, TH7
#Từ một thao tác đến mục quyền NTFS
@5.1.1, 5.1.3–4 · tr. 119–124, 131–139|Phiên / SID người và nhóm|Thao tác / quyền cần có|DACL / các mục ACE|Kết quả / theo từng quyền
Đọc, tạo, sửa, xóa và đổi quyền là các hành động khác nhau. Windows đối chiếu các SID phù hợp trong ngữ cảnh truy cập với danh sách kiểm soát truy cập tùy ý DACL của đối tượng. Mỗi ACE chỉ ra danh tính, các quyền và kiểu cho phép hoặc từ chối. Quyền chuẩn gom nhiều quyền chi tiết thành một tên dễ quản lý.
Read cho phép đọc nội dung và thuộc tính. Read & Execute thêm thực thi. List Folder Contents nói đến xem nội dung thư mục. Write cho thao tác ghi phù hợp. Modify thường gồm đọc, ghi và xóa. Full Control thêm các quyền quản lý như đổi quyền và quyền sở hữu. Chủ sở hữu và người có quyền đọc dữ liệu là hai khái niệm riêng.
>Trong Properties → Security → Advanced, đọc từng dòng Principal, Type, Access, Inherited from và Applies to. Với DACL sắp theo chuẩn, các mục tường minh đi trước mục kế thừa, trong nhóm tường minh từ chối đi trước cho phép. Khi xét yêu cầu, Windows đối chiếu từng quyền còn cần qua các ACE có hiệu lực. Dùng Effective Access để kiểm lại.
!Không rút gọn thành “có Deny là mất tất cả”. Một mục từ chối ghi có thể không ảnh hưởng yêu cầu chỉ đọc. Bài toán cần ghi rõ đối tượng và thứ tự.
?Mai có Read do nhóm, được cho phép ghi dữ liệu trực tiếp. Không có từ chối. Có thể suy ra quyền đổi ACL hay xóa tệp không?
=Không. Hợp những quyền được trao chỉ bảo đảm các thao tác tương ứng. Kiểm riêng Change permissions, Delete trên tệp và Delete subfolders and files trên thư mục cha khi xét xóa.
*Thuộc tính nào cho biết mục quyền áp dụng lên chính thư mục hay cả con?|Applies to|Owner name|File size|Share name|Phạm vi kế thừa quyết định đối tượng con nào nhận mục quyền.
*Muốn sửa và xóa nội dung nhưng không quản lý quyền, mức chuẩn nào gần nhất?|Modify|Read|List Folder Contents|Full Control|Modify thường đã đủ thao tác trên nội dung. Full Control rộng hơn nhu cầu.
#Tổng hợp quyền Share và NTFS
@5.1.2, 5.1.5 · tr. 124–131, 139–141 · TH4|Danh tính / người và nhóm|Share / cửa qua SMB|NTFS / đối tượng đích|Giao / thao tác được phép
Dùng đường dẫn UNC dạng \\FS01\BaoCao\Quy.xlsx, FS01 là máy phục vụ, BaoCao là tên share có thể khác tên thật trên đĩa. Tạo vùng dùng thử qua Properties → Sharing → Advanced Sharing. Share có Read, Change và Full Control. Thẻ Security cấu hình NTFS. Với đường dẫn trực tiếp tại máy chủ, thao tác thông thường chỉ chịu lớp quyền tệp.
Hãy kẻ bảng mỗi hàng một thao tác, mỗi cột một lớp. Chỉ đánh dấu được làm qua mạng nếu cả hai cột đồng ý. Ví dụ Share chỉ đọc, NTFS chỉ ghi dữ liệu mà không cấp đọc. Giao hai tập không cho phép đọc hay ghi nội dung. Gọi kết quả là mức thấp hơn sẽ sai vì hai tập không lồng nhau.
Trong bài chỉ có Allow, cộng quyền trực tiếp và quyền qua nhóm trong từng lớp. Truy cập thư mục qua mạng cần thỏa đồng thời quyền chia sẻ và NTFS. Truy cập trực tiếp tại máy chủ chịu NTFS. Quyền hệ thống như đăng nhập cục bộ khác quyền thao tác trên một đối tượng tệp.
>Nhóm A được Change qua share, nhóm B được Read qua share. An thuộc cả hai, nên phía share được Change. NTFS của An chỉ Read & Execute. Qua mạng, An đọc được nhưng không ghi. Trong Properties đối chiếu Sharing và Security, kiểm lại bằng đường dẫn mạng từ PC01.
!Có Deny hoặc kế thừa thì xét từng quyền cụ thể và thứ tự các mục ACL. Dùng Effective Access cho NTFS rồi xét thêm share. Tránh mẹo cộng tất cả quyền ở hai lớp.
?Người dùng có share Read, NTFS Modify. So sánh thao tác tạo tệp qua mạng và tại máy chủ khi các điều kiện khác đều đủ.
=Qua mạng bị chặn tạo tệp do share chỉ đọc. Tại máy chủ, nếu truy cập đường dẫn cục bộ, Modify cho phép tạo. Nếu mở chính đường dẫn chia sẻ thì vẫn qua lớp share.
*Share Full Control và NTFS Read, không có ngoại lệ. Quyền đọc qua mạng thế nào?|Được đọc, không được sửa|Được toàn quyền|Không đọc được|Được thay quyền NTFS|Yêu cầu sửa bị lớp NTFS loại.
*Share chỉ cho đọc, NTFS chỉ cho ghi dữ liệu. Qua SMB làm được gì với nội dung tệp?|Không đọc và không ghi|Được đọc|Được ghi|Được cả hai|Quyền đọc thiếu ở NTFS, quyền ghi thiếu ở Share.
#Thư mục Public và bài toán chỉ xóa tệp của mình
@5.1.4–5 · tr. 137–141, 190–192 · TH4|Thư mục cha / tạo tệp|Đối tượng con / người tạo|Nhóm chung / đọc|Kiểm tra / chủ tệp và đồng nghiệp
Trên NTFS, thao tác xóa có thể được cho phép nhờ Delete trên chính tệp hoặc Delete subfolders and files trên thư mục cha. Nếu chỉ cấm xóa ở tệp mà còn đường cho phép ở cha, yêu cầu nghiệp vụ có thể chưa đạt. Chỉnh phạm vi kế thừa chính xác thường dễ kiểm hơn dùng nhiều Deny chồng nhau.
Với Public, xác định quyền của quản trị viên và hệ thống trước. Trên thư mục cha, nhóm nhân viên được liệt kê và tạo tệp phù hợp, không trao xóa đối tượng con cho cả nhóm. Cho phép đọc tệp chung nếu đề yêu cầu. CREATOR OWNER có thể cấp quyền sửa, xóa trên đối tượng con cho người tạo thông qua kế thừa. Kiểm lại chủ sở hữu và ACE thực sau khi tạo.
>Mai tạo A, An tạo B. Cả hai đọc A và B, Mai xóa được A nhưng không xóa B, An ngược lại. Thử cả đường dẫn UNC và cục bộ bằng dữ liệu dùng một lần. Đối chiếu riêng thư mục cá nhân có quyền người dùng và nhóm trưởng phòng chỉ đọc trong phòng đó.
!Sao chép thông thường thường tạo đối tượng mới nhận kế thừa ở đích. Di chuyển trong cùng volume NTFS thường giữ quyền cũ. Công cụ sao chép và tùy chọn bảo toàn quyền có thể làm khác dự đoán.
?Cả hai nhân viên xóa được tệp của nhau dù ACE của tệp chỉ cho nhóm đọc. Còn phải kiểm tra gì?
=Xem quyền xóa con ở thư mục cha, nhóm lồng có Modify hoặc Full Control, phạm vi ACE áp cho đối tượng con và chủ sở hữu thực. Lặp thử với tệp mới để tách ảnh hưởng quyền tồn tại trước đó.
*Danh tính đặc biệt nào hữu ích để cấp quyền theo người tạo đối tượng con?|CREATOR OWNER|Everyone|Guests|Domain Computers|ACE kế thừa có thể được cụ thể hóa theo chủ đối tượng con.
*Kiểm tra quyền xóa tệp ở đâu?|Tệp và thư mục cha|Chỉ tên share|Chỉ tên tệp|Máy chủ DHCP|Quyền trên tệp và khả năng xóa con ở cha đều có thể liên quan.
#Đĩa vật lý, phân vùng, volume và hệ thống tệp
@5.2.1–3 · tr. 141–150 · Lab 6|Đĩa / thiết bị|MBR hoặc GPT / bảng phân vùng|Volume / vùng logic|NTFS / tệp và quyền
Đĩa là nơi lưu khối dữ liệu. MBR và GPT mô tả cách xác định các phân vùng. Với MBR kiểu cổ điển có bốn mục chính, có thể dành một mục cho phân vùng mở rộng chứa các ổ logic. Với sector logic 512 byte, giới hạn địa chỉ MBR thường gặp là khoảng 2 TiB. GPT hỗ trợ dung lượng lớn hơn và nhiều phân vùng.
Volume là vùng logic có thể định dạng, cấp ký tự ổ hoặc gắn vào thư mục. Basic disk dùng phân vùng. Dynamic disk trong giáo trình có các kiểu volume dùng nhiều đĩa, nay chủ yếu cần hiểu để đọc môi trường cũ. NTFS có ACL, nén và quota. FAT32 thuận tiện trao đổi nhưng không có ACL kiểu NTFS và một tệp không đạt được 4 GiB tròn.
>Trong Disk Management của VM với đĩa phụ mới, xác định đúng số đĩa bằng dung lượng. Chỉ với đĩa lab trống, khởi tạo GPT, chọn vùng Unallocated → New Simple Volume, đặt kích thước, ký tự và NTFS. Đối chiếu tên, trạng thái Healthy và dung lượng còn trống. Một đĩa có thể chứa D và E.
!Hai ký tự ổ khác nhau không chứng minh có hai đĩa độc lập. Không khởi tạo hay định dạng đĩa chứa dữ liệu đang dùng.
?Muốn sáu vùng lưu riêng trên đĩa MBR theo bài cũ, có thể dùng sáu primary không? Nêu hai phương án.
=MBR không có sáu mục primary. Có thể dùng ba primary và một extended chứa ba logical drive, hoặc thiết kế GPT từ đầu nếu hệ thống hỗ trợ. Đối chiếu mục tiêu với khả năng khởi động của máy.
*Thao tác nào tạo cấu trúc quản lý tệp trên volume trống?|Định dạng|Gán tên máy|Đổi IP|Tạo share|Định dạng khởi tạo hệ thống tệp như NTFS.
*D và E trên cùng một đĩa hỏng vật lý hoàn toàn. Điều gì xảy ra?|Cả hai có thể mất cùng lúc|E là bản dự phòng tự động|D trở thành mirror|GPT tự phục hồi dữ liệu|Phân vùng logic cùng phụ thuộc phần cứng.
#RAID và Storage Spaces
@5.2.2–3 · tr. 141–150 · Lab 6|Ổ vật lý / nhiều thiết bị|Pool / gom dung lượng|Virtual disk / cách bảo vệ|Volume / giao cho ứng dụng
Spanned nối tiếp vùng trống trên nhiều đĩa. Striped hay RAID 0 chia dữ liệu theo dải để làm việc song song. Cả hai không tạo bản dư. Mirrored hai bản ghi cùng nội dung lên hai ổ, dùng được dung lượng một ổ khi kích thước bằng nhau. RAID 5 rải cả dữ liệu và thông tin chẵn lẻ trên ít nhất ba ổ.
Tại một dải RAID 5, giả sử hai khối dữ liệu 1010 và 1100. XOR từng bit cho parity 0110. Nếu mất khối thứ nhất, 1100 XOR 0110 trả 1010. Hai khối cùng mất trong một dải vượt quá một phương trình chẵn lẻ. Quá trình tái tạo tạo thêm tải và cần thời gian.
Storage Spaces gom ổ vào pool rồi tạo virtual disk kiểu Simple, Mirror hoặc Parity. Fixed dành trước dung lượng. Thin cấp khối theo nhu cầu nên phải theo dõi dung lượng vật lý còn lại. Công thức RAID lý tưởng có thể khác dung lượng Storage Spaces do số cột, dự phòng và siêu dữ liệu.
>Bốn ổ 500 GB đồng đều. RAID 0 có 2.000 GB, hai cặp mirror có tổng 1.000 GB, RAID 5 có (4 − 1) × 500 = 1.500 GB trước chi phí. Với hai cặp mirror, mất hai ổ cùng cặp và mất mỗi cặp một ổ có hậu quả khác nhau.
!Dữ liệu bị sửa sai hợp lệ có thể được ghi đồng thời lên các bản sao. RAID bảo vệ trước một số hỏng hóc thiết bị, vẫn cần bản sao lưu có lịch sử.
?Ba đĩa 1 TB, 1 TB và 2 TB cùng tham gia RAID 5 cổ điển, lấy cùng dung lượng mỗi đĩa. Ước tính phần dùng được.
=Mỗi đĩa đóng góp 1 TB cho mảng đối xứng. Một phần tương đương 1 TB dành cho parity, còn khoảng 2 TB. Phần thừa của ổ lớn không tự tăng kích thước dải.
*Bốn ổ 2 TB cùng tham gia RAID 5. Dung lượng lý tưởng là bao nhiêu?|6 TB|8 TB|4 TB|2 TB|Có ba phần dữ liệu hữu ích trên bốn ổ.
*Thin provisioning đòi hỏi theo dõi gì?|Dung lượng thực còn lại của pool|Chỉ ký tự ổ|Chỉ tên miền|Giờ mở máy in|Dung lượng logic đã hứa có thể lớn hơn dung lượng thật đang có.
#Nén dữ liệu, mã hóa và hạn ngạch
@5.2.4–5 · tr. 150–155 · TH5|Tệp / kích thước|Chủ sở hữu / quota NTFS|Thư mục / FSRM|Đĩa / dung lượng thực
Nén NTFS giảm số khối chiếm trên đĩa bằng cách biểu diễn lại dữ liệu, đổi lấy xử lý CPU. Văn bản thường nén tốt hơn ảnh JPEG hoặc tệp ZIP đã nén. Với quota NTFS theo chủ sở hữu, tính dựa trên kích thước chưa nén. Xem cả Size và Size on disk để phân biệt hai đại lượng.
EFS trên NTFS hỗ trợ mã hóa từng tệp cho danh tính có khóa phù hợp. Quyền đọc qua ACL và khả năng giải mã là hai điều kiện riêng. Nén NTFS và EFS không đồng thời bật cho cùng tệp. Cần có kế hoạch khôi phục khóa theo chính sách trước khi dùng. Chỉ thử với dữ liệu giả.
Trong Properties của volume → Quota, phân biệt bật theo dõi, cảnh báo, giới hạn và từ chối khi vượt giới hạn. Quota Entries dùng cho ngoại lệ từng người. TH5 yêu cầu tối đa 100 MB, cảnh báo khi còn 10 MB thì nhập mức cảnh báo đã dùng 90 MB. Chép cấu hình sang volume khác vẫn tạo các bộ đếm riêng.
FSRM có thể đặt hạn mức theo thư mục. Cùng một người ghi vào hai thư mục chịu hai hạn mức riêng. Ngược lại, hai người cùng ghi vào một thư mục làm tăng mức dùng chung của thư mục. Hạn mức mềm phục vụ theo dõi, hạn mức cứng ngăn ghi vượt giới hạn.
>Hai đĩa 500 GB mirror có khoảng 500 GB khả dụng trước chi phí định dạng. Với yêu cầu mỗi lớp một thư mục tối đa 2 GB, tạo mẫu quota cứng áp theo thư mục trong FSRM, đặt cảnh báo gần đầy và thử với dữ liệu mẫu. DFS Namespace cho một đường dẫn logic đến các đích thư mục.
!Namespace không tự nhân bản dữ liệu. Mirror hoặc nhân bản vẫn có thể phản ánh thao tác xóa nhầm nên phải có bản sao lưu riêng.
?Mỗi người được 1 GB tính trên toàn volume và mỗi nhóm có 5 GB tại thư mục chung. Tách hai yêu cầu thế nào?
=Quota NTFS theo người sở hữu cho điều kiện đầu. FSRM theo thư mục cho điều kiện sau. Khi tạo tệp phải còn đủ cả hai hạn mức và dung lượng vật lý.
*Điểm khác biệt quan trọng của quota mềm là gì?|Theo dõi vượt ngưỡng nhưng không tự chặn ghi vì quota|Luôn xóa tệp cũ|Chỉ chạy trên máy in|Thay thế bản sao lưu|Cảnh báo giúp quan sát mức dùng, muốn giới hạn cứng cần chính sách tương ứng.
*Người dùng đã dùng 89 MB, ghi thêm 3 MB. Giới hạn 100 MB, cảnh báo lúc còn 10 MB. Dự kiến gì?|Vượt mức cảnh báo, chưa chạm giới hạn|Hết quota|Chắc chắn bị xóa tệp|Còn 11 MB|Tổng mới 92 MB vượt 90 MB, còn 8 MB.
#DFS, tệp ngoại tuyến và các phiên bản trước
@5.1–5.4 · tr. 119–192 · TH4 · Lab 5|Đường dẫn logic / DFS|Đích / chia sẻ SMB|Bản cục bộ / Offline Files|Phiên bản cũ / Shadow Copy
DFS Namespaces gom nhiều thư mục chia sẻ sau một đường dẫn ổn định. Máy khách nhận hướng dẫn đến đích của thư mục rồi kết nối tới máy phục vụ. DFS Replication là cơ chế riêng để đồng bộ nội dung giữa các đích phù hợp. Có hai đường dẫn đến hai thư mục không làm chúng tự có cùng nội dung.
Offline Files giữ bản cục bộ cho người cần làm khi mất kết nối. Khi kết nối trở lại, phải xử lý xung đột nếu cùng tệp đã thay đổi ở hai nơi. Shadow Copies có thể cung cấp phiên bản theo thời điểm của volume. Nếu mất cả nơi chứa bản chụp, dữ liệu có thể không còn.
>Đề ở trang 192 có ba tài nguyên Public, Software, Music nằm trên ba máy. Dựng namespace \\lop.example\Kho, tạo ba thư mục logic và khai báo đích UNC thật cho từng mục. Thử mở bằng đường dẫn logic, sau đó kiểm đích và quyền thật. Để chuyển máy lưu Software, chuẩn bị dữ liệu và ACL trước khi cập nhật đích.
!Tệp có sẵn khi rút mạng không chứng minh máy chủ đang hoạt động. Có thể máy khách đang đọc cache.
?Mai ghi đè nhầm tệp khi đang trực tuyến. Máy chủ còn hoạt động và có Previous Versions. Làm thế nào để giảm nguy cơ mất bản hiện tại?
=Mở danh sách phiên bản trước, chọn mốc trước khi ghi đè và sao sang vị trí khác. So nội dung với bản mới, chọn dữ liệu cần giữ. Nếu không có mốc phù hợp, dùng bản sao lưu độc lập.
*Thành phần nào gom nhiều share sau một cây đường dẫn?|DFS Namespaces|Volume quota|DHCP relay|Print Pooling|Namespace tách tên logic khỏi máy đang giữ thư mục.
*Hai bản tệp cùng thay đổi trong lúc mất kết nối. Cần lưu ý gì?|Xung đột đồng bộ|Máy in đổi thứ tự|DNS tự gộp nội dung|Quota tự chọn bản mới|Không thể suy ra bản nào mang đủ thay đổi, cần so sánh.
#Máy in, hàng đợi và quyền thao tác
@5.3.1–4 · tr. 155–170 · TH5|Ứng dụng / tài liệu|Trình điều khiển / dữ liệu in|Spooler / hàng đợi|Cổng / thiết bị
Thiết bị in nhận dữ liệu qua một cổng. Printer trong Windows là đối tượng logic có trình điều khiển, cổng, hàng đợi và quyền. Máy chủ in nhận việc từ nhiều máy khách, lưu phần việc chờ qua spooler rồi chọn lúc chuyển tới thiết bị. Lỗi có thể xuất hiện ở từng khâu.
Trong Print Management của máy thực hành, thêm máy in dùng cổng và trình điều khiển đã chuẩn bị cho thiết bị mẫu. Đặt tên hàng và tên share dễ phân biệt. Trên PC kết nối qua \\FS01\InPhong, in trang thử. Trên máy chủ đối chiếu người gửi, trạng thái và hàng nhận việc. Thẻ Security quản lý quyền, Advanced quản lý thời gian và trang phân cách.
Phân biệt thiết bị vật lý với hàng đợi logic. Print cho phép in và xử lý tác vụ của mình. Manage Documents cho phép quản lý tác vụ của người khác. Manage this printer dành cho cấu hình máy in. Lịch sẵn sàng, độ ưu tiên và trang phân cách là những thiết lập khác nhau.
>Tạo hai hàng đợi cùng trỏ một thiết bị thử. Hàng thường ưu tiên 1, hàng gấp 90. Qua Security cho nhóm phù hợp quyền in trên hàng gấp. Trong Advanced đặt giờ phục vụ và trang phân cách nếu đề yêu cầu. Gửi hai tài liệu thử khi cả hai còn chờ để quan sát.
!Số ưu tiên cao hơn có ý nghĩa khi nhiều hàng đợi cùng tranh thiết bị. Không kỳ vọng nó cắt ngang một trang đang được in.
?Đề giao nhân viên được in, trưởng phòng xử lý mọi lệnh in, quản trị viên quản lý cấu hình. Lập ma trận quyền tối thiểu.
=Nhân viên Print. Trưởng phòng Print nếu cần in và Manage Documents. Quản trị viên quản lý máy in cùng các quyền công việc cần thiết. Đối chiếu bằng thao tác với lệnh của chính mình và một lệnh mẫu khác.
*Muốn tách tài liệu giữa hai người dùng trên giấy, dùng chức năng nào?|Separator page|Disk quota|DHCP lease|Link order|Trang phân cách được chèn ở ranh giới tác vụ in.
*Quyền nào cho phép nhân viên gửi và xử lý công việc in của chính mình?|Print|Manage Documents là bắt buộc|Manage this printer là bắt buộc|Full Control trên ổ D|Print phục vụ nhu cầu sử dụng cơ bản của chính người gửi.
#Ưu tiên in, thời gian phục vụ và pooling
@5.3.4 · tr. 165–170, 190 · TH5|Hai hàng / ưu tiên|Một thiết bị / tuần tự|Một hàng / pooling|Nhiều thiết bị / song song
Một thiết bị có thể phục vụ nhiều hàng logic. Gán hai hàng cùng cổng thiết bị với độ ưu tiên khác nhau, số lớn hơn ưu tiên cao hơn. Dùng quyền Print để giới hạn ai được gửi vào hàng ưu tiên. Khi thiết bị rảnh, máy chủ chọn trong các hàng đủ điều kiện. Tài liệu đang in không bị cắt ngang.
Printer pooling giải quyết bài toán ngược lại. Một hàng logic có nhiều cổng tương ứng nhiều thiết bị tương thích. Trong Ports, cấu hình Enable printer pooling và chọn các cổng phù hợp. Hệ thống chuyển công việc đến thiết bị khả dụng. Nên đặt thiết bị gần nhau vì người nhận có thể phải lấy giấy ở một trong nhiều khay.
>Máy đang in A đến 09 giờ 05. B vào hàng thường lúc 09 giờ 01. C vào hàng gấp lúc 09 giờ 03. Nếu cả hai hàng đều đang được phục vụ thì khi A xong, C đi trước B. Nếu hàng gấp chỉ mở sau 10 giờ thì B có thể bắt đầu trước.
!Giờ phục vụ của hàng in khác giờ đăng nhập nhân viên. Tên có chữ Pool không chứng minh nhiều cổng đã được bật. Trang phân cách giúp nhận biết ranh giới giữa các việc in.
?Có năm máy in giống nhau. Cần giảm thời gian chờ và tách tài liệu của từng người. Chọn thiết kế và cách xác nhận.
=Dùng một hàng với năm cổng tương thích trong pool, đặt separator page phù hợp. Gửi nhiều việc thử từ hai người, quan sát phân phối khi các thiết bị bận và kiểm tờ phân cách. Không kỳ vọng phân đều chính xác từng việc.
*Hai hàng cùng một cổng nhằm giải quyết yêu cầu nào?|Ưu tiên một nhóm người in|Tăng số máy vật lý|Cấp phát IP|Tách miền|Hai hàng có thể có ưu tiên, lịch và quyền khác nhau.
*Máy đang in tài liệu thường, tài liệu gấp tới. Điều gì xảy ra trong mô hình bài?|Chờ thiết bị rảnh rồi xét ưu tiên|Cắt ngang trang đang in|Xóa tài liệu thường|Tự tạo máy in mới|Ưu tiên chọn việc tiếp theo trong những việc đủ điều kiện.
#Chọn chiến lược và lịch sao lưu
@5.4.1–2 · tr. 171–184 · TH7|Nguồn / dữ liệu và trạng thái|Mốc / thời điểm nhất quán|Đích / tách biệt|Xác nhận / thử đọc
Bản đầy đủ chứa toàn bộ tập đã chọn. Trong mô hình chuỗi cổ điển, bản tăng dần lưu thay đổi kể từ bản sao lưu gần nhất trong chuỗi. Bản vi sai lưu thay đổi kể từ bản đầy đủ. Tăng dần giúp giảm lượng ghi từng lần nhưng phụ thuộc nhiều mắt xích khi phục hồi. Vi sai thường lớn dần giữa hai lần đầy đủ.
Windows Server Backup cho chọn một lần hoặc theo lịch. Trong máy ảo, thêm tính năng, mở Backup Once hoặc Backup Schedule, chọn toàn máy hay Custom, chọn mục, đích và thời gian. Lưu thông tin mốc và trạng thái. Trong giao diện Windows Server Backup, chọn phiên bản khôi phục do công cụ quản lý, không tự ghép tệp sao lưu theo mô hình lý thuyết.
>TH7 minh họa lưu volume E sang F. Nếu cùng đĩa, cách này phục vụ diễn tập thao tác chứ chưa đủ cho hỏng đĩa. Với dữ liệu thật cần bản độc lập, bản nằm tách môi trường chính, lịch giữ phiên bản phù hợp và một lần đọc thử. Tránh chọn một ổ đang có dữ liệu làm đích chuyên dụng vì trình thiết lập có thể định dạng lại.
!System State của DC chứa thành phần hệ thống liên quan AD DS và SYSVOL. Chỉ sao chép thư mục báo cáo không đủ để khôi phục dịch vụ miền.
?Đầy đủ Chủ nhật 40 GB, mỗi ngày có 2 GB thay đổi trên các tệp khác nhau. Tính dung lượng ghi thêm trong ba ngày nếu bỏ nén và chi phí.
=Tăng dần ghi 2 + 2 + 2 = 6 GB. Vi sai ghi 2 + 4 + 6 = 12 GB. Cộng bản gốc lần lượt là 46 và 52 GB. Các tập thay đổi rời nhau là giả thiết cần thiết.
*Bản vi sai thứ Tư tham chiếu mốc nào trong chuỗi một bản đầy đủ Chủ nhật?|Bản đầy đủ Chủ nhật|Bản vi sai thứ Ba|Bản vi sai thứ Hai|Không cần mốc|Vi sai tích lũy thay đổi kể từ bản đầy đủ.
*Hai ổ logic cùng đĩa không bảo vệ tốt trước sự cố nào?|Hỏng cả thiết bị|Gõ nhầm một chữ|Đổi tên thư mục|Sửa sai một ô|Cả hai vùng cùng mất khi thiết bị hỏng hoàn toàn.
#Khôi phục có kiểm chứng và mục tiêu RPO, RTO
@5.4.3, 5.5 · tr. 184–192 · TH7|Sự cố / thời điểm|Chọn mốc / dữ liệu tốt|Khôi phục / nơi khác|Nghiệm thu / mở và dùng
RPO là giới hạn mất dữ liệu tính theo thời gian, đo ngược từ lúc xảy ra sự cố về mốc dữ liệu tốt còn khôi phục được. RTO là giới hạn thời gian để đưa dịch vụ trở lại mức chấp nhận được. Một bản chạy thành công chưa cho biết mất bao lâu để người dùng làm việc lại.
Trong Windows Server Backup, chọn Recover, nguồn lưu, lịch và phiên bản. Với tệp mẫu chọn Files and folders, duyệt đúng mục và khôi phục sang thư mục khác. Ghi quyết định về phiên bản trùng tên và khôi phục quyền. So nội dung, quyền, tính nhất quán và thử mở từ máy khách trước khi bàn giao.
>Hệ thống hỏng lúc 11 giờ 20. Bản 11 giờ lỗi, bản 10 giờ tốt. Khôi phục mất 15 phút, cấu hình lại 8 phút, nghiệm thu 10 phút. Khoảng mất dữ liệu là 80 phút. Thời gian ngừng là 33 phút nếu bắt đầu ngay và các bước nối tiếp.
!Phục hồi DC cần quy trình riêng gắn với sao chép AD. Phục hồi không có thẩm quyền nhận lại cập nhật mới từ các DC khác. Phục hồi có thẩm quyền có mục tiêu làm phần dữ liệu được chọn trở thành nguồn ưu tiên. Không diễn tập lên miền đang dùng.
?RPO yêu cầu 60 phút, RTO 30 phút. Đánh giá ví dụ và đề xuất một thay đổi cho từng chỉ tiêu.
=Khoảng mất 80 phút vượt RPO 20 phút. Thời gian khôi phục vượt RTO 3 phút. Tăng tần suất và phát hiện sớm bản lỗi để giảm khoảng mất. Chuẩn bị đích, diễn tập và rút ngắn các bước bàn giao để giảm thời gian ngừng.
*Khôi phục đủ tệp nhưng ứng dụng chưa mở được. Đã chắc đạt RTO chưa?|Chưa, phải đo tới khi dịch vụ dùng được|Có vì đã chép xong|Có nếu bản nhỏ|Có nếu IP không đổi|Mục tiêu tính đến khả năng vận hành đã thỏa thuận.
*Chuỗi tăng dần mất bản thứ Ba. Có thể mặc định phục hồi đủ tới thứ Tư không?|Không, chuỗi thiếu một mắt xích|Có vì thứ Tư luôn đầy đủ|Có vì còn Chủ nhật|Có nếu dùng DHCP|Bản thứ Tư chỉ chứa thay đổi kể từ mốc trước theo mô hình đã cho.
##6 · Dịch vụ DNS và DHCP|Giáo trình tr. 193–221 · Lab 7–8 · RFC 1034, 1035, 2131
#DNS từ tên đến địa chỉ và dịch vụ
@6.1.1–2 · tr. 193–196 · RFC 1034|PC01 / hỏi tên|Resolver / tìm trong cache|Máy có thẩm quyền / dữ liệu vùng|PC01 / nhận kết quả
Khi gõ fs01.lop.example, bộ phân giải trên máy khách có thể dùng thông tin cục bộ hoặc hỏi máy DNS đã cấu hình. Máy phân giải đệ quy trả kết quả từ cache nếu còn hiệu lực. Khi cần, nó theo các chỉ dẫn hoặc chuyển câu hỏi cho máy phân giải khác. Với vùng nội bộ do chính máy quản lý, nó có thể trả lời trực tiếp.
Ở cây DNS công cộng, máy gốc chỉ nơi phục vụ miền cấp cao, máy cấp cao chỉ nơi có thẩm quyền cho miền bên dưới. Trong lab dùng lop.example làm vùng riêng. Tên đầy đủ kết thúc ở gốc, viết dạng tuyệt đối fs01.lop.example. với dấu chấm cuối trong tệp vùng. TTL quy định thời gian câu trả lời có thể nằm trong cache, kể cả khi dữ liệu gốc vừa thay đổi.
SOA chứa thông tin quản lý vùng như tên nguồn chính và số phiên bản. NS chỉ tên các máy chủ có thẩm quyền. MX chọn máy nhận thư với số ưu tiên nhỏ được ưu tiên trước. SRV chứa đích và cổng cho dịch vụ. Tách câu hỏi ai quản lý tên, máy nào nhận thư và địa chỉ máy đó là gì.
DNS tổ chức tên phân cấp. Zone là phần không gian tên do máy chủ quản lý. A ánh xạ tên sang IPv4, AAAA sang IPv6, CNAME tạo bí danh, PTR cho truy vấn ngược, SRV công bố vị trí dịch vụ. Bộ nhớ đệm giữ kết quả trong thời gian TTL.
>Trong miền thực hành lop.example, tạo bản ghi A cho fs01.lop.example tới 192.168.20.15 và một bí danh tailieu trỏ về fs01. Từ máy khách dùng nslookup fs01.lop.example rồi kiểm tra bí danh. Đối chiếu cả địa chỉ trả về lẫn máy DNS đang trả lời.
!Biết địa chỉ của một máy chủ chưa chứng minh tìm được dịch vụ miền. AD dùng các bản ghi SRV. Tạo bản ghi A không tự bảo đảm luôn có PTR ở vùng ngược.
?Máy trạm mở được tài nguyên theo địa chỉ nhưng tên nội bộ không phân giải. Ghi ba bước kiểm tra hợp lý.
=Xem DNS đã cấu hình trên máy trạm. Đối chiếu tên đầy đủ và bản ghi trong vùng của DNS nội bộ. Kiểm tra thời điểm đổi tên và TTL của câu trả lời cũ. Chỉ đánh giá quyền tài nguyên sau khi tìm đúng máy.
*Kiểu bản ghi nào dùng cho ánh xạ ngược địa chỉ sang tên?|PTR|AAAA|CNAME|MX|PTR ở vùng ngược định danh tên liên quan đến địa chỉ. MX chỉ đích nhận thư.
*Hai MX có preference 10 và 30. Nếu cả hai đều sẵn sàng, ưu tiên máy nào?|Máy 10|Máy 30|Máy có IP nhỏ hơn|Máy có TTL lớn hơn|MX dùng số preference nhỏ hơn trước.
#Vùng thuận, vùng ngược và DNS dự phòng
@6.1.3–6 · tr. 196–205 · Lab 8|Primary / bản ghi gốc|Serial / phiên bản|Secondary / bản chỉ đọc|Client / DNS dự phòng
Một domain mô tả nhánh tên. Zone là phần dữ liệu do một tập máy chủ chịu trách nhiệm, có thể loại trừ các nhánh đã ủy nhiệm. Primary dạng tệp là nơi chỉnh sửa, secondary nhận bản sao chỉ đọc. Với vùng tích hợp AD, dữ liệu được sao chép theo AD và có thể cập nhật trên các DC DNS ghi được phù hợp.
Trong DNS Manager của lab, sau khi cài role DNS, tạo Forward Lookup Zone lop.example và Reverse Lookup Zone cho mạng 192.168.20.0/24. Tạo Host A fs01 trỏ về .15, bí danh tailieu, kiểm PTR tương ứng ở vùng ngược. Bản ghi PTR của .15 có tên đầy đủ 15.20.168.192.in-addr.arpa. Vùng ngược có dữ liệu quản lý riêng.
>Trong Lab 8, trên máy DNS thứ hai tạo Secondary cho vùng thuận và ngược, chọn máy nguồn hợp lệ. Cấu hình máy nguồn chỉ chuyển vùng tới máy được chỉ định. So serial, trạng thái vùng và câu trả lời hai máy sau một thay đổi mẫu. Sau đó kiểm tra địa chỉ DNS mà PC01 nhận.
!Có secondary không tự làm mọi client biết dùng máy đó. Cấu hình DNS dự phòng cũng không giúp khi máy DNS trả lời hợp lệ rằng tên không tồn tại.
?Một máy truy vấn thấy .15, máy khác thấy .18 sau khi đổi bản ghi. Làm sao phân biệt chậm sao chép và cache?
=Đối chiếu bản ghi và serial tại từng máy có thẩm quyền. Nếu khác nhau, kiểm chu kỳ, nguồn và trạng thái đồng bộ. Nếu đều trả .18, kiểm TTL còn lại ở bộ phân giải và máy khách. So cùng tên đầy đủ, cùng loại bản ghi.
*Zone nào chứa PTR cho 192.168.20.15 trong ví dụ /24?|20.168.192.in-addr.arpa|192.168.20.in-addr.arpa|lop.example|15.lop.example|Các octet mạng được đảo để đi theo phân cấp tên.
*Thông số nào dùng so phiên bản vùng DNS dạng tệp?|Serial trong SOA|Số cổng của máy in|Lease time của PC|Số lượng CNAME|Serial thay đổi khi cập nhật dữ liệu vùng để máy phụ biết cần đồng bộ.
#DHCP và vòng đời một địa chỉ
@6.2.1–6 · tr. 205–218 · RFC 2131|Discover / tìm dịch vụ|Offer / đề nghị|Request / chọn|ACK / xác nhận
Máy chưa có IP cần cách tự lấy cấu hình. Khi bắt đầu mới, nó phát DHCPDISCOVER trên liên kết. Máy chủ có thể gửi DHCPOFFER kèm IP dự kiến và thời hạn. DHCPREQUEST của máy khách chỉ rõ đề nghị đã chọn để các máy chủ khác biết. DHCPACK xác nhận cấu hình. DHCPv4 dùng UDP 67 ở máy chủ và 68 ở máy khách.
Địa chỉ được cho thuê trong một khoảng thời gian. Tới T1, máy cố gia hạn với máy đã cấp, thường bằng unicast. Nếu chưa được và tới T2, nó tìm bất kỳ máy chủ thích hợp nào qua broadcast. Hết hạn mà chưa nhận được thuê hợp lệ mới, nó phải ngừng dùng địa chỉ thuê cũ. Gia hạn thành công xác lập lịch mới.
>Lease 8 giờ bắt đầu lúc 8 giờ. Nếu lấy các tỉ lệ mặc định danh nghĩa T1 = 50% và T2 = 87,5%, mốc tương ứng là 12 giờ, 15 giờ và hết hạn 16 giờ. Máy chủ có thể cấp các giá trị khác. Không cần chờ tới 16 giờ để cố gia hạn.
Scope mô tả dải và tùy chọn. Exclusion loại địa chỉ khỏi cấp phát động, reservation dành địa chỉ cho một định danh máy khách. Một reservation vẫn dựa vào cơ chế DHCP. Với IP đặt tay ở máy, người quản trị phải tự phối hợp để địa chỉ ấy không bị phát trùng.
>Với mạng /24, dành .1–.49 cho hạ tầng, tạo scope .50–.199 có 150 địa chỉ. Nếu dùng router .1 và DNS .10, đặt đúng tùy chọn 003 và 006, tên miền ở 015 nếu cần. Chỉ bật scope trên mạng lab riêng. Đối chiếu ipconfig /all của PC01 với danh sách Address Leases.
!Một máy được cấp địa chỉ đúng vẫn có thể dùng sai DNS. Phân biệt địa chỉ tự gán 169.254.x.x khi không nhận được thuê với một địa chỉ hợp lệ trong dải bài tập.
?Scope .100 đến .199, loại .120–.129 và dành ba địa chỉ khác cho máy in. Còn bao nhiêu địa chỉ động cho máy khác?
=Tính cả hai đầu có 100. Trừ 10 loại trừ và 3 dành riêng không giao nhau, còn 87.
*Muốn một máy in luôn nhận cùng IP qua DHCP, dùng gì?|Reservation|Chỉ tăng TTL DNS|Chỉ tạo PTR|Thay mặt nạ mạng|Đặt trước ràng buộc địa chỉ với định danh của máy in trong scope.
*Tới T1 mà máy đã cấp lease không trả lời. Máy khách phải bỏ địa chỉ ngay không?|Không, còn thời hạn sử dụng và giai đoạn thử tiếp|Bỏ ngay|Đổi sang IP của gateway|Dùng vĩnh viễn|T1 khởi đầu gia hạn. Khi chưa có sự kiện làm mất hiệu lực, lease vẫn còn tới hạn.
#Scope, tùy chọn và DHCP relay
@6.2–6.3 · tr. 207–221 · Lab 7|Client / LAN 30|Relay / địa chỉ phía LAN 30|DHCP / chọn scope|Client / nhận gateway và DNS
Một scope chứa dải cho một subnet. Exclusion bỏ những IP không muốn phát, reservation dành một địa chỉ cho định danh máy khách, lease là lần thuê thực. Với DHCP Windows thuộc miền trong bài, cài role, hoàn thành cấu hình và ủy quyền máy chủ DHCP trong AD, tạo scope rồi kích hoạt sau khi đã kiểm dải. Đây là các điều kiện độc lập.
Tùy chọn 003 chỉ router, 006 là danh sách DNS, 015 là tên miền DNS. Khi chỉ xét ba cấp thông thường cùng cấu hình một tùy chọn, đặt riêng ở reservation được ưu tiên hơn scope, scope hơn server. Gateway nên theo từng subnet. DNS có thể dùng chung nếu mọi subnet có đường tới nó.
>DHCP ở mạng 20, PC ở mạng 30. Router không chuyển broadcast cục bộ như gói thông thường. Relay trên LAN 30 nhận yêu cầu, chuyển nó tới DHCP với trường giaddr chỉ phía mạng khách. DHCP chọn scope mạng 30, gửi trả qua relay. Trên PC kiểm địa chỉ, mask, gateway, DNS và mốc lease. Lab 7 còn yêu cầu sao lưu cấu hình và cơ sở thuê, thử phục hồi trong mạng tách riêng.
!Không để DHCP tự động của phần mềm ảo hóa và DHCP bài tập cùng trả lời ngoài dự kiến. Nhận đúng IP chưa bảo đảm đúng gateway.
?Server đặt DNS .10, scope đặt .11, reservation máy in đặt .12 trong cùng mạng. Máy in và PC thường nhận gì khi lấy cấu hình mới?
=Máy in có reservation khớp nhận .12, PC của scope nhận .11. Nếu bỏ tùy chọn ở scope thì PC nhận .10. Đối chiếu cấu hình khách sau chu kỳ nhận lại thông tin.
*Thông tin nào giúp máy chủ DHCPv4 chọn subnet trong mô hình relay cơ bản?|giaddr|MX preference|SID người dùng|MAC của máy chủ DNS|Địa chỉ relay phía khách giúp xác định mạng gốc của yêu cầu.
*Vì sao thường đặt 003 ở scope?|Mỗi mạng thường có gateway cục bộ khác nhau|003 là mật khẩu|003 là địa chỉ máy in|003 thay thế mask|Gateway phải có thể tới được từ mạng của khách theo kế hoạch định tuyến.
##7 · Giám sát và chẩn đoán hệ thống|Giáo trình tr. 222–243 · TH6 · Lab 4
#Từ phản ánh máy chậm đến một giả thuyết
@7.1–2 · tr. 222–228|Triệu chứng / lúc nào|Task Manager / tải hiện tại|Số đo / so với nền|Xác nhận / lặp thử
Hiệu năng là kết quả công việc trên một đơn vị thời gian hoặc độ trễ người dùng phải chờ. Mức sử dụng là phần tài nguyên đang bận. CPU bận gần hết có thể hợp lý lúc chạy tính toán. CPU thấp vẫn có thể đi kèm chờ đĩa dài. Trước tiên xác định chậm ở một máy, một ứng dụng hay cả phòng.
Trong Task Manager, đối chiếu ứng dụng, tiến trình, dịch vụ, người dùng và đồ thị hiệu năng. Phân biệt tổng CPU với từng lõi, dung lượng bộ nhớ vật lý với lượng còn khả dụng, lưu lượng card với tốc độ danh nghĩa. Ghi mốc trước, trong và sau thao tác. Tên thẻ thay đổi theo phiên bản.
>Lúc mở báo cáo, CPU từ 20 lên 35%, bộ nhớ khả dụng giữ quanh 4 GB, độ trễ đọc đĩa tăng từ 4 lên 80 ms. Ưu tiên kiểm tra tải lưu trữ và lịch sao lưu cùng giờ. Có thể cả hai cùng là hệ quả của tải chung, cần đo lại khi thay một điều kiện.
!Số đo một thời điểm không đại diện cho cả buổi. Ghép mốc giờ ở nhiều máy phải quy về cùng múi giờ.
?Cùng tệp, chỉ PC01 chậm, PC02 cùng phòng bình thường. Nên bắt đầu ở đâu?
=Đo cùng thời điểm bằng phiên thử tương đương. So ứng dụng, tải cục bộ, kết nối và đường dẫn đang mở trên PC01 với PC02. Nếu mọi máy đều chậm khi đĩa FS01 tăng trễ, chuyển ưu tiên sang tài nguyên chung.
*CPU 30% có loại trừ hoàn toàn nghẽn một luồng trên máy nhiều lõi không?|Không, cần xem từng lõi và tiến trình|Có, luôn còn 70% cho mọi luồng|Có nếu dùng SSD|Chỉ cần xem tên máy|Giá trị tổng có thể che một lõi đã bận hết.
*Muốn so sau khi nâng cấp, mốc nền thích hợp là gì?|Cùng tác vụ, tải và khung thời gian tương đương|Một ảnh lúc máy nhàn|Giá trị từ máy khác bất kỳ|Dung lượng tối đa của ổ|So cùng điều kiện giúp cô lập ảnh hưởng của thay đổi.
#Event Viewer và kiểm toán đối tượng
@7.3 · tr. 228–237, 243 · TH6|Chính sách / loại sự kiện|SACL / ai và thao tác nào|Security / sự kiện|Đối chiếu / đường dẫn và giờ
Event Viewer nhóm sự kiện Windows theo Application, System, Security cùng các nhật ký khác. Ghi máy, thời gian, nguồn phát, mã sự kiện và trường dữ liệu. Một mức Warning chưa chắc giải thích lỗi. User logon trên máy sử dụng và account logon ở nơi xác thực có thể sinh các dấu vết khác nhau trên những máy khác nhau.
TH6 yêu cầu quan sát thao tác trên tệp của một tài khoản mẫu. Trong máy chủ giữ tệp, xác nhận chính sách kiểm toán File System hiệu lực với loại thành công hoặc thất bại cần xem. Trong thuộc tính nâng cao của thư mục thử, mục Auditing đặt SACL cho đối tượng, thao tác và phạm vi con thích hợp. DACL quyết định được làm, SACL mô tả hoạt động cần ghi nhận.
>Tạo tệp thử có tên riêng. Ghi thời gian, thực hiện một thao tác được phép với tài khoản mẫu rồi lọc Security trên máy giữ tệp. Đối chiếu tài khoản, đường dẫn, thao tác và trạng thái cuối cùng. Một yêu cầu quyền xóa chưa đủ kết luận tệp đã biến mất. Dùng bản mẫu mới để thử trường hợp từ chối nếu chính sách có ghi thất bại.
!Giới hạn kích thước log có thể làm mất lịch sử hoặc ngừng ghi khi đầy. Hoạch định lưu trữ, xuất bản lưu trước khi đầy và giám sát dung lượng.
?SACL đúng nhưng không thấy sự kiện. Nêu bốn điều cần kiểm.
=Kiểm chính sách hiệu lực ở máy giữ tệp, đúng người và phạm vi tệp con, loại thành công hay thất bại, đúng log và thời gian lưu. Lặp thử một hành động xác định với tệp dùng một lần.
*Thành phần nào mô tả thao tác trên đối tượng cần ghi nhận?|SACL|DACL|SOA|Quota|SACL phối hợp với chính sách kiểm toán hiệu lực.
*Muốn tìm thời điểm dịch vụ ngừng hoạt động, xem đâu trước?|Nhật ký System trong Event Viewer|Dung lượng quota|Hàng đợi in|Bảng DNS ngược|Xem sự kiện có mốc thời gian, sau đó mới đối chiếu bộ đếm và thay đổi liên quan.
#Performance Monitor và cách lấy mẫu
@7.4–5 · tr. 237–243|Object / đối tượng|Counter / đại lượng|Instance / thành phần|Interval / chu kỳ
Mỗi đường đo cần chỉ rõ đối tượng, bộ đếm, thực thể và khoảng lấy mẫu. Processor là đối tượng, % Processor Time là bộ đếm, từng lõi và _Total là các instance. Với PhysicalDisk, Avg. Disk sec/Read dùng giây, nhân 1.000 để đổi sang mili giây. Bytes Total/sec trên card cần nhân 8 nếu so với bit/s.
Tạo Data Collector Set trong Performance Monitor, chọn một tập đếm vừa đủ, đặt chu kỳ, vị trí lưu và lịch dừng. Lấy đường nền cùng tải, ghi giai đoạn có triệu chứng rồi so đồ thị. Giảm tác động giám sát bằng thu tại nguồn, giới hạn số counter và chuyển tệp kết quả về nơi phân tích.
>Năm mẫu độ trễ 3, 4, 4, 5, 84 ms có trung bình 20 ms và trung vị 4 ms. Chỉ báo trung bình bỏ mất thời điểm đột biến. So đỉnh 84 với hàng đợi và lịch của ứng dụng. Chu kỳ dài có thể bỏ qua hoàn toàn đỉnh ngắn.
!Không dùng một ngưỡng tuyệt đối cho mọi loại ổ hoặc khối lượng công việc. Tăng tần suất đo cũng làm tăng dữ liệu và tải.
?Thu 6 counter mỗi 5 giây trong 10 phút, bỏ mẫu ở điểm kết thúc. Đếm số giá trị. Nếu đổi chu kỳ thành 30 giây thì sao?
=600/5 = 120 lượt, tổng 720 giá trị. Với 30 giây còn 20 lượt và 120 giá trị. Tệp nhỏ hơn nhưng khả năng giữ được đột biến ngắn giảm.
*Avg. Disk sec/Read bằng 0,012 tương ứng bao nhiêu?|12 ms|0,012 ms|120 ms|1,2 giây|Một giây có 1.000 mili giây.
*Muốn biết riêng ổ thứ hai có chậm không, thông tin nào quan trọng?|Instance của đĩa|Tên tài khoản mặc định|Địa chỉ MX|Tên rừng|Giá trị tổng có thể che một ổ đang quá tải.
##A · Phòng thực hành ảo|Phụ lục A tr. 245–253 · Lab 1
#Mạng ảo, nhân bản và điểm phục hồi
@A.1–4 · tr. 245–253|Máy thật / tài nguyên|Switch ảo / LAB20|DC01 / dịch vụ|PC01 / người dùng
Máy ảo có bộ xử lý, bộ nhớ, đĩa và card do trình ảo hóa cung cấp. Chọn dung lượng sao cho tổng nhu cầu vẫn để lại RAM và đĩa cho máy thật. Khi nhiều VM cùng chậm, kiểm tải máy thật trước khi kết luận từng dịch vụ hỏng.
Bridged đưa máy ảo vào mạng ngoài qua card máy thật. NAT thường cho phép đi ra qua cơ chế dịch địa chỉ của máy chủ ảo hóa. Host-only thường nối các VM với máy thật trên mạng riêng. Mạng nội bộ chỉ giữa các VM phù hợp để tập cấp phát DHCP. Kiểm dịch vụ DHCP tích hợp, vì nhãn mạng riêng chưa đảm bảo nó đã tắt.
>Trong VMware tạo hai máy, chọn đúng hệ điều hành khách, gắn đĩa ảo, bộ cài hợp lệ và card nối cùng mạng tùy chỉnh. Ghi tên mạng và địa chỉ dự kiến. Dùng ảnh mẫu đã chuẩn hóa trước khi tham gia miền. Mỗi bản sao cần danh tính, MAC và địa chỉ riêng. Chụp mốc trạng thái trước thay đổi ở máy khách thử.
!Snapshot phụ thuộc các tệp đĩa gốc. Hoàn nguyên riêng một DC có thể làm dữ liệu miền và các máy khác lệch trạng thái. Dùng quy trình sao lưu AD phù hợp, tránh nhân bản DC như máy trạm.
?Hai máy đều nhận IP trước khi bạn bật DHCP của lab. Kiểm chứng giả thuyết nào trước?
=Đọc thông tin DHCP server của lease, kiểm card và dịch vụ cấp phát tích hợp trên mạng ảo. Còn có thể là lease cũ. Chuyển vào mạng thử riêng được chuẩn bị đúng rồi quan sát một lần nhận cấu hình mới.
*Muốn thử DHCP mà không phát địa chỉ ra LAN thật, nên dùng gì?|Mạng VM cô lập không có DHCP cạnh tranh|Bridged vào mạng trường|Mạng khách công cộng|Cùng máy in USB|Tách miền quảng bá của thí nghiệm khỏi mạng đang vận hành.
*Vì sao snapshot chưa đủ để bảo vệ khi mất cả máy thật?|Có thể cùng mất đĩa gốc và dữ liệu phụ thuộc|Không lưu được tệp văn bản|Chỉ hoạt động với DNS|Tự nhân đôi dung lượng mạng|Bản khôi phục cần tồn tại độc lập với sự cố dự kiến.
##B · Windows Server trong phòng thực hành|Phụ lục B tr. 254–258 · Lab 1 Windows Server 2012
#Chọn kiểu cài đặt và kiểm tra sau cài
@B · tr. 254–258 · Lab 1|Phiên bản / tính năng|Kiểu cài / GUI hoặc Core|Đĩa thử / hệ điều hành|Card / địa chỉ
Giáo trình dùng Windows Server 2008, nhiều hình lab dùng 2012. Đây là môi trường lịch sử để đọc đề. Chọn phiên bản có vai trò cần học, đủ tài nguyên và đúng kiểu giao diện. Server Core giảm thành phần đồ họa cục bộ, thường quản lý bằng dòng lệnh hoặc công cụ quản trị từ xa. GUI thuận tiện khi đối chiếu ảnh trong tài liệu.
Trên VM trống đã chuẩn bị, khởi động từ bộ cài hợp lệ, chọn ngôn ngữ, phiên bản và kiểu cài mới. Đối chiếu đúng đĩa ảo trống theo dung lượng trước khi tiếp tục. Hoàn tất khởi động, đặt thông tin quản trị riêng theo quy định phòng máy, tên máy, múi giờ, cấu hình mạng và các cập nhật phù hợp. Lập mốc cấu hình trước khi thêm vai trò.
>Lab 1 còn xét NIC Teaming trên 2012. Hai card tham gia một nhóm tạo giao diện logic. Tùy chế độ và hỗ trợ phần cứng, nhóm có thể dự phòng đường hoặc phân phối lưu lượng. Đặt thông tin IP dịch vụ trên giao diện nhóm theo thiết kế. Trong máy ảo, hai card cùng đi qua một card thật vẫn chung một điểm lỗi.
!Không suy ra một kết nối duy nhất luôn có tốc độ gấp đôi. Không đưa phiên bản hệ điều hành cũ của giáo trình ra mạng công cộng để học.
?Bàn giao máy chuẩn bị làm DC. Liệt kê thông tin cần chụp trước khi nâng cấp.
=Phiên bản và kiểu cài, tên máy và đồng hồ, đĩa trống, IP tĩnh, mặt nạ, DNS dự kiến, mạng ảo và trạng thái card. Đối chiếu kế hoạch địa chỉ không trùng và sơ đồ vai trò.
*Server Core có điểm nào quan trọng khi đọc bài lab GUI?|Nhiều bước quản trị dùng công cụ khác|Không thể chạy dịch vụ|Bắt buộc làm máy khách|Không có TCP/IP|Kiểu giao diện thay đổi cách quản trị, vẫn có các vai trò máy chủ hỗ trợ.
*Hai NIC ảo dùng chung một NIC vật lý. Khi NIC thật hỏng thì sao?|Cả hai có thể mất đường ngoài|Mỗi NIC tự tạo dây mới|DNS giữ liên kết vật lý|Mỗi máy có thêm gateway|Cần xét cả đường đi thật và sự phụ thuộc phần cứng.
##C · Quản trị mạng trong Linux|Phụ lục C tr. 259–310 · Fedora, dịch vụ địa chỉ, tên và tệp
#Kiến trúc Linux và cài Fedora
@C.1–2 · tr. 259–275|Phần cứng / CPU, RAM|Nhân / phân phối tài nguyên|Dịch vụ / tiến trình|Ứng dụng / giao diện
Linux bắt đầu từ dự án nhân hệ điều hành của Linus Torvalds năm 1991. Nhân quản lý tiến trình, bộ nhớ, thiết bị và mạng. Bản phân phối kết hợp nhân với thư viện, công cụ người dùng, hệ thống gói và thiết lập mặc định. Fedora là một bản phân phối. Shell là chương trình nhận và điều phối lệnh. Một máy chủ vẫn có thể cung cấp dịch vụ mà không mở màn hình đồ họa.
Trong VM mới, xác định bản Fedora và môi trường thử. Khởi động bộ cài, chọn ngôn ngữ, thời gian, mạng, tên máy và đĩa ảo dành riêng. Lập phương án phân vùng, điểm gắn, phần mềm cần dùng và tài khoản quản trị phù hợp. Xem lại thay đổi trước khi ghi. Sau cài, kiểm hệ thống tệp, mạng và trạng thái từng dịch vụ dự kiến.
>Máy có giao diện GNOME nhưng dịch vụ tên chưa cài vẫn chưa trả lời DNS. Máy tối giản đã có tiến trình DNS, dữ liệu vùng đúng và kết nối tới khách có thể phục vụ bình thường. Tách bốn trạng thái là đã cài gói, có cấu hình, tiến trình chạy và khách dùng được.
!Hình Fedora trong giáo trình thuộc thế hệ cũ. Tên gói, công cụ quản lý dịch vụ và màn hình cài đặt thay đổi theo bản phân phối.
?Máy mới khởi động xong, mở được shell. Cần kiểm gì trước khi dùng làm máy tệp?
=Kiểm vùng lưu đã gắn, dung lượng, chủ sở hữu và quyền. Đối chiếu tên và mạng, dịch vụ chia sẻ đã cài, cấu hình hợp lệ, tiến trình sẵn sàng và thử đọc một tệp mẫu từ máy khách.
*Thành phần nào trực tiếp điều phối CPU và bộ nhớ?|Kernel|Trình duyệt|Shell duy nhất|Tệp cấu hình Samba|Nhân quản lý tài nguyên hệ thống.
*Fedora là gì?|Bản phân phối Linux|Chỉ một shell|Bản ghi DNS|Trình quản lý máy in|Một bản phân phối kết hợp nhân và phần mềm thành môi trường sử dụng.
#Cây thư mục, UID, GID và quyền rwx
@C.3–4 · tr. 276–291|Đường dẫn / thư mục cha|Danh tính / UID và GID|Lớp / chủ, nhóm, khác|Thao tác / r, w, x
Linux gắn các hệ thống tệp vào một cây bắt đầu từ /. /home thường chứa thư mục người dùng, /etc chứa cấu hình, /var chứa dữ liệu thay đổi và nhật ký, /srv dành cho dữ liệu dịch vụ. Điểm gắn là thư mục nơi một hệ thống tệp xuất hiện. Đĩa chưa gắn có thể khiến ứng dụng ghi vào thư mục cùng tên trên phân vùng gốc.
Người dùng có UID, nhóm chính và có thể thuộc nhiều nhóm phụ có GID. Với các bit quyền cơ bản, chọn đúng một lớp theo thứ tự chủ sở hữu, nhóm phù hợp, còn lại. Không hợp cả ba lớp. Trên tệp, r để đọc, w để ghi, x để thực thi. Trên thư mục, r để liệt kê tên, x để đi qua và tra cứu tên đã biết, w cùng x thường cho tạo hoặc xóa mục, còn tùy ràng buộc khác.
>Thư mục /srv/bao-cao có chủ Mai, nhóm finance và mode 750. 7 = 4 + 2 + 1 là rwx, 5 là r-x, 0 là không có quyền. An thuộc finance có thể đi qua và liệt kê thư mục. Muốn đọc tệp tháng, An còn cần quyền đọc trên chính tệp và quyền đi qua các thư mục cha.
!Quyền sửa nội dung tệp và xóa tên tệp trong thư mục là hai phép kiểm khác nhau. Mô hình ba lớp đơn giản chưa tính ACL mở rộng, sticky bit hay chính sách bắt buộc.
?Thư mục có mode 750 như trên. Tệp Mai tạo có chủ Mai, nhóm finance, mode 640. An thuộc finance, Bình không thuộc nhóm và không phải chủ tệp. Mỗi người có quyền gì?
=An dùng lớp nhóm, có r-x trên thư mục và r-- trên tệp nên đọc được, không sửa được. Bình thuộc lớp khác, không đi qua thư mục này. Kiểm đúng nhóm thực của từng tệp thay vì suy từ tên thư mục.
*Trên thư mục, bit x có ý nghĩa chính nào?|Đi qua và tra cứu tên|Ghi mọi tệp|Mã hóa dữ liệu|Gắn ổ đĩa|Cần x trên từng thư mục cha để phân giải đường dẫn.
*Mode 640 cho nhóm quyền gì trên tệp?|Chỉ đọc|Đọc và ghi|Đọc và thực thi|Không quyền|Chữ số giữa là 4, tương ứng r--.
#Kế hoạch IP và DHCP trên Linux
@C.5 · tr. 291–294|Giao diện / địa chỉ ổn định|Subnet / mặt nạ|Range / dải động|Options / cấu hình khách
Tách địa chỉ của máy phục vụ khỏi dải phát cho khách. Trong bài Fedora, trước hết gắn đúng giao diện lab, xác nhận IP, tiền tố, tuyến mặc định nếu cần và máy phân giải tên. Sau đó mô tả mạng khách bằng subnet và netmask. Range là tập con địa chỉ được cấp. Các tùy chọn router, DNS và tên miền chuyển thông tin vận hành tới khách.
Cú pháp tệp cấu hình thay đổi theo phần mềm DHCP. Hãy đọc ví dụ của giáo trình thành các khối chức năng. Thời hạn thuê mặc định đặt mốc thông thường. Giới hạn tối đa ràng buộc thời gian có thể cho thuê. Một khai báo host có thể biểu diễn máy cần IP cố định. Tệp lưu lease ghi tình trạng cấp phát và khác cấu hình dải.
>Máy Fedora 192.168.40.10/24 kiêm DNS trong lab, router .1. Cấp từ .100 đến .149 được 50 địa chỉ. Máy in cố định .20 nằm ngoài dải. Máy khách mới phải có .100–.149, mask /24, DNS .10, gateway .1. Dùng bảng này làm tiêu chí đối chiếu trên cả Linux và Windows.
!Dịch vụ chạy chưa chứng minh có dải ứng với mạng của khách. Không dùng hai máy chủ độc lập cùng phát một dải chưa phối hợp.
?Đổi mạng khách sang 192.168.50.0/24, giữ DNS .40.10 đặt tại mạng cũ. Cần điều chỉnh gì?
=Lập subnet và range mới, chỉ định router thuộc mạng 50, kiểm tuyến hai chiều tới DNS cũ. Nếu máy chủ DHCP vẫn ở mạng khác, cần relay phù hợp. Đối chiếu địa chỉ thuê và kết quả phân giải với cấu hình mong đợi.
*Thành phần Linux nào gần tương đương dải cấp động của scope Windows?|Range trong khai báo subnet|Home directory|Shell|PTR|Cả hai mô tả tập địa chỉ cấp cho khách.
*Dải từ .100 qua .149 có bao nhiêu địa chỉ tính cả hai đầu?|50|49|48|51|149 − 100 + 1 = 50.
#Đọc tệp vùng DNS và chia sẻ Samba
@C.6–7 · tr. 294–310|DNS / fs.lop.example|SMB / tên share|Samba / danh tính|Linux / đường dẫn thật
Trong dữ liệu vùng DNS kiểu BIND, @ biểu thị tên gốc hiện tại của vùng. Tên tương đối được bổ sung hậu tố vùng, tên kết thúc bằng dấu chấm là tuyệt đối. Đọc SOA để tìm serial, NS để tìm máy có thẩm quyền và A để xác định IPv4. Sau thay đổi, phải bảo đảm phiên bản vùng đã cập nhật và các máy phụ nhận đúng dữ liệu.
Samba triển khai SMB để máy Windows và Linux trao đổi tệp, máy in. Trong smb.conf, phần global mô tả thiết lập chung. Mỗi phần chia sẻ đặt tên, đường dẫn, đối tượng hợp lệ và chế độ chỉ đọc hay cho phép ghi. Máy khách dùng tên share qua UNC, Samba ánh xạ sang đường dẫn Linux và danh tính phù hợp. Kiểm cả quyền hệ thống tệp và chính sách bảo vệ của hệ điều hành.
>Trong vùng lop.example, dòng fs IN A 192.168.40.10 tạo tên fs.lop.example. Share BaoCao trỏ tới /srv/bao-cao. Máy Windows mở \\fs.lop.example\BaoCao. Nếu Samba cho phép ghi nhưng lớp nhóm Linux chỉ có r-x trên thư mục, An vẫn không tạo được tệp ở đó. Dùng testparm để kiểm cú pháp cấu hình Samba của lab rồi đối chiếu thao tác thật.
!Tên máy phân giải được chưa bảo đảm dịch vụ tệp hoạt động. Phần SWAT và kiểu chia sẻ cổ trong phụ lục dùng để nhận diện tài liệu cũ. Không bật dịch vụ quản trị cũ hay truy cập khách để chữa lỗi quyền.
?Tên ns.lop.example thiếu dấu chấm cuối được viết làm đích NS trong vùng lop.example. Nó có thể được hiểu thành gì? Nếu sửa tên xong vẫn chỉ đọc thì kiểm đâu?
=Theo quy tắc tên tương đối có thể thành ns.lop.example.lop.example. Dùng tên tuyệt đối khi cần. Sau đó kiểm danh tính Samba, thiết lập share và quyền đi qua, tạo và ghi tại đường dẫn Linux.
*Trong tệp vùng, tên kết thúc bằng dấu chấm biểu thị gì?|Tên tuyệt đối|Tên cần thêm hậu tố|Mật khẩu máy chủ|Phân vùng logic|Dấu chấm cuối đại diện cho gốc DNS.
*Samba cho phép ghi, nhưng hệ thống tệp chặn thao tác. Kết quả thông thường?|Ghi thất bại|Ghi luôn thành công|DNS tự đổi quyền|Máy in giữ tệp|Yêu cầu phải thỏa đồng thời chính sách chia sẻ và quyền tại hệ thống tệp.
`);
// Retain answers and reading history from the original twelve lessons.
(() => {
  const course=termCourses.qtm;
  const oldNumbers=[6,34,36,3,15,14,18,17,24,28,30,39];
  const moved=new Map(oldNumbers.map((n,i)=>['qtm/'+(i+1),'qtm/'+n]));
  for (const lesson of course.lessons) {
    lesson.quiz.forEach((q,i)=>{q.id=`qtm-v2/${lesson.number}-${i}`;});
  }
  oldNumbers.forEach((n,i)=>{
    course.lessons[n-1].quiz[n===39?1:0].id=`qtm/${i+1}-0`;
  });
  course.upgrade=function(data) {
    if (data.qtmVersion>=2) return;
    const learned=[...moved].filter(([key])=>data[key]===true);
    for (const key of moved.keys()) delete data[key];
    for (const [,key] of learned) data[key]=true;
    for (const key of ['last','qtm/last']) {
      if (moved.has(data[key])) data[key]=moved.get(data[key]);
    }
    data.qtmVersion=2;
  };
})();
