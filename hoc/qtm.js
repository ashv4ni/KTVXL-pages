register('qtm', String.raw`
##Mạng Windows và dịch vụ nền|Slide 0, chương I · Slide lab 1, 2, 7, 8 · Giáo trình QTMMT 2K8
#Tổ chức phòng thực hành và kiểm tra địa chỉ
Một máy chủ có thể đảm nhiệm nhiều vai trò, còn máy khách dùng các dịch vụ ấy. Trong workgroup, danh tính và chính sách chủ yếu được quản lý cục bộ. Trong domain, dịch vụ thư mục quản lý tập trung tài khoản, máy và chính sách. Trước khi dựng domain cần xác định mạng, tên máy, địa chỉ cố định cho máy chủ và dịch vụ phân giải tên.
>Dựng hai máy ảo trong mạng học tập riêng. Đặt DC01 ở 192.168.20.10/24, PC01 ở 192.168.20.21/24. Mặt nạ 255.255.255.0 cho phần mạng 192.168.20.0, quảng bá .255. Hai máy cùng mạng có thể trao đổi nội bộ không cần cổng mặc định. Dùng DNS nội bộ cho máy khách khi học AD.
!Các slide dùng nhiều đời Windows Server. Tên menu có thể khác. Giữ tách biệt mạng thực hành, dùng dữ liệu giả, giữ tường lửa và tạo điểm khôi phục trước khi đổi vai trò.
?Một máy 192.168.20.130/26 có cùng mạng với 192.168.20.60/26 không? Xác định khoảng địa chỉ máy trạm của mạng thứ nhất.
=/26 cho khối 64 địa chỉ. .130 thuộc khối .128–.191, dải máy .129–.190. .60 thuộc .0–.63. Hai mạng cần định tuyến để trao đổi.
*Vì sao máy chủ DNS nội bộ thường cần địa chỉ ổn định?|Máy khách phải biết nơi gửi truy vấn|Để biến máy thành router|Để thay thế mọi bản ghi tên|Để tăng băng thông|Nếu địa chỉ DNS thay đổi mà máy khách vẫn dùng địa chỉ cũ, việc tìm tên có thể thất bại.
#DNS và đường đi từ tên đến dịch vụ
DNS tổ chức tên phân cấp. Zone là phần không gian tên do máy chủ quản lý. A ánh xạ tên sang IPv4, AAAA sang IPv6, CNAME tạo bí danh, PTR cho truy vấn ngược, SRV công bố vị trí dịch vụ. Bộ nhớ đệm giữ kết quả trong thời gian TTL.
>Trong miền thực hành lop.example, tạo bản ghi A cho fs01.lop.example tới 192.168.20.15 và một bí danh tailieu trỏ về fs01. Từ máy khách dùng nslookup fs01.lop.example rồi kiểm tra bí danh. Đối chiếu cả địa chỉ trả về lẫn máy DNS đang trả lời.
!Biết địa chỉ của một máy chủ chưa chứng minh tìm được dịch vụ miền. AD dùng các bản ghi SRV. Tạo bản ghi A không tự bảo đảm luôn có PTR ở vùng ngược.
?Máy trạm mở được tài nguyên theo địa chỉ nhưng tên nội bộ không phân giải. Ghi ba bước kiểm tra hợp lý.
=Xem DNS đã cấu hình trên máy trạm. Đối chiếu tên đầy đủ và bản ghi trong vùng của DNS nội bộ. Kiểm tra thời điểm đổi tên và TTL của câu trả lời cũ. Chỉ đánh giá quyền tài nguyên sau khi tìm đúng máy.
*Kiểu bản ghi nào dùng cho ánh xạ ngược địa chỉ sang tên?|PTR|AAAA|CNAME|MX|PTR ở vùng ngược định danh tên liên quan đến địa chỉ. MX chỉ đích nhận thư.
#DHCP và vòng đời địa chỉ
Khi xin thuê lần đầu, máy khách phát Discover, máy chủ đề xuất Offer, máy khách chọn bằng Request, máy chủ xác nhận bằng ACK. Scope mô tả dải và các tùy chọn. Exclusion loại địa chỉ khỏi cấp phát động, reservation dành địa chỉ cho một định danh máy khách. Lease là thời hạn sử dụng.
>Với mạng /24, dành .1–.49 cho hạ tầng, tạo scope .50–.199 có 150 địa chỉ. Nếu dùng router .1 và DNS .10, đặt đúng tùy chọn 003 và 006, tên miền ở 015 nếu cần. Chỉ bật scope trên mạng lab riêng. Đối chiếu ipconfig /all của PC01 với danh sách Address Leases.
!Một máy được cấp địa chỉ đúng vẫn có thể dùng sai DNS. Phân biệt địa chỉ tự gán 169.254.x.x khi không nhận được thuê với một địa chỉ hợp lệ trong dải bài tập.
?Scope .100 đến .199, loại .120–.129 và dành ba địa chỉ khác cho máy in. Còn bao nhiêu địa chỉ động cho máy khác?
=Tính cả hai đầu có 100. Trừ 10 loại trừ và 3 dành riêng không giao nhau, còn 87.
*Muốn một máy in luôn nhận cùng IP qua DHCP, dùng gì?|Reservation|Chỉ tăng TTL DNS|Chỉ tạo PTR|Thay mặt nạ mạng|Đặt trước ràng buộc địa chỉ với định danh của máy in trong scope.
##Miền và phân quyền quản trị|Slide chương II · Slide lab 2–3 · TH1.OU-User-Group.pdf · Đề 03, 04, 07, 08
#AD DS, domain controller và đối tượng
AD DS lưu đối tượng có thuộc tính và định danh. Domain là miền quản trị và sao chép dữ liệu miền giữa các bộ điều khiển. Forest có chung lược đồ và cấu hình. Site phản ánh cấu trúc kết nối mạng vật lý. OU là đơn vị tổ chức trong miền, thuận tiện để áp chính sách và ủy quyền.
>Trong Server Manager của máy lab, thêm vai trò AD DS, dùng Promote this server để tạo forest thử nghiệm lop.example khi chưa có miền. Sau khởi động lại kiểm tra DNS nội bộ, mở Active Directory Users and Computers (ADUC), tạo OU Trường và hai OU con. Trên máy khách dùng DNS miền, gia nhập lop.example theo quyền được cấp rồi kiểm tra đối tượng máy trong ADUC.
!Cài vai trò AD DS và hoàn tất nâng cấp thành DC là hai bước khác nhau. Tài khoản cục bộ và tài khoản miền cùng tên vẫn là hai định danh khác nhau.
?Cần áp giao diện riêng cho máy phòng lab và cấp quyền đọc cho sinh viên nhiều khoa. Dùng OU hay nhóm?
=Đưa đối tượng máy vào OU của phòng lab để gắn chính sách máy. Tập hợp sinh viên vào nhóm bảo mật để cấp quyền đọc bất kể OU của họ. Một đối tượng chỉ nằm trực tiếp trong một vùng chứa nhưng có thể thuộc nhiều nhóm.
*Đối tượng nào dùng để tổ chức theo cơ cấu phòng ban và làm điểm liên kết GPO?|OU|Nhóm phân phối|Bản ghi A|Scope DHCP|OU vừa chứa đối tượng vừa là nơi có thể liên kết GPO và ủy quyền.
#Nhóm bảo mật và mô hình AGDLP
Phân loại theo mục đích có nhóm phân phối và nhóm bảo mật. Theo phạm vi có Global, Domain Local và Universal. Trong bài một miền, thường gom tài khoản theo vai trò vào Global, đưa Global vào Domain Local đại diện cho quyền trên tài nguyên, rồi gán quyền cho Domain Local.
>Hai nhân viên kế toán thuộc G_KeToan. Nhóm này là thành viên DL_BaoCao_Read. Gán quyền đọc thư mục BaoCao cho DL_BaoCao_Read. Khi thêm người cùng vai trò, chỉ thêm thành viên vào G_KeToan. Tên nhóm biểu diễn rõ ai và được làm gì.
!Nhóm Global thường gom tài khoản cùng miền. Domain Local nhận thành viên phù hợp từ nhiều miền để cấp quyền trong miền chứa nhóm. Universal hữu ích khi tổng hợp vai trò xuyên miền trong forest. Không dùng nhóm phân phối làm chủ thể phân quyền.
?Phòng bán hàng và kế toán đều đọc báo cáo, chỉ kế toán được sửa. Hãy thiết kế nhóm.
=Tạo hai Global theo phòng. Đưa cả hai vào DL_BaoCao_Read, chỉ đưa G_KeToan vào DL_BaoCao_Modify. Phân quyền hai nhóm đích bằng Read và Modify. Kiểm tra thành viên không đúng vai trò cũng như người được phép.
*Chữ P cuối AGDLP chỉ gì?|Permissions|Printer|Policy duy nhất|Partition|Chuỗi là Accounts, Global, Domain Local, Permissions.
#Ràng buộc tài khoản và ủy quyền theo OU
Tách yêu cầu thành điều kiện ai, trên máy nào, trong thời gian nào và ai được quản lý đối tượng. Trong ADUC, thuộc tính Account có Logon Hours, Log On To và thời điểm hết hạn tài khoản. Quyền đăng nhập, thời hạn tài khoản và thời hạn mật khẩu là các điều kiện khác nhau.
>Trong OU Thực tập tạo các OU con Thiết kế và Kế toán. Mỗi OU có một trưởng nhóm và hai thành viên. Ghi cặp người–máy theo đề. Đặt khung giờ trong Account và đối chiếu múi giờ. Qua Delegate Control trên đúng OU, chọn nhóm quản lý và giới hạn tác vụ theo loại đối tượng cần tạo.
!Không cấp quản trị toàn miền chỉ để quản lý một phòng. Giới hạn thời điểm đăng nhập không tự bảo đảm mọi phiên đang mở kết thúc đúng giờ.
?Yêu cầu trưởng phòng được tạo người dùng ở phòng A, không được thay đổi phòng B. Lập bộ minh chứng.
=Chụp đường dẫn OU A và tác vụ được ủy quyền cho nhóm trưởng phòng. Dùng vai trò thử được cấp để xác nhận tạo được đối tượng mẫu trong A và không có quyền tương ứng ở B. Kiểm tra tư cách nhóm nếu kết quả rộng hơn dự kiến.
*Thuộc tính nào phù hợp cho tài khoản thực tập chỉ có hiệu lực đến một ngày cụ thể?|Account expires|Logon Hours|Tên hiển thị|Thời hạn thuê DHCP|Ngày hết hạn giới hạn vòng đời tài khoản, khác với lịch giờ lặp hằng tuần.
##Chính sách nhóm|Slide chương III · Lab 4 · TH2.3.Group Policy Objects.pdf · Lab PowerShell
#Phạm vi, thứ tự và kiểm chứng GPO
GPO có nhánh Computer Configuration cho máy và User Configuration cho người. Đối tượng tạo trong Group Policy Objects cần được liên kết tới site, domain hoặc OU phù hợp. Mặc định xét Local, Site, Domain rồi các OU từ cha đến con. Khi xung đột cho cùng thiết đặt có thể bị ghi đè, còn phải xét mức ưu tiên liên kết, Enforced, Block Inheritance và bộ lọc.
>Đề yêu cầu hình nền cho sinh viên phòng A. Đặt người dùng vào OU A, tạo GPO trong Group Policy Management, liên kết tới OU A, đặt thiết lập phía User. Đảm bảo tài nguyên hình có thể đọc được. Đăng nhập lại bằng người dùng mẫu và xem nhóm chính sách áp dụng qua gpresult /r.
!Chính sách mật khẩu mặc định của tài khoản miền thuộc cấp domain. Một GPO chỉ liên kết OU không tạo chính sách mật khẩu miền riêng cho người trong OU. Chính sách chi tiết áp cho người dùng hoặc nhóm bảo mật Global phù hợp.
?GPO đặt ở OU chứa máy nhưng cấu hình duy nhất thuộc User. Vì sao người ở OU khác chưa thấy kết quả?
=Thông thường nhánh User theo vị trí người dùng. Kiểm tra đối tượng, nhánh, liên kết, phạm vi đọc và áp dụng. Với bài theo phòng máy cần phân tích riêng chế độ loopback nếu đề yêu cầu.
*Không có ngoại lệ, GPO miền và OU con cùng đặt một giá trị đơn xung đột. Nơi nào thường thắng?|OU con|Local|Site|Máy DNS|OU con được xử lý sau trong thứ tự thông thường.
#PowerShell và cách đọc kết quả
PowerShell chuyển đối tượng qua pipeline. Cmdlet thường có tên hành động–danh từ. Get-Member cho biết thuộc tính và phương thức, Where-Object lọc bản ghi, Select-Object chọn thuộc tính, Sort-Object sắp xếp, Measure-Object tổng hợp. Hãy xác định kiểu dữ liệu trước khi lọc.
>Trên máy lab của mình, dùng Get-Service | Where-Object Status -eq Running | Sort-Object DisplayName | Select-Object -First 5 Name,DisplayName để đọc năm dịch vụ đang chạy đầu tiên theo tên hiển thị. Với đề tự động hóa, đối chiếu đầu vào và số đối tượng dự kiến trước khi thao tác.
!Format-Table phục vụ trình bày. Đặt nó cuối nếu còn cần thao tác trên thuộc tính. Không chạy tệp lệnh chưa kiểm tra từ thư mục nguồn.
?Cần biết số dịch vụ đang dừng trên máy thực hành. Viết một pipeline chỉ đọc và nêu cách kiểm chứng.
=Get-Service | Where-Object Status -eq Stopped | Measure-Object. Đọc trường Count. Bỏ bước đo và đối chiếu vài dòng Status để kiểm tra điều kiện lọc.
*Cmdlet nào chỉ chọn một số thuộc tính của mỗi đối tượng?|Select-Object|Where-Object|Sort-Object|Measure-Object|Select chọn cột. Where chọn các đối tượng thỏa điều kiện.
##Quản lý tài nguyên và vận hành|Slide chương IV · Lab 5–6 · TH4–TH7 · lythuyetquanTriMang.docx
#Quyền chia sẻ và NTFS
Trong bài chỉ có Allow, cộng quyền trực tiếp và quyền qua nhóm trong từng lớp. Truy cập thư mục qua mạng cần thỏa đồng thời quyền chia sẻ và NTFS. Truy cập trực tiếp tại máy chủ chịu NTFS. Quyền hệ thống như đăng nhập cục bộ khác quyền thao tác trên một đối tượng tệp.
>Nhóm A được Change qua share, nhóm B được Read qua share. An thuộc cả hai, nên phía share được Change. NTFS của An chỉ Read & Execute. Qua mạng, An đọc được nhưng không ghi. Trong Properties đối chiếu Sharing và Security, kiểm lại bằng đường dẫn mạng từ PC01.
!Có Deny hoặc kế thừa thì xét từng quyền cụ thể và thứ tự các mục ACL. Dùng Effective Access cho NTFS rồi xét thêm share. Tránh mẹo cộng tất cả quyền ở hai lớp.
?Người dùng có share Read, NTFS Modify. So sánh thao tác tạo tệp qua mạng và tại máy chủ khi các điều kiện khác đều đủ.
=Qua mạng bị chặn tạo tệp do share chỉ đọc. Tại máy chủ, nếu truy cập đường dẫn cục bộ, Modify cho phép tạo. Nếu mở chính đường dẫn chia sẻ thì vẫn qua lớp share.
*Share Full Control và NTFS Read, không có ngoại lệ. Quyền đọc qua mạng thế nào?|Được đọc, không được sửa|Được toàn quyền|Không đọc được|Được thay quyền NTFS|Yêu cầu sửa bị lớp NTFS loại.
#Ổ đĩa, quota và DFS
Ổ vật lý cung cấp dung lượng, volume là vùng lưu trữ logic được định dạng và gắn vào đường dẫn. Mirror lưu bản sao trên hai đĩa. Stripe chia tải qua nhiều đĩa nhưng riêng striping không có dự phòng. Quota NTFS theo người sở hữu trên volume, FSRM có thể giới hạn theo thư mục. Mức mềm chỉ cảnh báo, mức cứng ngăn vượt ngưỡng.
>Hai đĩa 500 GB mirror có khoảng 500 GB khả dụng trước chi phí định dạng. Với yêu cầu mỗi lớp một thư mục tối đa 2 GB, tạo mẫu quota cứng áp theo thư mục trong FSRM, đặt cảnh báo gần đầy và thử với dữ liệu mẫu. DFS Namespace cho một đường dẫn logic đến các đích thư mục.
!Namespace không tự nhân bản dữ liệu. Mirror hoặc nhân bản vẫn có thể phản ánh thao tác xóa nhầm nên phải có bản sao lưu riêng.
?Mỗi người được 1 GB tính trên toàn volume và mỗi nhóm có 5 GB tại thư mục chung. Tách hai yêu cầu thế nào?
=Quota NTFS theo người sở hữu cho điều kiện đầu. FSRM theo thư mục cho điều kiện sau. Khi tạo tệp phải còn đủ cả hai hạn mức và dung lượng vật lý.
*Điểm khác biệt quan trọng của quota mềm là gì?|Theo dõi vượt ngưỡng nhưng không tự chặn ghi vì quota|Luôn xóa tệp cũ|Chỉ chạy trên máy in|Thay thế bản sao lưu|Cảnh báo giúp quan sát mức dùng, muốn giới hạn cứng cần chính sách tương ứng.
#Máy in, hàng đợi và trang phân cách
Phân biệt thiết bị vật lý với hàng đợi logic. Print cho phép in và xử lý tác vụ của mình. Manage Documents cho phép quản lý tác vụ của người khác. Manage this printer dành cho cấu hình máy in. Lịch sẵn sàng, độ ưu tiên và trang phân cách là những thiết lập khác nhau.
>Tạo hai hàng đợi cùng trỏ một thiết bị thử. Hàng thường ưu tiên 1, hàng gấp 90. Qua Security cho nhóm phù hợp quyền in trên hàng gấp. Trong Advanced đặt giờ phục vụ và trang phân cách nếu đề yêu cầu. Gửi hai tài liệu thử khi cả hai còn chờ để quan sát.
!Số ưu tiên cao hơn có ý nghĩa khi nhiều hàng đợi cùng tranh thiết bị. Không kỳ vọng nó cắt ngang một trang đang được in.
?Đề giao nhân viên được in, trưởng phòng xử lý mọi lệnh in, quản trị viên quản lý cấu hình. Lập ma trận quyền tối thiểu.
=Nhân viên Print. Trưởng phòng Print nếu cần in và Manage Documents. Quản trị viên quản lý máy in cùng các quyền công việc cần thiết. Đối chiếu bằng thao tác với lệnh của chính mình và một lệnh mẫu khác.
*Muốn tách tài liệu giữa hai người dùng trên giấy, dùng chức năng nào?|Separator page|Disk quota|DHCP lease|Link order|Trang phân cách được chèn ở ranh giới tác vụ in.
#Giám sát, sao lưu và phục hồi
Nhật ký ghi những sự kiện đã xảy ra, bộ đếm hiệu năng mô tả mức sử dụng theo thời gian. Lấy đường cơ sở lúc bình thường, so cùng giai đoạn tải, đối chiếu thời gian giữa Event Viewer và Performance Monitor. Khi sao lưu, RPO là lượng thời gian dữ liệu chấp nhận mất, RTO là thời gian mục tiêu khôi phục dịch vụ.
>Lab có báo cáo cập nhật mỗi giờ. Đặt lịch sao lưu phù hợp, lưu tách khỏi volume gốc, kiểm tra trạng thái từng lần. Khôi phục thử sang thư mục khác, so nội dung, quyền và thời gian. Nếu bản gần nhất lúc 09:00, sự cố 10:30, có thể mất 90 phút thay đổi.
!Bản đầy đủ cộng các bản tăng dần cần đủ chuỗi tới thời điểm mong muốn. Với bản vi sai so với lần đầy đủ, thường cần bản đầy đủ và bản vi sai gần nhất. Khôi phục thử mới chứng minh khả năng sử dụng.
?Phòng thực hành yêu cầu RPO 2 giờ và RTO 30 phút. Sao lưu ban đêm, khôi phục thử hết 20 phút. Đã đạt cả hai chưa?
=20 phút nằm trong RTO nếu đã tính đủ thời gian phục hồi dịch vụ. Khoảng cách giữa hai lần sao lưu đêm có thể gần 24 giờ nên chưa đạt RPO. Cần tăng tần suất và kiểm soát các lần lỗi.
*Muốn tìm thời điểm dịch vụ ngừng hoạt động, xem đâu trước?|Nhật ký System trong Event Viewer|Dung lượng quota|Hàng đợi in|Bảng DNS ngược|Xem sự kiện có mốc thời gian, sau đó mới đối chiếu bộ đếm và thay đổi liên quan.
`);
