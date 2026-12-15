/* ============================================================
   NGÂN HÀNG TRẮC NGHIỆM
   Phần 1: 55 câu chính thức trong đề cương (có đáp án + giải thích)
   ============================================================ */
window.QUIZ = (window.QUIZ || []).concat([

/* ---------- 55 CÂU CHÍNH THỨC ---------- */

{ id:'dc01', ch:'C0', src:'Đề cương', lvl:1,
  q:'Đâu không phải là chức năng của các thiết bị khí cụ điện?',
  opts:['Đóng cắt','Điều khiển','Lập trình','Bảo vệ'], a:2,
  ex:'KCĐ có các chức năng: đóng cắt, điều khiển, kiểm tra, tự động điều khiển, khống chế và bảo vệ. "Lập trình" là chức năng của PLC/vi điều khiển, không phải của khí cụ điện.' },

{ id:'dc02', ch:'C0', src:'Đề cương', lvl:1,
  q:'Khí cụ điện hạ áp là những thiết bị làm việc với điện áp:',
  opts:['Dưới 3 kV','Từ 3 kV đến 36 kV','Từ 36 kV đến 400 kV','Trên 400 kV'], a:0,
  note:'Theo TCVN hiện hành hạ áp là ≤ 1 kV; câu này theo cách chia trong slide môn học (&lt; 3 kV).',
  ex:'Theo cách phân loại dùng trong slide môn học: hạ áp &lt; 3 kV; trung áp 3–36 kV; cao áp 36–<400 kV; siêu cao áp ≥ 400 kV.' },

{ id:'dc03', ch:'C0', src:'Đề cương', lvl:1,
  q:'Khí cụ điện được phân loại theo công dụng là:',
  opts:['Khí cụ điện dùng để đóng cắt, bảo vệ lưới điện, mạch điện','Khí cụ điện dùng trong mạch điện một chiều và xoay chiều','Khí cụ điện cao thế','Khí cụ điện hạ thế'], a:0,
  ex:'Phân loại theo công dụng gồm 6 nhóm: khống chế (đóng cắt), bảo vệ, tự động điều khiển từ xa, hạn chế dòng ngắn mạch, ổn định tham số, đo lường. Các phương án còn lại là phân loại theo tính chất dòng điện hoặc theo cấp điện áp.' },

{ id:'dc04', ch:'C0', src:'Đề cương', lvl:1,
  q:'Khí cụ điện trung áp là những thiết bị làm việc với điện áp:',
  opts:['Dưới 3 kV','Từ 3 kV đến 36 kV','Từ 36 kV đến 400 kV','Trên 400 kV'], a:1,
  note:'Slide dùng mốc 36 kV; TCVN hiện hành lấy trung áp đến 35 kV.',
  ex:'Trung áp theo slide: 3 kV ÷ 36 kV. (Theo TCVN hiện hành, trung áp thường tính đến 35 kV.)' },

{ id:'dc05', ch:'C0', src:'Đề cương', lvl:1,
  q:'Khi phân loại khí cụ điện theo điện áp, nếu là khí cụ hạ thế thì:',
  opts:['Uđm = 10000 V','Uđm &lt; 1000 V','Uđm > 100 kV','Uđm > 1000 V'], a:1,
  note:'Đây là mốc theo TCVN (≤ 1000 V). Slide môn học lại chia hạ áp &lt; 3 kV — xem lại câu 2 để tránh nhầm.',
  ex:'Theo TCVN, hạ áp là ≤ 1000 V xoay chiều (≤ 1500 V một chiều). Phương án "Uđm &lt; 1000 V" là cách diễn đạt đúng trong câu hỏi này.' },

{ id:'dc06', ch:'C0', src:'Đề cương', lvl:2,
  q:'Khi có dòng điện I chạy qua một dây dẫn đặt trong từ trường vuông góc sẽ sinh ra lực điện động tác dụng lên dây dẫn này:',
  opts:['F = i.l.sinβ','F = i.B.sinβ','F = i.B.l.cosβ','F = i.B.l.sinβ'], a:3,
  ex:'Lực điện từ (lực Laplace): F = B.I.l.sinβ, với β là góc giữa dây dẫn và vectơ cảm ứng từ. Khi vuông góc (β = 90°) thì F = B.I.l — đây là công thức dùng để tính lực điện động khi ngắn mạch.' },

{ id:'dc07', ch:'C0', src:'Đề cương', lvl:1,
  q:'Khí cụ điện dùng trong mạch điện một chiều và xoay chiều được phân loại:',
  opts:['Theo điện áp','Theo công dụng','Theo nguyên lý làm việc','Theo tính chất dòng điện'], a:3,
  ex:'Đây là cách phân loại theo tính chất dòng điện: nhóm KCĐ dùng trong mạch một chiều và nhóm dùng trong mạch xoay chiều.' },

{ id:'dc08', ch:'C3', src:'Đề cương', lvl:1,
  q:'Độ tăng nhiệt của khí cụ điện được tính theo công thức τ = θ – θ₀, trong đó τ là:',
  opts:['Độ tăng nhiệt','Nhiệt độ khí cụ điện','Nhiệt độ môi trường','Nhiệt dung riêng của môi trường'], a:0,
  ex:'τ = θ – θ₀ là độ chênh nhiệt (độ tăng nhiệt) giữa thiết bị và môi trường. θ là nhiệt độ thiết bị, θ₀ là nhiệt độ môi trường.' },

{ id:'dc09', ch:'C3', src:'Đề cương', lvl:1,
  q:'Trong quá trình ngắn mạch, dòng điện sự cố lớn hơn dòng định mức khoảng bao nhiêu lần?',
  opts:['2 lần','5 lần','7 lần','10 lần'], a:3,
  ex:'Dòng ngắn mạch lớn hơn dòng định mức nhiều lần: điển hình cỡ 10 lần, nhưng có thể tới hàng chục lần khi ngắn mạch gần nguồn. Đây là lý do phải kiểm tra ổn định nhiệt và ổn định lực điện động của thiết bị.' },

{ id:'dc10', ch:'C3', src:'Đề cương', lvl:1,
  q:'Độ tăng nhiệt của khí cụ điện được tính theo công thức τ = θ – θ₀, trong đó θ là:',
  opts:['Độ tăng nhiệt','Nhiệt độ khí cụ điện','Nhiệt độ môi trường','Nhiệt dung riêng của môi trường'], a:1,
  ex:'θ là nhiệt độ phát nóng của khí cụ điện; θ₀ là nhiệt độ môi trường xung quanh.' },

{ id:'dc11', ch:'C4', src:'Đề cương', lvl:2,
  q:'Loại nam châm có nắp từ có cấu tạo gồm:',
  opts:['Tiếp điểm, cuộn dây từ hoá, lõi thép','Tiếp điểm, cuộn dây từ hoá, phần ứng (nắp)','Phần ứng (nắp), cuộn dây từ hoá, lõi thép','Phần ứng (nắp), cuộn dây từ hoá, tiếp điểm'], a:2,
  ex:'Cơ cấu điện từ gồm: thân mạch từ (lõi thép), nắp mạch từ (phần ứng) và cuộn dây từ hoá. Tiếp điểm là bộ phận của khí cụ điện, không thuộc bản thân nam châm điện.' },

{ id:'dc12', ch:'C4', src:'Đề cương', lvl:2,
  q:'Loại nam châm điện không có nắp từ có cấu tạo gồm:',
  opts:['Tiếp điểm, cuộn dây từ hoá','Tiếp điểm, lõi thép','Cuộn dây từ hoá, tiếp điểm, lõi thép','Cuộn dây từ hoá, lõi thép'], a:3,
  ex:'Nam châm điện kiểu không có nắp chỉ gồm cuộn dây từ hoá và lõi thép (mạch từ hở). Vật liệu sắt từ cần hút sẽ đóng vai trò phần ứng.' },

{ id:'dc13', ch:'C4', src:'Đề cương', lvl:1,
  q:'Đặc tính biến đổi của nam châm điện là biến đổi:',
  opts:['Cơ năng thành điện năng','Nhiệt năng thành điện năng','Điện năng thành nhiệt năng','Điện năng thành cơ năng'], a:3,
  ex:'Nam châm điện biến đổi điện năng (dòng điện trong cuộn dây) thành cơ năng (lực hút làm nắp chuyển động) — đây là cơ cấu chấp hành của rơ le, contactor, aptomat.' },

{ id:'dc14', ch:'C4', src:'Đề cương', lvl:2,
  q:'Khi có dòng điện chạy trong cuộn dây thì bộ phận nào của nam châm điện (loại có nắp) sẽ tác động?',
  opts:['Phần cảm','Phần ứng','Phần lõi thép','Phần cảm, phần ứng'], a:1,
  ex:'Phần ứng (nắp mạch từ) là bộ phận di động, bị lực từ hút và chuyển động. Lõi thép và cuộn dây là phần cảm (cố định).' },

{ id:'dc15', ch:'C4', src:'Đề cương', lvl:2,
  q:'Theo quy định, từ thông đi vào vật liệu sắt từ gọi là cực:',
  opts:['Bắc (North)','Bắc (North), Nam (South)','Nam (South)','Bắc (North), Nam (South)'], a:2,
  note:'Quy ước: từ thông đi RA khỏi vật liệu sắt từ là cực Bắc (N), đi VÀO là cực Nam (S). Đề in trùng phương án B và D.',
  ex:'Quy ước chiều từ thông: đường sức từ đi ra khỏi vật liệu sắt từ tại cực Bắc (N) và đi vào tại cực Nam (S). Vậy chỗ từ thông đi vào là cực Nam.' },

{ id:'dc16', ch:'C4', src:'Đề cương', lvl:2,
  q:'Theo quy định, chỗ từ thông đi qua vật liệu sắt từ gọi là cực:',
  opts:['Bắc (North)','Bắc (South), Nam (North)','Nam (South)','Bắc (North), Nam (South)'], a:0,
  note:'Câu này gần như trùng câu 15 nhưng hỏi "đi ra" — đáp án là cực Bắc. Nếu đề của bạn ghi "đi vào" thì đáp án là Nam (South).',
  ex:'Từ thông đi RA khỏi vật liệu sắt từ tại cực Bắc (N). Câu 15 hỏi "đi vào" nên đáp án là Nam; câu 16 hỏi "đi qua/đi ra" nên đáp án là Bắc. Cần đọc kỹ từng chữ trong đề.' },

{ id:'dc17', ch:'C4', src:'Đề cương', lvl:1,
  q:'Lực điện từ được hình thành do sự tương tác của từ trường và:',
  opts:['Các điện tích chuyển động','Từ trường','Điện trường','Từ trường; điện trường'], a:0,
  ex:'Lực từ (lực Lorentz) tác dụng lên điện tích chuyển động trong từ trường: F = q.v.B.sinα. Dòng điện là các điện tích chuyển động có hướng.' },

{ id:'dc18', ch:'C4', src:'Đề cương', lvl:1,
  q:'Lực điện từ được hình thành do sự tương tác của các điện tích chuyển động và:',
  opts:['Các điện tích đứng yên','Từ trường','Các điện tích chuyển động','Các điện tích chuyển động; các điện tích đứng yên'], a:1,
  ex:'Điện tích đứng yên chỉ tương tác bằng lực điện (điện trường), không chịu lực từ. Lực từ chỉ xuất hiện khi điện tích chuyển động trong từ trường.' },

{ id:'dc19', ch:'C4', src:'Đề cương', lvl:1,
  q:'Khi cho dòng điện chạy trong cuộn dây, trong cuộn dây sẽ sinh ra:',
  opts:['Từ trường','Điện áp','Công suất tác dụng','Dòng điện xoáy'], a:0,
  ex:'Dòng điện chạy trong cuộn dây sinh ra từ trường theo định luật Biot–Savart/Ampere. Đây là cơ sở tạo lực hút của nam châm điện.' },

{ id:'dc20', ch:'C4', src:'Đề cương', lvl:1,
  q:'Dưới tác dụng của lực điện từ, thanh vật liệu dẫn từ sẽ chuyển động như thế nào đối với nam châm điện?',
  opts:['Lại gần nam châm điện','Ra xa phía nam châm điện','Đứng yên','Không xác định được'], a:0,
  ex:'Vật liệu sắt từ bị từ hoá có cực tính ngược với cực của cuộn dây nên luôn bị hút về phía nam châm điện, bất kể chiều dòng điện.' },

{ id:'dc21', ch:'C8', src:'Đề cương', lvl:2,
  q:'Cấu tạo nút ấn kép gồm:',
  opts:['Hai tiếp điểm thường đóng','Hai tiếp điểm thường mở','Hai tiếp điểm thường đóng và thường mở','Một tiếp điểm thường mở và một tiếp điểm thường đóng'], a:3,
  note:'Phương án C và D diễn đạt gần như cùng một ý; D rõ ràng hơn ("một NO + một NC").',
  ex:'Nút ấn kép có hai cặp tiếp điểm: một thường đóng (NC) và một thường mở (NO) trong cùng một cụm, dùng cho mạch khởi động – dừng hoặc đảo chiều.' },

{ id:'dc22', ch:'C8', src:'Đề cương', lvl:1,
  q:'Nguyên lý làm việc của nút ấn là:',
  opts:['Khi tác động lực bằng tay làm thắng sức căng lò xo thì cặp tiếp điểm thay đổi','Khi tác động lực bằng tay cân bằng lực lò xo thì cặp tiếp điểm thay đổi','Khi tác động lực bằng tay làm sức căng lò xo đàn hồi thì cặp tiếp điểm thay đổi','Khi nhả tay ra khỏi nút ấn lò xo có lực đàn hồi thì cặp tiếp điểm thay đổi'], a:0,
  ex:'Tác động lực tay thắng lực căng lò xo → cơ cấu đẩy tiếp điểm chuyển trạng thái. Khi nhả tay, lò xo đưa tiếp điểm về trạng thái ban đầu (tự phục hồi).' },

{ id:'dc23', ch:'C8', src:'Đề cương', lvl:2,
  q:'Phân loại bộ khống chế nào dưới đây là đúng?',
  opts:['Bộ khống chế phẳng, hình trống, hình tròn','Bộ khống chế phẳng, hình trống, hình cam','Bộ khống chế phẳng, hình phẳng, hình cam','Bộ khống chế hình trống, phẳng, hình tròn'], a:1,
  ex:'Theo kết cấu, bộ khống chế (controller) có ba dạng: kiểu phẳng, kiểu hình trống và kiểu hình cam.' },

{ id:'dc24', ch:'C8', src:'Đề cương', lvl:1,
  q:'Bộ khống chế được ứng dụng trong:',
  opts:['Điều khiển máy phát điện','Điều khiển động cơ điện','Điều khiển máy biến áp','Điều khiển máy biến dòng'], a:1,
  ex:'Bộ khống chế dùng để điều khiển động cơ điện: đóng cắt, đảo chiều, thay đổi tốc độ (điện trở phụ), thường gặp ở cầu trục, thang máy, máy công cụ.' },

{ id:'dc25', ch:'C8', src:'Đề cương', lvl:1,
  q:'Cấu tạo của bộ khống chế gồm:',
  opts:['Phần động và phần tĩnh','Má tiếp điện động và má tiếp điện tĩnh','Cả hai đáp án trên','Chỉ có tiếp điểm tĩnh và các phần đều đứng yên'], a:2,
  ex:'Bộ khống chế gồm phần động (má tiếp điện động, trục, tay quay) và phần tĩnh (má tiếp điện tĩnh, giá đỡ) — hai cách diễn đạt A và B cùng đúng.' },

{ id:'dc26', ch:'C8', src:'Đề cương', lvl:2,
  q:'Sự khác nhau giữa contactor và khởi động từ là:',
  opts:['Số lượng tiếp điểm chính và phụ','Lực từ tác động','Số lượng tiếp điểm thường đóng và thường mở','Phần tử nhiệt'], a:3,
  ex:'Khởi động từ = contactor + rơ le nhiệt. Vậy khác biệt cốt lõi là khởi động từ có thêm phần tử nhiệt để bảo vệ quá tải.' },

{ id:'dc27', ch:'C8', src:'Đề cương', lvl:1,
  q:'Nguyên lý làm việc của nút ấn là:',
  opts:['Khi tác động lực bằng tay làm thắng sức căng lò xo thì cặp tiếp điểm thay đổi','Khi tác động lực bằng tay cân bằng lực lò xo thì cặp tiếp điểm thay đổi'], a:0,
  ex:'Phải thắng lực lò xo (không phải cân bằng) thì tiếp điểm mới chuyển trạng thái; nhả tay thì lò xo phục hồi.' },

{ id:'dc28', ch:'C8', src:'Đề cương', lvl:2,
  q:'Theo nguyên lý tác động, bộ khống chế được chia làm mấy loại?',
  opts:['1 loại','2 loại','3 loại','4 loại'], a:1,
  note:'Một số giáo trình chia theo kết cấu thành 3 loại (phẳng – trống – cam); câu này hỏi theo NGUYÊN LÝ TÁC ĐỘNG nên là 2.',
  ex:'Theo nguyên lý tác động có 2 loại: loại có tiếp điểm (đóng cắt cơ khí) và loại không tiếp điểm. Phân biệt với phân loại theo kết cấu (3 loại: phẳng, trống, cam).' },

{ id:'dc29', ch:'C7', src:'Đề cương', lvl:2,
  q:'Điện áp một chiều lớn nhất cầu dao có thể chịu được khoảng:',
  opts:['440 V','660 V','550 V','220 V'], a:0,
  note:'Con số này tùy tiêu chuẩn nhà sản xuất; ý cần nhớ là DC thấp hơn AC (660 V) vì khó dập hồ quang.',
  ex:'Cầu dao hạ áp thường ghi 440 V DC / 660 V AC. Với dòng một chiều, hồ quang không tự tắt khi dòng qua 0 nên khả năng chịu áp thấp hơn xoay chiều.' },

{ id:'dc30', ch:'C7', src:'Đề cương', lvl:1,
  q:'Khi phân loại theo điều kiện bảo vệ, cầu dao được chia làm các loại:',
  opts:['Loại có nắp, loại không có nắp','Loại đế sứ, loại đế nhựa','Loại đế đá, loại đế nắp','Loại có nắp, loại không có nắp, loại đế sứ, loại đế nhựa'], a:0,
  ex:'Theo điều kiện bảo vệ: loại có nắp và loại không có nắp (loại không nắp thường đặt trong hộp/tủ). Đế sứ/nhựa là phân loại theo vật liệu cách điện.' },

{ id:'dc31', ch:'C7', src:'Đề cương', lvl:1,
  q:'Cầu dao được xếp vào nhóm khí cụ điện có công dụng:',
  opts:['Điều khiển','Đóng cắt','Bảo vệ','Cả 3 loại trên'], a:1,
  ex:'Cầu dao là khí cụ đóng cắt bằng tay, không có chức năng bảo vệ (trừ loại có cầu chì đi kèm) và không phải thiết bị điều khiển tự động.' },

{ id:'dc32', ch:'C8', src:'Đề cương', lvl:1,
  q:'Theo hình dáng bên ngoài, nút ấn được chia làm các loại:',
  opts:['Loại hở, loại bảo vệ, loại chống nước, chống bụi, chống nổ','Loại 1 nút, loại 2 nút, loại 3 nút','Loại có đèn, loại không có đèn, loại tự phục hồi, loại tự giữ','Loại bảo vệ, loại 1 nút, loại có đèn, loại tự giữ'], a:0,
  ex:'Theo hình dáng/vỏ bảo vệ: hở, bảo vệ, chống nước – chống bụi, chống nổ. Đây là cách phân loại theo mức độ bảo vệ môi trường.' },

{ id:'dc33', ch:'C8', src:'Đề cương', lvl:1,
  q:'Theo yêu cầu điều khiển, nút ấn được chia làm các loại:',
  opts:['Loại hở, loại bảo vệ, loại chống nước, chống bụi, chống nổ','Loại 1 nút, loại 2 nút, loại 3 nút','Loại có đèn, loại không có đèn, loại tự phục hồi, loại tự giữ','Loại bảo vệ, loại 1 nút, loại có đèn, loại tự giữ'], a:2,
  ex:'Theo yêu cầu điều khiển: có đèn/không đèn báo, tự phục hồi/tự giữ (nhấn rồi giữ trạng thái).' },

{ id:'dc34', ch:'C8', src:'Đề cương', lvl:1,
  q:'Theo kết cấu bên trong, nút ấn được chia làm các loại:',
  opts:['Loại hở, loại bảo vệ, loại chống nước, chống bụi, chống nổ','Loại 1 nút, loại 2 nút, loại 3 nút','Loại có đèn, loại không có đèn, loại tự phục hồi, loại tự giữ','Loại bảo vệ, loại 1 nút, loại có đèn, loại tự giữ'], a:1,
  ex:'Theo kết cấu bên trong: loại 1 nút, 2 nút, 3 nút (số cụm tiếp điểm/nút trong một vỏ).' },

{ id:'dc35', ch:'C8', src:'Đề cương', lvl:2,
  q:'Ký hiệu sau là của nút ấn nào?',
  img:'assets/img/q15-nut-an.png',
  opts:['Nút ấn thường đóng','Nút ấn thường mở','Nút ấn kiểu hở','Nút ấn kiểu kín'], a:1,
  ex:'Ký hiệu có hai đầu nối ngăn cách bởi một khoảng hở và cần tác động hình chữ T phía trên → tiếp điểm thường mở (NO): khi chưa tác động mạch hở, khi nhấn thì đóng.' },

{ id:'dc36', ch:'C5', src:'Đề cương', lvl:2,
  q:'Định nghĩa rơ le là:',
  opts:['Khí cụ điện tự động mà tín hiệu đầu ra thay đổi nhảy cấp khi tín hiệu đầu vào đạt những giá trị xác định','... khi tín hiệu đầu vào biến thiên liên tục','... khi tín hiệu đầu vào thay đổi đột ngột tại các giá trị xác định','... khi tín hiệu đầu vào'], a:0,
  ex:'Rơ le là khí cụ điện tự động có đặc tính vào–ra nhảy cấp: đầu vào biến thiên liên tục, khi đạt ngưỡng xác định thì đầu ra thay đổi đột ngột (từ ymin lên ymax).' },

{ id:'dc37', ch:'C5', src:'Đề cương', lvl:2,
  q:'Nguyên lý hoạt động của bộ phận thu của rơ le điện động là:',
  opts:['Dựa trên lực từ của cuộn dây lên phần ứng sắt từ','Dựa trên từ trường nam châm vĩnh cửu lên dòng điện trong cuộn dây','Dựa trên nguyên lý rơ le điện từ có thêm từ trường phân cực','Dựa trên tác dụng tương hỗ giữa từ trường do dòng điện trong cuộn dây này với dòng điện trong cuộn dây khác'], a:3,
  ex:'Rơ le điện động: hai cuộn dây, từ trường của cuộn này tác dụng lực lên dòng điện trong cuộn kia → mô men quay. Đây là nguyên lý của rơ le công suất.' },

{ id:'dc38', ch:'C5', src:'Đề cương', lvl:2,
  q:'Nguyên lý hoạt động của bộ phận thu của rơ le từ điện là:',
  opts:['Lực từ của cuộn dây lên phần ứng sắt từ','Lực của từ trường nam châm vĩnh cửu lên dòng điện chạy trong cuộn dây làm cuộn dây dịch chuyển','Nguyên lý rơ le điện từ có thêm từ trường phân cực','Tương hỗ giữa hai cuộn dây có dòng điện'], a:1,
  ex:'Rơ le từ điện (magnetoelectric): cuộn dây đặt trong từ trường của nam châm vĩnh cửu; dòng điện qua cuộn dây chịu lực và quay → mô men tỉ lệ dòng điện.' },

{ id:'dc39', ch:'C5', src:'Đề cương', lvl:3,
  q:'Hình nào dưới đây là ký hiệu tiếp điểm thường mở mở chậm của rơ le thời gian?',
  img:'assets/img/q39-tiep-diem.png',
  opts:['Hình 2','Hình 3','Hình 1','Hình 4'], a:0,
  ex:'Tiếp điểm thường mở có cung tròn quay lưng về phía tiếp điểm (dạng chữ D hướng vào khe hở) là kiểu MỞ CHẬM. Hình 1 (cung tròn dạng C) là đóng chậm; Hình 3 và 4 là tiếp điểm thường đóng.' },

{ id:'dc40', ch:'C5', src:'Đề cương', lvl:1,
  q:'Rơ le nhiệt là:',
  opts:['Khí cụ điện dùng để bảo vệ động cơ khi có sự cố quá tải','Khí cụ điện dùng để bảo vệ động cơ và mạch điện khi có sự cố quá tải','Khí cụ điện dùng để bảo vệ mạch điện khi có sự cố quá tải','Kết quả khác'], a:0,
  note:'Một số giáo trình chọn B (bảo vệ cả động cơ và mạch điện); theo slide môn học, rơ le nhiệt bảo vệ quá tải cho động cơ.',
  ex:'Theo slide: "Rơ le nhiệt là khí cụ điện dùng để bảo vệ quá tải cho động cơ", thường lắp kèm contactor tạo thành khởi động từ.' },

{ id:'dc41', ch:'C5', src:'Đề cương', lvl:2,
  q:'Nguyên lý hoạt động của bộ phận thu của rơ le nhiệt là:',
  opts:['Lực từ của cuộn dây lên phần ứng sắt từ','Nam châm vĩnh cửu tác dụng lên dòng điện trong cuộn dây','Rơ le điện từ có thêm từ trường phân cực','Dựa trên sự co dãn kích thước, thể tích, áp suất của vật liệu khi nhiệt độ thay đổi'], a:3,
  ex:'Rơ le nhiệt dùng phiến lưỡng kim (hai kim loại có hệ số giãn nở khác nhau) hoặc ống/hộp kim loại giãn nở theo nhiệt → biến đổi nhiệt thành chuyển động cơ học.' },

{ id:'dc42', ch:'C8', src:'Đề cương', lvl:3,
  q:'Cho mạch điện như hình vẽ, contactor T làm nhiệm vụ nào sau đây?',
  img:'assets/img/q42-mach-dao-chieu.png',
  opts:['Duy trì chế độ điện cho mạch điện','Cấp điện cho động cơ hoạt động theo hai chiều','Cấp điện cho động cơ hoạt động theo chiều ngược','Cấp điện cho động cơ hoạt động theo chiều thuận'], a:3,
  note:'T = Thuận, N = Ngược. Tiếp điểm N mắc nối tiếp trong nhánh cuộn T chính là khóa liên động chống đóng đồng thời.',
  ex:'Mạch đảo chiều dùng hai contactor T và N. Cuộn T được cấp qua nút MT và tiếp điểm thường kín của N → T đóng các tiếp điểm chính theo thứ tự pha A–B–C → động cơ quay THUẬN. N đảo hai pha → quay ngược.' },

{ id:'dc43', ch:'C5', src:'Đề cương', lvl:1,
  q:'Hình nào dưới đây là hình ảnh thực tế của rơ le thời gian?',
  img:'assets/img/q43-ro-le.jpg',
  opts:['Hình 1','Hình 2','Hình 3','Hình 4'], a:2,
  ex:'Hình 3 là rơ le thời gian kiểu kim đồng hồ (analog timer). Hình 1 là rơ le nhiệt, Hình 2 là rơ le trung gian vỏ trong, Hình 4 là contactor.' },

{ id:'dc44', ch:'C10', src:'Đề cương', lvl:2,
  q:'Khả năng dập hồ quang của buồng dập kiểu thổi dọc khí SF6 lớn gấp mấy lần so với không khí?',
  opts:['3 lần','4 lần','5 lần','6 lần'], a:2,
  ex:'Theo slide: khả năng dập hồ quang của buồng dập thổi dọc SF6 lớn gấp 5 lần không khí → giảm thời gian cháy hồ quang, tăng khả năng cắt và tuổi thọ tiếp điểm.' },

{ id:'dc45', ch:'C10', src:'Đề cương', lvl:1,
  q:'Tùy theo môi trường lắp đặt, dao cách ly có mấy loại?',
  opts:['2','3','4','5'], a:0,
  ex:'Hai loại: dao cách ly lắp trong nhà và lắp ngoài trời. (Trong nhà: khoảng cách pha nhỏ, đế sứ; ngoài trời: cột sứ cao, chịu mưa nắng.)' },

{ id:'dc46', ch:'C10', src:'Đề cương', lvl:2,
  q:'Tùy theo kết cấu, dao cách ly có mấy loại?',
  opts:['2','3','4','5'], a:1,
  note:'Cách nhớ: 1 cực – 2 cực – 3 cực. Nếu giáo trình của bạn phân theo kiểu tiếp điểm (quay/trượt/pít-tông) thì cũng là 3.',
  ex:'Theo kết cấu: dao cách ly một cực, hai cực và ba cực (3 loại). Ngoài ra có thể phân theo kiểu tiếp điểm: quay – trượt – pít-tông.' },

{ id:'dc47', ch:'C10', src:'Đề cương', lvl:2,
  q:'Tùy theo kiểu truyền động của tiếp điểm, dao cách ly được chia thành mấy kiểu?',
  opts:['2','3','4','5'], a:0,
  note:'Hai kiểu: truyền động quay và truyền động tịnh tiến.',
  ex:'Hai kiểu truyền động: quay (lưỡi dao quay quanh bản lề) và tịnh tiến (tiếp điểm trượt thẳng vào ổ tiếp điểm).' },

{ id:'dc48', ch:'C10', src:'Đề cương', lvl:2,
  q:'Người ta dùng hệ số hấp thụ để đánh giá mức độ ẩm ướt của cách điện thiết bị điện cao áp bằng biểu thức nào?',
  opts:['Kht = 3.Rt1/Rt2','Kht = Lt2/(3Rt1)','Kht = 2.Rt2/Rt1','Kht = Rt2/Rt1'], a:3,
  ex:'Hệ số hấp thụ Kht = R60/R15 (điện trở cách điện đo ở 60 s chia cho ở 15 s, ký hiệu Rt2/Rt1 với t2 > t1). Cách điện khô có Kht ≈ 1,3–2; nếu Kht &lt; 1,3 thì cách điện bị ẩm.' },

{ id:'dc49', ch:'C10', src:'Đề cương', lvl:2,
  q:'Có bao nhiêu thông số chính đối với máy cắt cao áp?',
  opts:['7','8','9','10'], a:0,
  note:'Đề in “cầu chính”, nhiều khả năng là “thông số chính” — máy cắt có 7 thông số cơ bản.',
  ex:'Bảy thông số: điện áp định mức, dòng điện định mức, dòng ổn định nhiệt, dòng ổn định điện động (xung kích), công suất cắt định mức, thời gian đóng, thời gian cắt.' },

{ id:'dc50', ch:'C10', src:'Đề cương', lvl:2,
  q:'Dựa theo môi trường dập hồ quang, máy cắt được chia ra làm mấy loại?',
  opts:['2','3','4','5'], a:3,
  note:'Nếu tách máy cắt dầu thành nhiều dầu và ít dầu thì đếm được 6 loại; theo nhóm môi trường như slide là 5.',
  ex:'Năm loại: máy cắt dầu (nhiều dầu và ít dầu), khí nén, chân không, tự sinh khí, SF6.' },

{ id:'dc51', ch:'C10', src:'Đề cương', lvl:3,
  q:'Trong máy cắt dầu, khi cắt dòng định mức thì thời gian cháy của hồ quang không lớn hơn bao nhiêu giây?',
  opts:['0,01 giây','0,02 giây','0,03 giây','0,04 giây'], a:1,
  note:'Giá trị tham khảo theo giáo trình; ý chính là máy cắt dầu có thời gian cháy hồ quang cỡ vài phần trăm giây.',
  ex:'Thời gian cháy hồ quang của máy cắt dầu khi cắt dòng định mức khoảng 0,02 s; khi cắt dòng ngắn mạch có thể dài hơn.' },

{ id:'dc52', ch:'C10', src:'Đề cương', lvl:2,
  q:'Máy cắt không khí nén có mấy loại buồng dập hồ quang?',
  opts:['1','2','3','4'], a:1,
  ex:'Hai loại buồng dập: thổi ngang và thổi dọc. Khí nén 20–40 at vừa dập hồ quang vừa thao tác máy cắt.' },

{ id:'dc53', ch:'C10', src:'Đề cương', lvl:2,
  q:'Kết cấu máy cắt không khí nén thường dùng cho cấp điện áp trung áp. Vậy điện áp trung áp là bao nhiêu?',
  opts:['10 kV','20 kV','36 kV','110 kV'], a:2,
  note:'Đề hỏi chưa chặt: theo slide chương 1, trung áp là 3–36 kV nên 10, 20, 36 kV đều thuộc trung áp; theo slide chương 10 (trung áp trên 1 đến 35 kV) thì 36 kV đã là cao áp. Chọn 36 kV theo thang slide chương 1; nếu giảng viên dùng thang chương 10 thì câu này không có đáp án đúng.',
  ex:'Trung áp được định nghĩa 3–36 kV; trong các phương án, 36 kV là mức cao nhất thuộc trung áp (110 kV đã là cao áp). Lưu ý 10 kV và 20 kV cũng nằm trong dải này — câu hỏi gốc chưa chặt chẽ.' },

{ id:'dc54', ch:'C10', src:'Đề cương', lvl:3,
  q:'Thời gian cháy của hồ quang ở máy cắt không khí nén là bao nhiêu giây?',
  opts:['0,01 giây','0,02 giây','0,03 giây','0,04 giây'], a:0,
  note:'Giá trị tham khảo; ý chính: khí nén dập nhanh hơn dầu (0,02 s).',
  ex:'Máy cắt khí nén dập hồ quang rất nhanh, khoảng 0,01 s, nhờ luồng khí áp suất cao thổi trực tiếp vào hồ quang.' },

{ id:'dc55', ch:'C10', src:'Đề cương', lvl:2,
  q:'Tùy theo nguyên lý làm việc của bộ truyền động máy cắt, người ta chia thành mấy bộ truyền động?',
  opts:['2','3','4','5'], a:2,
  note:'Bốn loại: bằng tay, lò xo tích năng, khí nén, điện từ (một số tài liệu thêm thủy lực → 5).',
  ex:'Bốn bộ truyền động: bằng tay, bằng lò xo tích năng, bằng khí nén và bằng điện từ. (Loại thủy lực được xếp riêng ở một số giáo trình.)' },

]);
