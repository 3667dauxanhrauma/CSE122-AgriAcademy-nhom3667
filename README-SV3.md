# AgriAcademy - Bản hoàn thiện phần SV3 (Trần Huy Đức An)

## Phần phụ trách (SV3)
- M14: `admin-dashboard.html` - thống kê theo vai trò, hàng chờ duyệt cây trồng, duyệt/từ chối có lý do, báo cáo chẩn đoán.
- M15: `admin-user-management.html` - tìm kiếm, thêm/sửa/đổi vai trò/khóa-mở khóa, kiểm tra email trùng.
- M16: `admin-pest-management.html` - CRUD hồ sơ sâu bệnh, duyệt/từ chối/lưu trữ, lý do từ chối; M08 chỉ đọc hồ sơ đã duyệt.
- M19: `login.html` - đăng nhập tài khoản mẫu, chặn tài khoản bị khóa, điều hướng đúng vai trò, đăng xuất.
- Bổ sung: `403.html`, `404.html`.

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
6. Đăng xuất và thử đăng nhập bằng tài khoản bị khóa -> bị từ chối.

## Ghi chú tích hợp
- Dữ liệu đang lưu LocalStorage (`agriacademy_v2`) để demo mock API.
- Các bản của SV1/SV2 cần gộp vào cùng repo nhóm và thống nhất schema dữ liệu (`users`, `crops`, `pests`, `submissions`...).
- Trước khi nộp: cập nhật repo nhóm, Trello, PR, video OBS từng màn, README và `docs/ai-usage-report.md`.
