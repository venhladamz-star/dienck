# Biên bản kiểm chứng nội dung

**Môn:** Thiết bị điện – EMA 3131 · **Ngày rà soát:** 01/12/2026 (cập nhật ngân hàng luyện thêm 17/12/2026)
**Phạm vi:** 36 câu lý thuyết, 55 câu trắc nghiệm chính thức, 124 câu trắc nghiệm luyện thêm, 9 bài tập, 51 công thức trong `assets/js/`.

---

## 1. Kiểm tra tự động cấu trúc dữ liệu

Chạy `node audit.js` trên 6 file dữ liệu:

```
THEORY 36 | QUIZ 55 | EXERCISES 9 | FORMULA GROUPS 8 | FORMULAS 51
chapters: {"C0":15,"C3":13,"C4":22,"C8":21,"C7":15,"C5":19,"C10":28,"C1":14,"C2":10,"C6":17,"C9":6}
problems: NONE
```

Đã kiểm: đủ 36 câu đúng số thứ tự đề cương, không trùng ID, mọi câu trắc nghiệm có 2–4 phương án, chỉ số đáp án nằm trong khoảng hợp lệ, câu nào cũng có giải thích, chương nào cũng thuộc C0–C10.

---

## 2. Đối chiếu số liệu với nguồn (slide bài giảng)

Trích text 10 file PDF và dò từng khẳng định (bỏ qua khoảng trắng để chịu được lỗi font TCVN3 của slide cũ):

| Khẳng định trong app | Nguồn | Kết quả |
|---|---|---|
| Quy tắc 8°C → tuổi thọ cách điện giảm 50% | Ch3, slide 39 | FOUND |
| Đồng 100→250°C, độ bền cơ giảm 40% | Ch3, slide 39 | FOUND |
| Hồ quang 5000–6000°C, mật độ dòng 10²–10³ A/mm² | Ch1, slide 2 | FOUND |
| Tái hợp tỉ lệ nghịch bình phương đường kính hồ quang | Ch1, slide 20 | FOUND |
| Điện áp chọc thủng đánh giá mức cách điện vùng hồ quang | Ch1, slide 36 | FOUND |
| SF6 bền điện gấp 2,5 lần không khí; dẫn nhiệt gấp 4 lần; dập hồ quang thổi dọc gấp 5 lần | Ch10, slide 39–40 | FOUND |
| Máy cắt khí nén 20–40 at, 2 loại buồng dập (thổi ngang/dọc) | Ch10, slide 32 | FOUND |
| Cấp điện áp hạ áp < 3 kV; trung áp 3–36 kV; cao áp 36–<400 kV | Slide 1, trang 9 | FOUND |
| τ cho phép 35°C (ôn đới) / 50°C (nhiệt đới) | Ch3, slide 40 | FOUND |
| K_nh = x_nh/x_tđ; K_dt = x_lv/x_tđ | Ch5, slide 16–18 | FOUND |
| Rơ le nhiệt bảo vệ quá tải cho động cơ | Ch5, slide 61 | FOUND |
| Contactor điều khiển từ xa ≤ 500 V, 600 A | Ch8, slide 13 | FOUND |
| Cầu chì K₀ = 1,6÷2 (đồng); 1,1÷1,6 (bạc); 1,25÷1,45 (chì, thiếc) | Ch7, slide 25 | FOUND |
| Aptomat: I_aptomat ≥ I_tt | Ch7, slide 33 | FOUND |
| UPS offline 5–10 ms; line-interactive 2–4 ms; online 0 ms | Ch9, slide 9–15 | FOUND |
| BT3: K_đ = 0,5; j = 2 A/mm²; K_T = 15 W/m²°C; θ = 40°C | Đề cương, trang 13 | FOUND |

Ghi chú: một số trang của Chương 5 và Chương 10 được đánh font TCVN3 nên chữ bị lỗi mã hoá khi trích (`gáúp 2.5 láön`); đã dò bằng chuỗi số và chuỗi không dấu, vẫn xác nhận đúng.

