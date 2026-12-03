/* ============================================================
   BỘ ĐÁP ÁN LÝ THUYẾT – PHẦN 1/3 (Câu 1 – 14)
   Nguồn: slide bài giảng EMA 3131 + giáo trình chuẩn
   ============================================================ */
window.THEORY = (window.THEORY || []).concat([

{
  id: 1, ch: 'C0', weight: 3,
  title: 'Khái niệm khí cụ điện và cách phân loại',
  q: 'Trình bày khái niệm về khí cụ điện, phân loại?',
  tags: ['định nghĩa', 'phân loại', 'cấp điện áp'],
  html: `
  <h4>1. Khái niệm</h4>
  <p><b>Khí cụ điện (KCĐ)</b> là những thiết bị điện dùng để <b>đóng – cắt, điều khiển, kiểm tra, tự động điều khiển, khống chế</b> các đối tượng mang điện cũng như không mang điện, và <b>bảo vệ</b> hệ thống điện khi xảy ra sự cố (quá tải, ngắn mạch, sụt áp, quá áp…).</p>
  <p>KCĐ có rất nhiều chủng loại, kích cỡ, nguyên lý làm việc khác nhau và có mặt trong mọi lĩnh vực: phát – truyền tải – phân phối – sử dụng điện.</p>

  <h4>2. Phân loại</h4>
  <p><b>a) Theo công dụng</b> — cách phân loại quan trọng nhất, gồm 6 nhóm:</p>
  <ul>
    <li><b>Nhóm khống chế (đóng cắt):</b> cầu dao, áptômát, công tắc tơ, khởi động từ… dùng đóng cắt và điều chỉnh chế độ làm việc của máy phát, động cơ.</li>
    <li><b>Nhóm bảo vệ:</b> rơ le, cầu chì, máy cắt… bảo vệ người và thiết bị khi quá tải, ngắn mạch, sụt áp.</li>
    <li><b>Nhóm tự động điều khiển từ xa:</b> khởi động từ, rơ le trung gian — thu nhận, phân tích và khống chế hoạt động của mạch.</li>
    <li><b>Nhóm hạn chế dòng ngắn mạch:</b> điện trở phụ, cuộn kháng.</li>
    <li><b>Nhóm duy trì ổn định tham số điện:</b> ổn áp, bộ tự động điều chỉnh điện áp máy phát.</li>
    <li><b>Nhóm đo lường:</b> máy biến dòng (BI/CT), máy biến áp đo lường (BU/VT).</li>
  </ul>
  <p><b>b) Theo tính chất dòng điện:</b> KCĐ dùng trong mạch một chiều và KCĐ dùng trong mạch xoay chiều.</p>
  <p><b>c) Theo nguyên lý làm việc:</b> điện cơ, điện từ, từ điện, điện động, nhiệt, loại có tiếp xúc và loại không có tiếp xúc.</p>
  <p><b>d) Theo điều kiện làm việc:</b> loại cho vùng nhiệt đới nóng ẩm, vùng ôn đới, loại chống khí cháy nổ, loại chịu rung động.</p>
  <p><b>e) Theo cấp điện áp</b> (theo slide môn học):</p>
  <table class="tb">
    <tr><th>Cấp</th><th>Điện áp</th></tr>
    <tr><td>Hạ áp</td><td>dưới 3 kV</td></tr>
    <tr><td>Trung áp</td><td>3 kV ÷ 36 kV</td></tr>
    <tr><td>Cao áp</td><td>36 kV ÷ dưới 400 kV</td></tr>
    <tr><td>Siêu cao áp</td><td>từ 400 kV trở lên</td></tr>
  </table>
  <div class="note"><b>Lưu ý phân biệt:</b> theo tiêu chuẩn Việt Nam hiện hành (TCVN + Thông tư 42/2015/TT-BCT) thì <b>hạ áp ≤ 1 kV</b> (xoay chiều ≤ 1000 V, một chiều ≤ 1500 V), trung áp trên 1 kV đến 35 kV, cao áp trên 35 đến 220 kV, siêu cao áp trên 220 kV. <b>Slide chương 10 dùng đúng thang này</b>, còn slide mở đầu dùng mốc 3 kV/36 kV/400 kV — hai slide của môn dùng hai thang khác nhau. Khi làm bài, dùng thang của phần đang hỏi; nếu là câu 1 (phân loại chung) thì theo slide mở đầu.</div>

  <h4>3. Yêu cầu chung với khí cụ điện</h4>
  <ul>
    <li>Làm việc lâu dài đúng tuổi thọ thiết kế ở các thông số định mức.</li>
    <li>Ổn định lực điện động và ổn định nhiệt khi làm việc bình thường và khi sự cố trong giới hạn cho phép.</li>
    <li>Cách điện chịu được quá áp cho phép; làm việc tin cậy, chính xác, an toàn, gọn nhẹ, dễ lắp ráp – kiểm tra – sửa chữa.</li>
  </ul>`,
  key: [
    'KCĐ: đóng cắt – điều khiển – kiểm tra – tự động điều khiển – khống chế – bảo vệ',
    'Theo công dụng có 6 nhóm: khống chế, bảo vệ, tự động điều khiển từ xa, hạn chế dòng NM, ổn định tham số, đo lường',
    'Cấp điện áp theo slide: hạ áp &lt; 3 kV; trung áp 3–36 kV; cao áp 36–400 kV; siêu cao áp ≥ 400 kV'
  ]
},

{
  id: 2, ch: 'C3', weight: 3,
  title: 'Ảnh hưởng của nhiệt độ phát nóng tới thông số KCĐ',
  q: 'Trình bày các ảnh hưởng của nhiệt độ phát nóng lên các thông số của khí cụ điện?',
  tags: ['phát nóng', 'cách điện', 'tuổi thọ', '8°C'],
  html: `
  <p>Khi làm việc, trong KCĐ luôn có tổn hao năng lượng biến thành nhiệt. Nhiệt độ phát nóng <b>θ</b> và độ chênh nhiệt <b>τ = θ – θ₀</b> quyết định trực tiếp độ tin cậy và tuổi thọ thiết bị. Ảnh hưởng chia theo từng nhóm vật liệu:</p>

  <h4>1. Vật liệu cách điện (quan trọng nhất)</h4>
  <ul>
    <li>Nhiệt độ tăng làm cách điện <b>già hóa</b>: độ bền cơ, độ bền điện giảm, tổn hao điện môi tăng, dễ đánh thủng và phóng điện bề mặt.</li>
    <li><b>Quy tắc 8°C:</b> nhiệt độ cách điện tăng thêm 8°C so với nhiệt độ cho phép ở chế độ dài hạn thì <b>tuổi thọ giảm khoảng 50%</b> (giảm theo cấp số nhân).</li>
    <li>Với chất dẻo, cao su, giấy tẩm: mềm, chảy, biến dạng, sinh khí — có thể gây cháy nổ.</li>
  </ul>

  <h4>2. Vật liệu dẫn điện (Cu, Al)</h4>
  <ul>
    <li>Điện trở suất tăng theo nhiệt độ: <span class="fml">ρ = ρ₂₀[1 + α(θ – 20°C)]</span> → tổn hao I²R tăng → phát nóng tăng (vòng xoắn thuận, có thể mất ổn định nhiệt).</li>
    <li>Độ bền cơ giảm mạnh: với đồng, tăng từ 100°C lên 250°C thì <b>độ bền cơ giảm khoảng 40%</b>. Vì vậy khi ngắn mạch, lực điện động rất dễ làm thanh dẫn biến dạng, gãy.</li>
    <li>Hiện tượng <b>từ biến mềm</b>, chảy nhão mối hàn, giảm lực ép của lò xo đồng.</li>
  </ul>

  <h4>3. Tiếp điểm</h4>
  <ul>
    <li>Nhiệt độ cao thúc đẩy <b>oxy hóa</b> bề mặt → lớp oxit có điện trở suất lớn → R<sub>tx</sub> tăng → phát nóng càng tăng.</li>
    <li>Mềm vật liệu, giảm lực ép của lò xo → dễ <b>hàn dính</b>, nóng chảy, mài mòn nhanh, tăng điện trở tiếp xúc.</li>
  </ul>

  <h4>4. Vật liệu sắt từ và lò xo</h4>
  <ul>
    <li>Mạch từ: từ trở thay đổi, tổn hao sắt từ tăng, có thể mất từ tính khi vượt nhiệt độ Curie → <b>lực hút điện từ giảm</b>.</li>
    <li>Lò xo: mất tính đàn hồi khi bị đốt nóng lâu → lực ép tiếp điểm và lực phản hồi của nam châm điện giảm.</li>
  </ul>

  <h4>5. Giới hạn cho phép</h4>
  <p>Độ chênh nhiệt cho phép: <b>τ = 35°C</b> ở vùng ôn đới, <b>τ = 50°C</b> ở vùng nhiệt đới (như Việt Nam). Nhiệt độ phát nóng còn phụ thuộc chế độ làm việc (dài hạn, ngắn hạn, ngắn hạn lặp lại).</p>
  <p><b>Kết luận:</b> nhiệt độ phát nóng là thông số quyết định độ tin cậy của KCĐ; mọi tính toán thiết kế (tiết diện thanh dẫn, mật độ dòng, kích thước cuộn dây, lực ép tiếp điểm) đều phải xuất phát từ điều kiện phát nóng cho phép.</p>`,
  key: [
    'Cách điện: tăng 8°C → tuổi thọ giảm 50%',
    'Đồng: 100°C → 250°C thì độ bền cơ giảm ~40%',
    'Tiếp điểm: oxy hóa, Rtx tăng, hàn dính; lò xo mất đàn hồi',
    'τ cho phép: 35°C ôn đới – 50°C nhiệt đới'
  ]
},

{
  id: 3, ch: 'C3', weight: 2,
  title: 'Các nhân tố ảnh hưởng tới tổn hao năng lượng',
  q: 'Các nhân tố ảnh hưởng đến tổn hao năng lượng trong TBĐ?',
  tags: ['tổn hao', 'tổn hao sắt', 'điện môi'],
  html: `
  <p>Tổn hao năng lượng trong thiết bị điện gồm ba dạng chính: <b>tổn hao trong chi tiết dẫn điện</b>, <b>tổn hao trong chi tiết sắt từ</b> và <b>tổn hao điện môi</b>. Mỗi dạng chịu ảnh hưởng của các nhân tố khác nhau.</p>

  <h4>1. Tổn hao trong chi tiết dẫn điện</h4>
  <p><span class="fml">W = ∫ i²R dt → P = I²R</span></p>
  <ul>
    <li><b>Dòng điện tải:</b> tổn hao tỉ lệ bình phương dòng điện → quá tải làm tổn hao tăng vọt.</li>
    <li><b>Điện trở suất và kích thước:</b> vật liệu (Cu, Al, hợp kim), tiết diện, chiều dài thanh dẫn.</li>
    <li><b>Điện trở tiếp xúc R<sub>tx</sub>:</b> do lực ép, vật liệu, bề mặt, số điểm tiếp xúc — thường là nơi phát nóng cục bộ lớn nhất.</li>
    <li><b>Tần số:</b> hiệu ứng mặt ngoài (skin effect) và hiệu ứng gần làm dòng dồn ra bề mặt → R tăng khi f cao.</li>
    <li><b>Vị trí lắp đặt:</b> dây dẫn đơn độc hay gần dây khác có dòng điện (hiệu ứng gần, tổn hao phụ).</li>
  </ul>

  <h4>2. Tổn hao trong chi tiết sắt từ</h4>
  <ul>
    <li><b>Tổn hao từ trễ:</b> phụ thuộc vật liệu, từ cảm B và tần số f: <span class="fml">P<sub>h</sub> ≈ k<sub>h</sub>.f.B<sup>n</sup></span> (n ≈ 1,6–2,2).</li>
    <li><b>Tổn hao dòng xoáy:</b> <span class="fml">P<sub>x</sub> ≈ k<sub>x</sub>.f².B².Δ²</span> với Δ là chiều dày lá thép → dùng lá thép mỏng, cán nguội, pha silic để giảm.</li>
    <li>Ảnh hưởng: từ cảm B (do điện áp, số vòng, khe hở), tần số nguồn, chất lượng vật liệu, kết cấu mạch từ (ghép lá hay khối đặc).</li>
  </ul>

  <h4>3. Tổn hao điện môi</h4>
  <p><span class="fml">P<sub>đm</sub> = U².ω.C.tanδ</span></p>
  <ul>
    <li>Điện áp đặt vào, tần số, điện dung C, hệ số tổn hao tanδ của vật liệu.</li>
    <li><b>Nhiệt độ và độ ẩm:</b> độ ẩm làm tanδ tăng mạnh → cách điện bị phát nóng cục bộ, dẫn tới đánh thủng (đặc biệt ở thiết bị cao áp).</li>
    <li>Tạp chất, bọt khí trong cách điện rắn, chất lượng gia công.</li>
  </ul>

  <h4>4. Nhân tố vận hành – môi trường</h4>
  <ul>
    <li>Nhiệt độ môi trường, thông gió, độ cao lắp đặt (giảm khả năng tản nhiệt).</li>
    <li>Mất cân pha, sóng hài bậc cao, quá điện áp, dòng ngắn mạch.</li>
    <li>Chất lượng lắp ráp: tiếp xúc bulông không đủ lực, mạ tiếp xúc kém, bụi bẩn.</li>
  </ul>`,
  key: [
    'Ba dạng: dẫn điện (I²R), sắt từ (từ trễ + dòng xoáy), điện môi (U²ωC.tanδ)',
    'Tổn hao sắt: Ph ~ f, Px ~ f² → giảm bằng lá thép mỏng, silic',
    'Rtx và độ ẩm là hai nhân tố thực tế hay bị bỏ qua nhất'
  ]
},

{
  id: 4, ch: 'C3', weight: 2,
  title: 'Ba phương thức trao đổi nhiệt trong TBĐ',
  q: 'Đặc điểm các phương pháp trao đổi nhiệt trong TBĐ?',
  tags: ['dẫn nhiệt', 'đối lưu', 'bức xạ'],
  html: `
  <p>Nhiệt sinh ra trong thiết bị được truyền ra môi trường theo <b>ba phương thức đồng thời</b>: dẫn nhiệt, đối lưu và bức xạ. Trong tính toán thường gộp đối lưu và bức xạ thành <b>hệ số tỏa nhiệt tổng hợp</b>.</p>

  <h4>1. Dẫn nhiệt</h4>
  <ul>
    <li><b>Bản chất:</b> truyền nhiệt trong lòng vật rắn (hoặc chất lỏng/khí đứng yên) do chênh lệch nhiệt độ, không kèm chuyển dời khối vật chất.</li>
    <li><b>Định luật Fourier:</b> <span class="fml">q = –λ.(dθ/dx).S</span>; λ là hệ số dẫn nhiệt (W/m.°C).</li>
    <li><b>Đặc điểm:</b> quyết định <b>phân bố nhiệt bên trong</b> vật thể (thanh dẫn, lõi thép, cuộn dây). Vật liệu dẫn điện tốt thường dẫn nhiệt tốt (Cu λ ≈ 390 W/m.°C).</li>
    <li>Trong TBĐ: dẫn nhiệt là cơ chế chủ yếu từ điểm phát nóng (tiếp xúc, cuộn dây) ra bề mặt vỏ.</li>
  </ul>

  <h4>2. Đối lưu</h4>
  <ul>
    <li><b>Bản chất:</b> truyền nhiệt do chuyển động của khối chất lỏng/khí: phần tử nóng nhẹ đi lên, phần tử nguội nặng đi xuống.</li>
    <li><b>Định luật Newton:</b> <span class="fml">Q = α<sub>đl</sub>.S.τ</span> với τ = θ – θ₀.</li>
    <li><b>Phân loại:</b> đối lưu tự nhiên (nhờ chênh nhiệt) và đối lưu cưỡng bức (quạt, gió, bơm dầu).</li>
    <li><b>Đặc điểm:</b> α<sub>đl</sub> phụ thuộc hướng và vị trí bề mặt (mặt ngang nóng hướng lên thoát nhiệt tốt nhất), chiều cao, nhiệt độ, tốc độ gió, độ nhớt môi trường. Đối lưu cưỡng bức cho α lớn gấp nhiều lần tự nhiên → được dùng trong thiết bị công suất lớn.</li>
  </ul>

  <h4>3. Bức xạ nhiệt</h4>
  <ul>
    <li><b>Bản chất:</b> truyền nhiệt bằng sóng điện từ, không cần môi trường trung gian.</li>
    <li><b>Định luật Stefan–Boltzmann:</b> <span class="fml">Q = ε.σ.S.(T⁴ – T₀⁴)</span>, σ = 5,67.10⁻⁸ W/m².K⁴.</li>
    <li><b>Đặc điểm:</b> tỉ lệ với lũy thừa bậc 4 của nhiệt độ tuyệt đối → <b>càng nóng càng quan trọng</b>; phụ thuộc hệ số phát xạ ε (bề mặt sơn đen ε ≈ 0,9; nhôm bóng ε ≈ 0,05). Vì vậy vỏ thiết bị thường sơn màu tối để tăng tản nhiệt bằng bức xạ.</li>
  </ul>

  <h4>4. Ứng dụng trong tính toán</h4>
  <p>Công suất tản nhiệt tổng: <span class="fml">P = α.S.τ</span> với <span class="fml">α = α<sub>đl</sub> + α<sub>bx</sub></span>; trong đề bài thường cho trực tiếp <b>K<sub>T</sub></b> (W/m².°C) gọi là hệ số tỏa nhiệt. Phương trình cân bằng nhiệt của vật thể đồng nhất: <span class="fml">P.dt = G.C.dτ + K<sub>T</sub>.S.τ.dt</span>.</p>`,
  key: [
    'Dẫn nhiệt: Fourier q = –λ(dθ/dx)S → phân bố nhiệt bên trong',
    'Đối lưu: Newton Q = α.S.τ → tự nhiên / cưỡng bức',
    'Bức xạ: Stefan–Boltzmann Q = εσS(T⁴ – T₀⁴) → trội khi nhiệt độ cao',
    'Gộp: α = αđl + αbx, thực tế dùng KT (W/m²°C)'
  ]
},

{
  id: 5, ch: 'C2', weight: 3,
  title: 'Các loại tiếp xúc điện và yêu cầu',
  q: 'Đặc điểm của các loại tiếp xúc điện và yêu cầu của chúng?',
  tags: ['tiếp xúc cố định', 'đóng mở', 'trượt', 'điểm–đường–mặt'],
  html: `
  <p><b>Tiếp xúc điện</b> là chỗ tiếp giáp giữa hai vật dẫn để dòng điện chạy từ vật này sang vật kia; bề mặt chỗ tiếp giáp gọi là <b>bề mặt tiếp xúc điện</b>.</p>

  <h4>1. Phân loại theo mối liên kết</h4>
  <table class="tb">
    <tr><th>Loại</th><th>Đặc điểm</th><th>Yêu cầu chính</th></tr>
    <tr>
      <td><b>Cố định</b><br>(bulông, rivê, hàn)</td>
      <td>Không tháo lắp trong vận hành; tiếp xúc lâu dài, dòng lớn (thanh cái, đầu cực máy biến áp).</td>
      <td>R<sub>tx</sub> nhỏ và <b>ổn định</b> theo thời gian; chống oxy hóa, chống ăn mòn điện hóa; đủ lực ép.</td>
    </tr>
    <tr>
      <td><b>Đóng – mở</b><br>(tiếp điểm thiết bị đóng cắt)</td>
      <td>Làm dòng điện chạy/ngừng chạy; chịu hồ quang, va đập, mài mòn điện và cơ khi thao tác.</td>
      <td>Chịu hồ quang, chống hàn dính, độ bền điện – cơ cao, R<sub>tx</sub> nhỏ khi đóng, dập hồ quang nhanh.</td>
    </tr>
    <tr>
      <td><b>Trượt</b><br>(chổi than – vành góp)</td>
      <td>Vật dẫn này trượt trên bề mặt vật dẫn kia; tiếp xúc liên tục nhưng có mài mòn cơ học.</td>
      <td>Hệ số ma sát nhỏ, mài mòn ít, R<sub>tx</sub> ổn định, không tia lửa, tản nhiệt tốt.</td>
    </tr>
  </table>

  <h4>2. Phân loại theo hình dạng chỗ tiếp xúc</h4>
  <ul>
    <li><b>Tiếp xúc điểm:</b> hai vật chỉ tiếp xúc ở một điểm hoặc diện tích rất nhỏ (cầu–mặt phẳng, nón–mặt phẳng). Diện tích thực bé, R<sub>tx</sub> lớn nhất nhưng dễ tạo lực ép lớn cục bộ.</li>
    <li><b>Tiếp xúc đường:</b> tiếp xúc theo một đường (trụ–mặt phẳng, trụ–trụ). Trung gian giữa điểm và mặt.</li>
    <li><b>Tiếp xúc mặt:</b> tiếp xúc trên diện tích rộng (mặt phẳng–mặt phẳng). R<sub>tx</sub> nhỏ nhất nhưng khó đảm bảo tiếp xúc đều, phụ thuộc độ phẳng và lực ép.</li>
  </ul>
  <p>Hệ số hình dạng trong công thức thực nghiệm: <b>m = 1</b> (mặt), <b>m = 0,7</b> (đường), <b>m = 0,5</b> (điểm).</p>

  <h4>3. Yêu cầu chung với tiếp xúc điện</h4>
  <ul>
    <li><b>Điện trở tiếp xúc R<sub>tx</sub> nhỏ và ổn định</b> — yêu cầu quan trọng nhất, quyết định phát nóng và tổn hao.</li>
    <li>Chịu được dòng định mức lâu dài và dòng ngắn mạch (ổn định nhiệt, ổn định lực điện động).</li>
    <li>Chống hàn dính, chịu hồ quang, mài mòn ít, tuổi thọ điện – cơ cao.</li>
    <li>Lực ép đủ lớn và không bị giảm theo thời gian (lò xo tốt, vật liệu không bị già hóa).</li>
    <li>Vật liệu dẫn điện – dẫn nhiệt tốt, ít oxy hóa, dễ gia công, giá thành hợp lý.</li>
    <li>Kết cấu gọn, dễ kiểm tra – bảo trì, thao tác dứt khoát.</li>
  </ul>`,
  key: [
    'Theo liên kết: cố định – đóng mở – trượt (mỗi loại có cơ chế hư hỏng khác nhau)',
    'Theo hình dạng: điểm (m=0,5), đường (m=0,7), mặt (m=1)',
    'Yêu cầu cốt lõi: Rtx nhỏ và ổn định; đủ lực ép; chịu hồ quang, chống hàn dính'
  ]
},

{
  id: 6, ch: 'C2', weight: 3,
  title: 'Các yếu tố ảnh hưởng điện trở tiếp xúc',
  q: 'Điện trở tiếp xúc phụ thuộc vào yếu tố gì?',
  tags: ['Rtx', 'lực ép', 'công thức'],
  html: `
  <p>Diện tích tiếp xúc biểu kiến: <span class="fml">S<sub>bk</sub> = a.l</span></p>
  <p>Do bề mặt luôn có độ nhấp nhô nên <b>diện tích tiếp xúc thực nhỏ hơn rất nhiều</b>; dòng điện chỉ chạy qua các điểm tiếp xúc thực và bị "thắt" lại → sinh ra điện trở tiếp xúc.</p>

  <h4>1. Công thức</h4>
  <p><b>Thực nghiệm:</b> <span class="fml">R<sub>tx</sub> = K / F<sup>m</sup></span></p>
  <p><b>Giải tích (tiếp xúc điểm) – công thức (2.3) trong slide:</b> <span class="fml">R<sub>tx</sub> = ρ / √(F.n/(δ<sub>d</sub>.π))</span> — ρ [Ω.cm], n số điểm tiếp xúc, F [kg], δ<sub>d</sub> [kg/cm²].</p>
  <p>Dạng tương đương: R<sub>tx</sub> = ρ.√(π.δ<sub>d</sub>/(F.n)). Nếu suy từ một điểm tiếp xúc tròn bán kính a = √(F/(π.δ<sub>d</sub>)) thì R = ρ/(2a), chia cho n điểm song song được ρ.√(π.δ<sub>d</sub>/F)/(2n) — khác hệ số so với (2.3) do quy ước n và hệ số hình dạng. <b>Khi làm bài dùng đúng công thức (2.3) của slide.</b></p>
  <p>Diện tích tiếp xúc thực tại một điểm: <span class="fml">S = F/δ<sub>d</sub></span>; nếu có n điểm thì tăng n lần.</p>

  <h4>2. Các yếu tố ảnh hưởng</h4>
  <ul>
    <li><b>Vật liệu làm tiếp điểm:</b> điện trở suất ρ, ứng suất chống dập nát δ<sub>d</sub>, khả năng tạo lớp oxit. Bạc, vàng, platin cho R<sub>tx</sub> nhỏ và ổn định; nhôm, thép có lớp oxit nên R<sub>tx</sub> lớn.</li>
    <li><b>Lực ép F:</b> F tăng → diện tích thực tăng, số điểm tiếp xúc tăng → <b>R<sub>tx</sub> giảm theo F<sup>–m</sup></b>. Đây là yếu tố điều chỉnh được khi thiết kế và bảo trì.</li>
    <li><b>Hình dạng – kiểu tiếp xúc:</b> điểm/đường/mặt ứng với m = 0,5/0,7/1.</li>
    <li><b>Số điểm tiếp xúc n:</b> n tăng → R<sub>tx</sub> giảm (tiếp điểm kiểu ngón, kiểu bắc cầu có nhiều điểm).</li>
    <li><b>Nhiệt độ:</b> nhiệt độ tăng làm vật liệu mềm hơn (giảm R<sub>tx</sub>) nhưng đồng thời đẩy nhanh oxy hóa (tăng R<sub>tx</sub>); thực tế R<sub>tx</sub> tăng dần theo thời gian do lớp oxit.</li>
    <li><b>Tình trạng bề mặt:</b> độ nhấp nhô, lớp oxit, bụi, dầu mỡ, vết cháy do hồ quang, mạ tiếp xúc (mạ bạc, mạ thiếc).</li>
    <li><b>Mật độ dòng điện:</b> mật độ lớn gây phát nóng cục bộ, nóng chảy điểm tiếp xúc, tăng R<sub>tx</sub>.</li>
    <li><b>Thời gian và môi trường:</b> rung động, ăn mòn, độ ẩm, khí ăn mòn làm R<sub>tx</sub> tăng theo tuổi thọ thiết bị.</li>
  </ul>

  <h4>3. Hệ quả</h4>
  <p>R<sub>tx</sub> lớn → phát nóng cục bộ tại tiếp điểm → oxy hóa nhanh hơn → R<sub>tx</sub> càng lớn (vòng xoắn) → có thể nóng chảy, hàn dính, cháy tiếp điểm. Vì vậy thiết kế luôn cố gắng: chọn vật liệu tốt, đủ lực ép, bề mặt sạch, mạ chống oxy hóa và kiểm tra R<sub>tx</sub> định kỳ.</p>`,
  key: [
    'Rtx = K/F^m; giải tích theo slide (2.3): Rtx = ρ/√(F.n/(δd.π))',
    'Sáu yếu tố: vật liệu, lực ép, hình dạng, nhiệt độ, bề mặt, mật độ dòng',
    'F tăng → S thực tăng → Rtx giảm; m = 0,5 / 0,7 / 1'
  ]
},

{
  id: 7, ch: 'C2', weight: 2,
  title: 'Các chế độ làm việc của tiếp điểm',
  q: 'Trình bày các chế độ (trạng thái) làm việc của tiếp điểm tiếp xúc.',
  tags: ['chế độ đóng', 'đóng cắt', 'ngắn mạch'],
  html: `
  <p>Tiếp điểm làm việc ở nhiều trạng thái khác nhau, mỗi trạng thái có cơ chế hư hỏng và yêu cầu riêng:</p>

  <h4>1. Chế độ đóng (làm việc dài hạn – mang tải)</h4>
  <ul>
    <li>Tiếp điểm đóng, dòng định mức chạy qua trong thời gian dài.</li>
    <li>Yêu cầu: <b>R<sub>tx</sub> nhỏ</b>, lực ép ổn định, phát nóng không vượt quá cho phép (τ ≤ 35–50°C tuỳ vùng).</li>
    <li>Hư hỏng đặc trưng: oxy hóa, tăng R<sub>tx</sub>, phát nóng, mềm và biến dạng tiếp điểm.</li>
  </ul>

  <h4>2. Chế độ đóng – cắt (thao tác có tải)</h4>
  <ul>
    <li>Xảy ra khi đóng hoặc cắt dòng tải: giữa hai tiếp điểm xuất hiện <b>hồ quang điện</b>.</li>
    <li>Tác động: mài mòn điện (bốc hơi, bắn tóe kim loại), cháy rỗ bề mặt, quá điện áp khi cắt, va đập cơ học khi đóng.</li>
    <li>Yêu cầu: buồng dập hồ quang tốt, tốc độ thao tác nhanh, vật liệu chịu hồ quang (W, Ag–W, gốm kim loại).</li>
  </ul>

  <h4>3. Chế độ ngắn mạch</h4>
  <ul>
    <li>Dòng ngắn mạch lớn gấp nhiều lần định mức (thường ~10 lần hoặc hơn) chạy qua tiếp điểm trong thời gian ngắn.</li>
    <li>Tác động: nhiệt độ tăng vọt tại điểm tiếp xúc → <b>nóng chảy, hàn dính</b>; lực điện động lớn làm biến dạng, bật tiếp điểm.</li>
    <li>Yêu cầu: ổn định nhiệt và <b>ổn định lực điện động</b>, khả năng chịu dòng xung kích, cơ cấu giữ tiếp điểm chắc.</li>
  </ul>

  <h4>4. Chế độ không tải (đóng – cắt không có dòng)</h4>
  <ul>
    <li><b>Cầu dao:</b> đóng cắt không tải hoặc <b>tải nhỏ</b> (nhờ lưỡi dao phụ) — chỉ mài mòn cơ khí và hồ quang nhỏ.</li>
    <li><b>Dao cách ly:</b> tuyệt đối <b>không đóng cắt dòng tải</b> (không có buồng dập hồ quang) — chỉ tạo khoảng cách an toàn.</li>
    <li>Yêu cầu: độ bền cơ, thao tác dứt khoát, khoảng cách cách điện an toàn.</li>
  </ul>

  <h4>5. Chế độ quá tải</h4>
  <ul>
    <li>Dòng lớn hơn định mức nhưng chưa phải ngắn mạch, kéo dài → phát nóng tích lũy, giảm tuổi thọ, có thể dẫn tới hàn dính.</li>
    <li>Đây là chế độ mà rơ le nhiệt / móc bảo vệ quá tải phải tác động.</li>
  </ul>
  <div class="note">Cách trả lời gọn khi thi: nêu <b>4 chế độ</b> (đóng dài hạn – đóng cắt có tải – ngắn mạch – không tải), mỗi chế độ nêu 1 dòng tác động + 1 dòng yêu cầu; thêm chế độ quá tải nếu còn thời gian.</div>`,
  key: [
    'Đóng dài hạn: Rtx nhỏ, phát nóng ≤ cho phép',
    'Đóng cắt: hồ quang, mài mòn điện, quá điện áp',
    'Ngắn mạch: hàn dính + lực điện động',
    'Không tải (DCL): chỉ mài mòn cơ'
  ]
},

{
  id: 8, ch: 'C2', weight: 2,
  title: 'Cấp cách điện của thiết bị điện',
  q: 'Trình bày các cấp độ cách điện của thiết bị điện và lấy ví dụ minh họa.',
  tags: ['cách điện', 'cấp điện áp', 'vật liệu cách điện'],
  html: `
  <p>"Cấp cách điện" được hiểu theo ba góc: <b>theo cấp điện áp</b>, <b>theo vật liệu cách điện</b> và <b>theo mức chịu xung</b>.</p>

  <h4>1. Theo cấp điện áp</h4>
  <p>Theo thang phân loại dùng trong môn học (slide): hạ áp &lt; 3 kV; trung áp 3–36 kV; cao áp 36–&lt;400 kV; siêu cao áp ≥ 400 kV. Theo TCVN/IEC thì hạ áp ≤ 1 kV, trung áp đến 35 kV.</p>
  <table class="tb">
    <tr><th>Cấp (theo slide)</th><th>Điện áp danh định thực tế</th><th>Ví dụ thiết bị – cách điện điển hình</th></tr>
    <tr><td>Hạ áp</td><td>≤ 1 kV (0,4; 0,69 kV)</td><td>Aptomat 400 V vỏ nhựa; cầu dao 500 V đế sứ; contactor 380 V</td></tr>
    <tr><td>Trung áp</td><td>3–36 kV (6, 10, 22, 35 kV)</td><td>Tủ hợp bộ 24 kV cách điện epoxy/SF6; cầu chì cao áp; DCL 35 kV sứ đỡ</td></tr>
    <tr><td>Cao áp</td><td>36–&lt;400 kV (110, 220 kV)</td><td>Máy cắt SF6 220 kV; sứ xuyên 110 kV; BI, BU cao áp</td></tr>
    <tr><td>Siêu cao áp</td><td>≥ 400 kV (500 kV)</td><td>Máy cắt GIS 500 kV; chuỗi sứ 500 kV</td></tr>
  </table>

  <h4>2. Theo vật liệu cách điện</h4>
  <ul>
    <li><b>Cách điện khí:</b> không khí (khoảng cách pha–pha, pha–đất), SF6 (máy cắt, GIS), N₂, CO₂. Ưu: tự phục hồi; nhược: phải đủ khoảng cách hoặc áp suất.</li>
    <li><b>Cách điện lỏng:</b> dầu máy biến áp (vừa cách điện vừa dập hồ quang), dầu silicon. Phải kiểm tra độ ẩm, độ bền điện, hàm lượng khí.</li>
    <li><b>Cách điện rắn:</b> sứ, thủy tinh, epoxy, giấy tẩm dầu, nhựa phenolit, cao su silicon, mica. Ưu: gọn; nhược: không tự phục hồi sau khi bị đánh thủng.</li>
    <li><b>Cách điện hỗn hợp:</b> rắn + khí (GIS), rắn + dầu (ống dẫn dầu – giấy), rắn + chân không.</li>
  </ul>

  <h4>3. Theo mức chịu xung (cấp cách điện danh định)</h4>
  <ul>
    <li><b>U<sub>m</sub></b> – điện áp làm việc lớn nhất của lưới mà cách điện chịu được lâu dài.</li>
    <li><b>Điện áp chịu xung sét (BIL)</b> – biên độ xung 1,2/50 µs mà cách điện chịu được, ví dụ 10 kV → 75 kV; 24 kV → 125 kV; 110 kV → 450/550 kV.</li>
    <li><b>Điện áp chịu xung thao tác</b> – quan trọng với lưới ≥ 220 kV.</li>
    <li><b>Khoảng cách cách điện</b> (phase–phase, phase–earth) và <b>dòng rò bề mặt</b> (đặc biệt với cách điện ngoài trời, vùng nhiễm mặn/bụi).</li>
  </ul>

  <h4>4. Ví dụ minh họa đầy đủ</h4>
  <ul>
    <li>Cầu dao hạ áp 500 V: lưỡi dao đồng, <b>đế sứ</b>, khoảng cách tiếp điểm ~10 mm, không cần buồng dập lớn.</li>
    <li>Aptomat 400 V: vỏ nhựa đúc, cách điện chính bằng nhựa + khoảng hở không khí trong buồng dập.</li>
    <li>Tủ hợp bộ trung áp 24 kV: thanh cái bọc epoxy, ngăn cách bằng <b>không khí hoặc SF6</b>, sứ xuyên epoxy.</li>
    <li>Máy cắt 220 kV: <b>SF6</b> ở áp suất 4–6 bar làm cách điện và dập hồ quang, sứ composite đỡ.</li>
  </ul>`,
  key: [
    'Theo điện áp: hạ áp ≤1kV; trung áp 3–35kV; cao áp 110–220kV; siêu cao ≥500kV',
    'Theo vật liệu: khí (không khí, SF6) – lỏng (dầu) – rắn (sứ, epoxy, giấy tẩm)',
    'Theo mức chịu xung: Um, BIL (1,2/50 µs), xung thao tác',
    'Ví dụ: aptomat 400V vỏ nhựa; MC 220kV cách điện SF6'
  ]
},

{
  id: 9, ch: 'C2', weight: 3,
  title: 'Hàn dính tiếp điểm: nguyên nhân và khắc phục',
  q: 'Nguyên nhân hàn dính của các tiếp điểm và các biện pháp khắc phục?',
  tags: ['hàn dính', 'ngắn mạch', 'vật liệu tiếp điểm'],
  html: `
  <p><b>Hàn dính</b> là hiện tượng hai tiếp điểm bị nóng chảy cục bộ tại vùng tiếp xúc rồi gắn chặt vào nhau, không thể mở ra khi cắt điện — làm thiết bị mất khả năng cắt, gây sự cố lan rộng.</p>

  <h4>1. Nguyên nhân</h4>
  <ul>
    <li><b>Dòng ngắn mạch lớn:</b> mật độ dòng tại điểm tiếp xúc tăng vọt → nhiệt lượng I²R<sub>tx</sub> lớn → kim loại đạt nhiệt độ nóng chảy. Đây là nguyên nhân phổ biến nhất.</li>
    <li><b>Lực ép tiếp điểm không đủ:</b> lò xo yếu, mỏi, rỉ, gãy; lắp đặt sai hành trình → diện tích tiếp xúc thực nhỏ, R<sub>tx</sub> lớn.</li>
    <li><b>R<sub>tx</sub> lớn do bề mặt:</b> oxy hóa, bẩn, rỗ, mòn, lớp mạ bong, dầu mỡ.</li>
    <li><b>Vật liệu tiếp điểm không phù hợp:</b> nhiệt độ nóng chảy thấp, khả năng chịu hồ quang kém (đồng nguyên chất, nhôm).</li>
    <li><b>Hồ quang cháy lâu:</b> buồng dập kém, tốc độ cắt chậm, hồ quang đốt nóng và làm chảy bề mặt tiếp điểm.</li>
    <li><b>Đóng cắt nhiều lần dòng lớn / đóng vào ngắn mạch:</b> năng lượng hồ quang và nhiệt tích lũy.</li>
    <li><b>Va đập – rung động:</b> tiếp điểm nảy, tạo hồ quang nhiều lần trong một lần đóng (hiện tượng "đóng nhảy").</li>
    <li><b>Mất pha, quá tải kéo dài:</b> dòng dồn sang các pha còn lại.</li>
  </ul>

  <h4>2. Biện pháp khắc phục</h4>
  <ul>
    <li><b>Chọn vật liệu chịu hồ quang:</b> hợp kim gốm (Ag–W, Ag–Ni, Ag–CdO), vonfram cho tiếp điểm đóng cắt dòng lớn; bạc cho dòng nhỏ cần R<sub>tx</sub> ổn định.</li>
    <li><b>Đảm bảo lực ép:</b> thiết kế lò xo đủ lực, kiểm tra định kỳ lực ép và hành trình; thay lò xo khi mỏi/rỉ.</li>
    <li><b>Giảm R<sub>tx</sub>:</b> gia công bề mặt, mạ chống oxy hóa (Ag, Sn), vệ sinh tiếp điểm, dùng tiếp điểm tự làm sạch (kiểu ngón, bắc cầu).</li>
    <li><b>Dập hồ quang nhanh:</b> buồng dập dàn, thổi từ, khe hở quanh co, tăng tốc độ tiếp điểm → giảm thời gian cháy hồ quang.</li>
    <li><b>Hạn chế dòng ngắn mạch:</b> chọn aptomat/cầu chì đúng, dùng cuộn kháng, phối hợp bảo vệ có chọn lọc.</li>
    <li><b>Chống nảy tiếp điểm:</b> cơ cấu giảm chấn, lò xo tiếp điểm phụ, thiết kế hành trình hợp lý.</li>
    <li><b>Bảo trì – vận hành:</b> kiểm tra định kỳ, siết lại mối nối, cân pha, không đóng cắt quá số lần cho phép, xử lý ngay khi phát hiện phát nóng bất thường.</li>
  </ul>`,
  key: [
    'Nguyên nhân chính: dòng NM lớn + lực ép yếu + Rtx lớn + vật liệu kém chịu hồ quang',
    'Khắc phục: vật liệu gốm kim loại, đủ lực ép, dập hồ quang nhanh, hạn chế dòng NM, bảo trì'
  ]
},

{
  id: 10, ch: 'C2', weight: 2,
  title: 'Độ mòn của tiếp điểm phụ thuộc yếu tố nào',
  q: 'Độ mòn của các tiếp điểm phụ thuộc vào yếu tố nào?',
  tags: ['mài mòn điện', 'mài mòn cơ', 'oxy hóa'],
  html: `
  <p>Độ mòn tiếp điểm là sự hao hụt vật liệu bề mặt theo thời gian, làm thay đổi hình dạng, tăng R<sub>tx</sub> và cuối cùng mất khả năng làm việc. Có <b>ba cơ chế mòn</b>:</p>

  <h4>1. Mòn điện (quan trọng nhất với tiếp điểm đóng cắt)</h4>
  <ul>
    <li><b>Giá trị dòng điện đóng/cắt:</b> năng lượng hồ quang tỉ lệ với dòng và thời gian cháy.</li>
    <li><b>Số lần thao tác:</b> mòn tích lũy tỉ lệ với số lần đóng cắt.</li>
    <li><b>Thời gian và chiều dài hồ quang:</b> hồ quang cháy lâu, kéo dài → bốc hơi, bắn tóe kim loại nhiều.</li>
    <li><b>Vật liệu tiếp điểm:</b> nhiệt độ nóng chảy, độ bền hồ quang, độ dẫn điện.</li>
    <li><b>Môi trường dập hồ quang:</b> không khí, dầu, SF6, chân không — quyết định tốc độ làm nguội và mài mòn.</li>
    <li><b>Quá điện áp và tính chất tải:</b> tải cảm kháng, tải có dòng khởi động lớn làm hồ quang mạnh hơn.</li>
  </ul>

  <h4>2. Mòn cơ</h4>
  <ul>
    <li><b>Lực ép và tốc độ va đập</b> khi đóng; hành trình và số lần thao tác.</li>
    <li><b>Độ cứng, độ dẻo vật liệu</b>; chất lượng gia công bề mặt.</li>
    <li><b>Bụi, cát, rung động</b> trong môi trường công nghiệp.</li>
  </ul>

  <h4>3. Mòn hóa</h4>
  <ul>
    <li><b>Oxy hóa:</b> ở 20–30°C đã hình thành lớp oxit dày ~25.10⁻⁶ mm; nhiệt độ cao làm lớp oxit dày nhanh.</li>
    <li><b>Ăn mòn điện hóa:</b> hai kim loại khác điện thế tiếp xúc + có ẩm → kim loại có điện thế âm hơn bị ăn mòn trước.</li>
    <li><b>Khí ăn mòn, hơi nước, muối biển</b> (vùng ven biển), mỡ bẩn.</li>
  </ul>

  <h4>4. Yếu tố vận hành</h4>
  <ul>
    <li>Quá tải kéo dài, mất pha, ngắn mạch lặp lại.</li>
    <li>Tần số đóng cắt vượt quá cho phép; đóng cắt không đúng quy trình.</li>
    <li>Nhiệt độ môi trường cao, thông gió kém; lắp đặt sai (tiếp xúc không đều, lệch trục).</li>
  </ul>
  <div class="note"><b>Hệ quả – dấu hiệu nhận biết:</b> bề mặt tiếp điểm rỗ, sần, đổi màu, có vết cháy; R<sub>tx</sub> tăng; phát nóng cục bộ; tiếng kêu khi đóng cắt. Khi mòn quá giới hạn phải thay tiếp điểm, không chỉ vệ sinh.</div>`,
  key: [
    'Ba cơ chế: mòn điện (hồ quang), mòn cơ (va đập), mòn hóa (oxy hóa/ăn mòn điện hóa)',
    'Mòn điện phụ thuộc: dòng, số lần thao tác, thời gian hồ quang, vật liệu, môi trường dập',
    'Lớp oxit ở 20–30°C đã dày ~25.10⁻⁶ mm'
  ]
},

{
  id: 11, ch: 'C1', weight: 3,
  title: 'Hồ quang điện: phát sinh, dập tắt, đặc điểm',
  q: 'Trình bày các nguyên nhân phát sinh, dập tắt hồ quang điện và các đặc điểm của hồ quang điện?',
  tags: ['ion hóa', 'tái hợp', 'khuếch tán', '5000–6000°C'],
  html: `
  <h4>1. Khái niệm</h4>
  <p>Hồ quang điện là hiện tượng <b>phóng điện trong chất khí</b> với mật độ dòng điện rất lớn (khoảng 10²–10³ A/mm²), nhiệt độ rất cao (khoảng 5000–6000°C, lõi có thể cao hơn) và thường kèm hiện tượng phát sáng. Hồ quang có ích trong hàn điện, luyện thép; có hại khi đóng cắt thiết bị điện vì đốt cháy tiếp điểm.</p>

  <h4>2. Nguyên nhân phát sinh (các dạng ion hóa)</h4>
  <ul>
    <li><b>Phát xạ điện tử nhiệt (phát xạ nhiệt điện tử):</b> khi tiếp điểm bắt đầu mở, lực nén giảm → R<sub>tx</sub> tăng → dòng bị thắt → mật độ dòng lớn → cực âm nóng đỏ, điện tử tự do nhận năng lượng và bật ra khỏi bề mặt catốt.</li>
    <li><b>Tự phát xạ điện tử (phát xạ điện trường):</b> khi khe hở còn rất bé, cường độ điện trường ở cực âm có thể đạt hàng triệu V/cm → kéo điện tử ra khỏi catốt ngay cả khi nhiệt độ chưa cao.</li>
    <li><b>Ion hóa do va chạm:</b> điện tử được gia tốc trong điện trường mạnh, va chạm với phân tử khí làm bật điện tử và tạo ion dương; quá trình này tiếp diễn (ion hóa thác lũ) làm mật độ hạt mang điện tăng nhanh.</li>
    <li><b>Ion hóa do nhiệt:</b> nhiệt độ hồ quang cao làm phân li phân tử thành nguyên tử và ion hóa tiếp; số ion tăng theo nhiệt độ.</li>
  </ul>
  <p><b>Điều kiện phát sinh:</b> điện áp giữa hai điện cực ≥ điện áp cháy U<sub>ch</sub>; khe hở đủ nhỏ; mật độ hạt mang điện đủ lớn để duy trì phóng điện.</p>

  <h4>3. Nguyên nhân dập tắt (phản ion hóa)</h4>
  <p>Hồ quang tắt khi <b>quá trình phản ion hóa mạnh hơn quá trình ion hóa</b>, tức môi trường giữa hai điện cực mất tính dẫn điện. Hai hiện tượng phản ion:</p>
  <ul>
    <li><b>Tái hợp:</b> ion dương và điện tử va chạm tạo nguyên tử trung hòa. Tốc độ tái hợp <b>tỉ lệ nghịch với bình phương đường kính hồ quang</b>, <b>tăng khi hồ quang tiếp xúc với điện môi</b> và <b>tăng khi nhiệt độ hồ quang giảm</b>.</li>
    <li><b>Khuếch tán:</b> hạt mang điện di chuyển từ vùng mật độ cao (thân hồ quang) ra vùng xung quanh mật độ thấp. Điện tử khuếch tán nhanh hơn ion dương. Kéo dài ngọn lửa hồ quang làm tăng khuếch tán → hồ quang tắt nhanh.</li>
  </ul>

  <h4>4. Đặc điểm của hồ quang điện</h4>
  <ul>
    <li><b>Tính phi tuyến:</b> đặc tính V–A dốc — khi dòng tăng thì điện áp hồ quang giảm; hồ quang có "điện trở âm", dễ gây mất ổn định nếu nguồn không hạn dòng.</li>
    <li><b>Cấu trúc 3 vùng:</b> vùng catốt (rơi áp lớn, ~10–20 V), vùng thân (rơi áp tỉ lệ chiều dài), vùng anốt (rơi áp lớn). Tổng: <span class="fml">U<sub>hq</sub> = U<sub>K</sub> + U<sub>th</sub> + U<sub>A</sub></span>.</li>
    <li><b>Nhiệt độ rất cao, phát sáng mạnh</b>, gây mài mòn, nóng chảy, cháy vật liệu.</li>
    <li><b>Kéo dài hồ quang làm tăng U<sub>hq</sub></b> → đây là cơ sở của nhiều biện pháp dập hồ quang.</li>
    <li><b>Ở dòng xoay chiều</b>, dòng qua trị số 0 hai lần mỗi chu kỳ → có thời điểm thuận lợi để tắt tự nhiên.</li>
  </ul>`,
  key: [
    'Bốn dạng ion hóa: phát xạ nhiệt điện tử, tự phát xạ, va chạm, ion hóa do nhiệt',
    'Phản ion hóa: tái hợp (tỉ lệ nghịch d²) + khuếch tán (tăng khi kéo dài hồ quang)',
    'Đặc điểm: phi tuyến/điện trở âm, 3 vùng, 5000–6000°C, U tăng khi kéo dài'
  ]
},

{
  id: 12, ch: 'C1', weight: 3,
  title: 'Hồ quang một chiều và quá điện áp khi cắt',
  q: 'Các đặc trưng của hồ quang điện một chiều, các biện pháp giảm độ quá điện áp khi cắt dòng điện 1 chiều?',
  tags: ['DC', 'điểm cháy ổn định', 'quá điện áp', 'Ldi/dt'],
  html: `
  <h4>1. Phương trình mạch và đặc trưng</h4>
  <p>Mạch một chiều gồm nguồn U₀, điện trở R, điện cảm L và hồ quang R<sub>hq</sub>. Theo định luật Kirchhoff II:</p>
  <p class="fml">U₀ = i.R + L.(di/dt) + U<sub>hq</sub></p>
  <p>Khi hồ quang cháy ổn định thì i = const → di/dt = 0:</p>
  <p class="fml">U₀ = I.R + U<sub>hq</sub> &nbsp;→&nbsp; U<sub>hq</sub> = U₀ – I.R</p>
  <p>Trên đồ thị V–A, điểm cháy ổn định là <b>giao điểm</b> của đường đặc tính hồ quang với đường thẳng <b>U₀ – iR</b> (điểm B).</p>

  <h4>2. Điều kiện dập tắt hồ quang DC</h4>
  <p>Phải <b>loại bỏ điểm cháy ổn định</b>: nâng đường đặc tính hồ quang lên cao hơn đường nguồn, tức:</p>
  <p class="fml">U<sub>hq</sub> &gt; U₀ – i.R</p>
  <p>Hai cách thực hiện: <b>tăng chiều dài hồ quang</b> (kéo dài cơ khí, thổi từ, dàn dập) và <b>giảm nhiệt độ vùng hồ quang</b> (làm nguội bằng buồng dập, khí, dầu).</p>

  <h4>3. Quá điện áp khi cắt mạch DC</h4>
  <p>Tại thời điểm cắt, nếu dòng về 0 thì:</p>
  <p class="fml">u<sub>hq</sub> = U₀ – L.(di/dt) &nbsp;→&nbsp; ΔU = L.|di/dt|</p>
  <ul>
    <li><b>Cắt càng nhanh → di/dt càng lớn → quá điện áp càng lớn.</b> Với mạch có L lớn (cuộn dây nam châm, máy điện), ΔU có thể gấp nhiều lần U₀.</li>
    <li>Hệ quả: đánh thủng cách điện, hư hỏng thiết bị, phóng điện bề mặt, cháy tiếp điểm.</li>
  </ul>

  <h4>4. Biện pháp giảm quá điện áp</h4>
  <ul>
    <li><b>Mắc song song với tải một điện trở R:</b> tạo đường xả năng lượng từ trường, đơn giản nhưng có tổn hao thường trực.</li>
    <li><b>Mạch R–C nối tiếp:</b> tụ làm chậm tốc độ tăng điện áp, điện trở hạn chế dòng phóng → giảm cả biên độ và độ dốc quá áp.</li>
    <li><b>Diode mắc ngược (diode xả):</b> bình thường khóa, khi cắt dẫn dòng cảm ứng theo chiều thuận → kẹp điện áp ở mức nhỏ (0,7–1 V). Dùng phổ biến cho cuộn dây DC.</li>
    <li><b>Varistor (điện trở phi tuyến ZnO):</b> điện trở giảm mạnh khi điện áp vượt ngưỡng → hấp thụ năng lượng quá áp.</li>
    <li><b>Giảm tốc độ cắt / tăng chiều dài hồ quang có kiểm soát:</b> phân bố năng lượng trên nhiều đoạn hồ quang ngắn.</li>
    <li><b>Dùng buồng dập hồ quang kết hợp thổi từ</b> để rút ngắn thời gian cháy và giảm năng lượng tích lũy.</li>
  </ul>
  <div class="note"><b>Nhớ nhanh:</b> DC khó dập vì không có điểm dòng qua 0; muốn dập phải "nâng" đặc tính hồ quang lên trên đường nguồn; muốn giảm quá áp thì phải cho năng lượng L có đường xả (R, R–C, diode, varistor).</div>`,
  key: [
    'Điều kiện cháy ổn định: Uhq = U₀ – iR; dập khi Uhq > U₀ – iR',
    'Quá áp: ΔU = L.|di/dt| — cắt càng nhanh, quá áp càng lớn',
    'Giảm quá áp: R song song, R–C, diode ngược, varistor'
  ]
},

{
  id: 13, ch: 'C1', weight: 3,
  title: 'Hồ quang xoay chiều: phục hồi độ bền điện và điện áp',
  q: 'Các đặc trưng của hồ quang điện xoay chiều, quá trình phục hồi độ bền điện và phục hồi điện áp ở hồ quang điện xoay chiều.',
  tags: ['AC', 'dòng qua 0', 'Uch', 'phục hồi'],
  html: `
  <h4>1. Đặc trưng của hồ quang xoay chiều</h4>
  <ul>
    <li>Dòng điện và điện áp nguồn biến thiên tuần hoàn theo tần số lưới. Hồ quang là <b>điện trở phi tuyến</b> nên u và i của hồ quang <b>trùng pha</b>.</li>
    <li>Trong 1/4 chu kỳ đầu, điện áp hồ quang tăng nhanh đến trị số <b>U<sub>ch</sub></b> (điện áp cháy) thì hồ quang xuất hiện; sau đó U giảm dần và gần như không đổi khi dòng đạt cực đại (t = T/4).</li>
    <li>1/4 chu kỳ tiếp theo: dòng giảm, đến thời điểm tắt thì điện áp hồ quang tăng vọt rồi suy giảm về 0, dòng về 0.</li>
    <li><b>Mỗi nửa chu kỳ dòng đều đi qua 0</b> → hồ quang không được cấp năng lượng → phản ion hóa ở vùng điện cực rất mạnh → đây là <b>thời điểm thuận lợi để dập tắt</b>.</li>
    <li><b>Mạch thuần trở dễ dập hơn mạch thuần cảm:</b> khi i = 0, với tải trở thì u nguồn cũng bằng 0; với tải cảm thì u nguồn đang ở giá trị cực đại (u vượt trước i 90°) nên dễ cháy lại.</li>
  </ul>

  <h4>2. Quá trình phục hồi độ bền điện</h4>
  <ul>
    <li>Sau khi i = 0, khe hở giữa hai tiếp điểm bắt đầu <b>phản ion hóa</b>: tái hợp, khuếch tán, làm nguội, thổi khí.</li>
    <li><b>Độ bền điện của khe hở u<sub>b</sub>(t)</b> tăng dần từ 0. Tốc độ tăng phụ thuộc: môi trường dập (SF6 > dầu > không khí), áp suất, khoảng cách tiếp điểm, tốc độ tách tiếp điểm, mức độ làm nguội.</li>
    <li>Đại lượng đánh giá: <b>điện áp chọc thủng U<sub>ch.t</sub></b> — càng lớn thì mức cách điện của điện môi vùng hồ quang càng cao.</li>
  </ul>

  <h4>3. Quá trình phục hồi điện áp</h4>
  <ul>
    <li>Đồng thời, điện áp nguồn <b>đặt trở lại</b> trên khe hở: <b>u<sub>r</sub>(t)</b> — gọi là điện áp phục hồi.</li>
    <li>Đây là quá trình quá độ của mạch R–L–C (điện dung ký sinh của thanh dẫn, cuộn dây), thường dao động tần số cao với <b>hệ số quá điện áp</b> (có thể đạt 1,5–2 lần biên độ nguồn).</li>
  </ul>

  <h4>4. Điều kiện dập tắt</h4>
  <p>Hồ quang tắt hẳn khi trong suốt quá trình phục hồi:</p>
  <p class="fml">u<sub>b</sub>(t) &gt; u<sub>r</sub>(t)</p>
  <p>Nghĩa là <b>độ bền điện phục hồi nhanh hơn điện áp phục hồi</b>. Không chỉ so sánh trị số mà còn so sánh <b>tốc độ tăng</b> của hai đường. Nếu u<sub>r</sub> vượt u<sub>b</sub> tại bất kỳ thời điểm nào → hồ quang cháy lại (restrike).</p>
  <p>Từ đó, các biện pháp dập hồ quang AC đều nhằm: <b>tăng nhanh u<sub>b</sub></b> (làm nguội, thổi khí, tăng áp suất, tách tiếp điểm nhanh, môi trường có độ bền điện cao) và <b>giảm u<sub>r</sub></b> (điện trở song song, giảm dao động bằng R–C).</p>`,
  key: [
    'AC: u và i trùng pha; dòng qua 0 hai lần/chu kỳ là thời cơ dập',
    'Tải trở dễ dập hơn tải cảm (khi i=0, u nguồn = 0 so với u = max)',
    'Phục hồi độ bền điện ub(t) tăng do phản ion hóa',
    'Điều kiện dập: ub(t) > ur(t) cả về trị số và tốc độ tăng'
  ]
},

{
  id: 14, ch: 'C1', weight: 3,
  title: 'Các biện pháp dập tắt hồ quang điện',
  q: 'Trình bày các biện pháp dập tắt hồ quang?',
  tags: ['dập hồ quang', 'hạ áp', 'cao áp'],
  html: `
  <h4>1. Yêu cầu chung khi dập hồ quang</h4>
  <ul>
    <li>Dập tắt trong thời gian ngắn, hạn chế phạm vi cháy hồ quang nhỏ nhất.</li>
    <li>Tốc độ đóng – mở tiếp điểm lớn; năng lượng hồ quang sinh ra bé, điện trở hồ quang tăng nhanh.</li>
    <li>Tránh quá điện áp khi dập hồ quang; không gây ồn, không bắn vật liệu ra ngoài.</li>
  </ul>

  <h4>2. Nguyên tắc chung</h4>
  <p>Dựa trên bốn hướng: <b>kéo dài hồ quang</b> (tăng U<sub>hq</sub>), <b>làm nguội</b> (tăng tái hợp), <b>phân đoạn</b> thành nhiều hồ quang ngắn nối tiếp, và <b>thổi cưỡng bức</b> bằng từ trường/khí để đẩy hồ quang ra khỏi vùng tiếp điểm.</p>

  <h4>3. Biện pháp trong thiết bị hạ áp</h4>
  <ul>
    <li><b>Kéo dài hồ quang bằng cơ khí:</b> tăng hành trình, tốc độ tách tiếp điểm.</li>
    <li><b>Cuộn dây thổi từ kết hợp buồng dập:</b> từ trường của cuộn thổi đẩy hồ quang vào buồng dập, kéo dài và làm nguội.</li>
    <li><b>Buồng dập có khe hở quanh co (zigzag):</b> hồ quang bị uốn cong, kéo dài, mất nhiệt.</li>
    <li><b>Phân chia hồ quang thành nhiều đoạn ngắn:</b> dàn dập kim loại (aptomat xoay chiều) — mỗi tấm là một điện cực, tổng điện áp hồ quang tăng lên n lần.</li>
    <li><b>Tăng tốc độ chuyển động của tiếp điểm động</b> (lò xo tích năng, cơ cấu bật nhanh).</li>
    <li><b>Kết cấu tiếp điểm kiểu bắc cầu:</b> tạo hai điểm cắt nối tiếp, giảm thời gian cháy mỗi điểm.</li>
    <li><b>Buồng dập bằng vật liệu tự sinh khí</b> (nhựa phenolit): khí sinh ra thổi tắt hồ quang.</li>
  </ul>

  <h4>4. Biện pháp trong thiết bị cao áp</h4>
  <ul>
    <li><b>Dập trong dầu biến áp:</b> dầu bị hồ quang phân hủy tạo bọt khí (H₂, C₂H₂…) thổi dập; kết hợp buồng dập thổi ngang/thổi dọc và phân đoạn hồ quang.</li>
    <li><b>Dập bằng khí nén:</b> khí khô sạch 20–40 at thổi dọc/ngang, công suất cắt lớn (đến ~100 kA).</li>
    <li><b>Dập bằng vật liệu tự sinh khí:</b> buồng dập bằng vật liệu rắn sinh khí dưới tác dụng nhiệt độ cao của hồ quang.</li>
    <li><b>Dập trong chân không:</b> môi trường chân không có độ bền điện phục hồi cực nhanh, tiếp điểm ít mòn, kích thước gọn (trung áp).</li>
    <li><b>Dập trong khí SF6 áp suất cao:</b> SF6 có ái lực điện tử mạnh, dập hồ quang thổi dọc hiệu quả gấp ~5 lần không khí; dùng cho 110–500 kV và GIS.</li>
    <li><b>Kết hợp điện trở phụ:</b> mắc điện trở song song tiếp điểm để giảm quá điện áp phục hồi khi cắt dòng cảm ứng lớn.</li>
  </ul>

  <h4>5. So sánh nhanh</h4>
  <table class="tb">
    <tr><th>Môi trường</th><th>Ưu điểm</th><th>Nhược điểm</th></tr>
    <tr><td>Không khí</td><td>Đơn giản, rẻ</td><td>Cồng kềnh, công suất cắt thấp</td></tr>
    <tr><td>Dầu</td><td>Công suất cắt lớn, rẻ</td><td>Cháy nổ, bảo trì nhiều</td></tr>
    <tr><td>Khí nén</td><td>Cắt nhanh, tuổi thọ cao</td><td>Hao khí, cần trạm khí</td></tr>
    <tr><td>Chân không</td><td>Gọn, ít mòn, phục hồi nhanh</td><td>Hạn chế ở điện áp rất cao</td></tr>
    <tr><td>SF6</td><td>Cắt lớn, gọn, an toàn cháy</td><td>Giá cao, khí nhà kính, sản phẩm phân hủy độc</td></tr>
  </table>`,
  key: [
    'Nguyên tắc: kéo dài – làm nguội – phân đoạn – thổi cưỡng bức',
    'Hạ áp: cuộn thổi từ, dàn dập, khe quanh co, tiếp điểm bắc cầu, tăng tốc độ',
    'Cao áp: dầu, khí nén, tự sinh khí, chân không, SF6, điện trở phụ'
  ]
}

]);
