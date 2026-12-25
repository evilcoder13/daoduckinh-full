# Dòng Đạo 81: thiết kế

## Mục tiêu
Mở rộng *Dòng Đạo* thành game đủ 81 chương Đạo Đức Kinh: 20 màn chính, 49 trang kinh trên sông, 12 trang ở 4 bến nghỉ.
Dành cho người Việt quan tâm Đạo Đức Kinh, không cần quen chơi game.
Không làm: tài khoản, máy chủ, bảng xếp hạng, quảng cáo, bản tiếng Anh.

## Giả định
- Chữ Hán theo bản Vương Bật; bản dịch nghĩa soạn mới, cần người am hiểu duyệt trước khi phát hành.
- Thiếu trang kinh vẫn đi hết game được.
- Web tĩnh, chơi offline, không thu thập dữ liệu, nhắm 60 fps.
- Thư mục `game/` (bản gốc) không bị sửa.

## Quyết định
| Quyết định | Đã loại | Lý do |
|---|---|---|
| 20 màn chính, còn lại là trang kinh | 81 màn riêng; 9 sông × 9 chương | Tránh lặp |
| Trang hiện ra khi làm đúng ý chương | Trang trôi để nhặt | Chương được chơi, không chỉ sưu tầm |
| Kho điều kiện dùng chung | Viết riêng từng khoảnh khắc; làm công cụ dựng màn | Dễ thêm và dễ kiểm tra |
| localStorage và file save | Tài khoản trên máy chủ | Đơn giản, riêng tư |
| Tiến độ lưu theo mã màn (`c8`, `b1`…) | Lưu theo số thứ tự | Đợt sau chèn thêm màn không làm hỏng save |

## Cấu trúc
- `chapters.js`: kinh văn. `levels.js`: màn chơi, và `L.page(...)` khai báo trang kinh.
- `moments.js`: kho điều kiện. `save.js`: lưu, kiểm tra và chuyển đổi dữ liệu.
- `collection.js`: bộ sưu tập, xuất/nhập. `main.js`: luật chơi. `paint.js`: vẽ. `audio.js`: âm thanh.

## Kho điều kiện
| Loại | Đạt khi |
|---|---|
| `rest` | Buông tay suốt đoạn y0 đến y1 |
| `stay` | Buông tay trong vùng nước lặng đủ số giây (có thể đòi nước trong) |
| `path` | Đi qua các điểm mốc đúng phía của sông |
| `yield` | Để đàn vịt tới vạch trước mình |
| `skip` | Nhặt một chùm sương nhưng bỏ lại hạt cuối |
| `pass` | Không nhặt hạt nào trong chùm |
| `drain` | Đang đầy thì để cát hút bớt |
| `center` | Qua các cổng ở đúng giữa khe |
| `easy` | Phá đập mà không tựa vào khối đá cứng |
| `soft` | Áp vào đá trong lúc buông tay |
| `back` | Lội ngược dòng một quãng |

Điều kiện hỏng thì lần đi đó không lấy được nữa, trừ khi quay về chỗ sen nở. Trang đã có thì giữ mãi.

## Đợt 1 (24 chương)
Màn chính: 8, 15, 11, 44, 78, 16. Trên sông: 22, 64, 66, 14, 47, 4, 5, 9, 12, 46, 43, 63, 76, 37, 40. Bến đò: 1, 17, 80.

## Thêm chương ở đợt sau
1. Thêm kinh văn vào `chapters.js`.
2. Trong `build` của màn, gọi `L.page(chương, loại, {tham số, did, clue})`.
3. Kiểm tra trang đó lấy được, và chơi bừa không tự có đủ mọi trang.