---

## 3. Kiểm chứng số học bài tập

Tính lại độc lập bằng Node.js:

```
BT1: a= 0.021667 W/Hz  b= 3.3333e-5 W/Hz2
  150Hz Ph= 3.25 Px= 0.75 sum= 4.00
  250Hz Ph= 5.42 Px= 2.08 sum= 7.50
BT2: k= 6.1538 Ph= 30.77 Px= 265.09 total= 295.86
BT3: F(0.5mm)= 128.9 N = 13.1 kg
  B(5mm)= 0.250 T  F= 5.6 N
  I.W max = j*Kd*h*l = 450 A.turn
  Check 4B^2S: B=1T,S=1cm2 -> 4 kg ; exact 4.06 kg
```

Khớp với lời giải trong app: BT1 (3,25 / 0,75 W và 5,42 / 2,08 W), BT2 (295,9 W), BT3 (129 N; 5,6 N; 450 A·vòng).

Kiểm tra chéo hai công thức lực (sau khi sửa):

```
F nang luong = 129.205 N ; F Maxwell = 129.205 N ; lech = 0.000000 %
Kp(tlv=tng=T) = 1.368
```

Hai phương pháp độc lập (cân bằng năng lượng và Maxwell) cho cùng một kết quả trên khe hở đều — xác nhận công thức `F = 0,5.(IW)².dG/dδ` đã đúng.

---

## 4. Đáp án 55 câu trắc nghiệm chính thức

Đề cương **không có đáp án**, nên đáp án dưới đây do người biên soạn xác định và đã đối chiếu slide:

```
01:C 02:A 03:A 04:B 05:B 06:D 07:D 08:A 09:D 10:B
11:C 12:D 13:D 14:B 15:C 16:A 17:A 18:B 19:A 20:A
21:D 22:A 23:B 24:B 25:C 26:D 27:A 28:B 29:A 30:A
31:B 32:A 33:C 34:B 35:B 36:A 37:D 38:B 39:A 40:A
41:D 42:D 43:C 44:C 45:A 46:B 47:A 48:D 49:A 50:D
51:B 52:B 53:C 54:A 55:C
```

Bốn câu có hình được xác định bằng cách mở ảnh gốc trong PDF:
- **Câu 15** – ký hiệu có khe hở + cần tác động chữ T ⇒ nút ấn thường mở (B).
- **Câu 39** – so 4 ký hiệu: cung tròn quay lưng vào khe hở là "mở chậm" ⇒ Hình 2 (A).
- **Câu 42** – sơ đồ có T/N khoá chéo, T đấu A–B–C ⇒ T cấp điện quay thuận (D).
- **Câu 43** – ảnh 3 là rơ le thời gian kim đồng hồ (C); ảnh 1 rơ le nhiệt, 2 rơ le trung gian, 4 contactor.

---

## 5. Lỗi phát hiện và đã sửa trong đợt rà soát

