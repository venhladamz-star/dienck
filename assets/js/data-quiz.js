/* ============================================================
   NGÂN HÀNG TRẮC NGHIỆM
   Phần 1: 55 câu chính thức trong đề cương (có đáp án + giải thích)
   Phần 2: câu hỏi mở rộng bám sát nội dung slide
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

/* ---------- CÂU HỎI MỞ RỘNG ---------- */

/* --- Nền tảng --- */
{ id:'x01', ch:'C0', src:'Mở rộng', lvl:1,
  q:'Thiết bị nào sau đây thuộc nhóm khí cụ điện bảo vệ?',
  opts:['Cầu dao','Công tắc tơ','Rơ le nhiệt','Bộ khống chế'], a:2,
  ex:'Nhóm bảo vệ gồm rơ le, cầu chì, máy cắt — bảo vệ khi quá tải, ngắn mạch, sụt áp. Cầu dao, công tắc tơ, bộ khống chế thuộc nhóm đóng cắt/khống chế.' },

{ id:'x02', ch:'C0', src:'Mở rộng', lvl:2,
  q:'Nhóm khí cụ điện dùng để hạn chế dòng điện ngắn mạch gồm:',
  opts:['Điện trở phụ, cuộn kháng','Rơ le, cầu chì','Máy biến dòng, biến áp đo lường','Ổn áp, bộ tự động điều chỉnh điện áp'], a:0,
  ex:'Điện trở phụ và cuộn kháng mắc nối tiếp để tăng tổng trở, hạn chế biên độ dòng ngắn mạch.' },

{ id:'x03', ch:'C0', src:'Mở rộng', lvl:1,
  q:'Theo nguyên lý làm việc, khí cụ điện KHÔNG được phân thành nhóm nào sau đây?',
  opts:['Điện từ','Điện động','Nhiệt','Quang học bán dẫn'], a:3,
  ex:'Theo slide: điện cơ, điện từ, từ điện, điện động, nhiệt, loại có tiếp xúc và không có tiếp xúc. "Quang học bán dẫn" không nằm trong cách phân loại này.' },

{ id:'x04', ch:'C0', src:'Mở rộng', lvl:2,
  q:'Yêu cầu "ổn định lực điện động" của khí cụ điện nghĩa là:',
  opts:['Thiết bị không bị biến dạng, hư hỏng do lực điện động khi có dòng ngắn mạch','Thiết bị giữ được điện áp ổn định','Thiết bị không bị phát nóng','Thiết bị đóng cắt nhanh'], a:0,
  ex:'Khi ngắn mạch, dòng rất lớn sinh lực điện động giữa các thanh dẫn. Thiết bị phải đủ bền cơ để không bị uốn, gãy, bật tiếp điểm.' },

{ id:'x05', ch:'C0', src:'Mở rộng', lvl:1,
  q:'Thiết bị đo lường dùng để biến đổi dòng điện lớn thành dòng nhỏ cho mạch đo là:',
  opts:['Máy biến áp đo lường (BU/VT)','Máy biến dòng điện (BI/CT)','Công tơ điện','Ampe kế'], a:1,
  ex:'BI (CT) biến đổi dòng điện sơ cấp lớn thành dòng thứ cấp chuẩn 5 A hoặc 1 A. BU (VT) làm nhiệm vụ tương tự với điện áp.' },

{ id:'x06', ch:'C0', src:'Mở rộng', lvl:2,
  q:'Theo tiêu chuẩn Việt Nam hiện hành, giới hạn trên của điện áp hạ áp xoay chiều là:',
  opts:['500 V','660 V','1000 V','3000 V'], a:2,
  ex:'Hạ áp: ≤ 1000 V xoay chiều (≤ 1500 V một chiều). Mốc 3 kV là cách chia dùng trong slide môn học, cần phân biệt khi làm bài.' },

{ id:'x07', ch:'C0', src:'Mở rộng', lvl:1,
  q:'Khí cụ điện làm việc ở vùng nhiệt đới nóng ẩm được phân loại theo:',
  opts:['Công dụng','Điều kiện làm việc','Nguyên lý làm việc','Cấp điện áp'], a:1,
  ex:'Phân loại theo điều kiện làm việc: nhiệt đới, ôn đới, chống cháy nổ, chịu rung động…' },

{ id:'x08', ch:'C0', src:'Mở rộng', lvl:2,
  q:'Thiết bị nào sau đây là khí cụ điện tự động điều khiển từ xa?',
  opts:['Cầu dao','Khởi động từ','Cầu chì','Cuộn kháng'], a:1,
  ex:'Khởi động từ thu nhận tín hiệu và khống chế hoạt động của mạch từ xa, thuộc nhóm tự động điều khiển từ xa.' },

/* --- Hồ quang --- */
{ id:'x09', ch:'C1', src:'Mở rộng', lvl:1,
  q:'Mật độ dòng điện trong hồ quang điện vào khoảng:',
  opts:['10⁻² ÷ 10⁻¹ A/mm²','10 ÷ 100 A/mm²','10² ÷ 10³ A/mm²','10⁴ ÷ 10⁵ A/mm²'], a:2,
  ex:'Hồ quang có mật độ dòng rất lớn, khoảng 10²–10³ A/mm², kèm nhiệt độ 5000–6000°C và phát sáng mạnh.' },

{ id:'x10', ch:'C1', src:'Mở rộng', lvl:1,
  q:'Nhiệt độ của hồ quang điện thường vào khoảng:',
  opts:['500 ÷ 1000°C','1500 ÷ 2000°C','5000 ÷ 6000°C','20000 ÷ 30000°C'], a:2,
  ex:'Theo slide: 5000–6000°C (lõi hồ quang thực tế có thể cao hơn). Nhiệt độ này đủ làm nóng chảy, bốc hơi kim loại tiếp điểm.' },

{ id:'x11', ch:'C1', src:'Mở rộng', lvl:2,
  q:'Hiện tượng nào sau đây KHÔNG phải là nguyên nhân phát sinh hồ quang điện?',
  opts:['Phát xạ điện tử nhiệt','Ion hóa do va chạm','Ion hóa do nhiệt','Hiện tượng nhiễm từ của vỏ thiết bị'], a:3,
  ex:'Bốn nguyên nhân: phát xạ nhiệt điện tử, tự phát xạ điện tử, ion hóa do va chạm, ion hóa do nhiệt. Nhiễm từ vỏ không liên quan.' },

{ id:'x12', ch:'C1', src:'Mở rộng', lvl:2,
  q:'Tốc độ tái hợp của các hạt mang điện trong hồ quang:',
  opts:['Tỉ lệ thuận với đường kính hồ quang','Tỉ lệ nghịch với bình phương đường kính hồ quang','Không phụ thuộc đường kính','Tỉ lệ với nhiệt độ hồ quang'], a:1,
  ex:'Tái hợp tỉ lệ nghịch với bình phương đường kính hồ quang, tăng khi hồ quang tiếp xúc điện môi và khi nhiệt độ giảm.' },

{ id:'x13', ch:'C1', src:'Mở rộng', lvl:2,
  q:'Để tăng quá trình khuếch tán làm hồ quang chóng tắt, người ta thường:',
  opts:['Rút ngắn hồ quang','Kéo dài ngọn lửa hồ quang','Tăng đường kính hồ quang','Giảm tốc độ tách tiếp điểm'], a:1,
  ex:'Kéo dài hồ quang làm tăng diện tích tiếp xúc với môi trường, tăng khuếch tán ion ra ngoài → hồ quang tắt nhanh.' },

{ id:'x14', ch:'C1', src:'Mở rộng', lvl:3,
  q:'Điều kiện dập tắt hồ quang một chiều là:',
  opts:['Uhq = U₀ – iR','Uhq &lt; U₀ – iR','Uhq > U₀ – iR','Uhq = 0'], a:2,
  ex:'Phải nâng đặc tính hồ quang lên trên đường nguồn (U₀ – iR) để không còn điểm cháy ổn định → hồ quang tắt.' },

{ id:'x15', ch:'C1', src:'Mở rộng', lvl:3,
  q:'Quá điện áp khi cắt mạch một chiều có quan hệ:',
  opts:['Tỉ lệ thuận với tốc độ giảm dòng di/dt','Tỉ lệ nghịch với L','Không phụ thuộc L','Chỉ phụ thuộc điện trở R'], a:0,
  ex:'ΔU = L.di/dt. Cắt càng nhanh (di/dt lớn) và L càng lớn thì quá điện áp càng cao, có thể đánh thủng cách điện.' },

