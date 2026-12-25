# Dòng Đạo 81: thiết kế

## Mục tiêu
Mở rộng *Dòng Đạo* thành game đủ 81 chương Đạo Đức Kinh: 20 màn chính, 49 trang kinh trên sông, 12 trang ở 4 bến nghỉ.
Dành cho người Việt quan tâm Đạo Đức Kinh, không cần quen chơi game.
Không làm: tài khoản, máy chủ, bảng xếp hạng, quảng cáo, bản tiếng Anh.

## Giả định
- Chữ Hán theo bản Vương Bật; bản dịch nghĩa soạn mới, cần người am hiểu duyệt trước khi phát hành.
- Thiếu trang kinh vẫn đi hết game được.
- Trang Liên hệ có email, điện thoại và phần mời cà phê (PayPal, MoMo). Lời mời giữ nhẹ nhàng, chỉ nằm ở trang này, không chen vào lúc chơi.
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
| `mudcap` | Đi hết đoạn mà nước không đục quá mức |
| `linger` | Nán lại trong một đoạn đủ lâu, không mất nước |
| `both` | Bạn và bóng nhặt sương cùng lúc |
| `one` | Nhập bạn và bóng làm một ở giữa sông |
| `thrift` | Đi hết đoạn với rất ít thời gian giữ tay |
| `notrace` | Không chạm mảng bèo nào |
| `light` | Trút hết đá |
| `take` | Tìm được một hạt sương riêng |
| `vessel` | Buông tay cho đèn hoa tự trôi lại |
| `nohit` | Đi hết đoạn mà không mất nước |
| `wide` | Qua cổng lúc cổng mở gần hết cỡ |
| `tempcap` | Đi hết đoạn mà nhiệt không lệch quá mức |
| `all` | Nhặt đủ mọi vật trong một nhóm |
| `noflip` | Đi hết đoạn mà không vào vùng nước đảo ngược |
| `near` | Buông tay khi cá dữ ở sát bên |
| `sides` | Nhặt đủ sương sát cả hai bờ |
| `fed` | Tưới một khóm hoa cụ thể |
| `empty` | Tưới đủ số khóm và về đích tay không |
| `noghost` | Không va vào bóng của mình |
| `learn` | Va một lần rồi đi gần trọn vòng không va nữa |
| `behind` | Về cuối vòng sau bóng của mình |
| `recover` | Mất nước rồi vẫn đi tới chỗ sen kế |

Điều kiện hỏng thì lần đi đó không lấy được nữa, trừ khi hồi sinh ở chỗ sen nở: khi đó mọi điều kiện trở về đúng trạng thái lúc chạm chỗ sen. Trang đã có thì giữ mãi.

## Đợt 1 (24 chương)
Màn chính: 8, 15, 11, 44, 78, 16. Trên sông: 22, 64, 66, 14, 47, 4, 5, 9, 12, 46, 43, 63, 76, 37, 40. Bến đò: 1, 17, 80.

## Đợt 2 (24 chương, tổng 48)
| Màn | Luật mới | Trang ẩn |
|---|---|---|
| Gió qua rồi (23) | Gió giật từng cơn | 24, 26, 73 |
| Hai bờ một bóng (2) | Bóng soi ngược bờ | 39, 42 |
| Đàn cá nhỏ (60) | Nước đục thì cá bỏ đi | 59, 61 |
| Đường lớn, lối tắt (53) | Cồn đất chia dòng | 27, 70 |
| Mỗi ngày một bớt (48) | Gánh đá, buông tay thì rơi bớt | 3, 19, 29 |
| Biết sáng, giữ tối (28) | Nắng và bóng râm | 6, 52, 58 |
| Bến trẻ thơ | Bến nghỉ | 10, 20, 55 |

## Đợt 3 (33 chương, đủ 81)
| Màn | Luật mới | Trang ẩn |
|---|---|---|
| Khép và mở (36) | Cổng mở ra khép lại theo nhịp | 38, 57 |
| Lạnh và nóng (45) | Lạnh thì phải động, nóng thì phải tĩnh | 13 |
| Lùi một thước (69) | Thuyền chiến tuần ngang sông | 67, 68 |
| Tiến như lùi (41) | Vùng nước đảo ngược hướng lái | 18, 21, 65 |
| Không chỗ vồ (50) | Cá dữ nghe tiếng vùng vẫy | 56, 62 |
| Sương ngọt (32) | Sương và sét rơi từ trời | 34, 72, 79 |
| Bù chỗ thiếu (77) | Lấy nước chỗ dư, tưới hoa héo | 49, 51, 81 |
| Đi xa rồi về (25) | Ba vòng sông, bóng của chính mình | 7, 33, 71 |
| Bến sau trận mạc | Bến nghỉ | 30, 31, 75 |
| Bến làng nghề | Bến nghỉ | 35, 54, 74 |

## Thêm hoặc sửa trang kinh
1. Thêm kinh văn vào `chapters.js`.
2. Trong `build` của màn, gọi `L.page(chương, loại, {tham số, did, clue})`.
3. Kiểm tra trang đó lấy được, và chơi bừa không tự có đủ mọi trang.