| # | Lỗi | Vị trí | Đã sửa |
|---|---|---|---|
| 1 | Công thức thực dụng **F = 4B²S [kg]** ghi sai đơn vị của B (Wb/cm²). Đúng phải là **B tính bằng Tesla (Wb/m²)**. Kiểm tra: B = 1 T, S = 1 cm² → 4 kg ≈ 39,2 N, khớp B²S/2μ₀. | Câu 18, sổ tay công thức, giải thích câu x44 | Đã sửa đơn vị + thêm phép kiểm tra số |
| 2 | Dạng vectơ của lực Maxwell viết sai hệ số/vị trí dấu | Câu 18 | Đã viết lại: F = (1/μ₀)∮[(B·n)B − ½B²n]dS |
| 3 | Quá điện áp khi cắt DC ghi ΔU = L.di/dt (thiếu dấu giá trị tuyệt đối, dễ hiểu sai dấu) | Câu 12, sổ tay, key | Đã sửa thành ΔU = L·\|di/dt\| |
| 4 | Hai cách chia cấp điện áp (< 3 kV theo slide và ≤ 1 kV theo TCVN) cùng xuất hiện trong đề cương, dễ gây nhầm | Câu 2, 4, 5 | Đã thêm ghi chú phân biệt cho từng câu |
| 5 | Câu 49 in "cầu chính" (nhiều khả năng là "thông số chính") | Câu 49 | Đã thêm ghi chú: máy cắt có 7 thông số |
| 6 | Câu 50 có thể đếm 5 hoặc 6 loại máy cắt tuỳ cách gộp "dầu nhiều/ít dầu" | Câu 50 | Đã thêm ghi chú |
| 7 | BT3: ký hiệu "S_CĐ = I.h" trong PDF bị mờ/nhiễu | BT3 | Đã giải thích rõ: đó là bước xác định I.W từ W.q = K_đ.h.l, kèm ghi chú |

Ngoài ra 18 câu trắc nghiệm có **ghi chú ngay trong app** cho các trường hợp đề gốc mơ hồ hoặc đáp án mang tính tham khảo (15, 16, 21, 28, 29, 40, 46, 47, 51, 53, 54, 55 và các câu về mốc điện áp).

---

## 6. Những phần không có trong slide (dùng kiến thức chuẩn, đã ghi rõ trong app)

1. **Dao cách ly + dao nối đất** (Câu 32–33): file "Chương 10,11,12" thực tế chỉ có Chương 10 (máy cắt); Chương 11 không có trong slide.
2. **Hệ số hấp thụ K_ht = R60/R15** (Câu 48): thuộc Chương 11–12, không có trong slide.
3. **Tính toán cuộn dây nam châm điện DC/AC, phương pháp tính từ dẫn** (Câu 15–17): slide chỉ có lý thuyết lực hút.
4. **Thời gian cháy hồ quang máy cắt dầu 0,02 s / khí nén 0,01 s**, **điện áp DC 440 V của cầu dao**: không nêu trong slide — đã ghi chú "giá trị tham khảo" trong app.
5. **Phân loại bộ khống chế theo nguyên lý tác động = 2 loại**: slide chỉ có phân loại theo kết cấu (3 loại) — đã ghi chú.

---

## 7. Đợt rà soát độc lập thứ hai (phản biện bằng context sạch)

Một lượt review độc lập đọc lại toàn bộ 6 file và nêu 25 điểm. Sau khi kiểm chứng từng điểm, **10 điểm là lỗi thật và đã sửa**:

