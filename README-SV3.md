# AgriAcademy - Bản hoàn thiện phần SV3 (Trần Huy Đức An)

## Phần phụ trách (SV3) - bám sát trách nhiệm Quản trị viên
Theo đề BTL-31 mục 06/15: **Quản lý tài khoản, cấu hình, duyệt thư viện cây trồng/sâu bệnh, báo cáo** + tích hợp bố cục, điều hướng, dashboard, thư viện sâu bệnh.

| Trách nhiệm | Màn / File | Chức năng đã làm |
|---|---|---|
| Quản lý tài khoản | M15 `admin-user-management.html` | Tìm kiếm, thêm/sửa, đổi vai trò, khóa/mở khóa, kiểm tra email trùng; chặn đăng nhập tài khoản bị khóa |
| Cấu hình | `a-config` (trong `app.js`) | Năm học, học kỳ, bật/tắt đăng ký đề tài, bật/tắt hỗ trợ AI chẩn đoán; lưu cấu hình & đặt lại dữ liệu mẫu |
| Duyệt thư viện cây trồng | M14 `admin-dashboard.html` | Thống kê theo vai trò, hàng chờ duyệt cây trồng từ GV, duyệt/từ chối có lý do (M11 → M02) |
| Duyệt thư viện sâu bệnh | M16 `admin-pest-management.html` | CRUD hồ sơ sâu bệnh, duyệt/từ chối/lưu trữ, lý do từ chối bắt buộc; M08 chỉ đọc hồ sơ đã duyệt |
| Báo cáo | M14 + `exportAdminReportCSV()` | Duyệt/từ chối báo cáo chẩn đoán từ SV và **xuất báo cáo quản trị CSV** (người dùng, cây trồng, sâu bệnh, báo cáo) |
| Đăng nhập / phân quyền | M19 `login.html` | Đăng nhập tài khoản mẫu, chặn tài khoản bị khóa, điều hướng theo vai trò, đăng xuất |
| Trang lỗi | `403.html`, `404.html` | Chặn truy cập sai vai trò / đường dẫn không tồn tại |

## Chạy local
1. Mở thư mục `agriacademy-figma`.
2. Chạy server tĩnh (ví dụ): `python -m http.server 5500` hoặc dùng VS Code Live Server.
3. Mở `http://localhost:5500/login.html` hoặc `http://localhost:5500/index.html`.

## Tài khoản mẫu
- Quản trị: `admin@agriacademy.vn` / `123456`
- Giảng viên: `hang.pt@agri.edu.vn` / `123456`
- Sinh viên: `an.thd@sv.edu.vn` / `123456`
- Sinh viên bị khóa (test): `tuan.pm@sv.edu.vn` / `123456`

## Luồng demo SV3
1. Đăng nhập admin.
2. M15: thêm tài khoản mới, thử nhập email trùng (bị chặn), khóa một tài khoản.
3. M16: tạo/cập nhật hồ sơ sâu bệnh, duyệt/từ chối có lý do/lưu trữ.
4. M14: duyệt hoặc từ chối cây trồng chờ duyệt (có lý do).
5. M08: kiểm tra chỉ hiển thị hồ sơ sâu bệnh đã duyệt.
6. Cấu hình hệ thống (`a-config`): đổi năm học/học kỳ, bật/tắt đăng ký và AI chẩn đoán, lưu cấu hình.
7. M14: bấm "Xuất báo cáo CSV" để tải tổng hợp người dùng/cây/sâu bệnh/báo cáo.
8. Đăng xuất và thử đăng nhập bằng tài khoản bị khóa -> bị từ chối.

## Ghi chú tích hợp
- Dữ liệu đang lưu LocalStorage (`agriacademy_v2`) để demo mock API.
- Các bản của SV1/SV2 cần gộp vào cùng repo nhóm và thống nhất schema dữ liệu (`users`, `crops`, `pests`, `submissions`...).
- Trước khi nộp: cập nhật repo nhóm, Trello, PR, video OBS từng màn, README và `docs/ai-usage-report.md`.
