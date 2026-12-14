'use strict';

// Each session starts from the same fictitious classroom, or names a separate network.
const networkPractice=[
  {
    title:'Lab 1 · Chuẩn bị Windows Server và máy trạm',lessons:[4,9,41,42],
    goal:'Vẽ sơ đồ trước khi bật máy. Dùng hai máy ảo trống, bộ cài hợp lệ, đĩa thử và switch ảo LAB20 cách ly. Tắt cấp địa chỉ tự động của riêng LAB20 nếu dùng DHCP ở Lab 7.',
    steps:[
      'Ghi số CPU, RAM, đĩa và card của từng máy. Trong cấu hình máy ảo, đặt hai card ở hai máy vào cùng LAB20. Nếu có mạng quản trị khác, tách khỏi bài này. Một switch ảo không có cổng ra vẫn cho các máy trong cùng LAN liên lạc.',
      'Khởi động máy chủ từ bộ cài. Dùng bản Server 2012 có GUI theo Lab 1 để theo dõi Server Manager. Với bản Core trên VM khác, quan sát giao diện sau khi vào hệ thống và ghi công cụ quản trị phù hợp. Chọn cài mới trên đúng đĩa trống. Không dùng đĩa máy thật.',
      'Đặt tên DC01. Trong thuộc tính IPv4 của card LAB20 đặt 192.168.20.10, mask 255.255.255.0. Máy PC01 dùng .21 cùng /24. LAN đơn chưa có router thì để trống gateway. Ở giai đoạn workgroup chưa có DNS miền. Xem ipconfig /all để đối chiếu đúng tên card.',
      'Trong Server Manager → Local Server, tìm NIC Teaming. Nếu thực hành gộp card trên một máy riêng có hai đường phù hợp, ghi thành viên, trạng thái và giao diện logic sau khi gộp. Địa chỉ của dịch vụ thuộc giao diện logic. Hai card ảo dùng cùng đường vật lý vẫn cùng phụ thuộc đường đó.'
    ],
    proof:'Vẽ DC01 .10 và PC01 .21 cùng nối LAB20. Ghi hai kết quả ipconfig và phép thử truy cập tệp mẫu theo IP ở bài 9. Nếu IP không liên lạc được, kiểm đúng switch, trạng thái kết nối, mặt nạ, dịch vụ và chính sách mạng của lab. Một gói ICMP không được trả lời chưa đủ kết luận máy tắt.'
  },
  {
    title:'Lab 2 · Dựng miền và so sánh hai cách mở rộng',lessons:[2,3,10,11],
    goal:'Tạo rừng lop.example trong LAB20. Dùng DC01 .10 làm máy chủ DNS nội bộ. PC01 dùng phiên bản Windows hỗ trợ gia nhập miền. Mọi máy cùng tham chiếu thời gian phù hợp.',
    steps:[
      'Trên DC01 kiểm tên máy, IP cố định và DNS trỏ về .10 cho DC đầu tiên có DNS. Trong Server Manager → Add Roles and Features chọn đúng máy đích, thêm Active Directory Domain Services cùng công cụ quản trị. Đây mới là cài vai trò.',
      'Chọn Promote this server → Add a new forest, đặt lop.example. Bật DNS, xem lại tên NetBIOS, các đường dẫn và điều kiện tiên quyết. Hoàn tất cấu hình phục hồi theo yêu cầu của trình hướng dẫn, khởi động lại. Trong bản 2008, tài liệu dùng trình hướng dẫn dcpromo.',
      'Mở DNS Manager xem vùng lop.example và bản ghi dịch vụ. Đặt DNS trên PC01 là .10. Xác nhận PC01 tìm được tên DC01.lop.example. Tại System Properties → Computer Name → Change chọn Domain, nhập lop.example và dùng quyền gia nhập được cấp trong lab. Khởi động lại và tìm đối tượng PC01 trong ADUC.',
      'Với DC02 .11, chọn thêm domain controller vào miền hiện có. Quan sát OU thử tạo trên DC01 xuất hiện trên DC02 sau sao chép. Ở bài miền con dùng máy riêng, chọn thêm domain mới trong rừng hiện có, loại Child Domain, tên hn dưới lop.example. Đối chiếu hn.lop.example với một OU tên HN trong miền gốc.'
    ],
    proof:'Nộp sơ đồ rừng, tên đầy đủ hai miền và vị trí đối tượng PC01. Trường hợp máy mở được tệp theo IP mà không tìm được miền, kiểm DNS trên đúng card, tên đầy đủ và SRV trước khi thử lại thao tác gia nhập.'
  },
  {
    title:'Lab 3 · Danh sách phòng ban và ủy quyền',lessons:[12,13,14,15,16,17],
    goal:'TH1 và bài PowerShell cùng dùng một bảng lớp giả định. Ba người là Mai và An ở Kế toán, Bình ở Kỹ thuật. Máy lần lượt là PC01, PC02, PC03. Mai là trưởng phòng Kế toán.',
    steps:[
      'Trong Active Directory Users and Computers, dưới miền tạo OU CongTy, rồi KeToan và KyThuat. Trong mỗi phòng tách Nguoi và May. Dựng bằng New → Organizational Unit. Container Users mặc định khác OU tự tạo. Chỉ chuyển đối tượng thử sau khi kiểm tác động của liên kết GPO.',
      'Đối chiếu bảng Ma, HoTen, Phong, May với số lượng theo phòng. Một hàng mẫu là 001, Mai, KeToan, PC01. Kiểm nhập mã 001 còn đủ ba chữ số và không có tên máy trùng. Tạo User tại OU Nguoi, đặt tên đăng nhập duy nhất. Tìm đối tượng máy đã có rồi chuyển về OU May tương ứng.',
      'Trong Properties → Account đặt Log On To theo bảng và Logon Hours cho ca. So lại giờ địa phương và ngày cuối được phép. Ở Profile phân biệt đường dẫn hồ sơ với Home folder. Sang máy thử thứ hai, dự đoán tùy chỉnh nào đi theo người nếu dùng hồ sơ cục bộ.',
      'Tạo nhóm Security loại Global G_KeToan và G_KyThuat, thêm đúng thành viên. Tạo nhóm Domain Local DL_BaoCao_M rồi đưa G_KeToan vào đó. Mở Members ở nhóm tài nguyên và Member Of ở nhóm vai trò để kiểm đường đi cả hai chiều.',
      'Tạo nhóm riêng cho vai trò trưởng phòng, thêm Mai. Trên OU KeToan/Nguoi dùng Delegate Control → Custom task, giới hạn loại User và tác vụ tạo đối tượng theo đề. Quyền thay thông tin người dùng hiện có là yêu cầu riêng. Chỉ thử thao tác trên đối tượng giả.'
    ],
    proof:'Bảng kết quả phải có 2 người ở Kế toán, 1 ở Kỹ thuật, 3 máy và một đường từ An đến DL_BaoCao_M. Kiểm bằng phiên mới. Mai được thực hiện tác vụ đã ủy quyền tại KeToan/Nguoi và không làm được tại KyThuat/Nguoi. Nếu cả hai đều được, kiểm vị trí ủy quyền và nhóm khác của Mai.'
  },
  {
    title:'Lab 4 · Từ liên kết GPO đến kết quả thực tế',lessons:[18,19,20,21,22,39],
    goal:'TH2, TH3 và TH6. Phòng Kế toán có hình nền và ổ báo cáo. Dùng thư mục ảnh mẫu đọc được qua mạng và một máy đã gia nhập miền. Ghi giá trị ban đầu trước khi thay đổi.',
    steps:[
      'Mở Group Policy Management, chọn OU KeToan/Nguoi → Create a GPO in this domain, and Link it here. Chọn tên nhận ra mục tiêu. Trong Edit → User Configuration → Policies → Administrative Templates → Desktop → Desktop, đặt Desktop Wallpaper tới ảnh mẫu bằng đường dẫn UNC. Tách quyền sửa GPO khỏi quyền liên kết nó vào OU.',
      'Ở User Configuration → Preferences → Windows Settings → Drive Maps, tạo mục ánh xạ ổ K đến thư mục dùng chung thử. Chọn Update và ký tự chưa dùng. Khi kiểm tra ở phiên mới, việc thấy ổ K chỉ cho biết ánh xạ đã xuất hiện. Cần thử đọc một tệp trong đó.',
      'Đăng nhập trên PC01 bằng người Kế toán. Xem Group Policy Results hoặc báo cáo gpresult /r, tách phần User và Computer. So người Kỹ thuật trên cùng máy. Nếu GPO có trong kết quả nhưng thiếu hình, dùng chính phiên đó để kiểm đường dẫn ảnh.',
      'Phân biệt hai yêu cầu về phần mềm của Lab 4 và mục 4.4. Chính sách hạn chế phần mềm mô tả ứng dụng nào được chạy trong phạm vi đã chọn. Software Installation đưa gói MSI đến đối tượng. Trên giấy, lập bảng người hoặc máy nhận, gói, phương thức, thời điểm xử lý và quyền đọc nguồn. Thử các lựa chọn ở bài 22.',
      'Để theo dõi tệp mẫu, đối chiếu chính sách Audit File System hiệu lực trên máy giữ tệp và mục Auditing của đối tượng. Chọn đúng nhóm thử, quyền cần quan sát và kết quả thành công hoặc thất bại. Thử trên bản sao, ghi mốc giờ rồi xem Windows Logs → Security tại máy giữ tệp.'
    ],
    proof:'Lập bảng hai hàng cho hai phòng, gồm GPO nhận được, hình nền, ổ K, khả năng đọc tệp và sự kiện quan sát. Nếu chính sách không xuất hiện, rà vị trí đối tượng, liên kết, bộ lọc và lần xử lý gần nhất. Nếu có chính sách nhưng truy cập thất bại, chuyển sang Lab 5.'
  },
  {
    title:'Lab 5 · Chia sẻ, tệp ngoại tuyến và phiên bản cũ',lessons:[23,24,25,29,32,33],
    goal:'TH4 và TH7. FS01 là máy thành viên miền, IP .15. Dùng một volume thử có thư mục BaoCao và tệp Quy.txt chứa dòng V1. Kế toán sửa, Kỹ thuật chỉ đọc.',
    steps:[
      'Tạo thêm DL_BaoCao_R chứa G_KyThuat. Ở Properties → Sharing → Advanced Sharing, đặt tên share BaoCao. Kiểm phạm vi các quyền hiện có. Cấp Change cho nhóm M và Read cho nhóm R ở lớp chia sẻ. Giữ các quyền quản trị, hệ thống cần thiết.',
      'Trong Security → Advanced của thư mục, đối chiếu mục kế thừa và Applies to. Đặt Modify cho M và quyền đọc cho R trên thư mục cùng nội dung thử. Kiểm xem nhóm khác có đang cho ghi hay không. So Effective Access trên tệp với thao tác qua mạng.',
      'Từ PC mở đường dẫn \\\\FS01\\BaoCao. Dùng hai phiên khác nhau thử đọc, tạo tệp mới, sửa tại chỗ và đổi tên tệp mẫu. Khi bài yêu cầu chỉ xóa tệp mình tạo, lập thêm hai tệp của hai chủ và áp dụng ma trận ở bài 25.',
      'Trong Shadow Copies của volume thử, kiểm nơi lưu và hạn mức, tạo một phiên bản V1. Sửa thành V2. Từ Previous Versions mở bản trước rồi chép sang vị trí so sánh. Ghi vị trí của V1 và V2. Một bản nằm cùng ổ chưa bảo vệ trước sự cố mất ổ.',
      'Trên máy khách có hỗ trợ Offline Files, chọn thư mục mẫu luôn sẵn dùng ngoại tuyến. Xác nhận hoàn tất đồng bộ rồi thử mở bản sao khi tạm ngắt card ảo. Kết nối lại, xem Sync Center. Nếu hai phía cùng sửa một tệp, giữ cả hai bản khi đối chiếu xung đột.'
    ],
    proof:'Mai sửa được, Bình chỉ đọc. Có thể mở V1 mà V2 vẫn còn. Khi tệp có sẵn ngoại tuyến, việc mở thành công lúc mất mạng chỉ chứng minh bản cục bộ còn dùng được. Kiểm lại phiên bản trên FS01 sau khi đồng bộ.'
  },
  {
    title:'Lab 6 · So sánh cách tổ chức đĩa',lessons:[26,27,28],
    goal:'Chỉ dùng các đĩa ảo mới, trống, đã nhận diện rõ trên máy thực hành. Vẽ hai phương án độc lập để không tính một đĩa cho hai cấu hình. TH5 bổ sung yêu cầu hạn ngạch.',
    steps:[
      'Trong Disk Management phân biệt ổ hệ thống với đĩa mới qua số thứ tự và kích thước. Với đĩa thử, phân biệt Initialize Disk để tạo bảng phân vùng, New Simple Volume để cấp vùng và Format để có hệ thống tệp. Ghi ký tự ổ sau khi gắn volume NTFS.',
      'Trong bài đĩa động của Server đời cũ, xem điều kiện New Striped Volume, New Mirrored Volume và New RAID-5 Volume. Vẽ số đĩa, lượng trống bằng nhau cần lấy trên mỗi đĩa, vị trí bản sao hoặc parity và dung lượng có thể cấp. Dùng mô phỏng bài 27 để kiểm sự cố.',
      'Ở phương án Storage Spaces dùng nhóm đĩa trống riêng. Mở Server Manager → File and Storage Services → Storage Pools. Xác định các đĩa khả dụng, tạo pool, chọn bố trí của virtual disk rồi tạo volume trên đó. Ghi dung lượng logic và dung lượng vật lý còn lại khi cấp phát mỏng.',
      'Với volume NTFS thử, Properties → Quota. Đặt giới hạn 100 MB, ngưỡng cảnh báo 90 MB. Đối chiếu lựa chọn từ chối ghi vượt hạn mức và mục ngoại lệ theo chủ tệp. Thử hai tệp của cùng người ở hai thư mục trên cùng volume, rồi so với một volume khác.'
    ],
    proof:'Vẽ được chuỗi từ đĩa thật tới ký tự ổ. Dự đoán hai tệp 60 MB và 45 MB của cùng chủ trên cùng volume vượt trần 5 MB khi ghi đủ. Nếu thấy người thử vẫn ghi được, kiểm chủ sở hữu, chế độ chỉ theo dõi và ngoại lệ.'
  }
];
networkPractice.push(
  {
    title:'Lab 7 · Cấp IP cho hai mạng',lessons:[6,7,36,37],
    goal:'Dùng LAB20 và LAB30 tách biệt. Router thử có .1 trên từng mạng. Máy DHCP đặt tại 192.168.20.10. Đặt PC02 vào LAB30. Phải có đường đi và đường về giữa hai LAN. Chỉ có dịch vụ DHCP của bài trả lời.',
    steps:[
      'Thêm vai trò DHCP Server trong Server Manager, hoàn tất cấu hình sau cài và kiểm trạng thái ủy quyền trong miền. Chỉ chọn giao diện phục vụ mạng thực hành. Ghi các địa chỉ tĩnh để tách khỏi dải cấp động.',
      'Trong DHCP → IPv4 → New Scope tạo hai scope 192.168.20.0/24 và 192.168.30.0/24, mỗi dải .100 đến .150, loại trừ .100 đến .109. Thiết lập thời hạn 8 giờ. Đặt 003 là .1 theo đúng LAN, 006 là 192.168.20.10, 015 là lop.example. Kích hoạt khi đã kiểm các phạm vi.',
      'Trong mạng thử dùng Routing and Remote Access, chọn máy định tuyến đã có hai giao diện. Ở IPv4 thêm DHCP Relay Agent, khai báo IP máy DHCP và giao diện nhận yêu cầu phía LAB30. Trường giaddr cho máy chủ biết phải chọn scope của LAN 30.',
      'Trên PC02 chọn nhận địa chỉ và DNS tự động. Đối chiếu ipconfig /all với Address Leases trên máy DHCP. Nếu máy dùng địa chỉ tự gán, so với một máy nằm trực tiếp ở LAB20 để phân biệt lỗi dịch vụ chung với lỗi đường chuyển tiếp.',
      'Trong bảng điều khiển DHCP chọn chức năng Backup của máy chủ, dùng đích riêng của bài. Ghi lại cấu hình scope, reservation, lease và tùy chọn. Diễn tập khôi phục trên bản lab cách ly, không cho hai bản cùng hoạt động trên LAN. Kiểm lại từng mục và một lần cấp thuê mới.'
    ],
    proof:'PC02 có địa chỉ từ 192.168.30.110 đến .150, subnet mask 255.255.255.0, gateway 192.168.30.1 và DNS mạng 20. Có 41 IP mỗi scope trước khi trừ reservation và lease. Sai DNS có thể làm tìm tên thất bại dù PC đã nhận đúng IP.'
  },
  {
    title:'Lab 8 · Vùng DNS và bản phụ',lessons:[34,35],
    goal:'Dùng vùng thử riêng tailieu.example để quan sát primary và secondary. Giữ nguyên vùng AD lop.example. Máy DNS chính .10, máy DNS thứ hai .11, máy tệp .15 trong LAB20.',
    steps:[
      'Mở DNS Manager sau khi cài vai trò DNS. Trên .10, Forward Lookup Zones → New Zone, chọn primary tiêu chuẩn cho vùng thử và nhập tailieu.example. Lập vùng ngược IPv4 cho 192.168.20.0/24. Trong vùng thuận tạo Host A tên fs trỏ .15.',
      'Tạo PTR tương ứng trong vùng ngược và alias CNAME tên bao-cao trỏ fs.tailieu.example. Ghi đích ở dạng tên tuyệt đối. Kiểm ba câu hỏi độc lập về tên chính, bí danh và ánh xạ ngược. Tên trả về từ PTR có thể là tên chính dù người dùng mở bằng bí danh.',
      'Trên vùng thử, chỉ cho máy DNS phụ đã chọn nhận bản vùng. Ở .11 tạo Secondary Zone đúng tên, nguồn .10. Đọc serial trong SOA tại cả hai máy. Sau khi cập nhật một bản ghi mẫu ở primary, ghi thời điểm serial mới và lúc secondary nhận dữ liệu.',
      'Từ PC lần lượt đọc kết quả nslookup fs.tailieu.example 192.168.20.10 và cùng truy vấn tới .11. So câu trả lời theo tên, địa chỉ và máy trả lời. Kiểm truy vấn ngược với .10. Muốn .11 cũng trả trực tiếp dữ liệu PTR thì phải có phương án phục vụ vùng ngược tương ứng.'
    ],
    proof:'Hai máy trả cùng .15 cho tên chính khi dữ liệu đã đồng nhất. Bí danh dẫn tới tên chính. Nếu bản phụ chưa có dữ liệu, kiểm tên vùng, địa chỉ nguồn và quyền nhận vùng. Nếu cả hai đã đúng mà ứng dụng còn dùng IP cũ, kiểm thời gian lưu cache ở phía khách.'
  },
  {
    title:'TH5 · Một thiết bị và hai hàng in',lessons:[30,31],
    goal:'Dùng thiết bị thử hoặc hàng đợi mô phỏng của phòng thực hành. Lập ma trận hai nhóm nhân viên và trưởng phòng. Chỉ kiểm bằng tài liệu giả một trang.',
    steps:[
      'Trong Print Management → Print Servers → FS01 → Printers, thêm máy in với cổng và trình điều khiển phù hợp. Đặt tên Thuong, bật chia sẻ InThuong. Kiểm thẻ Ports để ghi cổng nào thực sự nối thiết bị.',
      'Tạo hàng Gap trên cùng cổng và cùng thiết bị, chia sẻ InGap. Trong Advanced đặt ưu tiên 1 cho Thuong và 90 cho Gap. Ghi thời gian khả dụng của mỗi hàng. Trong Security kiểm quyền Print ở hai hàng và Manage Documents của nhóm quản lý.',
      'Trên PC kết nối tới \\\\FS01\\InThuong và \\\\FS01\\InGap bằng tài khoản thích hợp. Ghi người gửi, thời gian và trạng thái. Để so ưu tiên, cần hai việc cùng chờ lúc thiết bị rảnh. Dùng bài 31 khi không có thiết bị thật.',
      'Đối chiếu trường hợp dùng Separator Page để phân cách tác vụ. Vẽ lại nếu cần một hàng dùng nhiều thiết bị tương thích. Khi đó kiểm Printer Pooling và các cổng tham gia. Ghi cách người dùng nhận biết nơi lấy giấy.'
    ],
    proof:'Người có Print điều khiển việc của mình. Người quản lý tài liệu xử lý được việc mẫu của người khác. Không suy từ khả năng in sang quyền đổi cấu hình. Khi cả hai hàng sẵn sàng, việc ưu tiên cao được chọn trước trong mô hình của bài.'
  },
  {
    title:'TH6–7 · Đo thời gian phục hồi dịch vụ',lessons:[32,33,38,39,40],
    goal:'Đo hai đại lượng độc lập trên FS01. Tệp dữ liệu phục hồi được đến lúc nào và từ khi sự cố xảy ra phải chờ bao lâu mới làm việc lại được?',
    steps:[
      'Tạo bản mẫu có dòng V1 và ghi giờ. Trong Windows Server Backup dùng Backup Once, chọn dữ liệu thử phù hợp bản Server và lưu lên đích riêng đã chuẩn bị. Kiểm đúng đường dẫn, giờ và trạng thái. Với Backup Schedule, kiểm kỹ cảnh báo của trình hướng dẫn về việc sử dụng ổ đích. Mô tả lịch trên giấy nếu không có ổ thử trống.',
      'Ghi V2 sau lần sao lưu. Chọn một thời điểm sự cố giả định, không cần xóa tệp. Trong Recover chọn nguồn, mốc đã có V1, Files and folders, đúng tệp và đích thay thế. Kiểm lựa chọn xử lý tệp trùng và quyền. Bắt đầu tính thời gian từ mốc sự cố giả định.',
      'Đối chiếu nội dung và quyền ở vị trí phục hồi. Thử mở từ máy trạm qua đường dẫn thử. Chỉ dừng đồng hồ khi người dùng làm được công việc yêu cầu. So mốc V1 với giờ sự cố và so thời gian đã đo với RTO.',
      'Xem trạng thái công việc và mốc sự kiện tương ứng trong Event Viewer. Trong Performance Monitor tạo tập đo ngắn với CPU, bộ nhớ khả dụng, độ trễ đĩa và lưu lượng của đúng card. Ghi một lần lúc nhàn và một lần khi phục hồi dữ liệu mẫu. So cùng khoảng lấy mẫu và đơn vị.'
    ],
    proof:'Ví dụ V1 lúc 14 giờ, sự cố 14 giờ 35, người dùng mở được bản phục hồi lúc 14 giờ 52. Khoảng dữ liệu có thể mất là 35 phút, thời gian gián đoạn là 17 phút. Với RPO 30 phút và RTO 20 phút, chỉ mục tiêu khôi phục dịch vụ đạt.'
  },
  {
    title:'Phụ lục C · Đọc cấu hình một máy Linux',lessons:[43,44,45,46],
    goal:'Dùng sơ đồ LAB40 riêng. Máy Linux .10 cung cấp DNS và DHCP, máy tệp .15, router .1 nếu nối sang LAN khác. Các giá trị dưới đây là dữ liệu để phân tích, tên công cụ và tệp phụ thuộc bản Fedora.',
    steps:[
      'Lập bảng các vị trí /etc cho cấu hình, /home cho thư mục người dùng, /var cho dữ liệu thay đổi và /srv cho dữ liệu phục vụ trong ví dụ này. Dùng id để xem UID, GID và nhóm bổ sung của phiên thử. Đọc ls -ld /srv/bao-cao để tách loại đối tượng, ba bộ rwx, chủ và nhóm.',
      'Lập bảng người dùng Mai và An, nhóm finance. Khi thay đổi thành viên trong công cụ quản lý người dùng của bản lab, đối chiếu lại ở phiên mới. UID của chủ tệp quan trọng hơn chuỗi tên hiển thị. Trước khi kết thúc tài khoản thử, lập danh sách tài liệu cần bàn giao.',
      'Đọc khai báo cấp IP theo bốn thành phần. Subnet 192.168.40.0, netmask 255.255.255.0, range 192.168.40.100 đến .149, DNS .10 và router .1 nếu có. So một lease với cấu hình hiển thị trên máy khách. Máy chủ và máy tệp nằm ngoài 50 địa chỉ động.',
      'Trong vùng lop.example, nối tên fs với hậu tố của vùng để đọc dòng fs IN A 192.168.40.15. Với vùng ngược 40.168.192.in-addr.arpa, tên tương đối 15 trong PTR chỉ về fs.lop.example. Đối chiếu bản ghi A, PTR và serial SOA trước khi kết luận lỗi nằm ở dịch vụ tệp.',
      'Trong ví dụ Samba, phần [BaoCao] đặt path tới /srv/bao-cao. Đọc các lựa chọn công bố share, đối tượng được dùng và chế độ chỉ đọc. Kiểm cú pháp bằng testparm. Từ PC thử liệt kê và đọc tệp mẫu. Nếu tên phân giải đúng và xem được danh sách nhưng không tạo tệp, đối chiếu quyền ghi của cả share và thư mục.'
    ],
    proof:'Vẽ được đường từ lease đến bản ghi tên, từ tên share đến đường dẫn thật và từ người dùng đến lớp quyền có hiệu lực. Nêu một tình huống đọc được tệp nhưng không tạo được tệp mới, rồi đối chiếu bằng mô phỏng bài 44.'
  }
);
const networkTerms=[
  ['ACK',8,'Thông báo xác nhận. Trong TCP, chỉ số ACK cho biết byte tiếp theo đang chờ.'],
  ['ACL',23,'Danh sách kiểm soát truy cập. Mỗi mục trong danh sách được gọi là ACE.'],
  ['AD DS',3,'Active Directory Domain Services. Dịch vụ thư mục lưu và tổ chức các đối tượng trong miền.'],
  ['ADUC',12,'Active Directory Users and Computers. Công cụ quản lý OU, tài khoản, nhóm và máy trong miền.'],
  ['ARP',7,'Tìm địa chỉ lớp liên kết của chặng IPv4 kế tiếp trên LAN.'],
  ['CIDR',6,'Viết một khối địa chỉ bằng địa chỉ mạng và số bit tiền tố, chẳng hạn /26.'],
  ['DACL',23,'Phần danh sách chứa những mục cho phép hoặc từ chối quyền trên đối tượng.'],
  ['DC',10,'Domain Controller. Máy chủ giữ bản sao dữ liệu miền và cung cấp dịch vụ miền.'],
  ['DFS',29,'Distributed File System. Có thể tập hợp các thư mục chia sẻ dưới một không gian tên chung.'],
  ['DHCP',36,'Giao thức cho máy khách thuê địa chỉ và nhận cấu hình mạng.'],
  ['DNS',34,'Hệ thống tên miền. Tổ chức bản ghi tên, địa chỉ và thông tin dịch vụ.'],
  ['EFS',28,'Encrypting File System. Tính năng mã hóa nội dung tệp trên NTFS.'],
  ['FAT',26,'Họ hệ thống tệp dùng bảng cấp phát, thiếu bộ quyền theo đối tượng kiểu NTFS.'],
  ['GPO',18,'Group Policy Object. Tập thiết lập chính sách có thể liên kết tới site, miền hoặc OU.'],
  ['GUI',42,'Giao diện đồ họa, chẳng hạn các cửa sổ cấu hình trong Server Manager.'],
  ['IP',6,'Internet Protocol. Cung cấp địa chỉ logic và cách chuyển gói qua nhiều mạng.'],
  ['MAC',5,'Địa chỉ ở lớp liên kết, dùng để chuyển khung trên Ethernet.'],
  ['MMC',4,'Microsoft Management Console. Khung cửa sổ chứa các mô-đun quản trị.'],
  ['MSI',22,'Định dạng gói cài đặt do Windows Installer xử lý.'],
  ['NTFS',23,'Hệ thống tệp Windows hỗ trợ quyền ở mức tệp, thư mục và nhiều chức năng lưu trữ.'],
  ['OU',12,'Organizational Unit. Đơn vị tổ chức trong miền, thuận tiện để ủy quyền và áp dụng chính sách.'],
  ['PDC',3,'Primary Domain Controller trong tài liệu cũ. Trong AD, PDC Emulator là một vai trò chuyên trách của DC trong miền.'],
  ['PSO',20,'Password Settings Object. Đối tượng mô tả chính sách mật khẩu chi tiết.'],
  ['RAID',27,'Cách tổ chức nhiều đĩa thành mảng. Mức RAID quyết định cách phân bố và dự phòng dữ liệu.'],
  ['RDC',4,'Remote Desktop Connection. Ứng dụng kết nối phiên làm việc từ xa được phép.'],
  ['RPO',33,'Mục tiêu điểm khôi phục. Khoảng thời gian thay đổi dữ liệu có thể chấp nhận mất.'],
  ['RTO',33,'Mục tiêu thời gian khôi phục. Khoảng gián đoạn tối đa chấp nhận được.'],
  ['SACL',39,'Danh sách xác định những thao tác trên đối tượng cần được kiểm toán.'],
  ['SAM',2,'Security Accounts Manager. Kho tài khoản cục bộ của máy Windows thông thường.'],
  ['SID',13,'Security Identifier. Mã Windows dùng để nhận diện chủ thể khi xét quyền.'],
  ['SMB',9,'Giao thức truy cập tệp, máy in và một số dịch vụ dùng chung trên mạng.'],
  ['TCP',8,'Giao thức vận chuyển dòng byte tin cậy, theo đúng thứ tự.'],
  ['TTL',34,'Ở DNS là thời hạn giữ bản ghi trong cache. Với IPv4 đây là trường giảm qua mỗi router.'],
  ['UDP',8,'Giao thức giao vận theo thông điệp, không tự bảo đảm truyền lại và sắp đúng thứ tự.'],
  ['UNC',24,'Quy ước biểu diễn đường dẫn mạng, ví dụ \\\\FS01\\BaoCao.'],
  ['VLAN',7,'LAN ảo. Phân chia miền quảng bá lớp liên kết trên hạ tầng chuyển mạch.']
];
function networkGlossary(print=false) {
  const rows=networkTerms.map(([word,n,note])=>`<div><dt><a href="#qtm/${n}">${word}</a></dt><dd>${esc(note)} <a href="#qtm/${n}">Bài ${n}</a></dd></div>`).join('');
  return `<details class="net-glossary" ${print?'open':''}><summary>Tra cứu ${networkTerms.length} thuật ngữ</summary><dl>${rows}</dl></details>`;
}
function networkWorkshop(n,print=false) {
  const lab=networkPractice[n-1];
  return `<article class="paper net-workshop">
    <div class="eyebrow">Thực hành ${pad(n)} / ${networkPractice.length}</div>
    <h2>${esc(lab.title)}</h2><p>${esc(lab.goal)}</p>
    <ol>${lab.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>
    <section class="worked"><h3>Kết quả cần đối chiếu</h3><p>${esc(lab.proof)}</p></section>
    <div class="net-rel">${lab.lessons.map(number=>`<a href="#qtm/${number}" title="${esc(termCourses.qtm.lessons[number-1].title)}">Bài ${number}</a>`).join('')}</div>
    ${print?'':`<div class="actions"><a href="#qtm/lotrinh">Tất cả hướng dẫn</a>
      <a class="solid" href="#qtm/${n<networkPractice.length?'thuchanh/'+(n+1):'tuhoc'}">${n<networkPractice.length?'Buổi sau':'Làm bài tổng hợp'} ${icon('arrow-right')}</a></div>`}
    </article>`;
}
function networkWorkshopIndex() {
  return `<section class="net-series"><h3>Thực hành theo từng bước</h3><p>Mỗi buổi có điều kiện ban đầu, thao tác và kết quả cần kiểm. Dùng hệ thống ảo cách ly với dữ liệu mẫu. Nếu học trên điện thoại, hãy vẽ sơ đồ và dự đoán kết quả trước khi đọc phần đối chiếu.</p>
    <ol>${networkPractice.map(({title},i)=>`<li><a href="#qtm/thuchanh/${i+1}">${esc(title)}</a></li>`).join('')}</ol></section>`;
}
function networkRelated(l) {
  const links=networkPractice.map((lab,i)=>lab.lessons.includes(l.number)?`<a href="#qtm/thuchanh/${i+1}">${esc(lab.title)} ${icon('arrow-right')}</a>`:'').join('');
  return links?`<div class="net-rel"><b>Thực hành từng bước</b>${links}</div>`:'';
}
