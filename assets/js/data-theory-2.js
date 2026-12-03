/* ============================================================
   BỘ ĐÁP ÁN LÝ THUYẾT – PHẦN 2/3 (Câu 15 – 27)
   Nam châm điện – Rơ le – Cảm biến
   ============================================================ */
window.THEORY = (window.THEORY || []).concat([

{
  id: 15, ch: 'C4', weight: 3,
  title: 'Các phương pháp tính từ dẫn khe hở không khí',
  q: 'Các phương pháp tính từ dẫn khe hở không khí?',
  tags: ['từ dẫn', 'G', 'chia nhỏ từ trường', 'từ tản'],
  html: `
  <h4>1. Khái niệm</h4>
  <p><b>Từ dẫn</b> G là nghịch đảo của từ trở R<sub>μ</sub>, đặc trưng cho khả năng dẫn từ của một đoạn mạch từ:</p>
  <p class="fml">G = 1/R<sub>μ</sub> = Φ/U<sub>μ</sub> &nbsp;;&nbsp; U<sub>μ</sub> = H.l &nbsp;;&nbsp; R<sub>μ</sub> = l/(μ.S)</p>
  <p>Với khe hở không khí đơn giản, bỏ qua từ tản:</p>
  <p class="fml">G<sub>δ</sub> = μ₀.S<sub>δ</sub>/δ &nbsp; với μ₀ = 4π.10⁻⁷ H/m = 1,25.10⁻⁸ Wb/(A.cm)</p>
  <p>Khi kể từ tản, dùng hệ số từ tản σ: <span class="fml">G<sub>δ</sub> = σ.μ₀.S<sub>δ</sub>/δ</span>.</p>

  <h4>2. Bốn phương pháp tính</h4>

  <p><b>a) Phương pháp giải tích (công thức lý thuyết)</b></p>
  <ul>
    <li>Áp dụng cho khe hở có hình học đơn giản: hai mặt phẳng song song, mặt trụ – mặt phẳng, hình cầu – mặt phẳng, hình nón, khe hở nêm.</li>
    <li>Ví dụ khe hở phẳng: G = μ₀S/δ; khe hở trụ đồng tâm: G = 2πμ₀l/ln(r₂/r₁); khe hở cầu: G = 2πμ₀r.</li>
    <li>Ưu: nhanh, chính xác khi δ nhỏ và bỏ qua từ tản. Nhược: sai số lớn khi δ lớn hoặc hình dạng phức tạp.</li>
  </ul>

  <p><b>b) Phương pháp chia nhỏ từ trường (phân đoạn)</b></p>
  <ul>
    <li>Chia khe hở (kể cả vùng từ tản) thành nhiều <b>ống từ thông</b> đơn giản có hình dạng hình học xác định (hộp, trụ, nêm, cầu…).</li>
    <li>Tính từ dẫn của từng ống theo công thức giải tích, sau đó ghép theo sơ đồ thay thế: các ống song song thì <b>cộng G</b>, các đoạn nối tiếp thì <b>cộng R<sub>μ</sub></b>.</li>
    <li>Kết quả: G<sub>tổng</sub> = ΣG<sub>i</sub> (song song) hoặc 1/G = Σ1/G<sub>i</sub> (nối tiếp); từ đó suy ra hệ số từ tản σ = G<sub>tổng</sub>/G<sub>δ</sub>.</li>
    <li>Đây là phương pháp <b>phổ biến nhất khi thiết kế nam châm điện</b>, cho phép kể đến từ tản, từ rò và hình dạng cực từ thực tế.</li>
  </ul>

  <p><b>c) Phương pháp dùng đường cong thực nghiệm (đồ thị)</b></p>
  <ul>
    <li>Dựa trên các đường cong từ dẫn riêng <b>g = G/l</b> đã được xây dựng bằng thực nghiệm cho các dạng cực từ chuẩn (cực phẳng, cực ngón, cực nêm…).</li>
    <li>Từ dẫn tổng tính bằng tích phân dọc chiều dài cực: G = ∫g.dl.</li>
    <li>Ưu: sát thực tế, nhanh; nhược: chỉ đúng với dạng hình học đã có đường cong.</li>
  </ul>

  <p><b>d) Phương pháp số (phần tử hữu hạn – FEM)</b></p>
  <ul>
    <li>Rời rạc hóa miền không gian, giải phương trình trường từ bằng máy tính.</li>
    <li>Cho kết quả chính xác nhất, kể cả bão hòa, từ tản, hình dạng phức tạp; dùng trong thiết kế – mô phỏng hiện đại.</li>
  </ul>

  <h4>3. Trình tự tính từ dẫn trong bài toán nam châm điện</h4>
  <ol>
    <li>Vẽ sơ đồ thay thế mạch từ: nguồn s.t.đ F = IW, các từ trở lõi – nắp – khe hở chính – từ tản.</li>
    <li>Tính G<sub>δ</sub> của khe hở chính (công thức giải tích hoặc chia nhỏ).</li>
    <li>Tính G<sub>tản</sub> cho vùng quanh cực từ, cộng vào G<sub>δ</sub> để được G<sub>tổng</sub>.</li>
    <li>Suy ra từ thông Φ = F.G<sub>tổng</sub> (bỏ qua từ trở sắt từ) và kiểm tra B = Φ/S có nhỏ hơn B<sub>bão hòa</sub> (≈ 1,6–2 T) hay không.</li>
  </ol>`,
  key: [
    'G = μ₀S/δ (bỏ từ tản); có từ tản: G = σμ₀S/δ',
    'Bốn phương pháp: giải tích – chia nhỏ từ trường – đường cong thực nghiệm – FEM',
    'Chia nhỏ: cộng G khi song song, cộng Rμ khi nối tiếp; σ = Gtổng/Gδ'
  ]
},

{
  id: 16, ch: 'C4', weight: 3,
  title: 'Tính toán cuộn dây nam châm điện một chiều',
  q: 'Tính toán cuộn dây nam châm điện một chiều?',
  tags: ['cuộn dây DC', 's.t.đ', 'mật độ dòng', 'nhiệt'],
  html: `
  <p>Bài toán: cho trước điện áp U, lực hút cần thiết F, hành trình, chế độ làm việc và nhiệt độ cho phép; cần xác định <b>số vòng W, tiết diện dây q, đường kính d, điện trở R, dòng I, kích thước cuộn</b>.</p>

  <h4>1. Các quan hệ cơ bản</h4>
  <ul>
    <li>Sức từ động: <span class="fml">F<sub>s</sub> = I.W</span></li>
    <li>Từ thông – từ dẫn: <span class="fml">Φ = F<sub>s</sub>.G<sub>tổng</sub></span> ; <span class="fml">B<sub>δ</sub> = Φ/S<sub>δ</sub></span></li>
    <li>Điện trở dây: <span class="fml">R = ρ.l/q = ρ.π.D<sub>tb</sub>.W/q</span></li>
    <li>Định luật Ohm: <span class="fml">I = U/R</span></li>
    <li>Cân bằng nhiệt ở chế độ dài hạn: <span class="fml">P = I²R = K<sub>T</sub>.S<sub>tỏa</sub>.τ</span></li>
    <li>Hệ số lấp đầy: <span class="fml">K<sub>lđ</sub> = W.q/(h.l) ≈ 0,4 ÷ 0,5</span> (dây emay tròn); dây chữ nhật có thể 0,5–0,6.</li>
  </ul>

  <h4>2. Trình tự tính (6 bước)</h4>
  <ol>
    <li><b>Chọn cảm ứng từ khe hở B<sub>δ</sub></b> (thường 0,3–1,2 T; chọn cao để giảm kích thước nhưng không bão hòa mạch từ) → tính tiết diện cực từ S<sub>δ</sub>, từ thông Φ, và s.t.đ cần thiết <span class="fml">F<sub>s</sub> = Φ.R<sub>μ</sub> = B<sub>δ</sub>.δ.σ/μ₀</span>.</li>
    <li><b>Chọn mật độ dòng j</b> theo chế độ làm việc: dài hạn j ≈ 2–2,5 A/mm²; ngắn hạn 4–6 A/mm²; ngắn hạn lặp lại 3–4 A/mm². (Đề bài BT3 cho j = 2 A/mm².)</li>
    <li><b>Tính tiết diện và đường kính dây:</b> <span class="fml">q = I/j</span>; <span class="fml">d = √(4q/π)</span>, chọn dây tiêu chuẩn rồi tính lại j.</li>
    <li><b>Tính số vòng:</b> <span class="fml">W = F<sub>s</sub>/I</span>, với I xác định từ U và R (hoặc chọn I theo j và q). Kiểm tra khả năng lắp: <span class="fml">W.q ≤ K<sub>lđ</sub>.h.l</span>.</li>
    <li><b>Tính điện trở và dòng:</b> chiều dài dây <span class="fml">l<sub>d</sub> = π.D<sub>tb</sub>.W</span>; <span class="fml">R = ρ<sub>θ</sub>.l<sub>d</sub>/q</span> với <span class="fml">ρ<sub>θ</sub> = ρ₂₀[1 + α(θ – 20°)]</span> (đồng: ρ₂₀ = 0,0175 Ω.mm²/m, α = 0,004 K⁻¹); suy ra I = U/R và kiểm tra I ≈ j.q.</li>
    <li><b>Kiểm tra nhiệt:</b> <span class="fml">θ = θ₀ + P/(K<sub>T</sub>.S<sub>tỏa</sub>)</span>; hằng số thời gian phát nóng <span class="fml">T = G.C/(K<sub>T</sub>.S<sub>tỏa</sub>)</span>; nếu θ vượt cho phép thì giảm j (tăng dây) hoặc tăng bề mặt tản nhiệt.</li>
  </ol>

  <h4>3. Đặc điểm cần nhớ của cuộn DC</h4>
  <ul>
    <li>Dòng điện <b>chỉ phụ thuộc U và R</b>, không phụ thuộc khe hở δ → lực hút thay đổi theo δ chỉ do từ dẫn thay đổi.</li>
    <li>Không có tổn hao sắt từ trong mạch từ (từ thông không đổi) → mạch từ có thể làm bằng khối đặc.</li>
    <li>Khi đóng điện, dòng tăng theo hằng số thời gian điện từ <span class="fml">τ<sub>đt</sub> = L/R</span> → thời gian tác động phụ thuộc L, R.</li>
    <li>Khi cắt điện, năng lượng từ trường L.I²/2 giải phóng → cần diode/điện trở xả để bảo vệ cuộn dây và tiếp điểm.</li>
    <li>Cuộn DC thường <b>nhiều vòng, dây nhỏ</b> hơn cuộn AC cùng công suất.</li>
  </ul>
  <div class="note"><b>Liên hệ BT3 trong đề cương:</b> với U = 24 V, j = 2 A/mm², ρ = 0,02 Ω.mm²/m, K<sub>T</sub> = 15 W/m².°C, θ = 40°C, h/l = 2, K<sub>đ</sub> = 0,5 — cần thêm hình vẽ để biết kích thước lõi a = 15 mm và hành trình δ. Trình tự làm đúng là 6 bước trên; bước 3 của đề ("tính sức từ động và I.h") chính là xác định <b>tải nhiệt của cuộn dây</b> để kiểm tra phát nóng.</div>`,
  key: [
    'Fs = IW; q = I/j; d = 1,13√q; W = Fs/I; R = ρπDtbW/q',
    'Kiểm tra: W.q ≤ Klđ.h.l (Klđ ≈ 0,4–0,5 với dây tròn)',
    'Cân bằng nhiệt: I²R = KT.S.τ ; T = GC/(KT.S)',
    'DC: I chỉ phụ thuộc U, R — không phụ thuộc khe hở'
  ]
},

{
  id: 17, ch: 'C4', weight: 3,
  title: 'Tính toán cuộn dây nam châm điện xoay chiều',
  q: 'Tính toán cuộn dây nam châm điện xoay chiều?',
  tags: ['cuộn dây AC', '4,44fWΦ', 'dòng xung kích', 'vòng chống rung'],
  html: `
  <h4>1. Đặc điểm khác biệt so với cuộn một chiều</h4>
  <ul>
    <li>Cuộn dây là một <b>tải cảm</b>: tổng trở <span class="fml">Z = √(R² + X²)</span>, <span class="fml">X = ωL = 2πf.L</span>.</li>
    <li>Bỏ qua điện trở và từ tản, điện áp cân bằng s.đ.đ cảm ứng: <span class="fml">U ≈ E = 4,44.f.W.Φ<sub>m</sub></span> → <b>từ thông do điện áp quyết định</b>, gần như không phụ thuộc khe hở δ.</li>
    <li><b>Dòng điện lại phụ thuộc mạnh vào khe hở:</b> khi nắp mở, từ trở lớn → L nhỏ → X nhỏ → dòng tăng vọt (có thể 5–10 lần I<sub>đm</sub>). Đây là <b>dòng xung kích</b> khi đóng.</li>
    <li>Có <b>tổn hao sắt từ</b> (từ trễ + dòng xoáy) → mạch từ phải ghép từ lá thép mỏng, cán nguội, pha silic.</li>
    <li>Lực hút <b>đập mạch 2 lần tần số</b> → phải có vòng chống rung.</li>
  </ul>

  <h4>2. Trình tự tính</h4>
  <ol>
    <li><b>Chọn cảm ứng từ cực đại B<sub>m</sub></b> trong lõi (1,0–1,6 T với lá thép kỹ thuật điện) → tính tiết diện lõi <span class="fml">S = Φ<sub>m</sub>/B<sub>m</sub></span>, với <span class="fml">Φ<sub>m</sub> = B<sub>δm</sub>.S<sub>δ</sub>.σ</span>.</li>
    <li><b>Tính số vòng:</b> <span class="fml">W = U/(4,44.f.B<sub>m</sub>.S)</span> (hệ số 4,44 = 4,44 khi dùng trị hiệu dụng; làm tròn lên).</li>
    <li><b>Xác định dòng điện:</b> dòng làm việc <span class="fml">I<sub>lv</sub> ≈ P<sub>tải</sub>/U</span> hoặc từ cân bằng năng lượng; dòng xung kích <span class="fml">I<sub>xk</sub> = (5÷10).I<sub>lv</sub></span> — dây dẫn và cầu chì/aptomat phải chịu được I<sub>xk</sub> trong thời gian ngắn.</li>
    <li><b>Chọn mật độ dòng và tiết diện dây:</b> j ≈ 3–5 A/mm² (cuộn AC thường chọn theo I<sub>lv</sub> nhưng kiểm tra nhiệt theo dòng làm việc dài hạn); <span class="fml">q = I<sub>lv</sub>/j</span>; chọn dây tiêu chuẩn.</li>
    <li><b>Kiểm tra hệ số lấp đầy</b> <span class="fml">K<sub>lđ</sub> = W.q/(h.l) ≤ 0,4÷0,5</span> — cuộn AC thường khó lắp hơn do dây to, ít vòng.</li>
    <li><b>Kiểm tra phát nóng:</b> <span class="fml">P = I<sub>lv</sub>²R + P<sub>Fe</sub></span>; <span class="fml">θ = θ₀ + P/(K<sub>T</sub>.S<sub>tỏa</sub>)</span>. Lưu ý tổn hao sắt trong lõi cũng góp phần đốt nóng cuộn dây.</li>
    <li><b>Thiết kế vòng chống rung:</b> đặt vòng ngắn mạch bằng đồng ở 1/2–1/3 tiết diện cực từ, kích thước đủ để tạo góc lệch pha 50–80° giữa hai thành phần từ thông (trong thực tế chỉ tạo được khoảng này, lý tưởng là 90°).</li>
  </ol>

  <h4>3. Những sai sót thường gặp khi tính</h4>
  <ul>
    <li>Chọn dây theo I<sub>lv</sub> mà quên kiểm tra I<sub>xung kích</sub> khi nắp mở → cuộn dây bị đốt nóng hoặc aptomat cắt khi khởi động.</li>
    <li>Bỏ qua tổn hao sắt → tính thiếu nhiệt độ phát nóng.</li>
    <li>Không kiểm tra K<sub>lđ</sub> → không lắp vừa cuộn dây vào cửa sổ mạch từ.</li>
    <li>Không tính đến điện áp lưới dao động (±10%) → khi U tăng, B<sub>m</sub> tăng, có thể bão hòa và dòng tăng mạnh.</li>
  </ul>`,
  key: [
    'U ≈ E = 4,44.f.W.Φm → W = U/(4,44.f.Bm.S)',
    'Φ do U quyết định; I phụ thuộc khe hở, có dòng xung kích 5–10 lần',
    'Mạch từ ghép lá thép; có tổn hao sắt; cần vòng chống rung'
  ]
},

{
  id: 18, ch: 'C4', weight: 3,
  title: 'Các phương pháp tính lực điện từ',
  q: 'Các phương pháp tính lực điện từ nam châm điện?',
  tags: ['Maxwell', 'cân bằng năng lượng', 'F = B²S/2μ0'],
  html: `
  <h4>1. Phương pháp Maxwell (dùng sức căng từ trường)</h4>
  <p>Lực tác dụng lên vật dẫn từ đặt trong từ trường (dạng vectơ của tensor ứng suất Maxwell):</p>
  <p class="fml">F = (1/μ₀).∮[ (B.n).B – 0,5.B².n ].dS</p>
  <p>Với khe hở không khí bé, từ trường phân bố đều (B = const) và vuông góc mặt cực (B // n):</p>
  <p class="fml">F = B².S/(2μ₀) &nbsp;&nbsp;[N]</p>
  <p>Dạng thực dụng hay dùng trong giáo trình (B tính bằng Tesla = Wb/m², S tính cm²):</p>
  <p class="fml">F = 4.B².S &nbsp;[kgf] &nbsp;&nbsp;(B [T], S [cm²])</p>
  <p>Kiểm tra: B = 1 T, S = 1 cm² → F ≈ 4 kgf ≈ 39,2 N, đúng bằng B²S/(2μ₀).</p>
  <p>Khi khe hở lớn, từ thông rò nhiều, hiệu chỉnh bằng hệ số điều chỉnh K<sub>đc</sub> = 3÷5 cm⁻¹ (δ tính bằng cm để tích K<sub>đc</sub>.δ không thứ nguyên):</p>
  <p class="fml">F = B².S/(2μ₀) . 1/(1 + K<sub>đc</sub>.δ) &nbsp;⇔&nbsp; F = 4.B².S/(1 + K<sub>đc</sub>.δ) [kgf]</p>
  <p><b>Ưu:</b> đơn giản, dùng trực tiếp B và S của cực từ. <b>Nhược:</b> chỉ chính xác khi khe hở bé, từ trường đều.</p>

  <h4>2. Phương pháp cân bằng năng lượng</h4>
  <p>Xuất phát từ năng lượng từ trường W<sub>t</sub> = ∫i.dψ. Khi nắp dịch chuyển một đoạn dδ, công cơ học dA = F.dδ lấy từ năng lượng từ trường và nguồn. Dạng vi phân tổng quát (theo slide):</p>
  <p class="fml">dA = 0,5.(I.dψ – ψ.dI) &nbsp;→&nbsp; F = dA/dδ = 0,5.(I.dψ/dδ – ψ.dI/dδ)</p>
  <p>Khi dòng điện không đổi (dI = 0):</p>
  <p class="fml">F = ∂W<sub>t</sub>/∂δ |<sub>I = const</sub> = 0,5.I².(dL/dδ)</p>
  <p>Hoặc khi từ thông không đổi:</p>
  <p class="fml">F = –0,5.Φ².(dR<sub>μ</sub>/dδ) = 0,5.(Φ/G)².(dG/dδ) = 0,5.(IW)².(dG/dδ)</p>
  <p>Giải thích: R<sub>μ</sub> = 1/G ⇒ dR<sub>μ</sub>/dδ = –(1/G²).(dG/dδ); đồng thời Φ = I.W.G. Viết theo điện cảm L = W²G cho kết quả tương đương.</p>
  <p><b>Ưu:</b> tổng quát, đúng cả khi mạch từ bão hòa (dùng đường cong ψ–i), kể được từ tản qua G. <b>Nhược:</b> cần biết quan hệ G(δ) hoặc L(δ).</p>

  <h4>3. Phương pháp dùng công thức thực nghiệm</h4>
  <ul>
    <li>Dạng: <span class="fml">F = k.(IW)²/δ²</span> hoặc <span class="fml">F = k.B².S</span> với k tra theo bảng/thực nghiệm cho từng kiểu cực từ.</li>
    <li>Nhanh, dùng khi thiết kế sơ bộ; độ chính xác phụ thuộc dữ liệu thực nghiệm.</li>
  </ul>

  <h4>4. Phương pháp đồ thị – tích phân số và FEM</h4>
  <ul>
    <li>Tính B(δ) bằng sơ đồ mạch từ từ hóa (đường cong từ hóa của vật liệu), rồi tích phân lực trên bề mặt cực.</li>
    <li>FEM: mô phỏng trường, cho lực chính xác kể cả bão hòa, từ tản, hình dạng phức tạp.</li>
  </ul>

  <h4>5. Nhận xét về đặc tính lực – khe hở</h4>
  <ul>
    <li>F tỉ lệ nghịch với δ² (khi bỏ qua từ trở sắt từ) → lực giảm rất nhanh khi nắp mở.</li>
    <li>Khi δ lớn, từ trở khe hở lớn, từ thông nhỏ, lực nhỏ; khi δ → 0, lực tăng vọt nhưng bị giới hạn bởi bão hòa mạch từ.</li>
    <li>Vì vậy đặc tính lực thực tế thường "bẹt" hơn so với lý thuyết — cần kiểm tra bão hòa khi thiết kế.</li>
  </ul>`,
  key: [
    'Maxwell: F = B²S/(2μ0) [N]; dạng thực dụng F ≈ 4B²S [kgf]',
    'Cân bằng năng lượng: F = 0,5.I².dL/dδ = 0,5.(Φ/G)².dG/dδ = 0,5.(IW)².dG/dδ',
    'F ~ 1/δ² khi bỏ qua từ trở sắt; bão hòa làm đặc tính bẹt'
  ]
},

{
  id: 19, ch: 'C4', weight: 3,
  title: 'Chống rung cho nam châm điện xoay chiều',
  q: 'Các biện pháp chống rung cho nam châm điện xoay chiều?',
  tags: ['vòng chống rung', '100 Hz', 'F0cos2ωt'],
  html: `
  <h4>1. Nguyên nhân gây rung</h4>
  <p>Với dòng xoay chiều i = I<sub>m</sub>.sinωt, từ cảm B = B<sub>m</sub>.sinωt, lực hút:</p>
  <p class="fml">F<sub>đt</sub> = B².S/(2μ₀) = (B<sub>m</sub>².S/4μ₀).(1 – cos2ωt) = F₀ – F₀.cos2ωt</p>
  <ul>
    <li>Lực gồm thành phần <b>không đổi F₀</b> và thành phần <b>biến thiên F₀cos2ωt</b> có tần số gấp đôi tần số nguồn.</li>
    <li>Ở thời điểm B = 0 thì F<sub>đt</sub> = 0 &lt; F<sub>lò xo</sub> → nắp bị kéo nhả ra; khi F<sub>đt</sub> &gt; F<sub>lx</sub> → nắp hút vào.</li>
    <li>Như vậy trong một chu kỳ nắp bị hút – nhả <b>hai lần</b> → rung với tần số <b>100 Hz</b> (nguồn 50 Hz), gây tiếng ồn, mòn tiếp điểm, cháy cuộn dây, hỏng cơ cấu.</li>
  </ul>

  <h4>2. Biện pháp chính: vòng chống rung (vòng ngắn mạch)</h4>
  <ul>
    <li><b>Cấu tạo:</b> một vòng kim loại (thường bằng đồng) ôm lấy một phần tiết diện cực từ (khoảng 1/2–1/3 diện tích mặt cực), đặt ở đầu cực từ.</li>
    <li><b>Nguyên lý:</b> từ thông Φ qua cực từ chia thành Φ₁ (phần không có vòng) và Φ₂ (phần có vòng). Khi Φ₂ biến thiên, trong vòng xuất hiện dòng cảm ứng i<sub>cư</sub>; dòng này sinh từ trường chống lại sự biến thiên của Φ₂ → <b>Φ₂ chậm pha so với Φ₁ một góc α</b> (thực tế tạo được α = 50–80°, lý tưởng 90°).</li>
    <li><b>Kết quả:</b> hai lực F₁ và F₂ lệch pha nhau, <b>không đồng thời đi qua 0</b> → tổng lực F = F₁ + F₂ luôn lớn hơn lực lò xo ở mọi thời điểm → nắp không rung.</li>
    <li><b>Điều kiện:</b> góc lệch α phải đủ lớn; tiết diện vòng và điện trở vòng phải chọn hợp lý (vòng quá nhỏ → tác dụng yếu; quá lớn → tổn hao, nóng).</li>
  </ul>

  <h4>3. Các biện pháp hỗ trợ khác</h4>
  <ul>
    <li><b>Tăng lực lò xo phản hồi</b> và giảm khối lượng phần động để giảm biên độ rung (không triệt để).</li>
    <li><b>Dùng nam châm điện ba pha:</b> từ trường tổng của ba pha gần như quay và có trị số ít biến thiên → lực hút êm hơn.</li>
    <li><b>Nuôi cuộn dây bằng DC qua bộ chỉnh lưu</b> (nam châm điện xoay chiều kiểu chỉnh lưu): lực hút hoàn toàn không đập mạch.</li>
    <li><b>Dùng mạch từ có cực từ phụ</b> hoặc khe hở không khí nhỏ cố định (chêm vật liệu phi từ) để hạn chế bão hòa và ổn định lực.</li>
    <li><b>Đặt tụ bù song song cuộn dây</b> chỉ để nâng cosφ, <b>không</b> khử được thành phần lực đập mạch 2ω (vì từ thông vẫn do điện áp quyết định) — không dùng làm biện pháp chống rung.</li>
    <li><b>Giảm khe hở δ khi làm việc</b> và tăng độ cứng vững của nắp, chống cộng hưởng cơ khí.</li>
  </ul>

  <h4>4. Kiểm tra khi sửa chữa</h4>
  <ul>
    <li>Vòng chống rung bị nứt, gãy, mất tiếp xúc → nam châm kêu to, rung mạnh, dòng tăng, cuộn nóng.</li>
    <li>Mặt cực bị rỗ, gỉ làm khe hở tăng → lực hút giảm, rung tăng.</li>
    <li>Khi thay vòng phải đúng vật liệu (đồng), đúng tiết diện và vị trí.</li>
  </ul>`,
  key: [
    'F = F₀ – F₀cos2ωt → rung 100 Hz với nguồn 50 Hz',
    'Vòng chống rung bằng đồng ở 1/2–1/3 tiết diện cực từ → Φ2 chậm pha 50–80° (lý tưởng 90°)',
    'Khác: nam châm 3 pha, chỉnh lưu DC, tăng lực lò xo, khe hở phụ'
  ]
},

{
  id: 20, ch: 'C4', weight: 3,
  title: 'So sánh nam châm điện một chiều và xoay chiều',
  q: 'So sánh nam châm điện một chiều và nam châm điện xoay chiều?',
  tags: ['so sánh', 'DC vs AC', 'vòng chống rung', 'lá thép'],
  html: `
  <table class="tb tb-compare">
    <tr><th>Tiêu chí</th><th>Nam châm điện một chiều</th><th>Nam châm điện xoay chiều</th></tr>
    <tr><td>Nguồn cấp</td><td>Điện áp một chiều (acquy, chỉnh lưu)</td><td>Điện áp xoay chiều 1 pha (hoặc 3 pha)</td></tr>
    <tr><td>Từ thông</td><td>Không đổi theo thời gian (sau quá độ)</td><td>Biến thiên tuần hoàn theo tần số nguồn</td></tr>
    <tr><td>Lực hút</td><td>Hằng số, êm</td><td>Đập mạch 2f, có thời điểm F = 0 → <b>phải có vòng chống rung</b></td></tr>
    <tr><td>Dòng điện</td><td>I = U/R, <b>không phụ thuộc khe hở δ</b></td><td>I phụ thuộc mạnh vào δ; khi nắp mở dòng tăng 5–10 lần (dòng xung kích)</td></tr>
    <tr><td>Tổn hao</td><td>Chỉ tổn hao đồng (I²R)</td><td>Tổn hao đồng + <b>tổn hao sắt từ</b> (từ trễ, dòng xoáy)</td></tr>
    <tr><td>Mạch từ</td><td>Khối đặc được (thép khối), đơn giản, rẻ</td><td>Phải <b>ghép lá thép mỏng</b> cán nguội pha silic để giảm dòng xoáy</td></tr>
    <tr><td>Cuộn dây</td><td>Nhiều vòng, dây nhỏ, tiết diện dây theo I nhỏ</td><td>Ít vòng, dây to; dễ bị quá dòng khi nắp không đóng kín</td></tr>
    <tr><td>Thời gian tác động</td><td>Chậm hơn do L/R lớn; có thể điều chỉnh bằng mạch</td><td>Nhanh; khi mất điện nhả nhanh (trừ khi có vòng/ống ngắn mạch)</td></tr>
    <tr><td>Hiện tượng từ dư</td><td>Có thể dính nắp do từ dư → cần khe hở phi từ mỏng</td><td>Không đáng kể (từ thông đổi chiều)</td></tr>
    <tr><td>Quá áp khi cắt</td><td>Lớn (L.di/dt) → cần diode/R xả</td><td>Nhỏ hơn, nhưng có quá điện áp do dòng cảm ứng</td></tr>
    <tr><td>Hiệu suất – kích thước</td><td>Gọn hơn với cùng lực, hiệu suất cao hơn</td><td>Cồng kềnh hơn, tổn hao nhiều hơn</td></tr>
    <tr><td>Ứng dụng</td><td>Rơ le DC, contactor DC, van điện từ, thiết bị điện tử, ô tô</td><td>Contactor, khởi động từ, rơ le, aptomat dân dụng – công nghiệp</td></tr>
  </table>

  <h4>Kết luận</h4>
  <ul>
    <li>Nam châm DC <b>đơn giản, êm, bền</b> nhưng cần nguồn một chiều và có vấn đề từ dư, quá áp khi cắt.</li>
    <li>Nam châm AC <b>dùng trực tiếp lưới xoay chiều</b>, kết cấu phức tạp hơn (lá thép, vòng chống rung), dòng xung kích lớn, nhưng phổ biến vì tiện lợi.</li>
    <li>Khi cần lực lớn, êm, tác động nhanh và chính xác → chọn DC; khi cần đơn giản, rẻ, dùng lưới AC → chọn AC.</li>
  </ul>`,
  key: [
    'DC: F hằng, I = U/R không phụ thuộc δ, mạch từ khối đặc',
    'AC: F đập mạch 2f (cần vòng chống rung), I phụ thuộc δ, mạch từ lá thép',
    'AC có tổn hao sắt + dòng xung kích; DC có từ dư + quá áp khi cắt'
  ]
},

{
  id: 21, ch: 'C5', weight: 3,
  title: 'Rơ le trung gian: cấu tạo, nguyên lý, ví dụ',
  q: 'Trình bày cấu tạo, nguyên lý làm việc của relay trung gian, cho ví dụ minh họa.',
  tags: ['rơ le trung gian', 'K', 'khuếch đại tín hiệu'],
  html: `
  <h4>1. Khái niệm – chức năng</h4>
  <p><b>Rơ le trung gian</b> là rơ le điện từ dùng để <b>truyền và khuếch đại tín hiệu điều khiển</b>, <b>cách ly</b> mạch điều khiển với mạch động lực, và <b>nhân số tiếp điểm</b>. Nó không trực tiếp cắt dòng tải lớn mà điều khiển cuộn dây của contactor, aptomat hoặc các mạch khác.</p>

  <h4>2. Cấu tạo</h4>
  <ul>
    <li><b>Mạch từ:</b> thân mạch từ (lõi thép cố định) và nắp mạch từ (phần ứng di động).</li>
    <li><b>Cuộn dây:</b> quấn trên lõi, nhận tín hiệu điện áp (hoặc dòng điện) đầu vào.</li>
    <li><b>Lò xo nhả:</b> kéo nắp trở về vị trí ban đầu khi mất điện.</li>
    <li><b>Hệ thống tiếp điểm:</b> nhiều cặp tiếp điểm thường mở (NO) và thường đóng (NC), thường 2–4 cặp chuyển đổi; tiếp điểm có thể chịu dòng 5–10 A.</li>
    <li><b>Đế, vỏ, chân cắm</b> (loại cắm đế 8/11/14 chân) hoặc vỏ nhựa có lỗ bắt vít.</li>
  </ul>

  <h4>3. Nguyên lý làm việc</h4>
  <ul>
    <li>Khi chưa cấp điện vào cuộn dây (A–B): lực hút điện từ bằng 0, lò xo giữ nắp ở vị trí ban đầu → tiếp điểm 0–1 đóng, 0–2 mở (trạng thái nghỉ).</li>
    <li>Khi đặt điện áp đủ lớn (≥ điện áp tác động) vào A–B: dòng chạy trong cuộn dây sinh từ trường → lực hút điện từ thắng lực lò xo → nắp bị hút xuống → hệ tiếp điểm chuyển trạng thái: tiếp điểm thường đóng mở ra, thường mở đóng lại.</li>
    <li>Khi mất điện: lực từ mất, lò xo kéo nắp về → tiếp điểm trở lại trạng thái ban đầu.</li>
    <li>Rơ le trung gian tác động <b>gần như tức thời</b> (vài ms đến vài chục ms), không có chủ ý tạo trễ.</li>
  </ul>

  <h4>4. Thông số chọn</h4>
  <ul>
    <li><b>Điện áp định mức cuộn hút:</b> 12/24/48 VDC hoặc 110/220/380 VAC — phải bằng điện áp mạch điều khiển.</li>
    <li><b>Dòng điện định mức tiếp điểm:</b> I<sub>đm</sub> = (1,2÷1,5).I<sub>tt</sub> của phụ tải mà tiếp điểm đóng cắt.</li>
    <li><b>Số cặp tiếp điểm</b> và loại (NO/NC/chuyển đổi), sơ đồ chân (8/11/14 chân).</li>
    <li>Tuổi thọ điện – cơ, tần số đóng cắt cho phép, cấp bảo vệ, điện áp cách ly.</li>
  </ul>

  <h4>5. Ví dụ minh họa</h4>
  <p><b>Ví dụ 1 – Mạch bơm nước tự động:</b> phao điện (hoặc cảm biến mức) đóng tiếp điểm → cấp 220 V cho cuộn rơ le trung gian K → tiếp điểm K (NO) đóng → cấp điện cho cuộn contactor bơm → bơm chạy. Khi đầy nước, phao mở → K mất điện → bơm dừng. Rơ le trung gian giúp tiếp điểm phao (dòng nhỏ) không phải đóng cắt trực tiếp cuộn contactor và cho phép nhân tiếp điểm để báo đèn trạng thái.</p>
  <p><b>Ví dụ 2 – Điều khiển từ PLC:</b> ngõ ra PLC 24 VDC (dòng nhỏ) → cuộn rơ le trung gian 24 VDC → tiếp điểm K đóng cắt cuộn contactor 220 VAC điều khiển động cơ 380 V. Rơ le trung gian vừa khuếch đại công suất, vừa cách ly điện áp.</p>
  <p><b>Ví dụ 3 – Mạch khởi động từ điều khiển hai nơi:</b> hai nút nhấn ở hai vị trí cùng đấu song song qua tiếp điểm rơ le trung gian để tránh sụt áp trên đường dây điều khiển dài.</p>`,
  key: [
    'Chức năng: truyền – khuếch đại tín hiệu, cách ly, nhân tiếp điểm',
    'Cấu tạo: mạch từ + cuộn dây + lò xo nhả + nhiều cặp NO/NC',
    'Nguyên lý: cấp điện → hút nắp → đổi trạng thái tiếp điểm; mất điện → lò xo kéo về',
    'Chọn: U cuộn = U điều khiển; Iđm tiếp điểm = (1,2–1,5)Itt'
  ]
},

{
  id: 22, ch: 'C5', weight: 3,
  title: 'Rơ le thời gian: cấu tạo, nguyên lý, ví dụ',
  q: 'Trình bày cấu tạo, nguyên lý làm việc của relay thời gian, cho ví dụ minh họa.',
  tags: ['rơ le thời gian', 'trễ', 'sao–tam giác'],
  html: `
  <h4>1. Khái niệm</h4>
  <p><b>Rơ le thời gian</b> là khí cụ điện tự động dùng để <b>duy trì một khoảng thời gian trễ</b> giữa lúc có tín hiệu tác động và lúc hệ thống tiếp điểm đóng/mở. Thời gian trễ có thể từ vài phần giây đến vài giờ, phải ổn định và ít phụ thuộc điện áp, nhiệt độ.</p>

  <h4>2. Phân loại theo nguyên lý</h4>
  <ul>
    <li><b>Rơ le thời gian điện từ:</b> dùng ống ngắn mạch (vòng đồng) trên trụ mạch từ để làm chậm sự giảm từ thông khi mất điện → nhả chậm.</li>
    <li><b>Rơ le thời gian khí nén (pneumatic):</b> dùng kim đồng hồ, bộ van và buồng khí — thời gian chỉnh bằng kim (loại phổ biến trong công nghiệp, như hình 3 trong đề cương).</li>
    <li><b>Rơ le thời gian điện tử – RC:</b> dùng mạch RC và transistor/IC so sánh; hoặc dùng dao động đếm xung.</li>
    <li><b>Rơ le thời gian số:</b> dùng vi xử lý, timer số, độ chính xác cao, đặt thời gian bằng phím.</li>
    <li><b>Rơ le thời gian cơ khí:</b> con lắc, bánh răng, ly hợp (loại cũ).</li>
  </ul>

  <h4>3. Cấu tạo – nguyên lý kiểu điện từ (trình bày theo slide)</h4>
  <ul>
    <li><b>Cấu tạo:</b> mạch từ (1), cuộn dây (2), nắp mạch từ (3), lò xo nhả (4), hệ tiếp điểm (5), <b>ống ngắn mạch</b> bằng đồng (6) lồng trên trụ mạch từ.</li>
    <li><b>Nguyên lý:</b> khi cấp điện, cuộn dây hút nắp tức thời (hoặc theo thiết kế). Khi <b>ngắt điện</b>, từ thông giảm → trong ống ngắn mạch xuất hiện dòng cảm ứng, sinh từ trường chống lại sự giảm từ thông → từ thông tắt chậm → lực hút giảm từ từ → nắp <b>nhả chậm</b> sau một khoảng thời gian.</li>
    <li>Thời gian trễ điều chỉnh bằng: khe hở giữa nắp và lõi, chiều dày/vật liệu ống ngắn mạch, lực lò xo, vít chỉnh.</li>
    <li>Tiếp điểm ra thường gồm hai kiểu trễ:
      <ul>
        <li><b>ON-delay</b> (trễ khi cấp điện): tiếp điểm <b>thường mở đóng chậm</b> và <b>thường đóng mở chậm</b>.</li>
        <li><b>OFF-delay</b> (trễ khi mất điện): tiếp điểm <b>thường mở mở chậm</b> và <b>thường đóng đóng chậm</b>.</li>
      </ul>
      Ký hiệu có cung tròn chỉ chiều trễ.</li>
  </ul>

  <h4>4. Thông số</h4>
  <ul>
    <li>Dải đặt thời gian (0,1 s – 10 s; 0,1 s – 60 min…), sai số đặt, độ lặp lại.</li>
    <li>Điện áp cuộn dây, số cặp tiếp điểm, dòng tiếp điểm, chế độ ON-delay/OFF-delay/cycle.</li>
    <li>Nguồn nuôi, cấp bảo vệ, kiểu lắp (đế 8 chân, ray DIN).</li>
  </ul>

  <h4>5. Ví dụ minh họa</h4>
  <p><b>Ví dụ 1 – Khởi động sao/tam giác:</b> nhấn START → contactor K và KY (sao) có điện, động cơ khởi động ở chế độ sao (dòng giảm 3 lần). Đồng thời rơ le thời gian T được cấp điện, đặt 5–10 s. Hết thời gian, tiếp điểm T mở cuộn KY, đóng cuộn KΔ → động cơ chuyển sang chế độ tam giác làm việc lâu dài.</p>
  <p><b>Ví dụ 2 – Khởi động tuần tự 3 động cơ:</b> nhấn START → ĐC1 chạy; rơ le thời gian T1 (10 s) đóng → ĐC2 chạy; T2 (10 s) đóng → ĐC3 chạy. Dừng bằng nút D.</p>
  <p><b>Ví dụ 3 – Bơm luân phiên / sục khí:</b> bật 5 phút, tắt 10 phút theo chu kỳ nhờ rơ le thời gian chu kỳ.</p>`,
  key: [
    'Chức năng: tạo trễ giữa tín hiệu vào và tác động tiếp điểm',
    'Kiểu điện từ: ống ngắn mạch → từ thông tắt chậm → nhả chậm',
    'Có ON-delay và OFF-delay; ví dụ sao–tam giác, khởi động tuần tự'
  ]
},

{
  id: 23, ch: 'C5', weight: 3,
  title: 'Khởi động từ: cấu tạo, nguyên lý, ví dụ',
  q: 'Trình bày cấu tạo, nguyên lý làm việc của khởi động từ, cho ví dụ minh họa.',
  tags: ['khởi động từ', 'contactor + rơ le nhiệt'],
  html: `
  <h4>1. Khái niệm</h4>
  <p><b>Khởi động từ</b> (bộ khởi động từ) là tổ hợp gồm <b>contactor</b> (công tắc tơ) và <b>rơ le nhiệt</b>, dùng để <b>điều khiển từ xa</b> việc đóng cắt động cơ và <b>bảo vệ quá tải</b> cho động cơ. Đây là thiết bị điều khiển – bảo vệ phổ biến nhất trong truyền động điện công nghiệp.</p>

  <h4>2. Cấu tạo</h4>
  <ul>
    <li><b>Nam châm điện:</b> cuộn dây, mạch từ (phần cố định + nắp di động), lò xo phản hồi.</li>
    <li><b>Hệ tiếp điểm chính:</b> 3 cặp tiếp điểm thường mở (cho 3 pha), chịu dòng tải lớn, có buồng dập hồ quang.</li>
    <li><b>Hệ tiếp điểm phụ:</b> các cặp NO/NC dòng nhỏ (≤ 5 A) dùng để tự duy trì, liên động, báo trạng thái.</li>
    <li><b>Buồng dập hồ quang:</b> các vách kim loại hoặc buồng dập đặt cạnh tiếp điểm chính.</li>
    <li><b>Rơ le nhiệt:</b> phiến lưỡng kim (bimetal), cần gạt, tiếp điểm thường đóng, nút RESET, vít chỉnh dòng tác động.</li>
    <li><b>Vỏ, đế, nút ấn, cơ cấu liên động cơ khí.</b></li>
  </ul>

  <h4>3. Nguyên lý làm việc</h4>
  <ul>
    <li><b>Đóng:</b> cấp điện áp định mức vào cuộn dây → lực từ hút nắp (thắng lò xo) → cơ cấu liên động đóng các tiếp điểm chính → cấp điện cho động cơ; các tiếp điểm phụ chuyển trạng thái (NO đóng, NC mở).</li>
    <li><b>Tự duy trì:</b> một tiếp điểm phụ NO mắc song song với nút nhấn START giữ cho cuộn dây có điện sau khi nhả tay.</li>
    <li><b>Dừng:</b> nhấn STOP (hoặc mất điện) → cuộn dây mất điện → lò xo kéo nắp về → tiếp điểm chính mở → động cơ dừng.</li>
    <li><b>Bảo vệ quá tải:</b> dòng quá tải làm phiến lưỡng kim cong → đẩy cần gạt → mở tiếp điểm NC của rơ le nhiệt → ngắt cuộn dây contactor → động cơ dừng. Sau khi nguội, nhấn RESET để đưa về trạng thái làm việc.</li>
    <li><b>Bảo vệ ngắn mạch:</b> do aptomat hoặc cầu chì phía trước (rơ le nhiệt không cắt được ngắn mạch).</li>
    <li><b>Bảo vệ cực tiểu (điểm không):</b> khi mất điện, contactor nhả; có điện lại động cơ <b>không tự khởi động</b> — an toàn cho người vận hành.</li>
  </ul>

  <h4>4. Phân loại và thông số</h4>
  <ul>
    <li>Theo dòng điện: khởi động từ một chiều / xoay chiều; 1 pha / 3 pha.</li>
    <li>Theo chức năng: không đảo chiều / đảo chiều (kép); có/không có rơ le nhiệt.</li>
    <li>Thông số: U<sub>đm</sub> cuộn dây, I<sub>đm</sub> tiếp điểm chính, công suất động cơ max, dải chỉnh rơ le nhiệt, tuổi thọ, tần số đóng cắt.</li>
    <li>Chọn: U<sub>đm cuộn</sub> = điện áp mạch điều khiển; I<sub>đm</sub> ≥ I<sub>tt</sub> động cơ; dòng chỉnh rơ le nhiệt ≈ (1,05÷1,1).I<sub>đm động cơ</sub>.</li>
  </ul>

  <h4>5. Ví dụ minh họa</h4>
  <p><b>Mạch khởi động từ đơn (hình 6.34):</b> AP1 cấp nguồn 3 pha cho mạch động lực, AP2 cấp 220 V cho mạch điều khiển. Nhấn M → cuộn K có điện → K đóng 3 tiếp điểm chính cấp điện cho động cơ, tiếp điểm phụ K(3-5) tự duy trì. Nhấn D → K mất điện → động cơ dừng. Quá tải → RN tác động mở RN(2-N) → K mất điện.</p>
  <p><b>Mạch đảo chiều (hình 6.36):</b> dùng hai khởi động từ KT (thuận) và KN (ngược) — đảo thứ tự hai pha ở mạch động lực; hai tiếp điểm NC của KT và KN khóa chéo nhau để không thể đóng đồng thời (chống ngắn mạch pha–pha).</p>`,
  key: [
    'Khởi động từ = contactor + rơ le nhiệt',
    'Contactor: đóng cắt, tự duy trì, bảo vệ điểm không; RN: bảo vệ quá tải',
    'Bảo vệ NM bằng aptomat/cầu chì phía trước',
    'Chọn: U cuộn = U điều khiển; Iđm ≥ Itt; RN chỉnh ~1,05–1,1 Iđm động cơ'
  ]
},

{
  id: 24, ch: 'C6', weight: 3,
  title: 'Cảm biến điện trở',
  q: 'Trình bày khái niệm, cấu tạo, nguyên lý làm việc của cảm biến điện trở, cho ví dụ minh họa.',
  tags: ['cảm biến điện trở', 'Pt100', 'strain gauge', 'LDR'],
  html: `
  <h4>1. Khái niệm</h4>
  <p><b>Cảm biến điện trở</b> là cảm biến thụ động hoạt động dựa trên sự <b>thay đổi điện trở</b> của phần tử nhạy khi có tác động của đại lượng vật lý cần đo (nhiệt độ, áp suất, vị trí, ánh sáng, biến dạng).</p>
  <p>Nguyên lý chung: <span class="fml">R = ρ.l/S</span> — đại lượng đo tác động vào <b>ρ</b> (nhiệt độ, ánh sáng), <b>l</b> (dịch chuyển, biến dạng) hoặc <b>S</b> (biến dạng, áp suất) → R thay đổi → mạch đo chuyển thành tín hiệu điện (áp, dòng).</p>

  <h4>2. Cấu tạo</h4>
  <ul>
    <li><b>Phần tử nhạy:</b> dây kim loại (Pt, Ni, Cu), màng oxit bán dẫn, phiến bán dẫn, than/graphit, lá kim loại dán trên đế.</li>
    <li><b>Đế cách điện:</b> sứ, epoxy, polyimide, thủy tinh.</li>
    <li><b>Vỏ bảo vệ:</b> thép không gỉ, nhựa, thủy tinh (tùy môi trường).</li>
    <li><b>Đầu nối – dây dẫn:</b> 2, 3 hoặc 4 dây (4 dây để loại trừ điện trở dây).</li>
  </ul>

  <h4>3. Phân loại và nguyên lý từng loại</h4>
  <table class="tb">
    <tr><th>Loại</th><th>Nguyên lý</th><th>Đặc điểm</th></tr>
    <tr>
      <td><b>Nhiệt điện trở</b> (RTD: Pt100, Cu50; thermistor: NTC, PTC)</td>
      <td>R thay đổi theo nhiệt độ: kim loại R = R₀(1 + αθ); bán dẫn NTC giảm R theo hàm mũ khi θ tăng</td>
      <td>Pt100: 100 Ω ở 0°C, dải –200…600°C, tuyến tính, chính xác; NTC nhạy cao nhưng phi tuyến</td>
    </tr>
    <tr>
      <td><b>Biến trở vị trí</b> (chiết áp, potentiometer)</td>
      <td>Con trượt dịch chuyển → chiều dài phần tử điện trở thay đổi → R thay đổi</td>
      <td>Đo dịch chuyển thẳng/góc; có tiếp xúc cơ, mài mòn; rẻ, đơn giản</td>
    </tr>
    <tr>
      <td><b>Điện trở biến dạng</b> (strain gauge, loadcell)</td>
      <td>Lực/biến dạng làm dây hoặc lá mỏng dài ra, tiết diện giảm → R thay đổi; hệ số gauge k ≈ 2</td>
      <td>Đo lực, khối lượng, mô men; cầu Wheatstone; độ nhạy cao, cần khuếch đại</td>
    </tr>
    <tr>
      <td><b>Quang trở</b> (LDR)</td>
      <td>Ánh sáng chiếu vào bán dẫn → sinh cặp điện tử – lỗ trống → R giảm mạnh</td>
      <td>Đo cường độ sáng, phát hiện ánh sáng; chậm (vài chục ms), phi tuyến</td>
    </tr>
  </table>

  <h4>4. Mạch đo thường dùng</h4>
  <ul>
    <li><b>Mạch phân áp:</b> R<sub>x</sub> nối tiếp R₀, đo U ra — đơn giản nhưng phi tuyến.</li>
    <li><b>Cầu Wheatstone:</b> cân bằng hoặc lệch, dùng cho strain gauge, Pt100 — bù nhiệt và tăng độ nhạy.</li>
    <li><b>Nguồn dòng hằng:</b> I không đổi qua R<sub>x</sub> → U = I.R<sub>x</sub> tuyến tính (chuẩn công nghiệp 4–20 mA).</li>
  </ul>

  <h4>5. Ví dụ minh họa</h4>
  <ul>
    <li><b>Pt100</b> đo nhiệt độ lò sấy, ống khói, bể dầu: 0°C → 100 Ω, 100°C → 138,5 Ω; đấu 3 dây về bộ hiển thị/PLC.</li>
    <li><b>Loadcell</b> trong cân điện tử: 4 strain gauge dán trên thanh kim loại tạo cầu Wheatstone, tải 100 kg → tín hiệu mV → khuếch đại → hiển thị.</li>
    <li><b>Chiết áp</b> gắn trên van: đo góc mở van 0–90°, đưa về PLC để điều khiển.</li>
    <li><b>LDR</b> trong mạch đèn đường: trời tối → R tăng → transistor dẫn → đóng relay bật đèn.</li>
  </ul>`,
  key: [
    'R = ρl/S → tác động vào ρ, l hoặc S',
    'Bốn loại: nhiệt điện trở (Pt100/NTC/PTC), biến trở vị trí, strain gauge, quang trở',
    'Mạch đo: phân áp, cầu Wheatstone, nguồn dòng 4–20 mA'
  ]
},

{
  id: 25, ch: 'C6', weight: 3,
  title: 'Cảm biến điện cảm',
  q: 'Trình bày khái niệm, cấu tạo, nguyên lý làm việc của cảm biến điện cảm, cho ví dụ minh họa.',
  tags: ['cảm biến điện cảm', 'L = W²/Rμ', 'LVDT', 'tiệm cận'],
  html: `
  <h4>1. Khái niệm</h4>
  <p><b>Cảm biến điện cảm</b> là cảm biến thụ động dựa trên sự <b>thay đổi điện cảm L</b> (hoặc hỗ cảm M) của cuộn dây khi đại lượng đo làm thay đổi <b>từ trở</b> của mạch từ (thường là khe hở không khí δ, tiết diện khe hở, hoặc vị trí lõi).</p>
  <p class="fml">L = W²/R<sub>μ</sub> = W².μ₀.S/δ &nbsp;→&nbsp; Z = √(R² + (ωL)²)</p>

  <h4>2. Cấu tạo</h4>
  <ul>
    <li><b>Cuộn dây</b> (1 hoặc 2 cuộn) quấn trên lõi.</li>
    <li><b>Lõi sắt từ</b> cố định (thân mạch từ) và <b>phần ứng/nắp</b> di động — chính là vật cần đo vị trí.</li>
    <li><b>Khe hở không khí δ</b> giữa lõi và phần ứng.</li>
    <li><b>Mạch đo:</b> cầu điện cảm, mạch dao động LC, hoặc mạch cầu vi sai.</li>
    <li>Loại <b>LVDT</b> (Linear Variable Differential Transformer): 1 cuộn sơ cấp + 2 cuộn thứ cấp đối xứng, lõi sắt di chuyển bên trong.</li>
  </ul>

  <h4>3. Nguyên lý làm việc</h4>
  <ul>
    <li><b>Kiểu một cuộn (biến thiên khe hở):</b> khi phần ứng dịch chuyển → δ thay đổi → R<sub>μ</sub> thay đổi → L thay đổi → tổng trở Z thay đổi → dòng điện qua cuộn (với nguồn áp) thay đổi → đo dòng/áp để suy ra vị trí.</li>
    <li><b>Kiểu biến thiên tiết diện:</b> phần ứng che kín một phần khe hở → S thay đổi → L thay đổi; quan hệ gần tuyến tính hơn kiểu khe hở.</li>
    <li><b>LVDT:</b> cuộn sơ cấp được cấp áp xoay chiều; lõi ở giữa → hai cuộn thứ cấp cảm ứng s.đ.đ bằng nhau, hiệu áp = 0. Lõi lệch → một cuộn có s.đ.đ lớn hơn → hiệu áp có biên độ tỉ lệ độ dịch chuyển và <b>pha đảo 180°</b> tùy chiều dịch → đo được cả độ lớn và dấu.</li>
    <li>Mạch đo thường dùng nguồn xoay chiều tần số 1–20 kHz để tăng độ nhạy và giảm ảnh hưởng điện trở cuộn dây.</li>
  </ul>

  <h4>4. Đặc điểm</h4>
  <ul>
    <li><b>Ưu:</b> không cần tiếp xúc cơ với vật đo (loại tiệm cận), độ nhạy cao, chịu được môi trường bẩn/dầu/bụi, tuổi thọ cao, dải đo 0,1 mm – 100 mm (LVDT đến vài trăm mm).</li>
    <li><b>Nhược:</b> phi tuyến (nhất là kiểu khe hở), ảnh hưởng nhiệt độ (R cuộn dây), loại tiệm cận cảm ứng <b>chỉ phát hiện kim loại dẫn điện</b> — sắt từ cho khoảng cách lớn nhất, kim loại màu (nhôm, đồng, inox) làm giảm khoảng cách phát hiện khoảng 30–60%; cần mạch đo xoay chiều, nhiễu từ trường ngoài.</li>
    <li>Khoảng cách phát hiện của cảm biến tiệm cận cảm ứng thường 1–20 mm, tần số đáp ứng đến vài kHz.</li>
  </ul>

  <h4>5. Ví dụ minh họa</h4>
  <ul>
    <li><b>Cảm biến tiệm cận cảm ứng</b> trong dây chuyền: phát hiện chi tiết kim loại đi qua, đếm sản phẩm, dừng hành trình.</li>
    <li><b>LVDT</b> đo hành trình xy-lanh thủy lực, đo độ mở van, đo dịch chuyển của bàn máy CNC.</li>
    <li><b>Cảm biến điện cảm</b> đo áp suất: màng kim loại biến dạng làm thay đổi khe hở của mạch từ.</li>
    <li><b>Đo rung động</b> của ổ trục: phần ứng gắn trên trục, cuộn dây cố định → L biến thiên theo rung.</li>
  </ul>`,
  key: [
    'L = W²μ0.S/δ; δ thay đổi → L thay đổi → Z thay đổi',
    'Ba kiểu: biến thiên khe hở, biến thiên tiết diện, LVDT (2 cuộn thứ cấp vi sai)',
    'Ưu: không tiếp xúc, bền; nhược: phi tuyến, loại tiệm cận chỉ nhận kim loại dẫn điện (sắt từ xa nhất)'
  ]
},

{
  id: 26, ch: 'C6', weight: 3,
  title: 'Cảm biến điện dung',
  q: 'Trình bày khái niệm, cấu tạo, nguyên lý làm việc của cảm biến điện dung cho ví dụ minh họa.',
  tags: ['cảm biến điện dung', 'C = εS/d', 'mức chất lỏng'],
  html: `
  <h4>1. Khái niệm</h4>
  <p><b>Cảm biến điện dung</b> dựa trên sự thay đổi <b>điện dung C</b> của tụ điện khi đại lượng đo làm thay đổi diện tích bản cực S, khoảng cách d hoặc hằng số điện môi ε:</p>
  <p class="fml">C = ε₀.ε<sub>r</sub>.S/d &nbsp;→&nbsp; Z<sub>C</sub> = 1/(ωC)</p>

  <h4>2. Cấu tạo</h4>
  <ul>
    <li><b>Hai bản cực</b> (hoặc một bản cực và vật dẫn cần phát hiện) bằng kim loại.</li>
    <li><b>Lớp điện môi</b> giữa hai bản: không khí, chất lỏng, vật liệu rắn.</li>
    <li><b>Vỏ bảo vệ, màn chắn điện từ</b> (guard ring) để chống nhiễu và điện dung ký sinh.</li>
    <li><b>Mạch đo:</b> cầu điện dung, mạch dao động RC, mạch chuyển đổi C → tần số → số.</li>
  </ul>

  <h4>3. Ba nguyên lý biến đổi</h4>
  <table class="tb">
    <tr><th>Kiểu</th><th>Đại lượng thay đổi</th><th>Đặc điểm – ứng dụng</th></tr>
    <tr>
      <td><b>Thay đổi khoảng cách d</b></td>
      <td>d giảm → C tăng theo 1/d</td>
      <td>Độ nhạy rất cao nhưng <b>phi tuyến</b>, dải đo nhỏ (µm – mm); đo dịch chuyển nhỏ, độ dày, rung</td>
    </tr>
    <tr>
      <td><b>Thay đổi diện tích S</b></td>
      <td>S thay đổi tuyến tính</td>
      <td><b>Tuyến tính</b>, dải đo rộng hơn; đo dịch chuyển thẳng/góc</td>
    </tr>
    <tr>
      <td><b>Thay đổi hằng số điện môi ε<sub>r</sub></b></td>
      <td>Chất điện môi thay đổi (mức chất lỏng, độ ẩm)</td>
      <td>Đo <b>mức chất lỏng</b>, độ ẩm, phát hiện vật liệu; phụ thuộc nhiệt độ</td>
    </tr>
  </table>

  <h4>4. Nguyên lý hoạt động (cảm biến tiệm cận điện dung)</h4>
  <ul>
    <li>Bản cực của cảm biến tạo với vật cần phát hiện một tụ điện có điện môi là không khí.</li>
    <li>Khi vật (kim loại hoặc phi kim) đến gần → điện dung tăng → mạch dao động thay đổi biên độ/tần số → mạch so sánh phát tín hiệu ra.</li>
    <li>Khác cảm biến điện cảm: <b>phát hiện được cả vật liệu phi kim</b> (nhựa, gỗ, nước, thủy tinh) nhưng khoảng cách ngắn hơn (1–30 mm) và nhạy với độ ẩm, bụi.</li>
  </ul>

  <h4>5. Đặc điểm</h4>
  <ul>
    <li><b>Ưu:</b> không tiếp xúc, độ nhạy cao, kết cấu đơn giản, tiêu thụ ít năng lượng, phát hiện được mọi vật liệu, chịu được môi trường khắc nghiệt (bản cực kín).</li>
    <li><b>Nhược:</b> dải đo nhỏ, phi tuyến (kiểu d), ảnh hưởng mạnh của <b>độ ẩm – nhiệt độ – bụi</b>, dễ nhiễu điện dung ký sinh, cần màn chắn và hiệu chỉnh.</li>
  </ul>

  <h4>6. Ví dụ minh họa</h4>
  <ul>
    <li><b>Đo mức nước/xăng trong bồn:</b> hai bản cực (hoặc một thanh kim loại và thành bồn) tạo tụ; mức chất lỏng dâng lên làm ε<sub>r</sub> thay đổi → C thay đổi → suy ra mức.</li>
    <li><b>Cảm biến tiệm cận điện dung</b> phát hiện chai nhựa, hộp giấy trên băng tải; kiểm tra mức vật liệu trong phễu.</li>
    <li><b>Đo độ ẩm đất/vật liệu:</b> ε<sub>r</sub> của nước (≈ 80) lớn hơn không khí (≈ 1) rất nhiều → độ ẩm tăng làm C tăng.</li>
    <li><b>Màn hình cảm ứng điện dung</b> trên điện thoại: ngón tay (dẫn điện) làm thay đổi điện dung cục bộ.</li>
    <li><b>Đo chiều dày</b> lớp vật liệu phi kim (giấy, nhựa) giữa hai bản cực.</li>
  </ul>`,
  key: [
    'C = ε0.εr.S/d; thay đổi d (nhạy, phi tuyến), S (tuyến tính), εr (mức/độ ẩm)',
    'Phát hiện được cả vật liệu phi kim — khác cảm biến điện cảm',
    'Nhược: ảnh hưởng độ ẩm, nhiễu ký sinh, dải đo ngắn'
  ]
},

{
  id: 27, ch: 'C6', weight: 3,
  title: 'Cảm biến quang',
  q: 'Trình bày khái niệm, cấu tạo, nguyên lý làm việc của cảm biến quang, cho ví dụ minh họa.',
  tags: ['cảm biến quang', 'photodiode', 'through-beam', 'diffuse'],
  html: `
  <h4>1. Khái niệm</h4>
  <p><b>Cảm biến quang</b> biến đổi <b>ánh sáng</b> (cường độ, sự hiện diện, màu) thành tín hiệu điện. Nguyên lý dựa trên <b>hiệu ứng quang điện</b>: photon chiếu vào chất bán dẫn → sinh cặp điện tử – lỗ trống → tạo dòng quang điện; hoặc dựa trên sự thay đổi điện trở của vật liệu quang dẫn.</p>

  <h4>2. Cấu tạo</h4>
  <ul>
    <li><b>Bộ phát (emitter):</b> LED hồng ngoại, LED đỏ, laser bán dẫn; thấu kính hội tụ.</li>
    <li><b>Bộ thu (receiver):</b> photodiode, phototransistor, quang trở, cảm biến CCD/CMOS.</li>
    <li><b>Mạch khuếch đại – so sánh:</b> biến tín hiệu quang thành mức logic, chống nhiễu, điều chỉnh độ nhạy.</li>
    <li><b>Đầu ra:</b> transistor NPN/PNP, relay, analog 0–10 V/4–20 mA.</li>
    <li><b>Vỏ, thấu kính, khe hở quang, cáp/sợi quang.</b></li>
  </ul>

  <h4>3. Phân loại theo cách bố trí</h4>
  <table class="tb">
    <tr><th>Kiểu</th><th>Cấu trúc</th><th>Đặc điểm</th></tr>
    <tr>
      <td><b>Thu – phát đối diện</b> (through-beam)</td>
      <td>Bộ phát và bộ thu đặt hai phía đối diện</td>
      <td>Khoảng cách lớn nhất (vài chục m), độ tin cậy cao, phát hiện mọi vật cản; cần lắp 2 phía</td>
    </tr>
    <tr>
      <td><b>Phản xạ gương</b> (retro-reflective)</td>
      <td>Phát và thu cùng một phía, dùng gương phản xạ</td>
      <td>Khoảng cách trung bình, lắp một phía; vật trong suốt khó phát hiện</td>
    </tr>
    <tr>
      <td><b>Khuếch tán</b> (diffuse)</td>
      <td>Phát và thu cùng một phía, nhận ánh sáng phản xạ từ vật</td>
      <td>Lắp một phía, gọn; phụ thuộc màu/bề mặt vật, khoảng cách ngắn</td>
    </tr>
    <tr>
      <td><b>Sợi quang</b></td>
      <td>Dẫn ánh sáng qua sợi quang đến vị trí cần đo</td>
      <td>Chống nhiễu, chịu nhiệt, đo trong không gian hẹp</td>
    </tr>
  </table>

  <h4>4. Nguyên lý làm việc</h4>
  <ul>
    <li>Bộ phát chiếu chùm sáng (thường hồng ngoại, điều chế tần số để chống nhiễu sáng môi trường).</li>
    <li>Khi <b>không có vật</b>: bộ thu nhận đủ ánh sáng → tín hiệu mức cao (hoặc thấp tùy logic).</li>
    <li>Khi <b>có vật cản</b>: chùm sáng bị chắn (through-beam) hoặc phản xạ trở lại (diffuse) → cường độ sáng tại bộ thu thay đổi → photodiode/phototransistor đổi dòng → mạch so sánh lật trạng thái → đầu ra đóng/cắt.</li>
    <li>Ngưỡng so sánh chỉnh được bằng biến trở để loại bỏ bụi, ánh sáng nền.</li>
  </ul>

  <h4>5. Đặc điểm</h4>
  <ul>
    <li><b>Ưu:</b> không tiếp xúc, tốc độ đáp ứng rất nhanh (µs–ms), khoảng cách xa, không bị nhiễu điện từ, phát hiện mọi vật liệu, tuổi thọ cao.</li>
    <li><b>Nhược:</b> bụi, dầu, hơi nước bám thấu kính → báo sai; nhạy với ánh sáng môi trường mạnh; vật trong suốt (thủy tinh, chai PET) khó phát hiện bằng kiểu khuếch tán; cần căn chỉnh.</li>
    <li>Tiêu chuẩn bảo vệ thường IP65–IP67; có loại chống chói, lọc ánh sáng nền.</li>
  </ul>

  <h4>6. Ví dụ minh họa</h4>
  <ul>
    <li><b>Đếm sản phẩm trên băng tải:</b> cảm biến thu–phát đối diện, mỗi lần sản phẩm chắn tia → đếm 1 xung.</li>
    <li><b>Cửa tự động:</b> cảm biến hồng ngoại phát hiện người đến gần → điều khiển motor mở cửa.</li>
    <li><b>An toàn máy:</b> rèm sáng (light curtain) nhiều tia — che bất kỳ tia nào → dừng máy khẩn cấp.</li>
    <li><b>Encoder quang:</b> đĩa có khe sáng quay giữa LED và photodiode → xung đếm → đo tốc độ/góc.</li>
    <li><b>Cảm biến màu</b> trong phân loại sản phẩm: dùng 3 LED RGB và photodiode để nhận biết màu.</li>
    <li><b>Đèn đường tự động:</b> quang trở/photo diode đo độ sáng môi trường.</li>
  </ul>`,
  key: [
    'Nguyên lý quang điện: photon → cặp e–lỗ trống → dòng quang điện',
    'Ba kiểu: đối diện (xa nhất), phản xạ gương, khuếch tán (một phía)',
    'Ưu nhanh, không tiếp xúc, chống nhiễu EM; nhược bụi bẩn, vật trong suốt'
  ]
}

]);