| # | Lỗi | Đã sửa thành | Kiểm chứng |
|---|---|---|---|
| 8 | `F = 0,5.Φ².(dG/dδ)` sai vì Rμ = 1/G ⇒ thiếu 1/G² | `F = –0,5.Φ².(dRμ/dδ) = 0,5.(Φ/G)².(dG/dδ) = 0,5.(IW)².(dG/dδ)` (câu 18, sổ tay, câu x45) | Kiểm tra chéo: với G = μ0S/δ, công thức mới cho F = 0,5.μ0.(IW)².S/δ², trùng khớp Maxwell khi B = μ0.IW/δ |
| 9 | Hệ số quá tải ngắn hạn lặp lại bị đảo tử/mẫu (cho Kp < 1, vô lý) | `Kp = (1 – e^(–tck/T))/(1 – e^(–tlv/T))` | tlv = tng = T → Kp = 1,368 > 1 |
| 10 | Câu x25 viết "m càng nhỏ càng nhạy" — ngược | "độ nhạy tỉ lệ với m: m = 1 nhạy nhất" | \|dR/R\| = m·\|dF/F\| |
| 11 | Tụ song song cuộn dây được nêu như biện pháp chống rung — sai bản chất | Ghi rõ chỉ bù cosφ, **không** khử được lực đập mạch 2ω | Φ do U quyết định (U ≈ 4,44fWΦ) |
| 12 | Cảm biến điện cảm "chỉ phát hiện vật liệu sắt từ" — sai và mâu thuẫn với câu x82 | "phát hiện mọi kim loại dẫn điện; sắt từ cho khoảng cách lớn nhất" | Dòng xoáy sinh trong mọi kim loại |
| 13 | Nhãn ON-delay/OFF-delay sai | ON-delay: NO đóng chậm, NC mở chậm; OFF-delay: NO mở chậm, NC đóng chậm | Định nghĩa trễ theo lúc cấp/mất điện |
| 14 | BT3 không phát hiện Fs = 478 A·vòng > 450 A·vòng mà cửa sổ cho phép | Bổ sung phép kiểm tra và kết luận "cấu hình đề cho không đạt B = 1,2 T" | 1,2 × 0,5.10⁻³/4π.10⁻⁷ = 477,5 |
| 15 | BT3 viết công thức I lộn xộn có dấu căn | `I = ρ.π.Dtb.450.j / U` (phương trình bậc nhất) | Thay W = 450/I, q = I/j vào U = IR |
| 16 | BT4 dùng lẫn Ω.mm²/m với √(F/δd) ra cm | Bổ sung quy đổi đơn vị và vai trò của l | 1 Ω.mm²/m = 10⁻⁴ Ω.cm |
| 17 | Chế độ "không tải" gán chung cho cầu dao và dao cách ly | Tách: cầu dao đóng cắt tải nhỏ; DCL tuyệt đối không tải | So với câu x84/x85 |

**8 điểm còn lại** là khác biệt cách trình bày/giá trị tham khảo, đã xử lý bằng ghi chú thay vì đổi đáp án:
- Mốc hạ áp < 3 kV (slide) vs ≤ 1 kV (TCVN) — đã ghi chú ở câu 2, 4, 5.
- "Ngắn mạch ~10 lần" — đã sửa lời giải thành "điển hình 10 lần, có thể hàng chục lần".
- 440 V DC, 0,02 s / 0,01 s, số loại dao cách ly, 4 bộ truyền động — giữ đáp án theo đề, ghi rõ "giá trị tham khảo".
- Câu 53 (10/20/36 kV đều là trung áp) — ghi rõ đề chưa chặt, chọn 36 kV là biên trên.
- "Chân không chỉ dùng cao áp" — sửa lời giải: chân không phổ biến ở trung áp.
- Câu x110 (cao áp > 1 kV theo IEC vs ≥ 36 kV theo thang môn học) — thêm ghi chú phân biệt.
- SF6 "dẫn nhiệt gấp 4 lần" — giữ số của slide nhưng thêm ghi chú: λ riêng của SF6 thấp hơn không khí, con số 4 lần là khả năng truyền nhiệt tổng hợp.
- Klđ 0,4–0,6 vs 0,4–0,5 — thống nhất 0,4–0,5 cho dây tròn.

Số câu trắc nghiệm có ghi chú: **19**.

---

## 9. Đối chiếu chéo bằng NotebookLM (01/12/2026)

Dùng notebook có sẵn **“Tổng Quan Về Thiết Bị Điện”** (đã chứa đủ 10 file slide PDF của môn), thêm 2 nguồn:
`theory-review.md` (36 câu, bản cập nhật) và `quiz-review.md` (55 câu trắc nghiệm + đáp án đã chọn).

**Kết quả lượt 1 (đối chiếu lý thuyết với slide):** NotebookLM nêu 8 điểm khác biệt. Sau khi kiểm chứng bằng chính slide:

| Điểm NotebookLM nêu | Kết luận của tôi | Xử lý |
|---|---|---|
| Công thức Rtx khác slide | **Đúng** — slide (2.3) là `ρ/√(F.n/(δd.π))`, không phải `ρ/(2n√(F/δd))` | Đã sửa cả 4 chỗ (câu 6, sổ tay, BT4, key) theo đúng (2.3); giữ phần suy luận như ghi chú |
| Góc vòng chống rung 60–80° vs 50–80° | **Đúng** — slide ghi α = 50°–80° | Đã sửa 3 chỗ + 1 câu quiz |
| Công thức Maxwell thiếu đơn vị Kđc | **Đúng** — thiếu cm⁻¹/δ[cm] | Đã bổ sung đơn vị, thêm dạng kgf của slide |
| Thiếu dạng vi phân năng lượng của slide | **Đúng** — slide có dA = ½(I.dψ – ψ.dI) | Đã thêm vào câu 18 |
| Thiếu phân loại aptomat theo slide | **Đúng** — slide chia theo kết cấu/thời gian/công dụng | Đã thêm mục “2. Phân loại (theo slide)” |
| SF6 “dẫn nhiệt gấp 4 lần” khác slide | **Không phải lỗi** — slide nói 4 lần; app giữ số của slide kèm ghi chú bản chất | Giữ nguyên, đã có ghi chú |
| Hai thang điện áp khác nhau giữa slide 1 và slide 10 | **Đúng, đã biết** | Ghi chú câu 1 nói rõ slide 10 dùng thang TCVN |
| Thiếu chương UPS | **Không phải lỗi nội dung** — đề cương 36 câu không có UPS; app vẫn có 6 câu trắc nghiệm C9 + dòng UPS trong sổ tay | Giữ nguyên, ghi rõ phạm vi |

**Kết quả lượt 2 (chạy lại sau khi sửa):** NotebookLM trả lời **“Không còn khác biệt về mặt số liệu và công thức giữa bản cập nhật và 10 slide”**.

**Kết quả đối chiếu 55 câu trắc nghiệm:** chia 3 lượt (1–20, 21–40, 41–55).
- 1–20: “không có” câu nào trái slide.
- 21–40: “không có”.
- 41–55: chỉ nêu **câu 53** — và đây đúng là câu hỏi gốc mâu thuẫn giữa hai thang điện áp (36 kV là biên trên của thang slide 1 nhưng đã là cao áp theo slide 10). Đã ghi rõ trong ghi chú của câu.

---

## 10. Kiểm chứng video bài giảng (03/12/2026)

Mỗi câu lý thuyết có một video 1920×1080, 24 fps, lồng tiếng Việt; video nằm trong app
(`assets/video/`) và phát ngay trong trang lý thuyết.

**Cách tạo nội dung (không tóm tắt):** `video/scenes/auto.py` đọc `data/theory.json` và dựng
storyboard: tiêu đề → từng mục của câu (mỗi trang tối đa 4 ý, tự chia trang theo độ dài) →
toàn bộ ý chính. Không bỏ mục, không rút gọn câu. Bảng so sánh được đổi thành câu đọc được;
ghi chú `[GHI CHU]` hiển thị thành “Ghi chú:”.

**Kết quả `python -X utf8 -B verify_all.py`:**

```
Đạt: 36/36
Thiếu file: không
Thiếu nội dung: không
Lỗi nhãn mục: không
```

- 36/36 video tồn tại, có stream video 1920×1080 + audio, thời lượng **2,6–6,4 phút**.
- 36/36 file trong `web/assets/video/` khớp hash SHA-256 với `video/out/` (không thiếu, không thừa).
- Mọi ý của mọi mục đều có trong lời thoại (kiểm tự động theo từng bullet của storyboard).
- `data/theory.json` tái tạo từ `export_theory.js` khớp từng byte với bản đã dùng để render.
- Kiểm cấu trúc dữ liệu độc lập: `THEORY 36 | QUIZ 55 | EXERCISES 9 | FORMULA GROUPS 8 | FORMULAS 51 · problems: NONE`.