{ id:'x16', ch:'C1', src:'Mở rộng', lvl:2,
  q:'Biện pháp nào sau đây dùng để giảm quá điện áp khi cắt cuộn dây một chiều?',
  opts:['Mắc nối tiếp thêm cuộn cảm','Mắc diode ngược song song với cuộn dây','Tăng tốc độ cắt','Tăng điện áp nguồn'], a:1,
  ex:'Diode mắc ngược (diode xả) tạo đường cho dòng cảm ứng tuần hoàn, kẹp điện áp ở mức nhỏ, bảo vệ cuộn dây và tiếp điểm.' },

{ id:'x17', ch:'C1', src:'Mở rộng', lvl:2,
  q:'Trong hồ quang xoay chiều, thời điểm thuận lợi nhất để dập tắt là:',
  opts:['Khi dòng điện đạt cực đại','Khi điện áp đạt cực đại','Khi dòng điện đi qua trị số 0','Khi tiếp điểm vừa bắt đầu tách'], a:2,
  ex:'Khi i = 0, hồ quang không được cấp năng lượng, phản ion hóa mạnh nhất → nếu độ bền điện phục hồi đủ nhanh thì hồ quang tắt hẳn.' },

{ id:'x18', ch:'C1', src:'Mở rộng', lvl:2,
  q:'Loại tải nào dễ dập hồ quang xoay chiều hơn?',
  opts:['Tải thuần cảm','Tải thuần trở','Tải dung','Tải có động cơ lớn'], a:1,
  ex:'Với tải thuần trở, khi i = 0 thì u nguồn cũng bằng 0 → không có điện áp duy trì phóng điện. Với tải cảm, khi i = 0 thì u đang cực đại → dễ cháy lại.' },

{ id:'x19', ch:'C1', src:'Mở rộng', lvl:3,
  q:'Điện áp chọc thủng Uch.t của môi trường vùng hồ quang càng lớn thì:',
  opts:['Mức độ cách điện của điện môi càng cao','Hồ quang càng khó tắt','Dòng điện càng lớn','Nhiệt độ hồ quang càng cao'], a:0,
  ex:'Uch.t đặc trưng cho độ bền điện của khe hở sau khi dòng qua 0; Uch.t càng lớn thì khả năng chịu điện áp phục hồi càng tốt, hồ quang càng dễ tắt.' },

{ id:'x20', ch:'C1', src:'Mở rộng', lvl:3,
  q:'Điều kiện để hồ quang xoay chiều tắt hẳn sau khi dòng qua 0 là:',
  opts:['ub(t) &lt; ur(t)','ub(t) = ur(t)','ub(t) > ur(t) trong suốt quá trình phục hồi','ur(t) = 0'], a:2,
  ex:'Độ bền điện phục hồi ub(t) phải lớn hơn điện áp phục hồi ur(t) — cả về trị số lẫn tốc độ tăng — thì hồ quang không cháy lại.' },

{ id:'x21', ch:'C1', src:'Mở rộng', lvl:2,
  q:'Tác dụng của dàn dập hồ quang trong aptomat xoay chiều là:',
  opts:['Tăng tốc độ đóng tiếp điểm','Chia hồ quang thành nhiều đoạn ngắn nối tiếp','Giảm điện trở tiếp xúc','Ổn định dòng điện'], a:1,
  ex:'Các tấm kim loại song song chia hồ quang thành nhiều đoạn ngắn, mỗi đoạn có điện áp catốt–anốt riêng → tổng điện áp hồ quang tăng, hồ quang bị dập nhanh.' },

{ id:'x22', ch:'C1', src:'Mở rộng', lvl:2,
  q:'Biện pháp dập hồ quang nào chỉ dùng cho thiết bị cao áp?',
  opts:['Kéo dài hồ quang bằng cơ khí','Dùng buồng dập khe hở quanh co','Dập hồ quang trong chân không','Tiếp điểm kiểu bắc cầu'], a:2,
  ex:'Trong 4 phương án, chỉ dập trong chân không là biện pháp không dùng ở thiết bị hạ áp. Chân không phổ biến ở trung áp (1–36 kV) và đến ~145 kV; SF6, khí nén, dầu chủ yếu dùng cao áp. Kéo dài cơ khí, khe quanh co, bắc cầu là biện pháp hạ áp.' },

/* --- Tiếp xúc --- */
{ id:'x23', ch:'C2', src:'Mở rộng', lvl:1,
  q:'Tiếp xúc cố định thường được liên kết bằng:',
  opts:['Bulông, đinh rivê, hàn','Lò xo tiếp điểm','Con lăn','Cần gạt'], a:0,
  ex:'Tiếp xúc cố định là loại không tháo lắp trong vận hành, liên kết bằng bulông, rivê hoặc hàn (thanh cái, đầu cực máy biến áp).' },

{ id:'x24', ch:'C2', src:'Mở rộng', lvl:2,
  q:'Diện tích tiếp xúc thực so với diện tích tiếp xúc biểu kiến:',
  opts:['Lớn hơn','Bằng nhau','Nhỏ hơn rất nhiều','Không xác định'], a:2,
  ex:'Do bề mặt luôn nhấp nhô, dòng điện chỉ đi qua các đỉnh tiếp xúc → diện tích thực nhỏ hơn rất nhiều so với a.l, gây ra điện trở tiếp xúc.' },

{ id:'x25', ch:'C2', src:'Mở rộng', lvl:2,
  q:'Trong công thức Rtx = K/F^m, tiếp xúc kiểu điểm có m bằng:',
  opts:['0,5','0,7','1','2'], a:0,
  ex:'m = 0,5 với tiếp xúc điểm, 0,7 với tiếp xúc đường, 1 với tiếp xúc mặt. Vì Rtx = K.F^–m nên độ nhạy với lực ép tỉ lệ với m: m = 1 (tiếp xúc mặt) nhạy nhất, m = 0,5 (tiếp xúc điểm) kém nhạy nhất.' },

{ id:'x26', ch:'C2', src:'Mở rộng', lvl:2,
  q:'Khi lực ép tiếp điểm F tăng thì điện trở tiếp xúc:',
  opts:['Tăng theo F','Giảm theo F^m','Không đổi','Giảm rồi tăng'], a:1,
  ex:'Rtx = K/F^m: lực ép tăng làm tăng diện tích tiếp xúc thực và số điểm tiếp xúc → Rtx giảm.' },

{ id:'x27', ch:'C2', src:'Mở rộng', lvl:2,
  q:'Vật liệu nào cho điện trở tiếp xúc nhỏ và ổn định nhất?',
  opts:['Nhôm','Thép','Bạc','Vonfram'], a:2,
  ex:'Bạc có độ dẫn điện cao và hầu như không bị oxy hóa → Rtx nhỏ, ổn định; nhược điểm là chịu hồ quang kém nên dùng cho dòng nhỏ.' },

{ id:'x28', ch:'C2', src:'Mở rộng', lvl:2,
  q:'Nhược điểm chính của nhôm khi làm tiếp điểm là:',
  opts:['Dẫn điện kém','Rất dễ bị oxy hóa, hàn khó','Độ bền cơ quá cao','Không dẫn nhiệt'], a:1,
  ex:'Nhôm dẫn điện tốt, rẻ nhưng nhanh tạo lớp oxit có điện trở suất lớn và rất khó hàn → Rtx tăng theo thời gian.' },

{ id:'x29', ch:'C2', src:'Mở rộng', lvl:2,
  q:'Nguyên nhân chính gây hàn dính tiếp điểm là:',
  opts:['Dòng ngắn mạch lớn và lực ép không đủ','Điện áp nguồn thấp','Tần số nguồn cao','Tiếp điểm quá sạch'], a:0,
  ex:'Dòng ngắn mạch làm nóng chảy điểm tiếp xúc, kết hợp lực ép yếu (lò xo mỏi) thì hai tiếp điểm bị hàn vào nhau.' },

