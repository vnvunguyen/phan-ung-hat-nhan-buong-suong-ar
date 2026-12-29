# Phản ứng hạt nhân trong buồng sương (AR)

Thí nghiệm thực tế ảo tăng cường: chùm hạt α (helium) bắn phá hạt nhân nitrogen, tạo ra proton và oxygen-17. Học sinh quan sát phản ứng qua vết sương trong buồng sương. Chạy ngay trên trình duyệt, không cần cài ứng dụng.

⁴₂He + ¹⁴₇N → ¹₁H + ¹⁷₈O

**Mở chương trình:** https://vnvunguyen.github.io/phan-ung-hat-nhan-buong-suong-ar/

**In marker:** https://vnvunguyen.github.io/phan-ung-hat-nhan-buong-suong-ar/marker.svg

## Làm thí nghiệm

1. **Chùm tia:** đổi nguồn α, số hạt mỗi giây và chất khí. Khí oxygen là thí nghiệm đối chứng. Xác suất phản ứng có thể để như thực tế hoặc khuếch đại để dễ quan sát.
2. **Phản ứng:** xem chậm từng bước, có hình phóng to các hạt nhân, bảng động năng, góc bay và động lượng.
3. **Thử thách:** nhìn vết rẽ nhánh, phân biệt phản ứng hạt nhân với tán xạ đàn hồi.

## Xem AR

- **AR marker:** in marker ra giấy A4 (giữ nguyên lề trắng) hoặc mở trên một màn hình khác, rồi hướng camera vào. Đây là thẻ ArUco số 1, dùng chung với các bài AR khác.
- **Thẻ đã in cho các bài trước cũng dùng được:** thẻ ArUco MIP 36h12 số 0 đến 17, thẻ của nhóm bài điện trường (cân xoắn Coulomb, đường sức điện, địa hình điện thế, hạt trong điện trường, máy lọc bụi) và thẻ của bài tán xạ hạt alpha.
- **AR tự do:** không cần marker, buồng sương hiện trên hình camera; kéo để xoay, chụm hai ngón để đổi cỡ.
- Không có camera thì dùng chế độ **3D**.

Hình camera chỉ xử lí trên máy, không gửi đi đâu.

## Quy ước của mô hình

- Động năng và góc bay tính từ bảo toàn năng lượng và động lượng (gần đúng phi tương đối tính). Phản ứng thu khoảng 1,19 MeV, năng lượng ngưỡng của hạt α khoảng 1,53 MeV.
- Quãng chạy của α và proton lấy theo công thức gần đúng trong không khí. Vết hạt nhân giật lùi được vẽ dài gấp 2,5 lần để dễ thấy.
- Xác suất thực tế lấy cỡ 1 trên 50 000 hạt α, dùng chung cho cả ba nguồn.
- Mặt phẳng rẽ nhánh được chọn gần nằm ngang, chuyển động được làm chậm rất nhiều.

## Chạy trên máy tính

Tải `index.html` rồi mở bằng Chrome hoặc Edge, không cần mạng. `node kiem-tra.js` kiểm tra phần vật lí và bộ nhận diện marker.

Chương trình không dùng thư viện ngoài, chỉ tải phông chữ Be Vietnam Pro từ Google Fonts khi có mạng.
