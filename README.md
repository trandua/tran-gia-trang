# Trần Gia Trang

Trò chơi phiêu lưu 3D giúp trẻ 4 đến 14 tuổi học Toán và tiếng Anh.

Chơi tại: https://trandua.github.io/tran-gia-trang/

## Các thư mục

| Ở đâu | Có gì |
|---|---|
| `index.html` | Khung trang, chỉ gọi các file khác |
| `css/style.css`, `css/fonts.css` | Giao diện, phông chữ |
| `js/math.js` | Câu hỏi Toán |
| `js/english.js`, `js/data_en.js` | Câu hỏi tiếng Anh, bảng từ vựng |
| `js/sd_data.js` | Bài học và câu hỏi Lịch sử, Địa lí lớp 7 (kèm phần ôn lớp 6) |
| `js/sudia.js`, `js/sd_map.js` | Màn Sử Địa, bản đồ thế giới (rút gọn từ Natural Earth) |
| `js/core.js` | Lưu tiến bộ, đo trình độ, chỉnh độ khó |
| `js/adv.js`, `js/adv3.js` | Phiêu lưu: luật chơi và điều khiển, thế giới 3D |
| `js/g3core.js`, `js/g3fuse.js` | Dựng hình 3D, shader, hàn khối |
| `js/g3models.js`, `js/g3scenes.js`, `js/g3glue.js`, `js/art.js` | Linh thú, trùm, cảnh, hình vẽ |
| `js/games.js`, `js/battle.js`, `js/extra.js` | Các trò trong Sân chơi |
| `js/ui.js`, `js/main.js`, `js/audio.js` | Khung giao diện, các màn hình, âm thanh |
| `js/loader.js`, `sw.js` | Tải tài nguyên, bộ nhớ đệm, cập nhật |
| `js/lib/` | three.js |
| `img/`, `fonts/` | Hình minh họa, biểu tượng, phông chữ |
| `voice/` | Giọng đọc, chia gói; `muc-luc.json` ghi câu nào nằm ở gói nào |

## Sau khi sửa file

Chạy `python tools/cap-nhat.py` rồi mới commit. Lệnh này tính lại mã của từng file để máy người chơi biết file nào đã đổi. Quên chạy thì máy đã từng mở trò chơi vẫn thấy bản cũ.

## Bộ nhớ đệm hoạt động ra sao

- Lần đầu: tải trò chơi và cất vào máy.
- Các lần sau: mở thẳng từ máy, có thể không cần mạng.
- Khi có bản mới: tải ngầm riêng những file đã đổi, dùng ở lần mở sau.
- Giọng đọc được cất dần khi chơi. Muốn tải trọn: Phụ huynh, mục Chơi khi không có mạng.

Tiến bộ của từng bé chỉ lưu trong trình duyệt trên máy của bé.

Thành phần dùng lại: three.js (MIT), Fluent Emoji (MIT), phông Baloo 2 và Nunito (OFL), giọng Việt Supertonic 3 (OpenRAIL-M), giọng Anh Kokoro (Apache 2.0).