{ id:'x30', ch:'C2', src:'Mở rộng', lvl:2,
  q:'Hiện tượng ăn mòn điện hóa tại mối nối hai kim loại xảy ra khi:',
  opts:['Hai kim loại cùng điện thế tiếp xúc','Hai kim loại khác điện thế tiếp xúc và có ẩm','Nhiệt độ môi trường thấp','Dòng điện bằng 0'], a:1,
  ex:'Chênh lệch điện thế hóa + môi trường ẩm tạo pin ăn mòn; kim loại có điện thế âm hơn bị ăn mòn trước.' },

{ id:'x31', ch:'C2', src:'Mở rộng', lvl:2,
  q:'Biện pháp nào sau đây KHÔNG dùng để khắc phục ăn mòn mối nối cố định?',
  opts:['Bôi mỡ chống rỉ','Mạ thiếc, mạ bạc','Chọn vật liệu có điện thế hóa gần nhau','Tăng dòng điện tải'], a:3,
  ex:'Tăng dòng tải làm phát nóng, đẩy nhanh oxy hóa — càng hại. Các biện pháp đúng: mỡ chống rỉ, mạ bề mặt, chọn cặp kim loại tương thích.' },

{ id:'x32', ch:'C2', src:'Mở rộng', lvl:2,
  q:'Tiếp điểm kiểu ngón (ngón tiếp điện) thường dùng ở:',
  opts:['Cầu dao, dao cách ly, tủ hợp bộ','Rơ le nhiệt','Cầu chì hạ áp','Nút nhấn'], a:0,
  ex:'Tiếp điểm kiểu ngón tạo nhiều điểm tiếp xúc, lực ép đều, tự làm sạch khi thao tác → dùng cho dao cách ly, cầu dao, đầu cực tủ.' },

/* --- Phát nóng --- */
{ id:'x33', ch:'C3', src:'Mở rộng', lvl:1,
  q:'Độ chênh nhiệt cho phép của thiết bị điện ở vùng nhiệt đới là:',
  opts:['25°C','35°C','50°C','65°C'], a:2,
  ex:'Vùng ôn đới τ = 35°C; vùng nhiệt đới (Việt Nam) τ = 50°C. Đây là mốc dùng khi tính toán phát nóng.' },

{ id:'x34', ch:'C3', src:'Mở rộng', lvl:2,
  q:'Khi nhiệt độ cách điện tăng thêm 8°C so với nhiệt độ cho phép thì tuổi thọ:',
  opts:['Tăng 50%','Giảm 25%','Giảm 50%','Không đổi'], a:2,
  ex:'Quy tắc 8°C: cứ tăng 8°C thì tuổi thọ cách điện giảm khoảng một nửa. Đây là lý do phải khống chế nhiệt độ phát nóng.' },

{ id:'x35', ch:'C3', src:'Mở rộng', lvl:2,
  q:'Với đồng, khi nhiệt độ tăng từ 100°C lên 250°C thì độ bền cơ:',
  opts:['Tăng 40%','Giảm khoảng 40%','Không đổi','Giảm 5%'], a:1,
  ex:'Theo slide: độ bền cơ của đồng giảm khoảng 40% khi tăng từ 100°C lên 250°C → khi ngắn mạch dễ biến dạng, hư hỏng.' },

{ id:'x36', ch:'C3', src:'Mở rộng', lvl:2,
  q:'Hằng số thời gian phát nóng của vật thể đồng nhất là:',
  opts:['T = G.C/(K_T.S)','T = K_T.S/(G.C)','T = P/(K_T.S)','T = G.C.K_T.S'], a:0,
  ex:'T = G.C/(K_T.S) (giây) — đặc trưng cho tốc độ tăng nhiệt. Sau thời gian t = T, độ chênh nhiệt đạt 63,2% giá trị ổn định.' },

{ id:'x37', ch:'C3', src:'Mở rộng', lvl:3,
  q:'Ở chế độ làm việc dài hạn, khi t → ∞ thì độ chênh nhiệt τ:',
  opts:['Tiến về 0','Tiến về τôđ = P/(K_T.S)','Tăng vô hạn','Bằng τ ban đầu'], a:1,
  ex:'Nghiệm của phương trình cân bằng nhiệt: τ = τôđ(1 – e^(–t/T)). Khi t đủ lớn, τ đạt giá trị ổn định τôđ = P/(K_T.S).' },

{ id:'x38', ch:'C3', src:'Mở rộng', lvl:3,
  q:'Hệ số quá tải công suất cho phép ở chế độ ngắn hạn là:',
  opts:['Kp = 1/(1 – e^(–tlv/T))','Kp = 1 – e^(–tlv/T)','Kp = e^(–tlv/T)','Kp = T/tlv'], a:0,
  ex:'Kp = Pn/Pf = 1/(1 – e^(–tlv/T)). Thời gian làm việc càng ngắn so với T thì cho phép quá tải càng lớn.' },

{ id:'x39', ch:'C3', src:'Mở rộng', lvl:2,
  q:'Khi tính phát nóng khi ngắn mạch, người ta bỏ qua tỏa nhiệt ra môi trường vì:',
  opts:['Nhiệt lượng tỏa ra quá lớn','Thời gian ngắn mạch rất ngắn','Nhiệt độ không tăng','Điện trở bằng 0'], a:1,
  ex:'Ngắn mạch chỉ kéo dài vài phần giây nên gần như toàn bộ nhiệt dùng để đốt nóng vật dẫn; tỏa nhiệt ra môi trường không đáng kể.' },

{ id:'x40', ch:'C3', src:'Mở rộng', lvl:2,
  q:'Tổn hao trong phần tử sắt từ gồm:',
  opts:['Tổn hao đồng và tổn hao điện môi','Tổn hao từ trễ và tổn hao dòng điện xoáy','Tổn hao do ma sát','Tổn hao do bức xạ'], a:1,
  ex:'Khi sắt từ nằm trong từ trường biến thiên: tổn hao từ trễ (do quá trình từ hóa) và tổn hao dòng xoáy (dòng Foucault).' },

{ id:'x41', ch:'C3', src:'Mở rộng', lvl:3,
  q:'Tổn hao do dòng điện xoáy tỉ lệ với:',
  opts:['f và B','f² và B²','f và B²','1/f'], a:1,
  ex:'Px ≈ kx.f².B².Δ² → tăng rất nhanh theo tần số, nên ở tần số cao phải dùng lá thép mỏng, vật liệu có điện trở suất lớn.' },

{ id:'x42', ch:'C3', src:'Mở rộng', lvl:2,
  q:'Để giảm tổn hao dòng xoáy trong mạch từ người ta:',
  opts:['Dùng thép khối dày','Ghép từ các lá thép mỏng cán nguội pha silic','Tăng từ cảm B','Tăng tần số'], a:1,
  ex:'Lá thép mỏng làm tăng điện trở đường đi của dòng xoáy; pha silic làm tăng điện trở suất → giảm mạnh tổn hao.' },

/* --- Nam châm điện --- */
{ id:'x43', ch:'C4', src:'Mở rộng', lvl:2,
  q:'Từ dẫn của khe hở không khí phẳng (bỏ qua từ tản) là:',
  opts:['G = μ₀.S.δ','G = μ₀.S/δ','G = δ/(μ₀.S)','G = μ₀/(S.δ)'], a:1,
  ex:'G = μ₀.S/δ, tỉ lệ thuận tiết diện và nghịch chiều dài khe hở. Khi kể từ tản: G = σ.μ₀.S/δ.' },

{ id:'x44', ch:'C4', src:'Mở rộng', lvl:2,
  q:'Lực hút điện từ theo công thức Maxwell (khe hở bé, từ trường đều) là:',
  opts:['F = B.S/(2μ₀)','F = B².S/(2μ₀)','F = B².S.μ₀','F = 2.B².S/μ₀'], a:1,
  ex:'F = B².S/(2μ₀) [N]; dạng thực dụng F = 4B²S [kg] khi B tính bằng Tesla (Wb/m²) và S tính cm².' },

{ id:'x45', ch:'C4', src:'Mở rộng', lvl:3,
  q:'Theo phương pháp cân bằng năng lượng, khi dòng điện không đổi thì lực hút bằng:',
  opts:['F = I².dL/dδ','F = 0,5.I².dL/dδ','F = 0,5.Φ².dL/dδ','F = I.dL/dδ'], a:1,
  ex:'F = ∂W/∂δ = 0,5.I².(dL/dδ) khi I = const. Khi từ thông không đổi: F = –0,5.Φ².(dRμ/dδ) = 0,5.(Φ/G)².(dG/dδ) = 0,5.(IW)².(dG/dδ).' },

