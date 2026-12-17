# Ôn tập Thiết bị điện – EMA 3131

Web app ôn thi cuối kỳ, chạy hoàn toàn offline (không cần cài đặt, không cần mạng).

## Mở app

Nhấp đúp vào `index.html` (hoặc chuột phải → Open with → Chrome/Edge).

- Không cần server, không cần `npm install`.
- Font chữ tải từ Google Fonts; nếu offline app tự dùng font hệ thống, giao diện vẫn bình thường.

## Có gì bên trong

| Phần | Nội dung |
|---|---|
| **Tổng quan** | Tiến độ tổng, thống kê, lộ trình theo chương |
| **Lý thuyết** | 36 câu tự luận (đúng đề cương) + dàn ý, công thức, “ý chính cần nhớ”, đánh dấu đã nắm / bookmark; **video bài giảng** phát ngay trong trang, chia đôi màn hình với nội dung |
| **Trắc nghiệm** | 2 ngân hàng tách riêng: **55 câu chính thức** trong đề cương và **124 câu luyện thêm** cùng dạng (đủ 11 chương C0–C10, có tag dạng câu hỏi, giải thích và ghi chú) |
| **Bài tập** | Dạng 1: BT1–BT4 có lời giải từng bước; Dạng 2: 3 ví dụ mạch + 2 bài thiết kế (sao/tam giác đảo chiều, tuần tự 3 động cơ Auto/Manual) |
| **Công thức** | 51 công thức gom theo 8 nhóm |
| **Tiến độ** | Độ chính xác, lịch sử làm bài, xuất/nhập tiến độ JSON |

## Điều khiển nhanh

- `/` — tìm kiếm
- `1 2 3 4` — chọn đáp án khi làm trắc nghiệm
- `Enter` — sang câu tiếp
- `Esc` — đóng menu / bỏ focus ô tìm kiếm
- Nút mặt trời/trăng — đổi giao diện sáng/tối (được lưu lại)

## Cấu trúc file

```
web/
├─ index.html
├─ assets/
│  ├─ css/style.css
│  ├─ img/            (hình cắt từ đề cương cho các câu hỏi có hình)
│  └─ js/
│     ├─ data-theory-1.js   câu 1–14
│     ├─ data-theory-2.js   câu 15–27
│     ├─ data-theory-3.js   câu 28–36
│     ├─ data-quiz.js       55 câu trắc nghiệm chính thức (đề cương)
│     ├─ data-quiz-bank.js  124 câu luyện thêm cùng dạng (tách riêng)
│     ├─ data-exercises.js  bài tập + lời giải
│     ├─ data-formulas.js   sổ tay công thức
│     └─ app.js             toàn bộ logic giao diện
└─ README.md
```

## Thêm / sửa câu hỏi

Mở file tương ứng trong `assets/js/`, thêm một object theo mẫu:

```js
// Trắc nghiệm
{ id:'dc56', ch:'C1', src:'Đề cương', lvl:2,
  q:'Nội dung câu hỏi?',
  opts:['Đáp án A','Đáp án B','Đáp án C','Đáp án D'], a:2,
  ex:'Giải thích vì sao C đúng.',
  note:'(tuỳ chọn) lưu ý thêm' }
```

- `ch`: `C0`…`C10` (xem bảng chương trong `app.js`)
- `a`: chỉ số đáp án đúng, tính từ 0
- `lvl`: 1 cơ bản, 2 trung bình, 3 khó
- `img`: (tuỳ chọn) đường dẫn ảnh, ví dụ `assets/img/q42-mach-dao-chieu.png`

Lý thuyết dùng cấu trúc `{ id, ch, title, q, tags, html, key }` — `html` là nội dung bài, `key` là mảng các ý chính.

## Ghi chú nội dung

- 55 câu trong `data-quiz.js` là nguyên văn đề cương, **giữ nguyên và tách riêng** khỏi ngân hàng luyện thêm; đáp án do người biên soạn xác định (đề không có đáp án chính thức). Những câu có phương án gây tranh luận đều có trường `note` giải thích.
- 124 câu trong `data-quiz-bank.js` được biên soạn theo cùng các dạng câu của 55 câu chính thức (khái niệm, phân loại, cấu tạo, nguyên lý, công thức, thông số, so sánh, ứng dụng, tình huống), phủ đủ 11 chương; nội dung bám sát slide bài giảng + `theory-review.md`, đã kiểm duyệt chéo bằng NotebookLM (xem `VERIFICATION.md` mục 12). Đây là **câu luyện thêm**, không phải câu trong đề cương chính thức.
- 4 câu hỏi có hình (nút ấn, ký hiệu rơ le thời gian, mạch đảo chiều, rơ le thời gian thực tế) dùng ảnh cắt trực tiếp từ PDF đề cương.
- BT3 và BT4 trong đề cương bị mất hình/bảng tra trong bản PDF, nên lời giải trình bày đúng trình tự và công thức, có ghi rõ phần dữ kiện còn thiếu.

## Tiến độ được lưu ở đâu?

`localStorage` của trình duyệt, theo từng máy. Dùng **Xuất tiến độ / Nhập tiến độ** trong trang Tiến độ để sao lưu hoặc chuyển sang máy khác.

## Video bài giảng

- Đủ **36/36 câu** có video 1920×1080 (2,6–6,4 phút), storyboard phủ toàn bộ mục và ý chính; xem `VERIFICATION.md` mục 11.
- Video nằm trong `assets/video/` (cùng thư mục app) nên phát được khi mở `index.html` trực tiếp hoặc qua preview.
- Câu có video hiện chip **▶ Video bài giảng**; bấm để bật/tắt chế độ chia đôi.
- Màn hình rộng: lý thuyết bên trái, video sticky bên phải. Màn hình hẹp: video thành thanh sticky trên đầu.
- Nút **3 gạch** trên thanh trên ẩn/hiện sidebar (mặc định vẫn hiện đầy đủ); tự ẩn khi mở câu có video ở màn hình dưới 1400px để nhường chỗ.
- Render video: xem `../video/README.md`; `make.py` tự chép MP4 vào `web/assets/video/`.
- Thêm câu mới: thêm một dòng vào map `VIDEOS` trong `assets/js/app.js`.