**Kiểm tra phát trong app:** duyệt lần lượt 36 route `#/theory/1…36`; cả 36 video trả
`duration` 153–382 s, `videoWidth` 1920, không video nào báo lỗi; **0 lỗi console**.
Cả 36 trang đều có chip **Video bài giảng** và tự bật chế độ chia đôi. Sáu màn hình
(trang chủ, lý thuyết, trắc nghiệm, bài tập, công thức, tiến độ) cũng 0 lỗi console;
dữ liệu đếm được: **36 lý thuyết · 55 trắc nghiệm · 9 bài tập · 51 công thức (8 nhóm)**.

**Lỗi phát hiện và đã sửa trong quá trình kiểm video:**

| Lỗi | Sửa |
|---|---|
| Nhãn mục lệch: ghi `MỤC 04/04` nhưng tiêu đề là “3. …” (12 câu có mục mở đầu không số) | Mục mở đầu ghi **MỞ ĐẦU**; mục đánh số hiển thị đúng số của nó (`MỤC 03/03`) |
| Bảng markdown lộ ký tự `\|` và tiêu đề cột thừa trong lời đọc | `export_theory.js` xuất mỗi hàng bảng thành **một dòng** (trước đó mỗi ô rơi xuống một dòng, sinh dòng `\|` rời); `auto.py` đổi hàng bảng thành câu “Nhãn: cột A: …; cột B: …” |
| `[GHI CHU]` lộ mã trong khung hình và lời đọc (12 câu) | Đổi thành “Ghi chú:” |

**Giới hạn:** video là bài giảng đọc–hiển thị toàn bộ nội dung lý thuyết, không bổ sung ví dụ
mới; hình minh hoạ là typography và chuyển động, không phải sơ đồ kỹ thuật riêng cho từng câu.

---

## 11. Kết luận

- Không còn lỗi **chắc chắn** về công thức hay đơn vị sau 13 mục đã sửa ở mục 5, mục 7 và 5 mục sửa thêm từ đối chiếu NotebookLM ở mục 9.
- **36/36 câu có video** 1920×1080 phát trong app; storyboard phủ toàn bộ mục và ý chính, không còn ký tự bảng/mã thô (`|`, `[GHI CHU]`), nhãn mục khớp số thứ tự.
- Đối chiếu chéo bằng NotebookLM (trên chính 10 slide gốc) xác nhận bản cập nhật **không còn khác biệt số liệu/công thức**; 54/55 đáp án trắc nghiệm khớp slide, câu 53 là câu hỏi gốc có vấn đề và đã được ghi chú.
- Đã chạy lại toàn bộ app sau khi sửa: 10 route đều render, **0 lỗi console**.
- Các điểm **không thể xác nhận 100%** (vì đề không có đáp án và slide thiếu chương) đều đã được đánh dấu bằng ghi chú trong app, không trình bày như chân lý.
- Nếu giảng viên có đáp án khác cho các câu 15, 16, 21, 28, 29, 40, 46, 47, 49, 51, 53, 54, 55: chỉ cần sửa trường `a` (chỉ số đáp án) trong `assets/js/data-quiz.js`, phần giải thích đã tách riêng.

---

## 12. Ngân hàng luyện thêm 124 câu (17/12/2026)

**Mục tiêu:** 55 câu đề cương chỉ phủ 7/11 chương (C0, C3, C4, C5, C7, C8, C10); không có câu nào cho C1, C2, C6, C9. Bổ sung **124 câu luyện thêm** cùng các dạng với 55 câu chính thức, **tách riêng hoàn toàn** (file `assets/js/data-quiz-bank.js`, biến `window.QUIZ_BANK`; `data-quiz.js` giữ nguyên 55 câu và không bị sửa).

**Phân bố 124 câu:**

| Chương | C0 | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | C9 | C10 | Tổng |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Số câu | 10 | 12 | 12 | 10 | 12 | 12 | 12 | 10 | 12 | 10 | 12 | **124** |