{ id:'x46', ch:'C4', src:'Mở rộng', lvl:2,
  q:'Nam châm điện xoay chiều gây rung nắp với tần số:',
  opts:['50 Hz','100 Hz','25 Hz','200 Hz'], a:1,
  ex:'Lực F = F₀ – F₀cos2ωt có tần số 2f. Với nguồn 50 Hz, nắp bị hút nhả 2 lần mỗi chu kỳ → rung 100 Hz.' },

{ id:'x47', ch:'C4', src:'Mở rộng', lvl:2,
  q:'Vòng chống rung của nam châm điện xoay chiều thường làm bằng:',
  opts:['Thép lá','Đồng','Cao su','Nhựa'], a:1,
  ex:'Vòng ngắn mạch bằng đồng có điện trở nhỏ, dòng cảm ứng lớn → tạo từ trường chống biến thiên đủ mạnh để làm chậm pha từ thông.' },

{ id:'x48', ch:'C4', src:'Mở rộng', lvl:3,
  q:'Vòng chống rung được đặt ở:',
  opts:['Toàn bộ tiết diện cực từ','Khoảng 1/2 đến 1/3 tiết diện cực từ','Trên cuộn dây','Trên thân mạch từ'], a:1,
  ex:'Vòng ôm 1/2–1/3 tiết diện mặt cực, chia từ thông thành hai phần lệch pha 50–80° (lý tưởng 90°) → tổng lực không bao giờ về 0.' },

{ id:'x49', ch:'C4', src:'Mở rộng', lvl:2,
  q:'Hiện tượng từ dư gây ra ở nam châm điện một chiều:',
  opts:['Nắp không nhả ra khi mất điện','Cuộn dây bị cháy','Dòng điện tăng vô hạn','Nắp rung 100 Hz'], a:0,
  ex:'Lõi thép bị từ hóa còn giữ từ dư → lực hút còn lại giữ nắp. Khắc phục bằng khe hở phi từ mỏng (chêm đồng, giấy) hoặc vật liệu có lực kháng từ thấp.' },

{ id:'x50', ch:'C4', src:'Mở rộng', lvl:2,
  q:'Đặc tính lực hút – khe hở của nam châm điện (bỏ qua từ trở sắt từ) có dạng:',
  opts:['F tỉ lệ thuận với δ','F tỉ lệ nghịch với δ','F tỉ lệ nghịch với δ²','F không đổi'], a:2,
  ex:'F ~ 1/δ² nên lực giảm rất nhanh khi nắp mở. Thực tế bão hòa mạch từ làm đặc tính bẹt hơn ở δ nhỏ.' },

{ id:'x51', ch:'C4', src:'Mở rộng', lvl:2,
  q:'Mạch từ của nam châm điện xoay chiều phải ghép từ lá thép mỏng vì:',
  opts:['Để giảm khối lượng','Để giảm tổn hao do dòng xoáy','Để tăng lực hút','Để dễ chế tạo'], a:1,
  ex:'Từ thông xoay chiều sinh dòng xoáy trong lõi; lá thép mỏng làm tăng điện trở đường dòng, giảm tổn hao và phát nóng.' },

{ id:'x52', ch:'C4', src:'Mở rộng', lvl:3,
  q:'Dòng xung kích khi đóng nam châm điện xoay chiều lớn gấp khoảng mấy lần dòng làm việc?',
  opts:['1,2 ÷ 1,5 lần','2 ÷ 3 lần','5 ÷ 10 lần','20 ÷ 30 lần'], a:2,
  ex:'Khi nắp mở, từ trở lớn → L nhỏ → X nhỏ → dòng tăng vọt 5–10 lần. Phải kiểm tra dây dẫn, cầu chì và aptomat theo dòng này.' },

{ id:'x53', ch:'C4', src:'Mở rộng', lvl:2,
  q:'Từ thông của nam châm điện xoay chiều (bỏ qua R và từ tản) được quyết định bởi:',
  opts:['Điện trở cuộn dây','Điện áp đặt vào và tần số','Khe hở không khí','Nhiệt độ cuộn dây'], a:1,
  ex:'U ≈ E = 4,44.f.W.Φm → Φm ≈ U/(4,44.f.W). Vì vậy từ thông gần như không đổi theo khe hở, còn dòng điện thì thay đổi mạnh.' },

{ id:'x54', ch:'C4', src:'Mở rộng', lvl:1,
  q:'Theo hình dạng mạch từ, nam châm điện được phân thành:',
  opts:['Hút chập, hút xoay, kiểu pít-tông','Một chiều, xoay chiều','Nối tiếp, song song','Điện từ, từ điện'], a:0,
  ex:'Theo hình dạng mạch từ: hút chập (thẳng), hút xoay (quanh một trục/cạnh) và kiểu pít-tông.' },

/* --- Rơ le --- */
{ id:'x55', ch:'C5', src:'Mở rộng', lvl:2,
  q:'Hệ số nhả của rơ le Knh = xnh/xtđ luôn:',
  opts:['Lớn hơn 1','Bằng 1','Nhỏ hơn 1','Bằng 0'], a:2,
  ex:'xnh &lt; xtđ nên Knh &lt; 1. Knh lớn (gần 1) → đặc tính hẹp, chọn lọc cao; Knh nhỏ → đặc tính rộng, phù hợp điều khiển.' },

{ id:'x56', ch:'C5', src:'Mở rộng', lvl:2,
  q:'Rơ le có hệ số nhả Knh lớn thích hợp cho:',
  opts:['Bảo vệ có tính chọn lọc cao trong hệ thống điện','Điều khiển tự động trong truyền động điện','Đo lường','Chống nhiễu'], a:0,
  ex:'Knh lớn → vùng trễ nhỏ, rơ le nhả ngay khi tín hiệu giảm nhẹ → chọn lọc tốt, dùng trong bảo vệ hệ thống điện.' },

{ id:'x57', ch:'C5', src:'Mở rộng', lvl:2,
  q:'Hệ số dự trữ của rơ le Kdt = xlv/xtđ phải:',
  opts:['Nhỏ hơn 1','Bằng 1','Lớn hơn 1','Bằng 0'], a:2,
  ex:'Kdt > 1 đảm bảo rơ le làm việc tin cậy, không tác động nhầm khi tín hiệu dao động quanh giá trị tác động.' },

{ id:'x58', ch:'C5', src:'Mở rộng', lvl:2,
  q:'Ba khối cơ bản của rơ le là:',
  opts:['Thu – trung gian – chấp hành','Nguồn – điều khiển – bảo vệ','Đo – so sánh – hiển thị','Cảm biến – khuếch đại – relay'], a:0,
  ex:'Cơ cấu tiếp thu (nhận tín hiệu), cơ cấu trung gian (biến đổi, khuếch đại) và cơ cấu chấp hành (phát tín hiệu ra).' },

{ id:'x59', ch:'C5', src:'Mở rộng', lvl:2,
  q:'Nhược điểm chính của rơ le điện từ là:',
  opts:['Công suất tác động lớn, độ nhạy thấp','Không có tiếp điểm','Không dùng được với dòng một chiều','Không cách ly được mạch'], a:0,
  ex:'Rơ le điện từ cần công suất tác động tương đối lớn nên độ nhạy thấp, hệ số điều khiển nhỏ; xu hướng dùng vật liệu sắt từ mới để cải thiện.' },

{ id:'x60', ch:'C5', src:'Mở rộng', lvl:1,
  q:'Rơ le trung gian được dùng chủ yếu để:',
  opts:['Bảo vệ quá tải động cơ','Khuếch đại và nhân số tiếp điểm, cách ly mạch','Tạo thời gian trễ','Đo dòng điện'], a:1,
  ex:'Rơ le trung gian có nhiều cặp tiếp điểm NO/NC, cuộn dây công suất nhỏ → dùng truyền/khuếch đại tín hiệu và cách ly mạch điều khiển.' },

