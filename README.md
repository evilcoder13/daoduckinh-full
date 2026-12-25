# Dòng Đạo, bản 81 chương

Game trình duyệt về Đạo Đức Kinh. Bạn là một giọt nước, đi từ suối nguồn về biển và nhặt lại đủ 81 trang kinh.

**Chơi ngay: https://evilcoder13.github.io/daoduckinh-full/**

![Màn hình mở đầu và ba chặng Hai bờ một bóng, Bù chỗ thiếu, Bến trẻ thơ](docs/man-hinh.jpg)

> Muốn chơi ngắn hơn? Bản gốc có sáu chặng: [chơi](https://evilcoder13.github.io/daoduckinh/) · [mã nguồn](https://github.com/evilcoder13/daoduckinh).

## Cách chơi

Giữ để lái giọt nước, nhưng càng lái thì nước càng đục. Buông ra thì nước trong lại và tự lách qua đá. Phần khó là biết lúc nào nên buông.

| Thao tác | Chuột, cảm ứng | Bàn phím |
|---|---|---|
| Lái | Giữ về phía muốn đi | Phím mũi tên hoặc WASD |
| Để nước đưa đi | Buông ra | Thả phím |
| Tạm dừng | Nút Dừng | Esc |
| Tắt, bật tiếng | Nút ở màn hình đầu | M |

## Hành trình

Có 20 chặng chính, mỗi chặng ứng với một chương và có luật riêng, xen giữa là 4 bến nghỉ.

| # | Chặng | Chương | Điều khác lạ |
|---|---|---|---|
| 1 | Như nước | 8 | Làm quen với dòng chảy |
| 2 | Đục và trong | 15 | Chờ nước lắng |
| 3 | Gió qua rồi | 23 | Gió giật từng cơn |
| 4 | Chỗ trống | 11 | Bánh xe quay, lối đi là khe hở |
| 5 | *Bến đò* | | Bến nghỉ |
| 6 | Hai bờ một bóng | 2 | Một chiếc bóng đi ngược bờ với bạn |
| 7 | Biết đủ | 44 | Lấy quá nhiều là hỏng |
| 8 | Khép và mở | 36 | Cửa đá khép mở theo nhịp |
| 9 | Đàn cá nhỏ | 60 | Dẫn đàn cá mà không khuấy động |
| 10 | Đường lớn, lối tắt | 53 | Sông rẽ nhánh |
| 11 | *Bến trẻ thơ* | | Bến nghỉ |
| 12 | Mềm thắng cứng | 78 | Đập đá chắn ngang |
| 13 | Mỗi ngày một bớt | 48 | Trút dần những viên đá mang theo |
| 14 | Lạnh và nóng | 45 | Hai vùng nước lạnh, nóng |
| 15 | Biết sáng, giữ tối | 28 | Nắng và bóng râm |
| 16 | Lùi một thước | 69 | Thuyền chiến đi tuần |
| 17 | *Bến sau trận mạc* | | Bến nghỉ |
| 18 | Tiến như lùi | 41 | Vùng nước tím đảo chiều lái |
| 19 | Không chỗ vồ | 50 | Cá dữ nghe tiếng vùng vẫy |
| 20 | Sương ngọt | 32 | Sương rơi từ trời, lẫn với sét |
| 21 | *Bến làng nghề* | | Bến nghỉ |
| 22 | Bù chỗ thiếu | 77 | Chở nước tưới hoa héo |
| 23 | Đi xa rồi về | 25 | Ba vòng, gặp lại bóng cũ của mình |
| 24 | Về cội | 16 | Ra biển |

Mỗi chặng chính có ba ấn để giành.

## Trang kinh và bộ sưu tập

Đi hết một chặng chính thì nhận trang kinh của chương đó. **61 trang còn lại** nằm dọc sông và ở các bến nghỉ. Chúng không hiện sẵn: mỗi trang mở ra khi bạn làm một việc hợp với ý chương ấy, có khi chỉ là buông tay đúng lúc.

Mục **Bộ sưu tập** ở màn hình đầu xếp đủ 81 ô theo thứ tự chương. Trang đã có thì đọc lại được chữ Hán, âm Hán Việt và lời Việt. Trang chưa có thì hiện một câu gợi ý.

## Lưu tiến độ

Tiến độ nằm trong trình duyệt và sẽ mất nếu bạn xóa dữ liệu trang. Để giữ lâu dài hoặc chuyển sang máy khác, vào **Bộ sưu tập** để xuất ra tệp `dong-dao-NĂM-THÁNG-NGÀY.json`, rồi nhập lại ở nơi mới.

Nếu bạn từng chơi bản sáu chặng trên cùng trình duyệt, tiến độ cũ được chuyển sang trong lần mở đầu tiên.

## Chạy trên máy

Tải mã nguồn về rồi mở `index.html` bằng trình duyệt. Không cần cài đặt, không cần mạng.

```sh
git clone https://github.com/evilcoder13/daoduckinh-full.git
```

## Mã nguồn

HTML, CSS và JavaScript thuần, không dùng thư viện. Tranh và tiếng trong game đều do mã tạo ra lúc chạy.

| Tệp | Nội dung |
|---|---|
| `index.html`, `style.css` | Khung trang và giao diện |
| `levels.js` | 24 chặng và vị trí các trang kinh |
| `chapters.js`, `chapters2.js`, `chapters3.js` | Lời kinh 81 chương |
| `moments.js` | Kho điều kiện mở trang kinh, dùng chung cho mọi chặng |
| `collection.js` | Bộ sưu tập, trang đọc, xuất và nhập tệp lưu, trang liên hệ |
| `save.js` | Lưu tiến độ |
| `main.js` | Luật chơi và điều khiển |
| `paint.js`, `audio.js` | Vẽ tranh thủy mặc và tạo âm thanh |

Các quyết định thiết kế được ghi trong [THIET-KE.md](THIET-KE.md) (có tiết lộ cách mở trang kinh).

## Về lời kinh

Phần chữ Hán theo bản Vương Bật. Âm Hán Việt và lời Việt do dự án tự soạn và **đang chờ hiệu đính**, chưa nên dùng để trích dẫn. Rất mong được góp ý từ người am hiểu.

## Đếm lượt chơi

Trang web chính thức dùng Google Analytics (qua Google Tag Manager) để biết có bao nhiêu lượt ghé và người chơi hay dừng ở chặng nào. Google Analytics có đặt cookie. Muốn không bị đếm, bấm **Đừng đếm tôi** ở màn hình đầu.

Bản chạy trên máy hoặc đặt ở địa chỉ khác không gửi gì cả. Phần này nằm trọn trong `stats.js`.

## Giấy phép

- **Mã nguồn, hình và tiếng của game:** [MIT](LICENSE).
- **Âm Hán Việt và lời Việt của kinh** (trong `chapters.js`, `chapters2.js`, `chapters3.js` và các câu kinh trong `levels.js`): [CC BY 4.0](LICENSE-CC-BY-4.0). Bạn được dùng lại và sửa đổi, miễn là ghi nguồn, dẫn link giấy phép và nói rõ nếu có sửa. Ví dụ: “Lời Việt: evilcoder13, dự án Dòng Đạo (https://github.com/evilcoder13/daoduckinh-full), CC BY 4.0”.
- **Nguyên văn chữ Hán:** thuộc phạm vi công cộng.
- **Không thuộc hai giấy phép trên:** ảnh `momo-qr.png` (mã nhận tiền và chân dung của tác giả). Nếu làm bản riêng, xin bỏ ảnh này và thay thông tin liên hệ.

## Liên hệ

- Email: [daomanhthang1986@gmail.com](mailto:daomanhthang1986@gmail.com)
- Điện thoại: [0989 993 597](tel:+84989993597)
- Báo lỗi hoặc góp ý: [mở một issue](https://github.com/evilcoder13/daoduckinh-full/issues)

Game miễn phí. Nếu thấy vui và muốn mời tác giả ly cà phê, mục **Liên hệ** trong game có chỉ cách. Không mời cũng không sao, bạn ghé chơi là quý rồi.