- Độ khó: 41 cơ bản / 47 trung bình / 36 khó.
- Dạng câu: khái niệm 14, phân loại 12, cấu tạo 15, nguyên lý 19, công thức 12, thông số 12, ứng dụng 11, so sánh 17, tình huống 12.
- Phân bố đáp án sau khi trộn: A=32, B=24, C=30, D=38 (không lệch hẳn về một phương án).

**Quy trình biên soạn & kiểm duyệt (có dùng NotebookLM MCP + web):**

1. Đọc 55 câu chính thức, phân loại dạng câu và chương; tham khảo cấu trúc/kiểu câu từ các ngân hàng trắc nghiệm Khí cụ điện – Thiết bị điện trên web (Wayground “Ngân hàng câu hỏi trắc nghiệm Khí cụ điện – Chương 1” 142 câu; PDF “Chương 1 – Lý thuyết cơ sở KCĐ” ĐH Cao Thắng; letqa.vn bộ đề Khí cụ điện EPU; vietjack 200+ câu Thiết bị điện; Studocu EduQuiz Phần tử tự động).
2. Sinh câu hỏi theo từng chương **từ nguồn bài giảng trong NotebookLM** (10 file slide PDF + `theory-review.md`, notebook “Tổng Quan Về Thiết Bị Điện”). Không copy nguyên văn câu từ web; chỉ học dạng câu và kiểm chứng nội dung theo slide môn học.
3. **Lượt kiểm duyệt 1 (NotebookLM):** gửi 124 câu (từng phần ≤ 3100 ký tự) kèm đáp án + giải thích, yêu cầu báo câu sai/mơ hồ/đáp án phụ. Kết quả: toàn bộ 11 chương trả `[]` (đạt); riêng 1 đề xuất sửa công thức giải thích câu `lt-c0-07` dùng công thức suy diễn khác slide — đã hỏi lại trực tiếp NotebookLM và giữ đúng công thức slide (2.3): `Rtx = ρ/√(F.n/(δd.π))`.
4. **Lượt kiểm duyệt 2 độc lập (NotebookLM):** ẩn đáp án, hỏi lại NotebookLM chọn đáp án đúng cho tất cả 124 câu (20 lượt hỏi). Kết quả: **0/124 câu lệch đáp án**.
5. **Rà soát thủ công + tự động:** phát hiện và thay 3 câu C0 trùng lặp nội dung (trùng C2/C3) + 1 câu C10 trùng điều kiện hồ quang AC bằng câu mới; xóa toàn bộ ký hiệu trích dẫn `[1]`, `[2]` sót trong giải thích; thống nhất góc lệch vòng chống rung **50–80°** (lý tưởng 90°) theo slide; sửa giải thích `lt-c0-07` đúng công thức slide; xóa cụm “Theo tài liệu…” khỏi đề bài. Script kiểm tra: 124/124 câu đủ trường, 4 phương án không trùng, chỉ số đáp án hợp lệ, 0 câu trùng đề, 0 citation sót, đủ 11 chương.
6. **Kiểm thử giao diện (Playwright + Chrome headless):** mở app từ HTTP local, xác nhận `QUIZ=55`, `QUIZ_BANK=124`, sidebar hiển thị `55+124`; tab “Đề cương” mặc định hiện 55 câu, tab “Luyện thêm” hiện 124 câu / 12 chip chương; làm bài 10 câu ngân hàng luyện thêm thấy nhãn `LUYỆN THÊM` + dạng câu, kết quả ghi rõ “Ngân hàng luyện thêm”, trang Tiến độ ghi nhãn ngân hàng; **0 lỗi console**.

**Lưu ý:** 124 câu là **câu luyện thêm do biên soạn theo nguồn môn học**, không phải câu trong đề cương chính thức; nếu giảng viên có đáp án/khái niệm khác với slide thì ưu tiên nguồn giảng viên. 55 câu đề cương vẫn nằm nguyên trong `data-quiz.js` và hiển thị riêng trong tab “Đề cương”.