{ id:'x61', ch:'C5', src:'Mở rộng', lvl:2,
  q:'Rơ le thời gian kiểu điện từ tạo trễ nhờ:',
  opts:['Ống ngắn mạch bằng đồng trên trụ mạch từ','Tụ điện và điện trở','Bánh răng và con lắc','Áp suất khí nén'], a:0,
  ex:'Ống ngắn mạch tạo dòng cảm ứng chống lại sự biến thiên từ thông → từ thông tắt chậm → nắp nhả chậm.' },

{ id:'x62', ch:'C5', src:'Mở rộng', lvl:2,
  q:'Ưu điểm nổi bật của rơ le số so với rơ le điện cơ là:',
  opts:['Giá thành thấp hơn','Độ chính xác cao, nhiều chức năng, kết nối được máy tính','Không cần nguồn nuôi','Không cần bảo trì'], a:1,
  ex:'Rơ le số có độ nhạy và độ chính xác cao, thời gian tác động nhanh, kích thước nhỏ, lưu được sự cố và kết nối SCADA; nhược điểm là giá cao và yêu cầu trình độ vận hành.' },

{ id:'x63', ch:'C5', src:'Mở rộng', lvl:2,
  q:'Rơ le nhiệt tác động dựa trên:',
  opts:['Lực điện từ','Sự giãn nở nhiệt của phiến lưỡng kim','Hiệu ứng Hall','Áp suất khí'], a:1,
  ex:'Dòng quá tải đốt nóng phiến lưỡng kim → cong về phía kim loại có hệ số giãn nở nhỏ hơn → nhả tiếp điểm NC sau một thời gian trễ.' },

{ id:'x64', ch:'C5', src:'Mở rộng', lvl:3,
  q:'Đường đặc tính bảo vệ của rơ le cảm ứng dòng điện cực đại gồm:',
  opts:['Một vùng tác động tức thời','Hai vùng: phụ thuộc thời gian (quá tải) và không phụ thuộc thời gian (ngắn mạch)','Ba vùng độc lập','Không có vùng nào'], a:1,
  ex:'Vùng I: thời gian tác động phụ thuộc dòng (bảo vệ quá tải). Vùng II: tác động tức thời (bảo vệ ngắn mạch).' },

{ id:'x65', ch:'C5', src:'Mở rộng', lvl:2,
  q:'Bộ phận thu của rơ le từ điện hoạt động dựa trên:',
  opts:['Lực từ của nam châm vĩnh cửu lên dòng điện trong cuộn dây','Lực hút của nam châm điện lên nắp sắt từ','Tương tác giữa hai cuộn dây có dòng điện','Sự giãn nở nhiệt'], a:0,
  ex:'Cuộn dây đặt trong từ trường nam châm vĩnh cửu; dòng điện qua cuộn chịu lực → quay. Mô men tỉ lệ dòng điện, dùng cho ampemét, rơ le dòng một chiều.' },

{ id:'x66', ch:'C5', src:'Mở rộng', lvl:2,
  q:'Rơ le điện động có bộ phận thu gồm:',
  opts:['Một cuộn dây và một nam châm vĩnh cửu','Hai cuộn dây có dòng điện, tương tác với nhau','Một phiến lưỡng kim','Một đĩa nhôm và nam châm'], a:1,
  ex:'Tương tác giữa từ trường của cuộn này với dòng điện trong cuộn kia tạo mô men quay — nguyên lý của rơ le công suất và wattmet.' },

/* --- Cảm biến --- */
{ id:'x67', ch:'C6', src:'Mở rộng', lvl:1,
  q:'Cảm biến là thiết bị:',
  opts:['Biến đổi đại lượng không điện thành đại lượng điện đo được','Biến đổi điện năng thành cơ năng','Khuếch đại tín hiệu điện','Bảo vệ mạch điện'], a:0,
  ex:'Cảm biến cảm nhận đại lượng vật lý cần đo (nhiệt độ, áp suất, ánh sáng…) và biến đổi thành tín hiệu điện (áp, dòng, trở kháng) để đo và xử lý.' },

{ id:'x68', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Đường cong chuẩn của cảm biến biểu diễn:',
  opts:['Quan hệ giữa tín hiệu ra s và đại lượng đo m','Quan hệ giữa thời gian và nhiệt độ','Sai số theo thời gian','Điện áp theo dòng điện'], a:0,
  ex:'s = F(m) — quan hệ vào–ra của cảm biến, biểu diễn bằng biểu thức đại số hoặc đồ thị; là cơ sở để xác định giá trị đo từ tín hiệu ra.' },

{ id:'x69', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Độ nhạy tĩnh của cảm biến được xác định bởi:',
  opts:['S = Δs/Δm','S = Δm/Δs','S = s.m','S = m/s'], a:0,
  ex:'S = Δs/Δm (tỉ số biến thiên đầu ra trên biến thiên đầu vào). Với cảm biến tuyến tính, S = const; phi tuyến thì S phụ thuộc điểm làm việc.' },

{ id:'x70', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Cảm biến tuyến tính có độ nhạy:',
  opts:['Phụ thuộc điểm làm việc','Không đổi trên toàn dải đo','Bằng 0','Tăng theo bình phương đại lượng đo'], a:1,
  ex:'Đặc trưng tĩnh là đường thẳng → đạo hàm không đổi → độ nhạy không phụ thuộc điểm làm việc.' },

{ id:'x71', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Sai số tuyệt đối của phép đo là:',
  opts:['δ = m – A','δ = A – m','δ = (m – A)/A','δ = m/A'], a:0,
  ex:'δ = m – A (giá trị đo trừ giá trị thực). Sai số tương đối ε = (m – A)/A.100%.' },

{ id:'x72', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Cấp chính xác của cảm biến được xác định theo:',
  opts:['Sai số quy dẫn cực đại','Sai số tuyệt đối','Độ nhạy','Thời gian hồi đáp'], a:0,
  ex:'Cấp chính xác = sai số quy dẫn cực đại, tính theo % của dải đo. Thường gặp: 0,5; 1,0; 1,5.' },

{ id:'x73', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Sai số hệ thống là sai số:',
  opts:['Có giá trị và quy luật biết trước','Xuất hiện ngẫu nhiên','Không thể hiệu chỉnh','Luôn bằng 0'], a:0,
  ex:'Sai số hệ thống do chuẩn không đúng, đặc tính cảm biến, điều kiện sử dụng… → có thể hiệu chỉnh được. Sai số ngẫu nhiên thì dùng thống kê để đánh giá.' },

{ id:'x74', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Cảm biến tích cực được chế tạo dựa trên:',
  opts:['Các hiệu ứng vật lý (nhiệt điện, áp điện, Hall…)','Sự thay đổi trở kháng','Sự thay đổi điện dung','Sự thay đổi điện cảm'], a:0,
  ex:'Cảm biến tích cực tự sinh ra tín hiệu điện từ hiệu ứng vật lý; cảm biến thụ động thay đổi trở kháng (R, L, C) và cần nguồn nuôi để đo.' },

{ id:'x75', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Cảm biến thụ động hoạt động dựa trên:',
  opts:['Hiệu ứng nhiệt điện','Sự thay đổi trở kháng của phần tử nhạy','Hiệu ứng áp điện','Hiệu ứng Hall'], a:1,
  ex:'Cảm biến thụ động là một trở kháng (R, L, C) thay đổi theo đại lượng đo; cần mạch đo cấp nguồn để chuyển thành tín hiệu.' },

{ id:'x76', ch:'C6', src:'Mở rộng', lvl:1,
  q:'Pt100 ở 0°C có điện trở:',
  opts:['10 Ω','100 Ω','1000 Ω','0 Ω'], a:1,
  ex:'Pt100 là nhiệt điện trở bạch kim, 100 Ω tại 0°C, hệ số nhiệt dương ≈ 0,00385/°C; ở 100°C khoảng 138,5 Ω.' },

{ id:'x77', ch:'C6', src:'Mở rộng', lvl:1,
  q:'Quang trở (LDR) có điện trở:',
  opts:['Tăng khi ánh sáng tăng','Giảm khi ánh sáng tăng','Không đổi','Bằng 0 khi tối'], a:1,
  ex:'Ánh sáng sinh cặp điện tử–lỗ trống làm tăng độ dẫn → điện trở giảm. LDR rẻ nhưng chậm và phi tuyến.' },

