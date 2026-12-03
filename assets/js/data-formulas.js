/* ============================================================
   SỔ TAY CÔNG THỨC
   ============================================================ */
window.FORMULAS = [
{
  group:'Mạch từ – Nam châm điện', icon:'magnet', color:'c4',
  items:[
    { name:'Từ dẫn khe hở không khí', f:'G<sub>δ</sub> = μ₀.S<sub>δ</sub>/δ', note:'μ₀ = 4π.10⁻⁷ H/m = 1,25.10⁻⁸ Wb/(A.cm). Kể từ tản: G = σ.μ₀.S/δ.' },
    { name:'Định luật Ôm mạch từ', f:'U<sub>μ</sub> = Φ.R<sub>μ</sub> = Φ/G &nbsp;;&nbsp; R<sub>μ</sub> = l/(μ.S)', note:'Tương tự mạch điện: s.t.đ F ↔ s.đ.đ, từ thông Φ ↔ dòng điện, từ trở ↔ điện trở.' },
    { name:'Định luật Kirchhoff II mạch từ', f:'Σ Φ<sub>i</sub>.R<sub>μi</sub> = Σ F<sub>i</sub>', note:'Tổng từ áp rơi trên vòng từ kín bằng tổng sức từ động.' },
    { name:'Lực hút theo Maxwell', f:'F = B<sub>δ</sub>².S<sub>δ</sub>/(2μ₀) &nbsp;[N] ≈ 40.B².S [N]', note:'Dạng thực dụng: F ≈ 4.B².S [kgf] với B[T], S[cm²]. Có từ tản: chia thêm (1 + Kđc.δ), δ tính bằng cm và Kđc ≈ 3–5 cm⁻¹.' },
    { name:'Lực theo cân bằng năng lượng', f:'F = 0,5.I².(dL/dδ) = 0,5.(Φ/G)².(dG/dδ) = 0,5.(IW)².(dG/dδ)', note:'Vì Rμ = 1/G nên –0,5Φ².dRμ/dδ = 0,5(Φ/G)².dG/dδ. Đúng cả khi mạch từ bão hòa.' },
    { name:'Điện cảm cuộn dây', f:'L = W².G', note:'W là số vòng; G là từ dẫn tổng của mạch từ.' },
    { name:'Lực hút nam châm xoay chiều', f:'F = F₀ – F₀.cos2ωt &nbsp;→&nbsp; f<sub>rung</sub> = 2f', note:'Nguồn 50 Hz → rung 100 Hz; khắc phục bằng vòng chống rung.' },
    { name:'Từ thông nam châm AC', f:'U ≈ E = 4,44.f.W.Φ<sub>m</sub>', note:'Từ thông do điện áp quyết định, gần như không phụ thuộc khe hở.' }
  ]
},
{
  group:'Phát nóng', icon:'flame', color:'c3',
  items:[
    { name:'Độ chênh nhiệt', f:'τ = θ – θ₀', note:'θ₀ là nhiệt độ môi trường. Cho phép: 35°C (ôn đới), 50°C (nhiệt đới).' },
    { name:'Phương trình cân bằng nhiệt', f:'P.dt = G.C.dτ + K<sub>T</sub>.S.τ.dt', note:'P là công suất tổn hao; G khối lượng; C nhiệt dung riêng; K_T hệ số tỏa nhiệt.' },
    { name:'Quá trình phát nóng', f:'τ = τ<sub>ôđ</sub>(1 – e<sup>–t/T</sup>) + τ₀.e<sup>–t/T</sup>', note:'τ_ôđ = P/(K_T.S). Sau t = T đạt 63,2%; sau 3T coi như xác lập.' },
    { name:'Quá trình nguội lạnh', f:'τ = τ₀.e<sup>–t/T</sup>', note:'τ₀ là độ chênh nhiệt lúc bắt đầu nguội; nếu đang ở xác lập thì τ₀ = τôđ.' },
    { name:'Hằng số thời gian phát nóng', f:'T = G.C/(K<sub>T</sub>.S)', note:'Đặc trưng cho quán tính nhiệt; thiết bị lớn có T lớn (hàng giờ).' },
    { name:'Hệ số quá tải ngắn hạn', f:'K<sub>p</sub> = 1/(1 – e<sup>–t<sub>lv</sub>/T</sup>) &nbsp;;&nbsp; K<sub>I</sub> = √K<sub>p</sub>', note:'Thời gian làm việc càng ngắn → cho phép quá tải càng lớn.' },
    { name:'Hệ số quá tải ngắn hạn lặp lại', f:'K<sub>p</sub> = (1 – e<sup>–t<sub>ck</sub>/T</sup>)/(1 – e<sup>–t<sub>lv</sub>/T</sup>)', note:'t_ck = t_lv + t_ng. Vì t_lv < t_ck nên K_p > 1 — làm việc ngắt quãng cho phép quá tải lớn hơn.' },
    { name:'Phát nóng khi ngắn mạch', f:'τ<sub>nm</sub> = (ρ₀.K<sub>nm</sub>/(c.γ)).(I<sub>nm</sub>/S)².t', note:'Bỏ qua tỏa nhiệt vì thời gian ngắn; K_nm = R′/R (hệ số điện trở xoay chiều).' },
    { name:'Tổn thất sắt', f:'P<sub>Fe</sub> = a.f + b.f²', note:'P_h = a.f (từ trễ), P_x = b.f² (dòng xoáy). Dùng hai điểm đo để tách a, b.' }
  ]
},
{
  group:'Tiếp xúc điện', icon:'contact', color:'c2',
  items:[
    { name:'Điện trở tiếp xúc (thực nghiệm)', f:'R<sub>tx</sub> = K/F<sup>m</sup>', note:'m = 1 (mặt), 0,7 (đường), 0,5 (điểm). K tra bảng theo vật liệu và bề mặt.' },
    { name:'Điện trở tiếp xúc (giải tích)', f:'R<sub>tx</sub> = ρ/√(F.n/(δ<sub>d</sub>.π))', note:'Công thức (2.3) trong slide. ρ[Ω.cm], F[kg], δ_d[kg/cm²], n số điểm. Tương đương ρ√(πδ_d/(F.n)).' },
    { name:'Diện tích tiếp xúc thực', f:'S = F/δ<sub>d</sub>', note:'Tiếp xúc n điểm: S tăng n lần. Thực tế S thực ≪ S biểu kiến = a.l.' },
    { name:'Điện trở suất theo nhiệt độ', f:'ρ<sub>θ</sub> = ρ₂₀[1 + α(θ – 20)]', note:'Đồng: ρ₂₀ = 0,0175 Ω.mm²/m; α = 0,004 K⁻¹.' }
  ]
},
{
  group:'Hồ quang điện', icon:'bolt', color:'c1',
  items:[
    { name:'Điện áp hồ quang', f:'U<sub>hq</sub> = U<sub>K</sub> + U<sub>th</sub> + U<sub>A</sub>', note:'Ba vùng: catốt – thân – anốt. Vùng thân tỉ lệ chiều dài hồ quang.' },
    { name:'Mạch DC có hồ quang', f:'U₀ = i.R + L.(di/dt) + U<sub>hq</sub>', note:'Cháy ổn định khi di/dt = 0 → U_hq = U₀ – iR.' },
    { name:'Điều kiện dập hồ quang DC', f:'U<sub>hq</sub> > U₀ – i.R', note:'Nâng đặc tính hồ quang lên trên đường nguồn bằng cách kéo dài hoặc làm nguội.' },
    { name:'Quá điện áp khi cắt DC', f:'ΔU = L.|di/dt|', note:'Cắt càng nhanh, L càng lớn → quá áp càng cao. Khắc phục: R, R–C, diode ngược, varistor.' },
    { name:'Điều kiện dập hồ quang AC', f:'u<sub>b</sub>(t) > u<sub>r</sub>(t)', note:'u_b: độ bền điện phục hồi; u_r: điện áp phục hồi. So sánh cả trị số và tốc độ tăng.' },
    { name:'Tốc độ tái hợp', f:'v<sub>th</sub> ~ 1/d²', note:'d là đường kính hồ quang; tăng khi có điện môi tiếp xúc và nhiệt độ giảm.' }
  ]
},
{
  group:'Rơ le', icon:'relay', color:'c5',
  items:[
    { name:'Hệ số nhả', f:'K<sub>nh</sub> = x<sub>nh</sub>/x<sub>tđ</sub> &lt; 1', note:'K_nh lớn → đặc tính hẹp, chọn lọc cao; nhỏ → đặc tính rộng, dùng điều khiển.' },
    { name:'Hệ số dự trữ', f:'K<sub>dt</sub> = x<sub>lv</sub>/x<sub>tđ</sub> > 1', note:'Càng lớn càng tin cậy, nhưng độ nhạy giảm.' },
    { name:'Hệ số điều khiển', f:'K<sub>đk</sub> = P<sub>đk</sub>/P<sub>tđ</sub>', note:'Tỉ số công suất điều khiển trên công suất tác động; rơ le điện từ có K_đk nhỏ.' },
    { name:'Dòng định mức rơ le trung gian', f:'I<sub>đm</sub> = (1,2 ÷ 1,5).I<sub>tt</sub>', note:'Chủ yếu do tiếp điểm quyết định.' }
  ]
},
{
  group:'Cảm biến', icon:'sensor', color:'c6',
  items:[
    { name:'Đường cong chuẩn', f:'s = F(m) &nbsp;;&nbsp; tuyến tính: s = a.m + b', note:'a, b xác định bằng hồi quy (đường thẳng tốt nhất).' },
    { name:'Độ nhạy tĩnh', f:'S = Δs/Δm', note:'Tuyến tính: S = const; phi tuyến: S phụ thuộc điểm làm việc.' },
    { name:'Sai số tuyệt đối – tương đối', f:'δ = m – A &nbsp;;&nbsp; ε = (m – A)/A . 100%', note:'m: giá trị đo; A: giá trị thực.' },
    { name:'Cấp chính xác', f:'γ = (m – A)/M . 100%', note:'M là dải đo; cấp chính xác = sai số quy dẫn cực đại (0,5; 1,0; 1,5).' },
    { name:'Cảm biến điện trở', f:'R = ρ.l/S', note:'Tác động vào ρ (nhiệt, ánh sáng), l (dịch chuyển), S (biến dạng).' },
    { name:'Cảm biến điện cảm', f:'L = W².μ₀.S/δ &nbsp;;&nbsp; Z = √(R² + (ωL)²)', note:'Đo dịch chuyển, tiệm cận kim loại, LVDT.' },
    { name:'Cảm biến điện dung', f:'C = ε₀.ε<sub>r</sub>.S/d &nbsp;;&nbsp; Z<sub>C</sub> = 1/(ωC)', note:'Thay đổi d, S hoặc εr; phát hiện được cả vật phi kim.' },
    { name:'Pt100', f:'R<sub>θ</sub> = 100.(1 + 0,00385.θ)', note:'100 Ω ở 0°C; ≈ 138,5 Ω ở 100°C.' }
  ]
},
{
  group:'Cao áp – Phân phối', icon:'tower', color:'c10',
  items:[
    { name:'Công suất cắt máy cắt', f:'S<sub>cđm</sub> = √3.U<sub>đm</sub>.I<sub>cđm</sub>', note:'U_đm là điện áp dây định mức của lưới.' },
    { name:'Hệ số hấp thụ cách điện', f:'K<sub>ht</sub> = R₆₀/R₁₅', note:'1,3–2: cách điện khô tốt; &lt; 1,3: bị ẩm, cần xử lý.' },
    { name:'Dòng tới hạn dây chảy', f:'I<sub>th</sub> = K₀.I<sub>đm</sub>', note:'K₀: 1,25–1,45 (chì, thiếc); 1,1–1,6 (bạc); 1,6–2 (đồng).' },
    { name:'Chọn aptomat', f:'I<sub>aptomat</sub> ≥ I<sub>tt</sub> &nbsp;;&nbsp; I<sub>cu</sub> ≥ I<sub>N</sub>', note:'Tùy tải có thể chọn 125% hoặc 150% Itt để tránh cắt nhầm khi khởi động.' },
    { name:'Độ bền điện SF6', f:'2,5 lần không khí (1 at) &nbsp;;&nbsp; ≈ dầu (2 at)', note:'Dập hồ quang thổi dọc gấp 5 lần không khí; dẫn nhiệt gấp 4 lần.' }
  ]
},
{
  group:'Hằng số – mốc cần nhớ', icon:'star', color:'accent',
  items:[
    { name:'Nhiệt độ hồ quang', f:'5000 ÷ 6000 °C', note:'Mật độ dòng 10²–10³ A/mm².' },
    { name:'Quy tắc 8°C', f:'+8°C → tuổi thọ cách điện –50%', note:'Cơ sở để giới hạn nhiệt độ phát nóng.' },
    { name:'Đồng: 100 → 250°C', f:'độ bền cơ giảm ≈ 40%', note:'Vì vậy khi ngắn mạch thanh dẫn dễ biến dạng.' },
    { name:'τ cho phép', f:'35°C (ôn đới) – 50°C (nhiệt đới)', note:'Việt Nam dùng mốc 50°C.' },
    { name:'Rung nam châm AC', f:'100 Hz với nguồn 50 Hz', note:'F = F₀ – F₀cos2ωt.' },
    { name:'Hạ áp / trung áp / cao áp (slide)', f:'&lt; 3 kV / 3–36 kV / 36–400 kV', note:'TCVN hiện hành: ≤ 1 kV / ≤ 35 kV / 35–220 kV.' },
    { name:'UPS – thời gian chuyển mạch', f:'online 0 ms · line-interactive 2–4 ms · offline 4–10 ms', note:'Online dùng double conversion, hiệu suất thấp hơn.' }
  ]
}
];
