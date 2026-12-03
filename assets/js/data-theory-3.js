/* ============================================================
   BỘ ĐÁP ÁN LÝ THUYẾT – PHẦN 3/3 (Câu 28 – 36)
   Thiết bị cao áp – Aptomat – Thiết bị điều khiển
   ============================================================ */
window.THEORY = (window.THEORY || []).concat([

{
  id: 28, ch: 'C10', weight: 3,
  title: 'Đặc điểm máy cắt dầu',
  q: 'Nêu các đặc điểm của máy cắt dầu?',
  tags: ['máy cắt dầu', 'nhiều dầu', 'ít dầu'],
  html: `
  <h4>1. Nguyên lý chung</h4>
  <p>Máy cắt dầu dùng <b>dầu biến áp</b> vừa làm <b>cách điện</b> vừa làm <b>môi trường dập hồ quang</b>. Khi hồ quang cháy trong dầu, dầu bị phân hủy tạo ra khí (H₂, C₂H₂, CH₄…) và hơi dầu; bọt khí bao quanh hồ quang làm nguội, đồng thời áp suất cục bộ tăng mạnh thổi tắt hồ quang. Hiệu quả dập tăng khi kết hợp <b>buồng dập</b> (thổi ngang hoặc thổi dọc) và phân đoạn hồ quang.</p>

  <h4>2. Phân loại</h4>
  <table class="tb">
    <tr><th>Loại</th><th>Đặc điểm</th><th>Phạm vi</th></tr>
    <tr>
      <td><b>Máy cắt nhiều dầu</b></td>
      <td>Toàn bộ tiếp điểm và mạch dẫn ngập trong thùng dầu; dầu làm cả cách điện và dập hồ quang; thùng lớn, có bình dãn nở, ống thở, rơ le hơi</td>
      <td>Thường 6–10 kV (đôi khi đến 35 kV), công suất cắt lớn; cồng kềnh</td>
    </tr>
    <tr>
      <td><b>Máy cắt ít dầu</b></td>
      <td>Dầu chỉ dùng dập hồ quang; cách điện chủ yếu bằng vật liệu rắn (sứ, giấy tẩm); mỗi pha một buồng dập riêng, thân kiểu treo trên sứ</td>
      <td>35–220 kV; gọn nhẹ hơn nhưng dầu mau bẩn, công suất cắt bé hơn nhiều dầu</td>
    </tr>
  </table>

  <h4>3. Cấu tạo máy cắt nhiều dầu (theo slide)</h4>
  <ul>
    <li>1 – Thùng chứa dầu; 2 – Dầu biến áp; 3 – Nắp thùng; 4 – Hai sứ xuyên; 5 – Lò xo cắt; 6 – Bộ truyền động; 7 – Tiếp điểm tĩnh; 8 – Tiếp điểm động; 9 – Lớp lót cách điện.</li>
    <li>Ngoài ra: bình dãn nở dầu, ống thở (thở silicagen), rơ le hơi (Buchholz) bảo vệ khi có khí, đồng hồ áp lực, van xả.</li>
  </ul>

  <h4>4. Ưu – nhược điểm</h4>
  <p><b>Ưu điểm:</b></p>
  <ul>
    <li>Kết cấu đơn giản, công nghệ chế tạo quen thuộc, giá thành thấp.</li>
    <li>Dầu có độ bền điện cao, vừa cách điện vừa dập hồ quang → công suất cắt lớn (nhất là loại nhiều dầu).</li>
    <li>Làm việc được ở điện áp rộng, chịu quá tải tốt; tản nhiệt tốt nhờ dầu.</li>
  </ul>
  <p><b>Nhược điểm:</b></p>
  <ul>
    <li><b>Cồng kềnh, nặng</b>, chiếm diện tích lớn — không phù hợp trạm trong nhà, nhà cao tầng.</li>
    <li><b>Nguy cơ cháy nổ</b> khi hồ quang lớn hoặc sự cố; dầu bắn ra ngoài.</li>
    <li>Dầu bị <b>già hóa, nhiễm bẩn, ẩm</b> → phải lọc/thay dầu định kỳ; chi phí bảo trì cao.</li>
    <li>Thời gian cắt tương đối chậm (khoảng 2–3 chu kỳ); thời gian cháy hồ quang khi cắt dòng định mức khoảng <b>0,02 s</b>.</li>
    <li>Không phù hợp với yêu cầu bảo vệ môi trường hiện nay.</li>
  </ul>

  <h4>5. Xu hướng</h4>
  <p>Máy cắt dầu đang được thay thế dần bằng <b>máy cắt chân không</b> (trung áp) và <b>máy cắt SF6</b> (cao áp, GIS) do gọn, an toàn cháy nổ và ít bảo trì.</p>
  <div class="note"><b>Nhớ nhanh:</b> nhiều dầu = dầu cách điện + dập hồ quang (thùng to, 6–10 kV); ít dầu = dầu chỉ dập hồ quang (cách điện rắn, 35–220 kV, phải có buồng dập thổi ngang).</div>`,
  key: [
    'Dầu vừa cách điện vừa dập hồ quang; hồ quang phân hủy dầu tạo khí thổi tắt',
    'Nhiều dầu: 6–10 kV, thùng lớn; ít dầu: 35–220 kV, cách điện rắn, buồng dập riêng',
    'Nhược: cồng kềnh, cháy nổ, dầu bẩn, bảo trì nhiều; thời gian cháy hq ~0,02 s'
  ]
},

{
  id: 29, ch: 'C10', weight: 3,
  title: 'Đặc điểm máy cắt khí SF6',
  q: 'Nêu các đặc điểm của máy cắt khí SF6?',
  tags: ['SF6', '2,5 lần', '5 lần', 'GIS'],
  html: `
  <h4>1. Đặc tính của khí SF6</h4>
  <ul>
    <li>SF6 là khí <b>trơ</b>, không màu, không mùi, nặng hơn không khí khoảng 5 lần, không cháy, không phản ứng với oxy/hydro.</li>
    <li><b>Độ bền điện:</b> ở áp suất thường gấp <b>2,5 lần</b> không khí; ở áp suất 2 at tương đương <b>dầu biến áp</b>.</li>
    <li><b>Khả năng tải nhiệt (truyền nhiệt đối lưu) gấp 4 lần</b> không khí → cho phép tăng mật độ dòng trong mạch vòng dẫn điện, giảm khối lượng đồng.
      <div class="note" style="margin:8px 0 0"><b>Chính xác hơn:</b> hệ số dẫn nhiệt riêng λ của SF6 thực tế <i>thấp hơn</i> không khí (≈ 0,014 so với 0,026 W/m.K); con số "4 lần" trong slide nói về <b>khả năng truyền nhiệt tổng hợp</b> nhờ khối lượng riêng lớn (≈ 5 lần không khí). Khi thi, trả lời theo slide (4 lần) nhưng hiểu đúng bản chất.</div></li>
    <li><b>Khả năng dập hồ quang</b> của buồng dập kiểu thổi dọc lớn gấp <b>5 lần</b> không khí → giảm thời gian cháy hồ quang, tăng khả năng cắt, tăng tuổi thọ tiếp điểm.</li>
    <li>SF6 có <b>ái lực điện tử mạnh</b>: bắt điện tử tự do tạo ion âm nặng, chậm → làm giảm mật độ hạt dẫn → phục hồi độ bền điện rất nhanh.</li>
    <li>SF6 là <b>khí nhà kính</b> (GWP ≈ 23.500 lần CO₂) và khi hồ quang cháy sinh sản phẩm phân hủy độc (SOF₂, SF₄, HF) → phải thu hồi, xử lý, kiểm soát độ ẩm.</li>
  </ul>

  <h4>2. Đặc điểm kết cấu – vận hành</h4>
  <ul>
    <li>Vỏ kín áp suất 4–6 bar; hệ thống van, đồng hồ áp suất, bộ bù áp, thiết bị sấy chống ẩm.</li>
    <li>Có hai dạng: <b>máy cắt SF6 rời</b> (outdoor/indoor) và <b>tủ hợp bộ GIS</b> — toàn bộ thanh cái, dao cách ly, BI, BU, chống sét van đặt trong vỏ SF6.</li>
    <li>Bộ truyền động lò xo tích năng hoặc thủy lực; cắt nhanh (1–2 chu kỳ).</li>
  </ul>

  <h4>3. Ưu điểm</h4>
  <ul>
    <li><b>Kích thước nhỏ gọn</b> vì cách điện tốt gấp nhiều lần không khí → giảm khoảng cách pha–pha, pha–đất.</li>
    <li><b>Công suất cắt lớn</b>, thời gian cắt nhanh, dập hồ quang không gây quá điện áp lớn.</li>
    <li><b>Không cháy nổ</b>, an toàn vận hành, không có dầu nên không cần lọc/thay dầu.</li>
    <li>Tuổi thọ tiếp điểm cao (ít mài mòn), ít bảo trì, độ tin cậy cao, phù hợp trạm không người trực.</li>
    <li>Chịu được điều kiện khí hậu khắc nghiệt, ít ảnh hưởng môi trường bẩn.</li>
  </ul>

  <h4>4. Nhược điểm</h4>
  <ul>
    <li><b>Giá thành cao</b>, yêu cầu công nghệ chế tạo và lắp đặt khắt khe (độ kín, độ sạch).</li>
    <li>Yêu cầu <b>kiểm tra áp suất, độ ẩm</b> định kỳ; rò rỉ SF6 làm giảm khả năng cách điện.</li>
    <li>Sản phẩm phân hủy khi có hồ quang <b>độc hại</b>; cần thiết bị xử lý khí thải, thu hồi SF6 khi sửa chữa.</li>
    <li>Ảnh hưởng môi trường (khí nhà kính) — nhiều nước đang hạn chế và tìm khí thay thế (g₃, N₂/SF6 hỗn hợp).</li>
  </ul>

  <h4>5. Ứng dụng</h4>
  <ul>
    <li>Máy cắt cao áp 110–500 kV, đặc biệt trạm GIS trong nhà/ngầm, trạm compact.</li>
    <li>Tủ hợp bộ trung áp 22–36 kV dùng SF6.</li>
    <li>Cầu dao, dao cách ly, thanh cái, BI/BU kiểu SF6 trong tủ hợp bộ.</li>
  </ul>`,
  key: [
    'Độ bền điện 2,5 lần không khí; 2 at ≈ dầu; dẫn nhiệt 4 lần; dập hồ quang 5 lần',
    'Ưu: gọn, cắt lớn, không cháy, ít bảo trì; nhược: giá cao, khí nhà kính, sản phẩm phân hủy độc',
    'Ứng dụng: 110–500 kV, GIS, tủ hợp bộ trung áp'
  ]
},

{
  id: 30, ch: 'C10', weight: 3,
  title: 'Nguyên lý dập hồ quang của máy cắt SF6',
  q: 'Hãy cho biết nguyên lý dập hồ quang của máy cắt khí SF6?',
  tags: ['thổi dọc', 'puffer', 'self-blast'],
  html: `
  <h4>1. Cơ chế cơ bản</h4>
  <p>Hồ quang được dập bằng <b>luồng khí SF6 áp suất cao thổi dọc theo trục tiếp điểm</b> (kiểu thổi dọc) hoặc thổi ngang. Luồng khí có ba tác dụng đồng thời:</p>
  <ul>
    <li><b>Làm nguội</b> hồ quang, tăng tốc độ tái hợp và khuếch tán.</li>
    <li><b>Kéo dài và thắt</b> hồ quang, tăng gradient điện áp, tăng U<sub>hq</sub>.</li>
    <li><b>Thay thế môi trường ion hóa</b> bằng khí SF6 mới có độ bền điện cao → phục hồi cách điện cực nhanh.</li>
  </ul>
  <p>SF6 có <b>ái lực điện tử rất mạnh</b>: phân tử SF6 bắt điện tử tự do tạo ion âm nặng (SF₆⁻), làm giảm mật độ điện tử linh động → độ dẫn điện giảm nhanh, hồ quang tắt dứt khoát.</p>

  <h4>2. Hai kiểu buồng dập phổ biến</h4>
  <p><b>a) Kiểu pít-tông nén (puffer)</b></p>
  <ul>
    <li>Tiếp điểm động gắn với pít-tông trong xi-lanh. Khi cắt, pít-tông nén khí SF6 trong xi-lanh, khí nén được thổi qua vòi phun vào hồ quang.</li>
    <li>Năng lượng nén lấy từ bộ truyền động → cần lực lớn hơn, nhưng dòng khí ổn định.</li>
  </ul>
  <p><b>b) Kiểu tự thổi (self-blast)</b></p>
  <ul>
    <li>Lợi dụng chính năng lượng hồ quang làm nóng, tăng áp khí trong buồng kín; khi dòng qua 0, khí áp suất cao tự phụt ra thổi hồ quang.</li>
    <li>Giảm năng lượng truyền động, kết cấu gọn hơn; kết hợp puffer + self-blast là phổ biến hiện nay.</li>
  </ul>

  <h4>3. Diễn biến quá trình cắt</h4>
  <ol>
    <li>Có tín hiệu cắt → bộ truyền động giải phóng năng lượng lò xo → tiếp điểm động tách ra.</li>
    <li>Hồ quang hình thành giữa hai tiếp điểm trong môi trường SF6.</li>
    <li>Khí SF6 được nén/thổi dọc qua hồ quang, làm nguội và cuốn ion ra khỏi vùng tiếp điểm.</li>
    <li>Khi dòng xoay chiều qua 0, môi trường đã được thay bằng SF6 sạch → độ bền điện phục hồi nhanh hơn điện áp phục hồi → hồ quang tắt hẳn.</li>
    <li>Tiếp điểm tiếp tục tách đến khoảng cách cách điện danh định; khí trong buồng được cân bằng lại qua van.</li>
  </ol>

  <h4>4. Ưu điểm của cơ chế dập SF6</h4>
  <ul>
    <li>Thời gian cháy hồ quang rất ngắn (&lt; 1–2 chu kỳ), hạn chế mài mòn tiếp điểm.</li>
    <li>Công suất cắt lớn, có thể cắt dòng cảm ứng, dòng tụ điện mà không gây quá điện áp nguy hiểm.</li>
    <li>Không có sản phẩm cháy nổ như dầu; buồng dập kín nên không gây ồn, không bắn vật liệu.</li>
    <li>Kết cấu gọn, phù hợp tủ hợp bộ GIS.</li>
  </ul>
  <div class="note">Khi bảo dưỡng: phải <b>thu hồi SF6</b> bằng thiết bị chuyên dụng, đo độ ẩm (điểm sương), kiểm tra rò rỉ; không xả SF6 ra môi trường.</div>`,
  key: [
    'Thổi dọc SF6: làm nguội + kéo dài + thay môi trường ion hóa',
    'SF6 bắt điện tử tạo ion âm nặng → giảm dẫn điện, phục hồi nhanh',
    'Hai kiểu: puffer (pít-tông nén) và self-blast (tự thổi nhờ hồ quang)'
  ]
},

{
  id: 31, ch: 'C10', weight: 3,
  title: 'Nguyên lý thao tác của máy cắt',
  q: 'Trình bày nguyên lý thao tác của máy cắt?',
  tags: ['truyền động', 'lò xo tích năng', 'cuộn đóng – cuộn cắt'],
  html: `
  <h4>1. Các bộ phận tham gia thao tác</h4>
  <ul>
    <li><b>Bộ truyền động</b> (cơ cấu tích năng): lò xo, khí nén, thủy lực hoặc điện từ — cung cấp năng lượng để đóng/cắt nhanh.</li>
    <li><b>Cơ cấu đòn khớp – chốt hãm</b>: giữ trạng thái và giải phóng năng lượng khi có tín hiệu.</li>
    <li><b>Cuộn dây đóng (Đ)</b> và <b>cuộn dây cắt (C₁, C₂)</b>: nam châm điện nhỏ nhả chốt.</li>
    <li><b>Hệ tiếp điểm</b> (tĩnh – động), <b>buồng dập hồ quang</b>, <b>tiếp điểm phụ</b> báo vị trí và liên động.</li>
  </ul>

  <h4>2. Nguyên lý thao tác đóng</h4>
  <ol>
    <li>Trước khi đóng, năng lượng đã được <b>tích trữ</b> trong bộ truyền động (lò xo đóng được nén/căng) nhờ động cơ nạp hoặc tay quay.</li>
    <li>Cấp xung điện vào <b>cuộn đóng Đ</b> (hoặc ấn nút đóng bằng tay) → nam châm điện hút phần ứng, nhả chốt hãm.</li>
    <li>Lò xo đóng giải phóng năng lượng → qua hệ đòn khớp đẩy tiếp điểm động đến tiếp xúc tiếp điểm tĩnh với tốc độ lớn.</li>
    <li>Đồng thời, quá trình đóng <b>nạp năng lượng cho cơ cấu cắt</b> (lò xo cắt được căng) — chuẩn bị cho lần cắt tiếp theo.</li>
    <li>Khi máy cắt đóng hoàn toàn, <b>tiếp điểm thường kín của máy cắt</b> mở ra, cắt điện cuộn đóng Đ (chống đóng lặp); tiếp điểm phụ báo trạng thái "ON".</li>
  </ol>

  <h4>3. Nguyên lý thao tác cắt</h4>
  <ol>
    <li>Có tín hiệu cắt: bằng tay (nút ấn/cần gạt), bằng <b>cuộn cắt C₂</b> (qua công tắc điều khiển CTC hoặc tiếp điểm rơ le bảo vệ R₁, R₂, R₃) hoặc <b>cuộn cắt C₁</b> cấp từ BI để cắt nhanh khi ngắn mạch.</li>
    <li>Nam châm điện của cuộn cắt hút phần ứng → nhả chốt hãm "cắt".</li>
    <li>Lò xo cắt đã tích năng giải phóng → đẩy tiếp điểm động tách khỏi tiếp điểm tĩnh với tốc độ lớn.</li>
    <li>Hồ quang phát sinh được dập tắt trong buồng dập (SF6, chân không, dầu, khí nén).</li>
    <li>Tiếp điểm phụ chuyển trạng thái "OFF"; cơ cấu cắt được khóa, sẵn sàng nạp lại cho lần sau.</li>
  </ol>

  <h4>4. Sơ đồ nguyên lý thao tác (theo slide)</h4>
  <ul>
    <li>Đóng công tắc đóng <b>CTĐ</b> → cuộn dây đóng <b>Đ</b> có điện → máy cắt đóng; tiếp điểm thường kín của MC cắt điện cuộn Đ.</li>
    <li>Máy cắt có hai cuộn cắt: <b>C₁</b> cấp từ BI — cắt nhanh khi ngắn mạch; <b>C₂</b> — cắt khi vận hành (công tắc CTC) và cắt khi sự cố qua các rơ le bảo vệ R₁, R₂, R₃.</li>
    <li><b>Nút ấn phục hồi</b> dùng để cắt điện rơ le trung gian R sau khi đã giải trừ sự cố, đưa sơ đồ về trạng thái ban đầu.</li>
  </ul>

  <h4>5. Yêu cầu với cơ cấu thao tác</h4>
  <ul>
    <li>Đóng/cắt <b>dứt khoát</b>, đúng tốc độ, không nảy tiếp điểm; thời gian đóng/cắt ổn định.</li>
    <li>Có <b>liên động</b>: không cho đóng khi đang cắt, chống đóng lặp, khóa liên động với dao cách ly và dao nối đất.</li>
    <li>Có tín hiệu vị trí, cơ cấu nạp năng lượng tự động, khả năng thao tác bằng tay khi mất điện.</li>
    <li>Đủ năng lượng dự trữ để thực hiện <b>chu trình cắt–đóng–cắt</b> (O–C–O) theo yêu cầu.</li>
  </ul>`,
  key: [
    'Đóng: cuộn Đ nhả chốt → lò xo đóng đẩy tiếp điểm → đồng thời nạp năng cho cơ cấu cắt',
    'Cắt: cuộn C1 (từ BI, cắt nhanh NM) hoặc C2 (vận hành/rơ le bảo vệ) → nhả chốt → lò xo cắt',
    'Yêu cầu: dứt khoát, chống đóng lặp, liên động DCL – nối đất, đủ năng lượng O–C–O'
  ]
},

{
  id: 32, ch: 'C10', weight: 3,
  title: 'Cầu dao cách ly: chức năng và các loại',
  q: 'Hãy cho biết chức năng của cầu dao cách ly và đặc điểm các loại dao cách ly?',
  tags: ['dao cách ly', 'DCL', 'khoảng cách an toàn'],
  html: `
  <h4>1. Chức năng</h4>
  <ul>
    <li><b>Tạo khoảng cách cách điện an toàn nhìn thấy được</b> giữa nguồn và thiết bị/phần tử cần sửa chữa — chức năng quan trọng nhất.</li>
    <li><b>Đóng cắt mạch điện không tải</b> (không có dòng phụ tải hoặc dòng rất nhỏ: dòng điện dung thanh cái, dòng kích từ MBA nhỏ).</li>
    <li><b>Đảo nối mạch</b> (DCL đảo) để chuyển nguồn, chuyển thanh cái, đảo chiều quay.</li>
    <li>Phối hợp với <b>dao nối đất</b> để nối đất phần tử đã cắt, đảm bảo an toàn thi công.</li>
    <li>Phân đoạn hệ thống, tạo sơ đồ vận hành linh hoạt (thanh cái đơn, kép, vòng).</li>
  </ul>
  <div class="note"><b>Điểm phải nói rõ:</b> DCL <b>không có buồng dập hồ quang</b> nên <b>không được phép đóng cắt dòng tải</b> — thao tác sai sẽ gây hồ quang lớn, cháy nổ. Quy trình: cắt máy cắt trước → kiểm tra không còn dòng → mới mở DCL.</div>

  <h4>2. Phân loại</h4>
  <p><b>a) Theo môi trường lắp đặt (2 loại):</b></p>
  <ul>
    <li><b>DCL trong nhà:</b> đế sứ hoặc giá đỡ kim loại, khoảng cách pha nhỏ, lắp trong tủ/trạm; thường 6–35 kV.</li>
    <li><b>DCL ngoài trời:</b> cột sứ cao, khoảng cách pha lớn, chịu mưa nắng, có thể có cơ cấu truyền động tập trung; 35–220 kV.</li>
  </ul>
  <p><b>b) Theo kết cấu:</b></p>
  <ul>
    <li><b>Một cực, hai cực, ba cực</b> (theo số pha); ba cực thường có thanh truyền động chung.</li>
    <li><b>Kiểu quay:</b> lưỡi dao quay quanh bản lề (quay đứng hoặc quay ngang) — phổ biến nhất.</li>
    <li><b>Kiểu trượt (tịnh tiến):</b> tiếp điểm động trượt vào tiếp điểm tĩnh theo phương thẳng đứng/ngang.</li>
    <li><b>Kiểu pit-tông:</b> tiếp điểm dạng ống lồng, thường dùng trong tủ hợp bộ.</li>
    <li><b>DCL đảo (hai ngả, ba ngả):</b> có thể nối với hai/ba thanh cái hoặc hai nguồn.</li>
  </ul>
  <p><b>c) Theo kiểu truyền động (2 kiểu):</b></p>
  <ul>
    <li><b>Truyền động quay:</b> dùng tay quay, động cơ qua hộp giảm tốc, thanh truyền.</li>
    <li><b>Truyền động tịnh tiến:</b> dùng cơ cấu vít – đai ốc, xi-lanh khí nén/thủy lực.</li>
  </ul>
  <p><b>d) Theo điện áp:</b> DCL trung áp (6–36 kV), cao áp (110–220 kV), siêu cao áp (≥ 500 kV).</p>

  <h4>3. Đặc điểm kết cấu</h4>
  <ul>
    <li><b>Tiếp điểm kiểu dao – ngón</b> hoặc dao – kẹp: lực ép nhờ lò xo tiếp điểm, có thể có tiếp điểm phụ (ngón) để tự làm sạch và giảm mài mòn.</li>
    <li>Có <b>tiếp điểm phụ</b> báo vị trí đóng/mở về phòng điều khiển.</li>
    <li>Có <b>khóa liên động</b> với máy cắt và dao nối đất (không thể mở DCL khi MC đang đóng; không thể đóng dao nối đất khi DCL còn đóng).</li>
    <li>Yêu cầu: ổn định lực điện động khi ngắn mạch, cách điện đủ với quá áp, thao tác dứt khoát, khoảng cách an toàn rõ ràng.</li>
  </ul>`,
  key: [
    'Chức năng: tạo khoảng cách an toàn nhìn thấy, đóng cắt không tải, đảo nối, phối hợp dao nối đất',
    'Theo môi trường: 2 loại (trong nhà/ngoài trời)',
    'Theo kết cấu: 1/2/3 cực; quay – trượt – pit-tông; DCL đảo',
    'Theo truyền động: 2 kiểu (quay – tịnh tiến); KHÔNG dập được hồ quang tải'
  ]
},

{
  id: 33, ch: 'C10', weight: 2,
  title: 'Dao nối đất khác gì dao cách ly',
  q: 'Sự khác nhau giữa dao nối đất trong tổ hợp dao cách ly?',
  tags: ['dao nối đất', 'liên động', 'an toàn'],
  html: `
  <p>Trong các tủ/trạm có <b>tổ hợp dao cách ly – dao nối đất</b> (thường 3 vị trí: ĐÓNG – MỞ – NỐI ĐẤT), dao nối đất là bộ phận riêng, có chức năng và đặc điểm khác dao cách ly chính:</p>

  <table class="tb tb-compare">
    <tr><th>Tiêu chí</th><th>Dao cách ly chính</th><th>Dao nối đất</th></tr>
    <tr><td>Chức năng</td><td>Đóng/cắt mạch để cấp điện hoặc tạo khoảng cách ly với nguồn</td><td><b>Nối phần mang điện với đất</b> để triệt tiêu điện tích dư, bảo đảm an toàn khi sửa chữa</td></tr>
    <tr><td>Dòng điện làm việc</td><td>Chịu dòng tải bình thường và dòng ngắn mạch (ổn định nhiệt, điện động)</td><td>Bình thường <b>không mang dòng</b>; chỉ chịu dòng ngắn mạch trong thời gian ngắn nếu đóng nhầm khi có điện</td></tr>
    <tr><td>Vị trí lắp</td><td>Nối nguồn với phụ tải/thanh cái</td><td>Nối một đầu với phần mang điện, đầu kia với <b>hệ thống nối đất</b></td></tr>
    <tr><td>Cách điện</td><td>Cách điện đầy đủ với đất và giữa các pha theo cấp điện áp</td><td>Một đầu nối đất nên yêu cầu cách điện với đất thấp hơn; nhưng vẫn phải đủ với điện áp pha khi mở</td></tr>
    <tr><td>Buồng dập hồ quang</td><td>Không có (chỉ đóng cắt không tải)</td><td>Không có; nhưng phải chịu được hồ quang khi đóng nhầm vào mạch đang có điện (một số loại có khả năng đóng vào ngắn mạch)</td></tr>
    <tr><td>Liên động</td><td>Chỉ được mở khi máy cắt đã cắt</td><td><b>Chỉ được đóng khi dao cách ly chính đã mở</b>; ngược lại, không thể đóng DCL khi dao nối đất đang đóng</td></tr>
    <tr><td>Ký hiệu</td><td>Ký hiệu DCL (lưỡi dao + tiếp điểm)</td><td>Ký hiệu DCL có thêm dấu nối đất (3 gạch ngang)</td></tr>
  </table>

  <h4>Các điểm cần nhấn khi trả lời</h4>
  <ul>
    <li>Dao nối đất <b>không dùng để đóng cắt mạch</b> — nó là thiết bị an toàn, không phải thiết bị vận hành.</li>
    <li>Trình tự thao tác bắt buộc: <b>cắt máy cắt → mở DCL → đóng dao nối đất</b>; khi khôi phục: <b>mở dao nối đất → đóng DCL → đóng máy cắt</b>.</li>
    <li>Khóa liên động cơ khí/điện từ là bắt buộc để tránh thao tác nhầm gây ngắn mạch chạm đất.</li>
    <li>Dao nối đất có thể bố trí <b>một phía hoặc hai phía</b> của DCL, hoặc tích hợp trong tủ hợp bộ kiểu 3 vị trí.</li>
  </ul>`,
  key: [
    'DCL: đóng cắt mạch, mang dòng tải; dao nối đất: nối đất an toàn, bình thường không mang dòng',
    'Liên động: DCL mở rồi mới được đóng dao nối đất (và ngược lại)',
    'Thứ tự: cắt MC → mở DCL → đóng nối đất'
  ]
},

{
  id: 34, ch: 'C7', weight: 3,
  title: 'Aptomat: cấu tạo và nguyên lý làm việc',
  q: 'Trình bày cấu tạo, nguyên lý làm việc của aptomat?',
  tags: ['aptomat', 'CB', 'móc bảo vệ', 'dàn dập'],
  html: `
  <h4>1. Khái niệm</h4>
  <p><b>Áptômát (aptomat, CB – Circuit Breaker)</b> là thiết bị điện tự động cắt mạch khi có sự cố: <b>quá tải, ngắn mạch, sụt áp, quá áp, truyền công suất ngược</b>. Ngoài ra còn dùng để đóng cắt mạch không thường xuyên (không dùng thay thế nút nhấn/contactor để đóng cắt liên tục).</p>

  <h4>2. Phân loại (theo slide)</h4>
  <ul>
    <li><b>Theo kết cấu:</b> loại một cực, hai cực, ba cực.</li>
    <li><b>Theo thời gian tác động:</b> tác động không tức thời (có trễ, bảo vệ quá tải) và tác động tức thời (bảo vệ ngắn mạch).</li>
    <li><b>Theo công dụng bảo vệ:</b> dòng cực đại, dòng cực tiểu, áp cực tiểu, bảo vệ công suất điện ngược; aptomat vạn năng (chỉnh định được, không vỏ, lắp trạm lớn) và aptomat định hình (vỏ nhựa, quá tải bằng rơ le nhiệt + quá điện áp bằng rơ le điện từ).</li>
    <li><b>Theo sản phẩm thực tế:</b> MCB (dân dụng, ≤ 63 A, đường cong B/C/D), MCCB (công nghiệp, chỉnh định được), ACB (không vỏ, dòng lớn), RCBO (MCB + chống dòng rò).</li>
  </ul>

  <h4>3. Cấu tạo (4 hệ thống chính)</h4>
  <ul>
    <li><b>Hệ thống tiếp điểm:</b> tiếp điểm động và tĩnh; thường có tiếp điểm chính và tiếp điểm hồ quang (đóng trước – mở sau) để bảo vệ tiếp điểm chính khỏi hồ quang. Yêu cầu R<sub>tx</sub> nhỏ khi đóng, đủ bền nhiệt và bền điện động khi cắt dòng lớn.</li>
    <li><b>Hệ thống dập hồ quang:</b> buồng dập kiểu <b>dàn dập</b> (các tấm kim loại song song) cho aptomat xoay chiều; kết hợp <b>cuộn thổi từ</b> cho aptomat một chiều. Nhiệm vụ: dập tắt hồ quang nhanh, không cho cháy lặp lại.</li>
    <li><b>Cơ cấu truyền động đóng cắt:</b> cơ cấu đóng bằng tay hoặc bằng cơ điện; khâu trung gian phổ biến là <b>cơ cấu tự do trượt khớp</b> (trip-free) — cho phép aptomat tự cắt ngay cả khi tay gạt đang giữ ở vị trí ON.</li>
    <li><b>Phần tử bảo vệ (móc bảo vệ):</b>
      <ul>
        <li><b>Bảo vệ quá dòng:</b> móc điện từ (tác động tức thời khi ngắn mạch) + móc nhiệt – lưỡng kim (tác động có thời gian khi quá tải).</li>
        <li><b>Bảo vệ điện áp thấp (sụt áp):</b> cuộn dây giữ móc; khi U giảm, lực từ không đủ giữ → nhả.</li>
        <li><b>Bảo vệ công suất ngược:</b> bộ đo P = U.I.cosφ, khi P âm (máy phát chuyển sang chế độ động cơ) → cắt.</li>
        <li><b>Bảo vệ dòng rò (RCBO/RCCB):</b> biến dòng tổng, so sánh dòng đi–về, phát hiện dòng rò xuống đất.</li>
      </ul>
    </li>
  </ul>

  <h4>4. Nguyên lý làm việc</h4>
  <ul>
    <li><b>Trạng thái bình thường:</b> đóng aptomat bằng tay → tiếp điểm đóng, dòng điện chạy qua. Móc khớp giữ tiếp điểm ở vị trí đóng; lò xo bị căng sẵn sàng mở.</li>
    <li><b>Khi quá tải:</b> dòng lớn hơn định mức trong thời gian dài → phiến lưỡng kim bị đốt nóng, cong về phía kim loại có hệ số giãn nở nhỏ → đẩy cần gạt → nhả móc khớp → lò xo mở tiếp điểm. Thời gian tác động phụ thuộc mức quá tải (đặc tính I–t dốc).</li>
    <li><b>Khi ngắn mạch:</b> dòng rất lớn → cuộn dây của móc điện từ hút phần ứng ngay lập tức → nhả móc → cắt tức thời (vài ms), bảo vệ dây dẫn và thiết bị.</li>
    <li><b>Dập hồ quang:</b> hồ quang sinh ra khi tiếp điểm mở được cuộn thổi từ đẩy vào dàn dập; các tấm kim loại chia hồ quang thành nhiều đoạn ngắn, làm nguội và tăng tổng điện áp hồ quang → tắt nhanh.</li>
    <li><b>Sau khi cắt:</b> aptomat ở vị trí trung gian (trip); muốn đóng lại phải gạt tay về OFF rồi ON (reset cơ cấu). Với móc nhiệt, cần chờ nguội.</li>
  </ul>

  <h4>5. Thông số và cách chọn</h4>
  <ul>
    <li><b>U<sub>đm</sub></b> ≥ điện áp lưới; <b>I<sub>đm</sub></b> ≥ I<sub>tt</sub> của mạch (thường chọn theo 125%, 150% tùy tải).</li>
    <li><b>I<sub>cu</sub></b> (dòng cắt ngắn mạch cực đại) ≥ dòng ngắn mạch tại điểm đặt; <b>I<sub>cs</sub></b> (dòng cắt phục vụ) là mức cắt lặp lại an toàn.</li>
    <li><b>Số cực</b> (1P, 1P+N, 2P, 3P, 3P+N, 4P), đường cong bảo vệ (B, C, D cho MCB), khả năng chịu xung, cấp bảo vệ IP.</li>
    <li>Phối hợp chọn lọc với aptomat/cầu chì phía trên để chỉ cắt đúng nhánh sự cố.</li>
  </ul>
  <div class="note"><b>Phân biệt nhanh:</b> MCB (dân dụng, ≤ 63 A, có đường cong B/C/D) – MCCB (công nghiệp, chỉnh định được, vài trăm A) – ACB (không vỏ, trạm lớn) – RCBO (MCB + chống rò).</div>`,
  key: [
    'Bốn hệ: tiếp điểm – dập hồ quang – truyền động (trip-free) – móc bảo vệ',
    'Quá tải: lưỡng kim (có trễ); ngắn mạch: móc điện từ (tức thời)',
    'Dập hồ quang: dàn dập + cuộn thổi từ',
    'Chọn: Iđm ≥ Itt; Icu ≥ I ngắn mạch; phối hợp chọn lọc'
  ]
},

{
  id: 35, ch: 'C8', weight: 2,
  title: 'Công tắc hành trình',
  q: 'Trình bày cấu tạo, nguyên lý làm việc của công tắc hành trình.',
  tags: ['limit switch', 'hành trình', 'an toàn'],
  html: `
  <h4>1. Khái niệm</h4>
  <p><b>Công tắc hành trình (limit switch)</b> là công tắc cơ khí đóng/mở tiếp điểm khi một <b>bộ phận chuyển động tác động lên cần gạt/con lăn</b> của nó. Nó biến vị trí cơ học thành tín hiệu điện để dừng, đảo chiều, giới hạn hành trình hoặc bảo vệ an toàn.</p>

  <h4>2. Cấu tạo</h4>
  <ul>
    <li><b>Vỏ (thân):</b> nhựa hoặc kim loại, cấp bảo vệ IP65–IP67, có lỗ bắt vít.</li>
    <li><b>Cần tác động:</b> con lăn, cần gạt thẳng, cần gạt cong, thanh đẩy (plunger), lò xo phục hồi.</li>
    <li><b>Cơ cấu truyền động – nhảy cấp:</b> cam, đòn bẩy, lò xo lật (snap-action) để tiếp điểm chuyển trạng thái <b>dứt khoát</b>, không rung.</li>
    <li><b>Hệ tiếp điểm:</b> 1 NO + 1 NC (hoặc 2 NO + 2 NC), tiếp điểm đổi chéo (SPDT), vật liệu bạc hoặc hợp kim chịu hồ quang.</li>
    <li><b>Đầu nối dây, tem thông số, nút RESET (một số loại).</b></li>
  </ul>

  <h4>3. Nguyên lý làm việc</h4>
  <ol>
    <li>Ở trạng thái tự do, lò xo giữ cần tác động ở vị trí ban đầu: tiếp điểm NC đóng, NO mở.</li>
    <li>Khi bộ phận chuyển động (bàn máy, cửa, xy-lanh) đi tới vị trí giới hạn, nó <b>đẩy cần gạt/con lăn</b>.</li>
    <li>Cần gạt quay → cam tác động lên cơ cấu lò xo lật → tiếp điểm <b>chuyển trạng thái tức thời</b>: NC mở, NO đóng.</li>
    <li>Tín hiệu điện được đưa về cuộn dây contactor/rơ le/PLC → ngắt hoặc đảo chiều động cơ, dừng hành trình.</li>
    <li>Khi vật rời khỏi cần gạt, lò xo kéo cần về vị trí ban đầu → tiếp điểm trở lại trạng thái nghỉ (loại tự phục hồi).</li>
  </ol>

  <h4>4. Thông số và lựa chọn</h4>
  <ul>
    <li>U<sub>đm</sub>, I<sub>đm</sub> tiếp điểm (thường 5–10 A), dòng cắt DC (thấp hơn AC).</li>
    <li>Hành trình tác động, lực tác động, độ dự trữ hành trình (overtravel), kiểu cần gạt.</li>
    <li>Cấp bảo vệ IP, nhiệt độ môi trường, tuổi thọ cơ (10⁶–10⁷ lần) và tuổi thọ điện.</li>
    <li>Số cặp tiếp điểm, kiểu đấu (đổi chéo, 2 chiều).</li>
  </ul>

  <h4>5. Ứng dụng</h4>
  <ul>
    <li><b>Giới hạn hành trình:</b> cửa cuốn, cửa thang máy, băng tải, xy-lanh khí nén, bàn máy CNC.</li>
    <li><b>Dừng khẩn cấp / an toàn:</b> cửa bảo vệ máy, nắp che, thang nâng — khi mở nắp, tiếp điểm NC mở → ngắt động cơ.</li>
    <li><b>Đảo chiều tự động:</b> hai công tắc hành trình ở hai đầu hành trình đảo chiều động cơ (mạch đảo chiều tự động).</li>
    <li><b>Đếm – định vị:</b> phát hiện vị trí để PLC đếm sản phẩm, đồng bộ trục.</li>
  </ul>
  <div class="note">Phân biệt với <b>nút nhấn</b>: nút nhấn do người tác động, công tắc hành trình do <b>vật chuyển động</b> tác động; cả hai đều tự phục hồi nhưng công tắc hành trình có cần gạt/con lăn và cơ cấu nhảy cấp.</div>`,
  key: [
    'Cấu tạo: vỏ, cần gạt/con lăn, cơ cấu nhảy cấp, tiếp điểm NO/NC',
    'Vật chuyển động đẩy cần → tiếp điểm đổi trạng thái tức thời → dừng/đảo chiều',
    'Ứng dụng: giới hạn hành trình, an toàn cửa/nắp, đảo chiều, định vị'
  ]
},

{
  id: 36, ch: 'C8', weight: 2,
  title: 'Công tắc chuyển mạch',
  q: 'Trình bày cấu tạo, nguyên lý làm việc của công tắc chuyển mạch.',
  tags: ['switch', 'selector', 'Auto/Manual'],
  html: `
  <h4>1. Khái niệm</h4>
  <p><b>Công tắc chuyển mạch (switch, selector switch)</b> là thiết bị đóng cắt bằng tay, có đặc điểm: <b>trạng thái tiếp điểm thay đổi khi có ngoại lực tác động và được giữ nguyên khi bỏ ngoại lực</b> (khác nút nhấn tự phục hồi). Dùng để chọn chế độ làm việc, chuyển nguồn, đảo chiều, bật/tắt mạch.</p>

  <h4>2. Cấu tạo</h4>
  <ul>
    <li><b>Tay gạt/núm xoay</b> có vị trí xác định (2, 3, 4 vị trí), có khắc ký hiệu (0/1, Auto/Manual, ON/OFF).</li>
    <li><b>Trục quay và cơ cấu cam</b>: biến chuyển động quay thành chuyển động đóng/mở của các cặp tiếp điểm.</li>
    <li><b>Hệ tiếp điểm:</b> nhiều tầng (nhiều khối tiếp điểm xếp chồng), gồm các cặp NO/NC và cặp đổi chéo; vật liệu bạc hợp kim.</li>
    <li><b>Cơ cấu khóa vị trí</b> (lò xo + bi định vị) giữ tay ở đúng nấc, chống tự xoay do rung.</li>
    <li><b>Vỏ, đế, chân nối dây, nắp bảo vệ.</b></li>
  </ul>

  <h4>3. Nguyên lý làm việc</h4>
  <ol>
    <li>Xoay/gạt tay công tắc đến vị trí mong muốn.</li>
    <li>Trục quay làm các <b>cam</b> xoay theo, cam đẩy hoặc nhả các thanh truyền động của từng cặp tiếp điểm.</li>
    <li>Các tiếp điểm tương ứng <b>đóng hoặc mở</b> theo chương trình đã định (ví dụ vị trí 1: tiếp điểm 1–2 đóng, 3–4 mở; vị trí 2: ngược lại).</li>
    <li>Lò xo và bi định vị giữ tay ở nấc, nên trạng thái tiếp điểm <b>được duy trì</b> dù bỏ tay.</li>
    <li>Khi cần chuyển chế độ, xoay sang nấc khác → các tiếp điểm đổi trạng thái theo bảng chuyển mạch của nhà sản xuất.</li>
  </ol>

  <h4>4. Phân loại</h4>
  <ul>
    <li><b>Công tắc 2 vị trí</b> (ON/OFF) — bật tắt đơn giản.</li>
    <li><b>Công tắc đảo 2 chiều (công tắc 3 điểm)</b> — dùng cho mạch đảo chiều quay, mạch cầu thang.</li>
    <li><b>Công tắc chuyển mạch nhiều vị trí</b> (3–4 vị trí) — chọn chế độ Auto/Manual/Off, chọn nguồn, chọn thang đo.</li>
    <li><b>Công tắc xoay dạng tủ (cam switch)</b> — nhiều tầng tiếp điểm, dùng trong tủ điện công nghiệp.</li>
    <li><b>Công tắc chuyển nguồn (ATS thủ công / changeover switch)</b> — chuyển tải giữa hai nguồn, có liên động cơ khí không cho đóng đồng thời.</li>
  </ul>

  <h4>5. Thông số và ứng dụng</h4>
  <ul>
    <li>U<sub>đm</sub>, I<sub>đm</sub> (theo loại tải AC-21, AC-23…), số cực, số vị trí, sơ đồ tiếp điểm, cấp bảo vệ.</li>
    <li>Ứng dụng: chọn <b>Auto/Manual</b> trong tủ điều khiển; chuyển nguồn điện; đảo chiều động cơ; bật/tắt đèn; chọn chế độ vận hành (tại chỗ/từ xa).</li>
    <li>Khi đấu phải theo <b>bảng chuyển mạch</b> (contact chart) của thiết bị để tránh ngắn mạch giữa các vị trí.</li>
  </ul>
  <div class="note">So sánh nhanh: <b>nút nhấn</b> – tự phục hồi, tác động nhất thời; <b>công tắc chuyển mạch</b> – giữ trạng thái, chọn chế độ; <b>công tắc hành trình</b> – do vật chuyển động tác động, tự phục hồi.</div>`,
  key: [
    'Đặc điểm: giữ nguyên trạng thái khi bỏ lực tác động (khác nút nhấn)',
    'Cấu tạo: tay xoay – trục – cam – nhiều tầng tiếp điểm – cơ cấu định vị',
    'Dùng chọn Auto/Manual, chuyển nguồn, đảo chiều; đấu theo bảng chuyển mạch'
  ]
}

]);
