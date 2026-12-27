# AgriAcademy · Học nông nghiệp từ đồng ruộng

**CSE122 · BTL-31 · Nhóm 3667**

AgriAcademy là website thực hành nông nghiệp bằng tiếng Việt. Từ sơ đồ cây lúa, người học có thể quan sát cấu tạo cây, tìm hiểu kỹ thuật trồng, lên lịch chăm sóc và lưu ảnh cho từng lần thăm ruộng.

![Trang chủ và sơ đồ lúa nước](assets/preview.png)

## Chạy thử

Dùng Node.js từ phiên bản 18. Mở terminal tại thư mục chứa `index.html` và chạy lệnh sau.

```sh
node server.js
```

Mở [AgriAcademy trên máy](http://127.0.0.1:8080/). Không cần cài thêm thư viện. Có thể dùng Live Server trong VS Code. Nhấn Ctrl+C để dừng máy chủ.

## Tài khoản mẫu

Chọn **Đăng nhập / Đăng ký**, chọn vai trò để điền nhanh, rồi bấm **Đăng nhập**. Mật khẩu mẫu chung là `Agri2026`.

| Vai trò | Email | Có thể thử |
|---|---|---|
| Khách | Không cần đăng nhập | Chạm vào rễ, thân, lá, bông lúa. Tìm cây theo tên, nhóm hoặc vùng |
| Sinh viên | sv@agri.test | Học, lật thẻ, làm bài, lập lịch, ghi nhật ký, tra cứu dấu hiệu |
| Giảng viên | gv@agri.test | Xem lớp, soạn bài, thiết lập bài tập, mô phỏng chấm và trả nhận xét |
| Quản trị | admin@agri.test | Tìm và lọc tài khoản, duyệt báo cáo sâu bệnh mẫu |

Chỉ dùng thông tin giả để thử. Đăng ký tạo tài khoản sinh viên cục bộ. Tải lại trang sẽ kết thúc phiên. Đây là frontend mô phỏng, chưa có xác thực phía máy chủ hay đồng bộ điểm giữa các tài khoản.

## Sáu cây trồng, 24 phần học và 18 câu hỏi

| Cây trồng | Nội dung quan sát |
|---|---|
| Lúa nước | Mực nước, lá cuốn và độ chín của hạt |
| Ngô | Rễ chống, trỗ cờ, phun râu và sự hình thành hạt |
| Cà phê | Tán cây, mầm hoa và thời điểm tưới |
| Cà chua | Làm giàn, nứt quả và thối đáy quả |
| Bắp cải | Lá ngoài, cuốn bắp và độ chắc |
| Đậu tương | Nốt sần, cố định đạm và thoát nước |

## Một lượt thực hành

1. Chọn **Lá** trên sơ đồ cây lúa, mở Thư viện cây và tìm “lua”.
2. Chọn Lúa nước, đăng nhập bằng tài khoản sinh viên, đọc bài và đánh dấu đã đọc.
3. Làm ba câu, xem giải thích sau mỗi lần nộp, rồi kiểm tra kết quả ở Tổng quan.
4. Vào Lịch mùa vụ, dời mốc bón phân bằng kéo thả hoặc mở biểu mẫu để sửa ngày.
5. Mở Nhật ký, thêm ghi chép cùng ảnh, sửa nội dung và lọc lại theo ngày. Tải lại và đăng nhập trên cùng trình duyệt để kiểm tra dữ liệu.

## Mã nguồn và dữ liệu

| Đường dẫn | Chức năng |
|---|---|
| index.html, js/main.js | Khung trang, điều hướng và phiên mô phỏng |
| css/, assets/ | Giao diện, ảnh, biểu tượng và phông chữ |
| js/visitor/, js/shared/ | Trang công khai, đăng nhập và sơ đồ cây |
| js/student/ | Bài học, tiến độ, thẻ ôn tập, bài tập, lịch và nhật ký |
| pages/, js/teacher/, js/admin/ | Các trang lớp học và quản trị |
| js/data/ | Nội dung cây trồng, câu hỏi, nguồn và tình huống tra cứu |
| db.json | Bản xuất dữ liệu mẫu cho việc kiểm tra hoặc thử mock API |

Ứng dụng đọc học liệu từ `js/data/`. Sau khi sửa, chạy `node scripts/check.js --export` để tạo lại db.json. Chạy `npm test` để kiểm tra cấu trúc, số câu hỏi và tệp liên kết. Nhật ký và ảnh nằm trong IndexedDB. Ghi chép bài học, điểm cao nhất và tiến độ nằm trong localStorage. Bản nháp giảng viên dùng sessionStorage. Dữ liệu này không được đưa lên GitHub.

## Phân công theo vai trò

| Thành viên | Phạm vi |
|---|---|
| SV1 | Khách, Sinh viên, lịch mùa vụ, nhật ký, tra cứu |
| SV2 | Giảng viên, dữ liệu học liệu và bài tập |
| SV3 | Quản trị, tích hợp điều hướng và kiểm thử |

[Danh sách màn hình](docs/screen-list.md) · [Nguồn học liệu và ảnh](CREDITS.md) · [Sử dụng AI](docs/ai-usage-report.md) · [Giấy phép](LICENSE)

## Quy trình làm việc

- `main` lưu phiên bản đã kiểm thử.
- `dev` tích hợp công việc của nhóm.
- Tạo nhánh `feature/...` từ `dev` cho từng nhiệm vụ. Đẩy commit lên GitHub và mở pull request vào `dev`.
- Sau khi thành viên khác kiểm tra và duyệt, gộp vào `dev`. Kiểm thử trước khi gộp vào `main`.

Viết commit mô tả thay đổi cụ thể theo Conventional Commits. Gắn liên kết pull request và video OBS vào thẻ công việc tương ứng.
