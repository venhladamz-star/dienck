/* ============================================================
   BÀI TẬP – LỜI GIẢI CHI TIẾT
   Dạng 1: tính toán (tổn thất sắt, nam châm điện, tiếp xúc)
   Dạng 2: mạch điều khiển động cơ
   ============================================================ */
window.EXERCISES = [

/* ================= DẠNG 1 ================= */
{
  id:'bt1', group:'D1', tag:'Tổn thất sắt',
  title:'BT1 – Tách tổn thất từ trễ và dòng xoáy',
  q:`Tổn thất sắt của cuộn dây ở tần số 150 Hz là 4 W và ở tần số 250 Hz là 7,5 W. Hãy xác định tổn thất từ trễ và tổn thất do dòng điện xoáy trong các trường hợp trên.`,
  steps:[
    { h:'1. Cơ sở lý thuyết',
      html:`<p>Tổn thất sắt gồm hai thành phần phụ thuộc tần số khác nhau:</p>
      <p class="fml">P<sub>Fe</sub>(f) = P<sub>h</sub> + P<sub>x</sub> = a.f + b.f²</p>
      <p>Trong đó <b>P<sub>h</sub> = a.f</b> là tổn thất từ trễ (tỉ lệ bậc nhất với f) và <b>P<sub>x</sub> = b.f²</b> là tổn thất dòng xoáy (tỉ lệ bình phương f). Với cùng một mức từ cảm B, a và b là hằng số.</p>` },
    { h:'2. Lập hệ phương trình',
      html:`<p>Thay hai điều kiện đề cho:</p>
      <p class="fml">150a + 150²b = 4 &nbsp;→&nbsp; 150a + 22 500b = 4 &nbsp;&nbsp;(1)</p>
      <p class="fml">250a + 250²b = 7,5 &nbsp;→&nbsp; 250a + 62 500b = 7,5 &nbsp;&nbsp;(2)</p>` },
    { h:'3. Giải hệ',
      html:`<p>Nhân (1) với 250/150 = 5/3:</p>
      <p class="fml">250a + 37 500b = 6,6667 &nbsp;&nbsp;(1')</p>
      <p>Lấy (2) – (1'):</p>
      <p class="fml">25 000b = 0,8333 → b = 3,333.10⁻⁵ W/Hz²</p>
      <p>Thay vào (1): 150a = 4 – 22 500 × 3,333.10⁻⁵ = 4 – 0,75 = 3,25</p>
      <p class="fml">→ a = 0,02167 W/Hz</p>` },
    { h:'4. Kết quả tại từng tần số',
      html:`<table class="tb">
        <tr><th>f</th><th>P<sub>h</sub> = a.f</th><th>P<sub>x</sub> = b.f²</th><th>Tổng</th></tr>
        <tr><td>150 Hz</td><td><b>3,25 W</b></td><td><b>0,75 W</b></td><td>4 W ✓</td></tr>
        <tr><td>250 Hz</td><td><b>5,42 W</b></td><td><b>2,08 W</b></td><td>7,5 W ✓</td></tr>
      </table>` }
  ],
  result:`Ở 150 Hz: từ trễ 3,25 W – dòng xoáy 0,75 W. Ở 250 Hz: từ trễ 5,42 W – dòng xoáy 2,08 W.`,
  tips:[
    'Luôn nhớ: từ trễ ~ f, dòng xoáy ~ f². Chỉ cần hai điểm đo là tách được hai thành phần.',
    'Kiểm tra lại: tổng hai thành phần phải đúng bằng số liệu đề cho.',
    'Khi tần số tăng gấp đôi, tổn hao dòng xoáy tăng gấp 4 — đây là lý do máy biến áp tần số cao phải dùng lõi ferit/lá thép rất mỏng.'
  ]
},

{
  id:'bt2', group:'D1', tag:'Tổn thất sắt',
  title:'BT2 – Ngoại suy tổn thất sắt lên 4 kHz',
  q:`Tổn thất trong lõi thép của cuộn dây ở tần số 650 Hz gồm tổn thất từ trễ ΔP<sub>h</sub> = 5 W và tổn thất dòng xoáy ΔP<sub>x0</sub> = 7 W. Hãy xác định tổn thất trong lõi thép ở tần số 4 kHz.`,
  steps:[
    { h:'1. Xác định quy luật',
      html:`<p>Với cùng mức từ cảm B:</p>
      <p class="fml">P<sub>h</sub>(f) = P<sub>h0</sub>.(f/f₀) &nbsp;&nbsp;;&nbsp;&nbsp; P<sub>x</sub>(f) = P<sub>x0</sub>.(f/f₀)²</p>` },
    { h:'2. Tính tỉ số tần số',
      html:`<p class="fml">k = f/f₀ = 4000/650 = 6,1538</p>` },
    { h:'3. Tính từng thành phần ở 4 kHz',
      html:`<p class="fml">P<sub>h</sub> = 5 × 6,1538 = 30,77 W</p>
      <p class="fml">P<sub>x</sub> = 7 × 6,1538² = 7 × 37,87 = 265,1 W</p>` },
    { h:'4. Tổng hợp',
      html:`<p class="fml">P<sub>Fe</sub> = 30,77 + 265,1 ≈ <b>295,9 W</b></p>
      <p>Nhận xét: ở tần số cao, <b>tổn thất dòng xoáy chiếm ưu thế tuyệt đối</b> (89,6%). Vì vậy với lõi làm việc ở tần số cao phải giảm chiều dày lá thép hoặc dùng vật liệu có điện trở suất lớn (ferit).</p>` }
  ],
  result:`P<sub>Fe</sub>(4 kHz) ≈ 295,9 W, trong đó từ trễ 30,8 W và dòng xoáy 265,1 W.`,
  tips:['Nếu đề cho B thay đổi: tổn thất từ trễ nhân (B/B₀)ⁿ với n ≈ 1,6–2,2; tổn thất dòng xoáy nhân (B/B₀)².','Câu kết luận "dòng xoáy chiếm ưu thế ở tần số cao" rất hay được hỏi thêm.']
},

{
  id:'bt3', group:'D1', tag:'Nam châm điện',
  title:'BT3 – Thiết kế nam châm điện một chiều (6 bước)',
  q:`Cho nam châm điện với: U = 24 V; a = 15 mm; h/l = 2; K<sub>đ</sub> = 0,5; j = 2 A/mm² (dài hạn); ρ = 0,02 Ω.mm²/m; K<sub>T</sub> = 15 W/m².°C; θ = 40°C; μ₀ = 4π.10⁻⁷ H/m. Khi δ = 0,5 mm: B<sub>đáy</sub> = 1,2 T, σ<sub>r</sub> = 1,0; σ<sub>t</sub> = 1,0. Khi δ = 5 mm: σ<sub>r</sub> = 1,6; σ<sub>t</sub> = 1,3. C<sub>Cu</sub> = 386 J/kg°C; C<sub>Fe</sub> = 503 J/kg°C.
  <br>Yêu cầu: (1) tính từ dẫn và sơ đồ thay thế; (2) lực điện từ tại δ = 0,5 mm và 5 mm; (3) sức từ động; (4) thông số cuộn dây; (5) nhiệt độ phát nóng bề mặt; (6) hằng số thời gian phát nóng T.`,
  intro:`<div class="note"><b>Lưu ý:</b> đề in trong PDF bị mất hình vẽ và một vài ký hiệu, nên lời giải dưới đây trình bày <b>đúng trình tự 6 bước</b> cùng công thức; các số cụ thể điền vào khi có đủ kích thước lõi (a × a) và đường kính trung bình cuộn dây từ hình.</div>`,
  steps:[
    { h:'Bước 1 – Từ dẫn khe hở và sơ đồ thay thế',
      html:`<p>Khe hở chính (bỏ qua từ trở sắt từ vì μ<sub>Fe</sub> ≫ μ₀):</p>
      <p class="fml">G<sub>δ</sub> = μ₀.S<sub>δ</sub>/δ</p>
      <p>Kể từ tản và từ rò, dùng hệ số σ:</p>
      <p class="fml">G<sub>tổng</sub> = σ<sub>r</sub>.σ<sub>t</sub>.μ₀.S<sub>δ</sub>/δ</p>
      <p><b>Sơ đồ thay thế:</b> nguồn s.t.đ F = I.W mắc nối tiếp với các từ trở: R<sub>μ lõi</sub> – R<sub>μ nắp</sub> – R<sub>μ δ</sub>; các nhánh từ tản G<sub>tản</sub> mắc <b>song song</b> dọc theo cực từ.</p>
      <p>Với δ = 0,5 mm: σ = 1,0 × 1,0 = 1 → G = μ₀.S/0,5.10⁻³.<br>
      Với δ = 5 mm: σ = 1,6 × 1,3 = 2,08 → G = 2,08.μ₀.S/5.10⁻³.</p>` },
    { h:'Bước 2 – Lực điện từ tại hai vị trí',
      html:`<p>Công thức Maxwell (khe hở bé, từ trường đều):</p>
      <p class="fml">F = B<sub>δ</sub>².S<sub>δ</sub>/(2μ₀) &nbsp;[N]</p>
      <p>Với B<sub>δ</sub> = B<sub>đáy</sub> = 1,2 T tại δ = 0,5 mm và S<sub>δ</sub> = a² = (15 mm)² = 225 mm² = 225.10⁻⁶ m²:</p>
      <p class="fml">F = 1,2² × 225.10⁻⁶/(2 × 4π.10⁻⁷) = 1,44 × 225.10⁻⁶/(2,513.10⁻⁶) ≈ <b>129 N ≈ 13,1 kg</b></p>
      <p>Tại δ = 5 mm: s.t.đ I.W không đổi nên từ thông tỉ lệ với từ dẫn, do đó B cũng tỉ lệ với G:</p>
      <p class="fml">G<sub>0,5</sub> = μ₀.S/0,5.10⁻³ = 2000.μ₀.S &nbsp;;&nbsp; G<sub>5</sub> = 2,08.μ₀.S/5.10⁻³ = 416.μ₀.S</p>
      <p class="fml">B<sub>5</sub> = B<sub>0,5</sub>.(G<sub>5</sub>/G<sub>0,5</sub>) = 1,2 × (416/2000) = 1,2 × 0,208 ≈ 0,25 T</p>
      <p class="fml">F<sub>5</sub> = 0,25² × 225.10⁻⁶/(2,513.10⁻⁶) ≈ <b>5,6 N ≈ 0,57 kg</b></p>
      <p><b>Kết luận:</b> lực giảm rất mạnh khi khe hở tăng (tỉ lệ gần với 1/δ²), đúng với đặc tính lực–khe hở của nam châm điện.</p>` },
    { h:'Bước 3 – Sức từ động và tải nhiệt I.h',
      html:`<p>Sức từ động cần thiết để tạo từ thông Φ = B<sub>δ</sub>.S<sub>δ</sub>:</p>
      <p class="fml">F<sub>s</sub> = I.W = Φ.(R<sub>μδ</sub> + R<sub>μFe</sub>) ≈ B<sub>δ</sub>.δ.σ/μ₀</p>
      <p>Mặt khác, cửa sổ cuộn dây có kích thước h × l với h/l = 2, hệ số lấp đầy K<sub>đ</sub> = 0,5 và tiết diện dây q = I/j:</p>
      <p class="fml">W.q = K<sub>đ</sub>.h.l &nbsp;→&nbsp; W.(I/j) = K<sub>đ</sub>.h.l &nbsp;→&nbsp; <b>I.W = j.K<sub>đ</sub>.h.l</b></p>
      <p>Đây chính là <b>giới hạn sức từ động</b> mà cuộn dây có thể tạo ra ở mật độ dòng cho phép — chính là đại lượng "S<sub>CĐ</sub>" mà đề yêu cầu. Với l = a = 15 mm, h = 2l = 30 mm:</p>
      <p class="fml">I.W = 2 × 0,5 × 30 × 15 = <b>450 A.vòng</b></p>
      <p>So sánh với s.t.đ cần thiết cho B<sub>δ</sub> = 1,2 T ở δ = 0,5 mm (bỏ qua từ trở sắt từ):</p>
      <p class="fml">F<sub>s</sub> = B<sub>δ</sub>.δ/μ₀ = 1,2 × 0,5.10⁻³/(4π.10⁻⁷) ≈ <b>478 A.vòng</b></p>
      <p><b>Kết luận kiểm tra:</b> F<sub>s</sub> (478) &gt; I.W cửa sổ cho phép (450) → với đúng các số đề cho, cuộn dây <b>không đạt</b> B = 1,2 T ở j = 2 A/mm². Muốn đạt phải tăng tiết diện cửa sổ (tăng a hoặc h), tăng j (chấp nhận nóng hơn) hoặc giảm B<sub>δ</sub>. Đây chính là ý nghĩa của bước kiểm tra — nhiều bạn bỏ qua và "ra số đẹp" không có thực.</p>
      <div class="note">Ký hiệu "S<sub>CĐ</sub> = I.h" in trong PDF rất có thể là lỗi OCR của <b>I.W</b> (sức từ động) hoặc là <b>tải nhiệt I.h</b> dùng để kiểm tra phát nóng. Cả hai cách hiểu đều dẫn về cùng một bước: xác định quan hệ W.q = K<sub>đ</sub>.h.l rồi suy ra I.W.</div>` },
    { h:'Bước 4 – Thông số cuộn dây',
      html:`<p>Từ I.W = 450 và q = I/j = I/2:</p>
      <p class="fml">W = 450/I &nbsp;;&nbsp; q = I/2 (mm²)</p>
      <p>Chiều dài dây: l<sub>d</sub> = π.D<sub>tb</sub>.W; điện trở:</p>
      <p class="fml">R = ρ.π.D<sub>tb</sub>.W/q</p>
      <p>Thay W và q vào định luật Ohm U = I.R:</p>
      <p class="fml">U = I . ρ.π.D<sub>tb</sub>.(450/I) / (I/j) = ρ.π.D<sub>tb</sub>.450.j / I</p>
      <p class="fml">→ I = ρ.π.D<sub>tb</sub>.450.j / U &nbsp; (phương trình bậc nhất, không cần khai căn)</p>
      <p>Với U = 24 V; ρ = 0,02 Ω.mm²/m; j = 2 A/mm²: chỉ cần biết D<sub>tb</sub> (từ hình) là ra I, rồi W = 450/I và q = I/2.</p>` },
    { h:'Bước 5 – Nhiệt độ phát nóng bề mặt (chế độ dài hạn)',
      html:`<p>Cân bằng nhiệt: P = I²R = K<sub>T</sub>.S<sub>tỏa</sub>.τ, với S<sub>tỏa</sub> là diện tích bề mặt ngoài cuộn dây (xấp xỉ π.D<sub>ngoài</sub>.h + 2 đầu).</p>
      <p class="fml">τ = I²R/(K<sub>T</sub>.S<sub>tỏa</sub>) &nbsp;;&nbsp; θ<sub>cuộn</sub> = θ<sub>môi trường</sub> + τ</p>
      <p>Đề cho θ = 40°C: hiểu là <b>nhiệt độ phát nóng cho phép của cuộn dây</b> (hoặc độ tăng nhiệt cho phép τ<sub>cp</sub>). Nếu coi θ là nhiệt độ tuyệt đối và môi trường 40°C thì τ<sub>cp</sub> = 0 — vô nghĩa, nên phải hiểu θ = τ<sub>cp</sub> hoặc θ<sub>cp</sub> với θ₀ ≈ 25–30°C. Với K<sub>T</sub> = 15 W/m².°C, đổi S sang m² trước khi tính.</p>` },
    { h:'Bước 6 – Hằng số thời gian phát nóng',
      html:`<p class="fml">T = G.C/(K<sub>T</sub>.S<sub>tỏa</sub>)</p>
      <p>Khối lượng: G = G<sub>Cu</sub> + G<sub>Fe</sub> = γ<sub>Cu</sub>.l<sub>d</sub>.q + γ<sub>Fe</sub>.V<sub>lõi</sub> (γ<sub>Cu</sub> = 8900 kg/m³; γ<sub>Fe</sub> = 7800 kg/m³).</p>
      <p>Nhiệt dung: C = (G<sub>Cu</sub>.C<sub>Cu</sub> + G<sub>Fe</sub>.C<sub>Fe</sub>)/G (trung bình theo khối lượng), với C<sub>Cu</sub> = 386 J/kg°C, C<sub>Fe</sub> = 503 J/kg°C.</p>
      <p>Thời gian đạt 63,2% độ chênh nhiệt ổn định chính là T; sau 3T coi như đạt xác lập (95%).</p>` }
  ],
  result:'Trình tự 6 bước: từ dẫn → lực Maxwell → s.t.đ giới hạn bởi cửa sổ cuộn dây → thông số dây (W, q, R) → kiểm tra phát nóng → hằng số thời gian T.',
  tips:[
    'Đây là dạng bài "tổng hợp" dễ mất điểm nhất: phải viết đúng công thức từng bước mới có điểm thành phần.',
    'Nếu đề thiếu kích thước hình học, hãy ghi rõ giả thiết (ví dụ l = a, h = 2a) rồi tính tiếp.',
    'Bước 3 luôn kiểm tra I.W theo cả hai hướng: từ từ thông và từ cửa sổ cuộn dây.'
  ]
},

{
  id:'bt4', group:'D1', tag:'Tiếp xúc điện',
  title:'BT4 – Điện trở tiếp xúc mối nối bulông',
  q:`Xác định điện trở tiếp xúc của kết nối bulông hai thanh cái tiết diện chữ nhật a×b = 25×4,5 mm; dòng định mức I<sub>n</sub> = 400 A; nhiệt độ tính toán của kết nối θ<sub>k</sub> = 100°C; kích thước vùng tiếp xúc toàn phần l = a = 25 mm; số bulông n<sub>b</sub> = 1; vật liệu thanh cái là đồng.`,
  intro:`<div class="note"><b>Lưu ý:</b> muốn ra số cụ thể cần <b>lực xiết của bulông F<sub>b</sub></b> (tra bảng theo cỡ bulông M8/M10/M12) — dữ kiện này nằm trong bảng/hình 3.20 mà bản PDF bị mất. Dưới đây là trình tự đầy đủ; khi có F<sub>b</sub> chỉ cần thay số.</div>`,
  steps:[
    { h:'1. Điện trở suất của đồng ở nhiệt độ θ<sub>k</sub>',
      html:`<p class="fml">ρ<sub>θ</sub> = ρ₂₀.[1 + α(θ<sub>k</sub> – 20)]</p>
      <p>Với đồng: ρ₂₀ = 0,0175 Ω.mm²/m; α = 0,004 K⁻¹; θ<sub>k</sub> = 100°C:</p>
      <p class="fml">ρ₁₀₀ = 0,0175 × (1 + 0,004 × 80) = 0,0175 × 1,32 = <b>0,0231 Ω.mm²/m</b></p>` },
    { h:'2. Xác định lực ép của mối nối',
      html:`<p>Lực ép tổng do n<sub>b</sub> bulông tạo ra:</p>
      <p class="fml">F = n<sub>b</sub>.F<sub>b</sub></p>
      <p>F<sub>b</sub> tra theo cỡ bulông và mô men xiết (ví dụ M10 – 8.8 xiết 40 N.m cho lực ép hàng chục kN). Đổi F sang kg nếu dùng công thức thực nghiệm.</p>` },
    { h:'3. Tính điện trở tiếp xúc',
      html:`<p><b>Cách 1 – công thức thực nghiệm:</b></p>
      <p class="fml">R<sub>tx</sub> = K/F<sup>m</sup></p>
      <p>Với tiếp xúc mặt (thanh cái–thanh cái) m = 1; K tra bảng theo vật liệu và tình trạng bề mặt (đồng–đồng, đã mạ thiếc/bạc).</p>
      <p><b>Cách 2 – công thức giải tích:</b></p>
      <p class="fml">R<sub>tx</sub> = ρ<sub>θ</sub>/√(F.n/(δ<sub>d</sub>.π))</p>
      <p>δ<sub>d</sub> là ứng suất chống dập nát của đồng (khoảng 6000–9000 kg/cm²); n là số điểm tiếp xúc thực; F [kg].</p>
      <div class="note"><b>Đơn vị:</b> ρ[Ω.cm], F[kg], δ<sub>d</sub>[kg/cm²] cho √(F.n/(δ<sub>d</sub>.π)) ra cm → R<sub>tx</sub> ra Ω. Nếu ρ dùng Ω.mm²/m thì đổi ρ[Ω.cm] = ρ[Ω.mm²/m] × 10⁻⁴. Với mối nối bulông, kích thước vùng tiếp xúc l = 25 mm dùng để xác định diện tích biểu kiến S<sub>bk</sub> = a.l và mật độ dòng j = I/S<sub>bk</sub> khi kiểm tra phát nóng.</div>` },
    { h:'4. Kiểm tra phát nóng mối nối',
      html:`<p>Công suất tổn hao tại mối nối: P<sub>tx</sub> = I².R<sub>tx</sub>. Nhiệt độ mối nối phải thỏa:</p>
      <p class="fml">θ<sub>tx</sub> = θ<sub>môi trường</sub> + I².R<sub>tx</sub>/(K<sub>T</sub>.S<sub>tn</sub>) ≤ θ<sub>cp</sub> = 100°C</p>
      <p>Đề cho θ<sub>k</sub> = 100°C chính là nhiệt độ cho phép của mối nối đồng — dùng để kiểm tra lại R<sub>tx</sub> tính được có đạt yêu cầu.</p>` },
    { h:'5. Nhận xét – kết luận',
      html:`<p>R<sub>tx</sub> của mối nối bulông phụ thuộc mạnh vào <b>lực xiết</b> và <b>tình trạng bề mặt</b>. Trong vận hành, mối nối bị lỏng, oxy hóa → R<sub>tx</sub> tăng → phát nóng → càng lỏng (vòng xoắn) → cháy mối nối. Vì vậy phải:</p>
      <ul>
        <li>Xiết đúng lực (dùng cờ-lê lực), kiểm tra định kỳ.</li>
        <li>Mài sạch, mạ thiếc/bạc, bôi mỡ chống oxy hóa.</li>
        <li>Dùng long đen vênh, đai ốc hãm chống tự lỏng.</li>
        <li>Đo điện trở tiếp xúc bằng mili-ohm kế khi bảo trì.</li>
      </ul>` }
  ],
  result:'ρ₁₀₀ = 0,0231 Ω.mm²/m; R<sub>tx</sub> = K/F<sup>m</sup> (m = 1 với tiếp xúc mặt) hoặc ρ<sub>θ</sub>/√(F.n/(δ<sub>d</sub>.π)) theo (2.3); sau đó kiểm tra θ<sub>tx</sub> ≤ 100°C.',
  tips:['Nhớ hiệu chỉnh điện trở suất theo nhiệt độ trước khi tính — đây là bước hay bị quên.','Nếu đề cho mô men xiết thì phải đổi ra lực ép trước khi dùng công thức Rtx.']
},

/* ================= DẠNG 2 ================= */
{
  id:'vd1', group:'D2', tag:'Mạch cơ bản',
  title:'VD1 – Khởi động từ đơn',
  q:'Mạch điện mở máy động cơ xoay chiều không đồng bộ 3 pha rôto lồng sóc bằng khởi động từ đơn (hình 6.34).',
  steps:[
    { h:'Thiết bị trong mạch',
      html:`<ul>
        <li><b>AP1</b> – aptomat 3 pha: cấp nguồn và bảo vệ ngắn mạch mạch động lực.</li>
        <li><b>AP2</b> – aptomat 1 pha: cấp nguồn và bảo vệ ngắn mạch mạch điều khiển (220 V).</li>
        <li><b>K</b> – contactor: đóng cắt nguồn cho động cơ, có tiếp điểm phụ tự duy trì.</li>
        <li><b>RN</b> – rơ le nhiệt: bảo vệ quá tải động cơ.</li>
        <li><b>M</b> – nút nhấn mở máy (NO); <b>D</b> – nút nhấn dừng (NC).</li>
        <li><b>ĐC</b> – động cơ KĐB 3 pha rôto lồng sóc, 380 V.</li>
      </ul>` },
    { h:'Nguyên lý – Mở máy',
      html:`<p>Đóng AP1, AP2 → cấp nguồn cho mạch động lực và mạch điều khiển.</p>
      <p>Nhấn <b>M</b> → cuộn dây K có điện → nam châm điện hút nắp → các tiếp điểm chính K(A1-A2, B1-B2, C1-C2) đóng → động cơ được cấp đủ 3 pha và quay.</p>
      <p>Đồng thời tiếp điểm phụ <b>K(3-5)</b> đóng lại, mắc song song với nút M → <b>tự duy trì</b>: nhả tay khỏi M, cuộn K vẫn có điện.</p>` },
    { h:'Nguyên lý – Dừng máy',
      html:`<p>Nhấn <b>D</b> → mạch cuộn K bị ngắt → K mất điện → tiếp điểm chính mở → động cơ dừng; tiếp điểm tự duy trì cũng mở.</p>
      <p>Muốn cắt hoàn toàn: ngắt AP1, AP2.</p>` },
    { h:'Các khâu liên động – bảo vệ',
      html:`<ul>
        <li><b>Ngắn mạch:</b> AP1 (động lực) và AP2 (điều khiển).</li>
        <li><b>Quá tải:</b> RN — khi quá tải, phiến lưỡng kim cong làm mở tiếp điểm RN(2-N), cuộn K mất điện, động cơ dừng. Sau khi nguội phải nhấn RESET.</li>
        <li><b>Bảo vệ cực tiểu (điểm không):</b> nhờ tiếp điểm tự duy trì K(3-5) — khi mất điện, K nhả; có điện lại động cơ <b>không tự chạy</b>, tránh nguy hiểm.</li>
      </ul>` }
  ],
  result:'Nhấn M → K có điện, tự duy trì bằng K(3-5), động cơ chạy. Nhấn D → K mất điện, động cơ dừng. RN bảo vệ quá tải, AP bảo vệ ngắn mạch.',
  tips:['Khi vẽ sơ đồ: mạch động lực vẽ 3 pha qua AP1 → tiếp điểm chính K → RN → động cơ; mạch điều khiển vẽ từ AP2 qua D → (M // K) → RN → cuộn K → N.']
},

{
  id:'vd2', group:'D2', tag:'Mạch cơ bản',
  title:'VD2 – Điều khiển một nơi và hai nơi',
  q:'Mạch khởi động từ đơn dùng bộ nút ấn điều khiển một nơi, hai nơi (hình 6.35).',
  steps:[
    { h:'Nguyên lý',
      html:`<p>Hai nút mở máy <b>M1</b> và <b>M2</b> được đấu <b>song song</b> với nhau và song song với tiếp điểm tự duy trì K. Nhấn bất kỳ nút nào → cuộn K có điện → động cơ chạy.</p>
      <p>Nút dừng <b>D</b> đấu <b>nối tiếp</b> chung → nhấn ở bất kỳ vị trí nào cũng dừng được máy.</p>
      <p>Nếu cần dừng tại chỗ ở từng nơi, mỗi nơi đặt thêm một nút dừng riêng, tất cả đấu nối tiếp.</p>` },
    { h:'Lưu ý thiết kế',
      html:`<ul>
        <li>Dây điều khiển đi xa nên tiết diện phải đủ lớn để sụt áp không làm contactor nhả (thường ≤ 5% U).</li>
        <li>Nếu khoảng cách quá xa, dùng rơ le trung gian tại chỗ để khuếch đại tín hiệu.</li>
        <li>Nút dừng khẩn cấp nên bố trí ở mỗi vị trí vận hành.</li>
      </ul>` }
  ],
  result:'Các nút START đấu song song, các nút STOP đấu nối tiếp → điều khiển được từ nhiều vị trí.',
  tips:['Quy tắc nhớ: START // (song song), STOP nối tiếp.']
},

{
  id:'vd3', group:'D2', tag:'Mạch cơ bản',
  title:'VD3 – Đảo chiều quay bằng khởi động từ kép',
  q:'Mạch đảo chiều quay động cơ KĐB 3 pha rôto lồng sóc bằng khởi động từ kép dùng nút bấm đơn (hình 6.36).',
  steps:[
    { h:'Nguyên lý đảo chiều',
      html:`<p>Đảo chiều quay bằng cách <b>đảo thứ tự hai pha</b> trong 3 pha cấp cho động cơ. Contactor <b>KT</b> đấu A–B–C (thuận), contactor <b>KN</b> đấu A–C–B (ngược).</p>` },
    { h:'Mở máy – quay thuận',
      html:`<p>Đóng AP1, AP2. Nhấn <b>MT</b> → cuộn KT có điện → tiếp điểm chính KT(A1-A2; B1-B2; C1-C2) đóng → động cơ quay thuận; tiếp điểm KT(3-5) tự duy trì.</p>` },
    { h:'Mở máy – quay ngược',
      html:`<p>Muốn đảo chiều phải <b>dừng trước</b>: nhấn D → KT mất điện. Sau đó nhấn <b>MN</b> → KN có điện → tiếp điểm chính KN(A1-C2; B1-B2; C1-A2) đóng (đảo 2 pha) → động cơ quay ngược; KN(3-9) tự duy trì.</p>` },
    { h:'Liên động – bảo vệ',
      html:`<ul>
        <li><b>Chống đóng đồng thời:</b> tiếp điểm thường kín KN(5-7) nối tiếp trong nhánh cuộn KT, và KT(9-11) nối tiếp trong nhánh cuộn KN → không thể cấp điện cho cả hai cùng lúc (tránh ngắn mạch pha–pha).</li>
        <li><b>Ngắn mạch:</b> AP1, AP2.</li>
        <li><b>Quá tải:</b> RN.</li>
        <li><b>Cực tiểu:</b> các tiếp điểm tự duy trì KT(3-5), KN(3-9).</li>
      </ul>` }
  ],
  result:'Đảo 2 pha bằng hai contactor; khóa chéo bằng tiếp điểm NC của nhau; phải dừng trước khi đảo chiều.',
  tips:['Khi vẽ, chú ý vị trí tiếp điểm khóa chéo: KN trong nhánh KT và ngược lại.','Nếu đề cho nút bấm kép (liên động cơ khí) thì có thể bỏ một lớp khóa điện, nhưng vẫn nên giữ cả hai.']
},

{
  id:'btk1', group:'D2', tag:'Thiết kế mạch',
  title:'BT1 – Sao/tam giác có đảo chiều',
  q:'Thiết kế mạch điện mở máy động cơ KĐB 3 pha rôto lồng sóc có đảo chiều bằng khởi động sao/tam giác. Yêu cầu: sơ đồ nguyên lý, giải thích ký hiệu, thuyết minh nguyên lý (mở máy, dừng, liên động bảo vệ).',
  steps:[
    { h:'1. Danh mục thiết bị',
      html:`<ul>
        <li><b>AP1</b> – aptomat 3 pha (động lực); <b>AP2/CC</b> – aptomat 1 pha hoặc cầu chì (điều khiển).</li>
        <li><b>KT</b> – contactor thuận; <b>KN</b> – contactor ngược.</li>
        <li><b>KY</b> – contactor đấu sao; <b>KΔ</b> – contactor đấu tam giác.</li>
        <li><b>T</b> – rơ le thời gian (5–10 s).</li>
        <li><b>RN</b> – rơ le nhiệt.</li>
        <li><b>M</b> – nút mở máy; <b>D</b> – nút dừng; <b>MT/MN</b> – nút chọn chiều thuận/ngược (hoặc công tắc chuyển mạch 3 vị trí).</li>
        <li><b>ĐC</b> – động cơ 3 pha 6 đầu dây (A1-B1-C1 / A2-B2-C2), 380 V.</li>
      </ul>
      <div class="note">Điều kiện: động cơ phải có <b>6 đầu dây</b> đưa ra hộp đấu (sao/tam giác). Động cơ 380/660 V đấu tam giác ở 380 V.</div>` },
    { h:'2. Mạch động lực',
      html:`<p>AP1 → tiếp điểm chính KT (hoặc KN đảo 2 pha) → RN → 6 đầu dây động cơ.</p>
      <p>Ba cuộn dây động cơ: đầu A2-B2-C2 nối chung qua <b>KY</b> (sao) hoặc nối A2-B1, B2-C1, C2-A1 qua <b>KΔ</b> (tam giác).</p>` },
    { h:'3. Mạch điều khiển – trình tự',
      html:`<ol>
        <li>Nhấn <b>M</b> (sau khi chọn chiều bằng MT/MN) → cuộn <b>KT</b> (hoặc KN) có điện, tự duy trì.</li>
        <li>Đồng thời cấp điện cho <b>KY</b> → động cơ khởi động ở chế độ <b>sao</b>: dòng khởi động và mô men đều giảm 3 lần.</li>
        <li><b>T</b> được cấp điện, bắt đầu đếm 5–10 s.</li>
        <li>Hết thời gian: tiếp điểm T mở cuộn KY, đóng cuộn <b>KΔ</b> → chuyển sang <b>tam giác</b>, động cơ làm việc lâu dài.</li>
        <li>Nhấn <b>D</b> → tất cả contactor mất điện → động cơ dừng.</li>
      </ol>` },
    { h:'4. Liên động – bảo vệ (phần dễ mất điểm)',
      html:`<ul>
        <li><b>KY và KΔ khóa chéo:</b> tiếp điểm NC của KY nối tiếp cuộn KΔ và ngược lại — nếu đóng đồng thời sẽ <b>ngắn mạch</b> 3 pha qua các cuộn dây.</li>
        <li><b>KT và KN khóa chéo:</b> chống đảo chiều khi đang chạy (phải dừng trước).</li>
        <li><b>Duy trì chế độ tam giác:</b> khi đã chuyển sang KΔ, tiếp điểm KΔ khóa khởi động lại KY.</li>
        <li><b>Quá tải:</b> RN; <b>ngắn mạch:</b> AP1, AP2.</li>
        <li><b>Cực tiểu:</b> tự duy trì của KT/KN.</li>
        <li>Rơ le thời gian T chỉ được cấp khi KT (hoặc KN) đã đóng — tránh chuyển chế độ khi chưa khởi động.</li>
      </ul>` }
  ],
  result:'4 contactor (KT, KN, KY, KΔ) + 1 rơ le thời gian + RN; khóa chéo KY–KΔ bắt buộc, KT–KN bắt buộc; chuyển sao→tam giác sau 5–10 s.',
  tips:[
    'Đây là câu "tủ" của môn: thầy thường chấm kỹ phần liên động KY–KΔ.',
    'Nhớ: sao giảm dòng và mô men 3 lần; chỉ dùng cho động cơ khởi động nhẹ (bơm, quạt).',
    'Nếu đề yêu cầu "đảo chiều bằng sao/tam giác" thì phải có cả 4 contactor — nhiều bạn quên KY/KΔ.'
  ]
},

{
  id:'btk2', group:'D2', tag:'Thiết kế mạch',
  title:'BT2 – Khởi động tuần tự 3 động cơ, Auto/Manual',
  q:'Thiết kế mạch khởi động tuần tự 3 động cơ (ĐC1, ĐC2, ĐC3) theo thời gian, có hai chế độ Auto/Manual. AUTO: khởi động tuần tự theo thời gian 10 s, dừng bằng nút D. MANUAL: khởi động từng động cơ bằng M1, M2, M3; dừng bằng D1, D2, D3.',
  steps:[
    { h:'1. Danh mục thiết bị',
      html:`<ul>
        <li><b>AP1</b> – aptomat 3 pha; <b>AP2</b> – aptomat 1 pha cho điều khiển.</li>
        <li><b>K1, K2, K3</b> – contactor cho ĐC1, ĐC2, ĐC3.</li>
        <li><b>RN1, RN2, RN3</b> – rơ le nhiệt bảo vệ từng động cơ.</li>
        <li><b>T1, T2</b> – rơ le thời gian 10 s (hoặc 1 timer + đếm).</li>
        <li><b>CS</b> – công tắc chuyển mạch 3 vị trí: AUTO – OFF – MANUAL.</li>
        <li><b>M</b> – nút khởi động AUTO; <b>D</b> – nút dừng AUTO.</li>
        <li><b>M1/M2/M3</b> – nút khởi động từng động cơ ở chế độ Manual; <b>D1/D2/D3</b> – nút dừng từng động cơ.</li>
      </ul>` },
    { h:'2. Chế độ AUTO – khởi động tuần tự theo thời gian',
      html:`<ol>
        <li>CS ở vị trí AUTO → cấp điện cho nhánh điều khiển tự động.</li>
        <li>Nhấn <b>M</b> → <b>K1</b> có điện, tự duy trì → ĐC1 chạy. Đồng thời <b>T1</b> được cấp, bắt đầu đếm 10 s.</li>
        <li>Hết 10 s: tiếp điểm T1 đóng → <b>K2</b> có điện, tự duy trì → ĐC2 chạy; đồng thời <b>T2</b> đếm 10 s.</li>
        <li>Hết 10 s: T2 đóng → <b>K3</b> có điện, tự duy trì → ĐC3 chạy. Quá trình khởi động hoàn tất.</li>
        <li>Nhấn <b>D</b> → ngắt toàn bộ cuộn K1, K2, K3 và các timer → cả 3 động cơ dừng.</li>
      </ol>` },
    { h:'3. Chế độ MANUAL – khởi động độc lập',
      html:`<ul>
        <li>CS ở vị trí MANUAL → cấp điện cho nhánh điều khiển tay.</li>
        <li>Nhấn <b>M1</b> → K1 có điện, ĐC1 chạy; nhấn <b>D1</b> → K1 mất điện, ĐC1 dừng. Tương tự với M2/D2, M3/D3.</li>
        <li>Vẫn giữ <b>liên động thứ tự</b> nếu đề yêu cầu (K2 chỉ được đóng khi K1 đã đóng) — thường dùng tiếp điểm NO của K1 nối tiếp cuộn K2.</li>
      </ul>` },
    { h:'4. Liên động – bảo vệ',
      html:`<ul>
        <li><b>Hai chế độ loại trừ nhau:</b> công tắc CS dùng tiếp điểm đổi chéo — ở AUTO thì nhánh Manual mất điện và ngược lại, tránh xung đột tín hiệu.</li>
        <li><b>Khởi động tuần tự:</b> K2 chỉ có điện khi K1 đã đóng (tiếp điểm K1 nối tiếp); K3 chỉ có điện khi K2 đã đóng.</li>
        <li><b>Dừng khẩn cấp:</b> nút D (NC) đấu nối tiếp toàn bộ cuộn dây → cắt cả 3 động cơ.</li>
        <li><b>Quá tải:</b> RN1, RN2, RN3 — tiếp điểm NC của từng RN nối tiếp cuộn K tương ứng (và có thể đấu chung để dừng cả dây chuyền).</li>
        <li><b>Ngắn mạch:</b> AP1, AP2.</li>
        <li><b>Cực tiểu:</b> tự duy trì từng contactor.</li>
      </ul>` },
    { h:'5. Ghi chú khi vẽ sơ đồ',
      html:`<ul>
        <li>Vẽ mạch động lực 3 nhánh song song: AP1 → K1 → RN1 → ĐC1; tương tự cho ĐC2, ĐC3.</li>
        <li>Mạch điều khiển: nhánh chung (AP2 → D → CS) rồi tách hai nhánh AUTO/MANUAL, sau đó đến các cuộn K.</li>
        <li>Đánh số dây theo quy ước (1, 3, 5, 7, 9, 11…) để dễ chấm và dễ đấu.</li>
        <li>Ghi rõ tiếp điểm phụ nào dùng để tự duy trì, tiếp điểm nào làm liên động.</li>
      </ul>` }
  ],
  result:'3 contactor + 2 timer 10 s + công tắc AUTO/OFF/MANUAL + nút D chung; liên động thứ tự K1→K2→K3; hai nhánh điều khiển loại trừ nhau.',
  tips:[
    'Chỗ hay sai: quên loại trừ hai chế độ (dùng 2 tiếp điểm đổi chéo của CS), và quên liên động thứ tự.',
    'Nếu thầy yêu cầu "dừng tuần tự ngược" thì thêm timer ở nhánh dừng — nêu thêm để lấy điểm trình bày.',
    'Có thể thay 2 timer bằng 1 timer + bộ đếm, nhưng cách 2 timer dễ trình bày hơn.'
  ]
}

];