{ id:'x78', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Điện trở biến dạng (strain gauge) thường được dùng trong mạch đo:',
  opts:['Cầu Wheatstone','Mạch dao động LC','Mạch chỉnh lưu','Mạch khuếch đại thuật toán đơn'], a:0,
  ex:'Biến thiên điện trở rất nhỏ (vài phần nghìn) nên phải dùng cầu Wheatstone để chuyển thành điện áp vi sai và khuếch đại.' },

{ id:'x79', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Cảm biến điện dung đo mức chất lỏng dựa trên sự thay đổi:',
  opts:['Diện tích bản cực','Hằng số điện môi εr','Khoảng cách d','Điện áp nguồn'], a:1,
  ex:'Chất lỏng có εr lớn hơn không khí rất nhiều (nước ≈ 80) → mức dâng lên làm điện dung tăng, từ đó suy ra mức.' },

{ id:'x80', ch:'C6', src:'Mở rộng', lvl:2,
  q:'LVDT (biến áp vi sai tuyến tính) có cấu tạo gồm:',
  opts:['Một cuộn sơ cấp và hai cuộn thứ cấp đối xứng','Hai bản cực phẳng','Một phiến lưỡng kim','Một photodiode'], a:0,
  ex:'Lõi sắt di chuyển làm thay đổi hỗ cảm với hai cuộn thứ cấp; hiệu điện áp hai cuộn tỉ lệ độ dịch chuyển và đảo pha theo chiều dịch.' },

{ id:'x81', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Cảm biến quang kiểu thu – phát đối diện có đặc điểm:',
  opts:['Khoảng cách phát hiện lớn nhất, độ tin cậy cao','Chỉ phát hiện vật kim loại','Lắp cùng một phía','Không cần bộ thu'], a:0,
  ex:'Bộ phát và bộ thu đặt hai phía; vật cản chùm tia sẽ làm mất tín hiệu → khoảng cách lớn (vài chục m), ít phụ thuộc màu/bề mặt vật.' },

{ id:'x82', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Cảm biến tiệm cận điện cảm chỉ phát hiện được:',
  opts:['Mọi vật liệu','Vật liệu kim loại (sắt từ và dẫn điện)','Chỉ vật liệu phi kim','Chỉ chất lỏng'], a:1,
  ex:'Cảm biến điện cảm tạo từ trường biến thiên; vật dẫn điện/kim loại gần đó sinh dòng xoáy làm thay đổi biên độ dao động → phát hiện được. Vật phi kim không gây đủ thay đổi.' },

{ id:'x83', ch:'C6', src:'Mở rộng', lvl:2,
  q:'Thời gian hồi đáp của cảm biến là:',
  opts:['Thời gian cần để đầu ra đạt giá trị với độ chính xác định trước sau khi đầu vào biến thiên','Thời gian cảm biến bị hỏng','Chu kỳ lấy mẫu của PLC','Thời gian bảo trì'], a:0,
  ex:'Đặc trưng cho độ nhanh; thường đo từ 10% đến 90% giá trị xác lập (thời gian lên). Cảm biến quang rất nhanh, cảm biến nhiệt chậm.' },

/* --- Phân phối --- */
{ id:'x84', ch:'C7', src:'Mở rộng', lvl:1,
  q:'Cầu dao thường được dùng để đóng cắt:',
  opts:['Dòng ngắn mạch','Dòng tải lớn thường xuyên','Mạch không tải hoặc tải nhỏ, tần suất ít','Mạch cao áp'], a:2,
  ex:'Cầu dao đóng cắt bằng tay, không có buồng dập hồ quang mạnh → chỉ dùng cho mạch không tải/tải nhỏ, tần suất thao tác thấp.' },

{ id:'x85', ch:'C7', src:'Mở rộng', lvl:2,
  q:'Tác dụng của lưỡi dao phụ trong cầu dao là:',
  opts:['Tăng dòng định mức','Kéo dài và dập hồ quang nhanh','Giảm điện trở tiếp xúc','Chống rung'], a:1,
  ex:'Khi mở, lưỡi dao chính ra trước, lưỡi phụ còn kẹp; lò xo căng rồi bật lưỡi phụ ra rất nhanh → hồ quang bị kéo dài và dập nhanh.' },

{ id:'x86', ch:'C7', src:'Mở rộng', lvl:1,
  q:'Cầu chì chủ yếu bảo vệ mạch điện khỏi:',
  opts:['Quá điện áp','Ngắn mạch','Mất pha','Đảo pha'], a:1,
  ex:'Cầu chì tác động khi dòng vượt ngưỡng (ngắn mạch, quá tải lớn) làm dây chảy nóng chảy, cắt mạch. Không bảo vệ được quá áp hay mất pha.' },

{ id:'x87', ch:'C7', src:'Mở rộng', lvl:2,
  q:'Với dây chảy bằng chì, thiếc, hệ số dự trữ K0 thường là:',
  opts:['1,1 ÷ 1,6','1,25 ÷ 1,45','1,6 ÷ 2','2 ÷ 3'], a:1,
  ex:'K0 = 1,25–1,45 (chì, thiếc); 1,1–1,6 (bạc); 1,6–2 (đồng). Dòng tới hạn Ith = K0.Iđm.' },

{ id:'x88', ch:'C7', src:'Mở rộng', lvl:2,
  q:'Đặc tính Ampe–giây của cầu chì phải:',
  opts:['Cao hơn đặc tính của đối tượng được bảo vệ','Thấp hơn đặc tính I–s của đối tượng được bảo vệ','Trùng với đặc tính tải','Không phụ thuộc dòng điện'], a:1,
  ex:'Cầu chì phải chảy trước khi đối tượng bị hư hỏng → đặc tính I–t của cầu chì nằm dưới đặc tính chịu đựng của dây dẫn/động cơ.' },

{ id:'x89', ch:'C7', src:'Mở rộng', lvl:3,
  q:'Cơ cấu "tự do trượt khớp" (trip-free) trong aptomat có tác dụng:',
  opts:['Cho phép aptomat tự cắt ngay cả khi tay gạt đang giữ ở vị trí ON','Giữ tiếp điểm đóng lâu hơn','Tăng dòng định mức','Giảm hồ quang'], a:0,
  ex:'Khi có sự cố, móc bảo vệ nhả và cơ cấu mở tiếp điểm dù tay gạt vẫn ở ON → an toàn, tránh việc người vận hành giữ cho mạch tiếp tục cấp điện.' },

{ id:'x90', ch:'C7', src:'Mở rộng', lvl:2,
  q:'Aptomat dòng điện cực tiểu tác động khi:',
  opts:['Dòng tăng quá lớn','Dòng giảm sâu hoặc mất điện','Điện áp tăng cao','Công suất đảo chiều'], a:1,
  ex:'Cuộn dây phải duy trì lực hút giữ móc; khi dòng giảm sâu, lực từ không đủ giữ → lò xo mở tiếp điểm. Dùng bảo vệ động cơ khỏi mất tải/mất điện.' },

{ id:'x91', ch:'C7', src:'Mở rộng', lvl:2,
  q:'Aptomat bảo vệ công suất ngược tác động khi:',
  opts:['P = 0','cosφ = 1','Công suất P mang dấu âm (dòng đảo pha so với áp)','Điện áp vượt định mức'], a:2,
  ex:'Khi máy phát chuyển sang chế độ động cơ (mất nguồn sơ cấp), dòng đảo pha 180° so với áp → P âm → aptomat cắt để bảo vệ máy phát.' },

{ id:'x92', ch:'C7', src:'Mở rộng', lvl:2,
  q:'Dòng điện định mức của móc bảo vệ aptomat phải:',
  opts:['Nhỏ hơn dòng tính toán','Lớn hơn hoặc bằng dòng tính toán của mạch','Bằng dòng ngắn mạch','Bằng 0'], a:1,
  ex:'Iaptomat ≥ Itt. Tùy đặc tính tải có thể chọn 125% hoặc 150% Itt để không cắt nhầm khi có dòng khởi động.' },

{ id:'x93', ch:'C7', src:'Mở rộng', lvl:2,
  q:'Buồng dập hồ quang kiểu dàn dập thường dùng cho:',
  opts:['Aptomat xoay chiều','Aptomat một chiều','Cầu chì','Rơ le nhiệt'], a:0,
  ex:'Aptomat xoay chiều dùng dàn dập (nhiều tấm kim loại); aptomat một chiều thường kết hợp thêm cuộn thổi từ vì hồ quang DC khó dập.' },

{ id:'x94', ch:'C7', src:'Mở rộng', lvl:2,
  q:'Khi dây chảy cầu chì bị đứt, nguyên nhân nào KHÔNG hợp lý?',
  opts:['Ngắn mạch phía sau','Quá tải lớn kéo dài','Chọn dây chảy quá nhỏ so với tải','Điện áp nguồn thấp hơn định mức'], a:3,
  ex:'Điện áp thấp không làm đứt dây chảy. Các nguyên nhân thực tế: ngắn mạch, quá tải, chọn dây chảy sai, tiếp xúc kém gây phát nóng.' },

{ id:'x95', ch:'C7', src:'Mở rộng', lvl:2,
  q:'Dây chảy của cầu chì hạ áp thường được chế tạo có một số đoạn hẹp nhằm:',
  opts:['Tăng độ bền cơ','Giảm thể tích kim loại, nóng chảy nhanh, dập hồ quang nhanh','Tăng dòng định mức','Chống oxy hóa'], a:1,
  ex:'Đoạn hẹp làm mật độ dòng cao hơn → chảy nhanh tại đó; ít hơi kim loại hơn nên hồ quang dễ dập, thời gian cắt vài phần nghìn giây.' },

/* --- Điều khiển --- */
{ id:'x96', ch:'C8', src:'Mở rộng', lvl:1,
  q:'Nút nhấn tự phục hồi có đặc điểm:',
  opts:['Giữ nguyên trạng thái khi bỏ tay','Trở về trạng thái ban đầu khi bỏ lực tác động','Không có lò xo','Chỉ có tiếp điểm thường đóng'], a:1,
  ex:'Nút nhấn tự phục hồi (push button) trở về trạng thái ban đầu nhờ lò xo; khác công tắc chuyển mạch giữ nguyên trạng thái.' },

{ id:'x97', ch:'C8', src:'Mở rộng', lvl:2,
  q:'Nút dừng khẩn cấp (Emergency Stop) có đặc điểm:',
  opts:['Tự phục hồi ngay khi nhả tay','Có cơ cấu chốt giữ, phải xoay/kéo để reset','Không có tiếp điểm','Chỉ dùng cho mạch một chiều'], a:1,
  ex:'E-stop dạng nấm, nhấn vào thì chốt giữ ở trạng thái ngắt; muốn đóng lại phải xoay hoặc kéo nút để nhả chốt — tránh vô tình khởi động lại.' },

{ id:'x98', ch:'C8', src:'Mở rộng', lvl:2,
  q:'Contactor có thể điều khiển mạch điện từ xa với phụ tải:',
  opts:['Điện áp đến 500 V, dòng đến 600 A','Điện áp đến 35 kV','Dòng đến 10 A','Chỉ mạch một chiều'], a:0,
  ex:'Theo slide: contactor điều khiển từ xa phụ tải điện áp đến 500 V và dòng đến 600 A; vị trí điều khiển cách xa tiếp điểm đóng cắt.' },

{ id:'x99', ch:'C8', src:'Mở rộng', lvl:2,
  q:'Tiếp điểm chính của contactor ở trạng thái bình thường (chưa cấp điện) là:',
  opts:['Thường đóng','Thường mở','Không xác định','Đóng một nửa'], a:1,
  ex:'Tiếp điểm chính là thường mở: khi cấp điện vào cuộn dây, mạch từ hút → tiếp điểm chính đóng lại cấp điện cho động cơ.' },

{ id:'x100', ch:'C8', src:'Mở rộng', lvl:2,
  q:'Tiếp điểm phụ của contactor thường có khả năng chịu dòng:',
  opts:['Nhỏ hơn 5 A','50 A','600 A','Bằng tiếp điểm chính'], a:0,
  ex:'Tiếp điểm phụ chỉ dùng cho mạch điều khiển (tự duy trì, liên động, đèn báo) nên dòng nhỏ, thường ≤ 5 A.' },

{ id:'x101', ch:'C8', src:'Mở rộng', lvl:2,
  q:'Trong mạch khởi động từ đơn, tiếp điểm K(3-5) mắc song song nút M có tác dụng:',
  opts:['Bảo vệ quá tải','Tự duy trì cho cuộn K','Đảo chiều động cơ','Giảm dòng khởi động'], a:1,
  ex:'Sau khi nhấn M và nhả tay, tiếp điểm phụ K(3-5) đã đóng giữ mạch cuộn K → contactor duy trì trạng thái làm việc.' },

{ id:'x102', ch:'C8', src:'Mở rộng', lvl:2,
  q:'Khởi động từ kép dùng để:',
  opts:['Khởi động sao/tam giác','Đảo chiều quay động cơ','Giảm điện áp khởi động','Bảo vệ quá áp'], a:1,
  ex:'Hai contactor (KT, KN) đảo thứ tự hai pha ở mạch động lực → đảo chiều quay; hai tiếp điểm NC khóa chéo để không đóng đồng thời.' },

{ id:'x103', ch:'C8', src:'Mở rộng', lvl:2,
  q:'Bộ khống chế kiểu hình trống thường dùng để:',
  opts:['Điều khiển động cơ cầu trục, thang máy','Bảo vệ quá tải','Đo tốc độ','Chống sét'], a:0,
  ex:'Bộ khống chế (controller) kiểu trống/cam có nhiều vị trí, đóng cắt nhiều mạch theo chương trình → điều khiển động cơ cầu trục, thang máy, máy công cụ.' },

/* --- Dự phòng --- */
{ id:'x104', ch:'C9', src:'Mở rộng', lvl:2,
  q:'UPS offline (standby) có thời gian chuyển mạch khoảng:',
  opts:['0 ms','2 ÷ 4 ms','4 ÷ 10 ms','1 ÷ 2 s'], a:2,
  ex:'Offline: tải nối trực tiếp lưới, khi mất điện mới chuyển sang ắc quy → trễ 4–10 ms. Line-interactive 2–4 ms, online 0 ms.' },

{ id:'x105', ch:'C9', src:'Mở rộng', lvl:2,
  q:'UPS online hoạt động theo nguyên lý:',
  opts:['Chỉnh lưu → ắc quy → biến tần (double conversion)','Chuyển mạch cơ học','Máy biến áp tự ngẫu','AVR'], a:0,
  ex:'Nguồn xoay chiều được chỉnh lưu thành một chiều, nạp ắc quy, rồi biến tần lại thành xoay chiều nuôi tải → tải luôn được cấp từ bộ biến tần, không có thời gian gián đoạn.' },

{ id:'x106', ch:'C9', src:'Mở rộng', lvl:2,
  q:'UPS line-interactive khác UPS offline ở điểm chính là:',
  opts:['Có mạch ổn áp tự động AVR','Không dùng ắc quy','Không có biến tần','Thời gian chuyển mạch chậm hơn'], a:0,
  ex:'Line-interactive thêm AVR để ổn định điện áp khi lưới dao động, thời gian chuyển mạch 2–4 ms; vẫn có thời gian trễ nhỏ.' },

{ id:'x107', ch:'C9', src:'Mở rộng', lvl:2,
  q:'Thiết bị tự động chuyển nguồn ATS có chức năng:',
  opts:['Chuyển tải sang nguồn dự phòng khi nguồn chính sự cố và chuyển lại khi phục hồi','Ổn định tần số','Lọc sóng hài','Chống sét lan truyền'], a:0,
  ex:'ATS (Automatic Transfer Switch) tự động chuyển tải giữa hai nguồn, có liên động không cho đóng đồng thời, và tự chuyển về nguồn chính khi có điện lại.' },

{ id:'x108', ch:'C9', src:'Mở rộng', lvl:2,
  q:'Nhược điểm của UPS online so với các loại khác là:',
  opts:['Không ổn định điện áp','Chi phí cao, hiệu suất thấp hơn','Có thời gian gián đoạn','Không lọc được nhiễu'], a:1,
  ex:'UPS online bảo vệ tốt nhất nhưng tổn hao qua hai lần biến đổi → hiệu suất thấp hơn và giá thành cao hơn.' },

{ id:'x109', ch:'C9', src:'Mở rộng', lvl:2,
  q:'Trường hợp nào sau đây KHÔNG cần đến thiết bị cấp nguồn dự phòng?',
  opts:['Mất điện lưới','Mất một pha','Điện áp nguồn thấp quá mức','Phụ tải giảm dưới định mức'], a:3,
  ex:'Nguồn dự phòng dùng khi mất điện, mất pha, mất trung tính, đảo pha, điện áp quá cao/thấp. Phụ tải giảm là trạng thái bình thường.' },

/* --- Cao áp --- */
{ id:'x110', ch:'C10', src:'Mở rộng', lvl:1,
  q:'Máy cắt điện cao áp là thiết bị đóng cắt mạch điện có điện áp:',
  opts:['Từ 220 V trở lên','Từ 1000 V trở lên','Từ 35 kV trở lên','Từ 110 kV trở lên'], a:1,
  note:'Theo IEC, cao áp là > 1 kV; theo thang 4 cấp của môn học thì cao áp từ 36 kV. Câu này lấy định nghĩa của slide chương 10.',
  ex:'Theo slide: máy cắt cao áp đóng cắt mạch từ 1000 V trở lên ở mọi chế độ vận hành, nặng nề nhất là cắt dòng ngắn mạch. (Thang phân loại 4 cấp ở chương 1 lại xếp 36–400 kV là cao áp — hai cách dùng khác nhau, cần đọc đúng ngữ cảnh câu hỏi.)' },

{ id:'x111', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Công suất cắt định mức của máy cắt ba pha được tính:',
  opts:['Scđm = Uđm.Icđm','Scđm = √3.Uđm.Icđm','Scđm = 3.Uđm/Icđm','Scđm = Uđm/Icđm'], a:1,
  ex:'Scđm = √3.Uđm.Icđm (Uđm là điện áp dây định mức của lưới, Icđm là dòng cắt định mức).' },

{ id:'x112', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Dòng điện ổn định điện động của máy cắt còn được gọi là:',
  opts:['Dòng định mức','Dòng xung kích','Dòng cắt định mức','Dòng rò'], a:1,
  ex:'Là trị số lớn nhất của dòng điện mà lực điện động do nó sinh ra không làm hỏng thiết bị — còn gọi là dòng xung kích.' },

{ id:'x113', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Máy cắt ít dầu dùng dầu chủ yếu để:',
  opts:['Cách điện','Dập hồ quang','Làm mát vỏ','Bôi trơn'], a:1,
  ex:'Máy cắt ít dầu: cách điện bằng vật liệu rắn, dầu chỉ dùng dập hồ quang → lượng dầu ít, gọn nhẹ hơn nhiều dầu.' },

{ id:'x114', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Máy cắt không khí nén dùng khí nén có áp suất khoảng:',
  opts:['2 ÷ 4 at','20 ÷ 40 at','0,5 ÷ 1 at','100 ÷ 200 at'], a:1,
  ex:'Không khí khô sạch nén 20–40 at vừa để thổi dập hồ quang vừa để thao tác máy cắt.' },

{ id:'x115', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Ưu điểm chính của máy cắt chân không là:',
  opts:['Giá rẻ nhất','Độ bền điện phục hồi nhanh, gọn, ít mài mòn','Công suất cắt lớn nhất','Dùng được ở 500 kV'], a:1,
  ex:'Chân không có độ bền điện phục hồi cực nhanh, tiếp điểm ít mòn, kích thước gọn — phổ biến ở trung áp đến 36 kV.' },

{ id:'x116', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Dao cách ly KHÔNG được phép:',
  opts:['Đóng cắt dòng điện tải','Tạo khoảng cách an toàn','Đảo nối mạch','Kết hợp với dao nối đất'], a:0,
  ex:'Dao cách ly không có buồng dập hồ quang → chỉ đóng cắt không tải. Muốn cắt tải phải dùng máy cắt trước.' },

{ id:'x117', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Trình tự thao tác đúng khi đưa thiết bị ra sửa chữa là:',
  opts:['Mở DCL → cắt máy cắt → đóng dao nối đất','Cắt máy cắt → mở DCL → đóng dao nối đất','Đóng dao nối đất → cắt máy cắt → mở DCL','Cắt máy cắt → đóng dao nối đất → mở DCL'], a:1,
  ex:'Phải cắt dòng bằng máy cắt trước, sau đó mở DCL để tạo khoảng cách, cuối cùng đóng dao nối đất để triệt điện tích và đảm bảo an toàn.' },

{ id:'x118', ch:'C10', src:'Mở rộng', lvl:3,
  q:'Hệ số hấp thụ Kht của cách điện được tính bằng:',
  opts:['R15/R60','R60/R15','R60 – R15','R60.R15'], a:1,
  ex:'Kht = R60/R15 (điện trở cách điện ở 60 s chia ở 15 s). Cách điện khô tốt: 1,3–2; Kht nhỏ (&lt; 1,3) chứng tỏ cách điện bị ẩm.' },

{ id:'x119', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Ở áp suất 2 at, độ bền điện của SF6 tương đương:',
  opts:['Không khí','Dầu biến áp','Chân không','Sứ'], a:1,
  ex:'Theo slide: SF6 ở 2 at có độ bền điện tương đương dầu máy biến áp; ở áp suất thường gấp 2,5 lần không khí.' },

{ id:'x120', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Máy cắt tự sinh khí dập hồ quang bằng:',
  opts:['Khí nén từ trạm khí','Hỗn hợp khí do vật liệu rắn của buồng dập sinh ra dưới tác dụng nhiệt','Dầu biến áp','Chân không'], a:1,
  ex:'Nhiệt độ hồ quang phân hủy vật liệu rắn (chất tự sinh khí) tạo khí thổi dập hồ quang; kết cấu đơn giản, dùng ở trung áp.' },

{ id:'x121', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Thời gian cắt của máy cắt được tính từ:',
  opts:['Lúc đóng aptomat đến khi động cơ chạy','Khi có tín hiệu cắt đến khi hồ quang bị dập tắt hoàn toàn','Khi cắt đến khi mở DCL','Khi có sự cố đến khi rơ le tác động'], a:1,
  ex:'Thời gian cắt gồm thời gian cơ cấu cắt tác động + thời gian cháy hồ quang. Thời gian đóng là từ tín hiệu đóng đến khi tiếp điểm đóng hoàn toàn.' },

{ id:'x122', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Thiết bị nào tạo khoảng cách cách điện nhìn thấy được trong trạm biến áp?',
  opts:['Máy cắt','Dao cách ly','Cầu chì','Chống sét van'], a:1,
  ex:'DCL tạo khe hở không khí nhìn thấy rõ giữa nguồn và thiết bị, đảm bảo an toàn khi nhân viên làm việc.' },

{ id:'x123', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Trong tủ hợp bộ GIS, môi trường cách điện và dập hồ quang là:',
  opts:['Không khí','Dầu','SF6','Chân không'], a:2,
  ex:'GIS (Gas Insulated Switchgear) đặt toàn bộ thanh cái, máy cắt, DCL, BI, BU trong vỏ kín chứa SF6 → kích thước rất gọn.' },

{ id:'x124', ch:'C10', src:'Mở rộng', lvl:2,
  q:'Nhược điểm của máy cắt dầu nhiều dầu là:',
  opts:['Không cắt được dòng lớn','Cồng kềnh, nguy cơ cháy nổ, bảo trì dầu','Không dùng được ở 10 kV','Không có buồng dập'], a:1,
  ex:'Thùng dầu lớn, nặng, nguy cơ cháy khi sự cố, dầu phải lọc/thay định kỳ → đang bị thay thế bởi chân không/SF6.' },

{ id:'x125', ch:'C10', src:'Mở rộng', lvl:3,
  q:'Cuộn cắt C1 của máy cắt (theo sơ đồ nguyên lý thao tác) được cấp nguồn từ:',
  opts:['Ắc quy thao tác','Máy biến dòng BI','Máy biến áp tự dùng','Lưới chiếu sáng'], a:1,
  ex:'C1 cấp từ BI dùng để cắt nhanh khi ngắn mạch (không phụ thuộc nguồn thao tác); C2 dùng cho vận hành và cắt qua rơ le bảo vệ.' }

]);
