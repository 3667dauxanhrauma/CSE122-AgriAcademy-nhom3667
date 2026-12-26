# Báo cáo sử dụng AI - AgriAcademy BTL-31

## 1. Thông tin chung
- Nhóm: 3667 - AgriAcademy (BTL-31)
- Thành viên: Lưu Hồng Đức (SV1), Nguyễn Đình Sang (SV2), Trần Huy Đức An (SV3)
- Phần của Trần Huy Đức An (SV3): M14 `admin-dashboard.html`, M15 `admin-user-management.html`, M16 `admin-pest-management.html`, M19 `login.html` + tích hợp/phát hành.

## 2. Công cụ AI đã dùng
- ChatGPT / trợ lý AI trong IDE: hỗ trợ đọc yêu cầu, rà soát thiếu sót, gợi ý cấu trúc code và nội dung tài liệu.

## 3. Prompt chính (tóm tắt)
- "Đọc phân công nhóm và đề BTL-31, cho biết phần SV3 còn thiếu gì."
- "Bổ sung màn quản trị: duyệt cây trồng, khóa tài khoản, duyệt/từ chối/lưu trữ hồ sơ sâu bệnh, login theo vai trò và chặn tài khoản bị khóa."
- "Tạo các file HTML đúng tên M14/M15/M16/M19 và cập nhật README/checklist."

## 4. Phần AI làm / gợi ý
- Rà checklist yêu cầu SV3 theo file phân công và đề bài.
- Gợi ý mô hình trạng thái cho `users/crops/pests/pestReports` (active/locked, pending/approved/rejected/archived).
- Gợi ý luồng demo: tạo tài khoản -> duyệt hồ sơ sâu bệnh/cây -> kiểm tra M08/M02 -> thử đăng nhập tài khoản bị khóa.
- Hỗ trợ soạn khung README và báo cáo này.

## 5. Phần sinh viên tự làm / chỉnh sửa
- Kiểm tra lại nghiệp vụ đúng môn học nông nghiệp và đúng màn được giao (M14-M16-M19).
- Chạy thử app local, kiểm tra đăng nhập, khóa tài khoản, duyệt/từ chối có lý do, lọc dữ liệu đã duyệt ở M08.
- Chỉnh nội dung tiếng Việt, dữ liệu mẫu, tên file và liên kết route cho phù hợp demo.
- Tự thực hiện commit/push/PR/OBS/video theo quy định nhóm.

## 6. Cách kiểm chứng
- Đăng nhập admin (`admin@agriacademy.vn` / `123456`) vào M14/M15/M16.
- Thêm user mới, thử email trùng -> hệ thống báo lỗi; khóa user -> user không đăng nhập được.
- Đổi trạng thái cây/hồ sơ sâu bệnh sang duyệt/từ chối/lưu trữ; từ chối phải nhập lý do.
- Vào M08: chỉ thấy hồ sơ sâu bệnh đã duyệt.
- Kiểm tra responsive trên desktop/mobile bằng trình duyệt.

## 7. Cam kết
Nhóm sử dụng AI như công cụ hỗ trợ. Thành viên chịu trách nhiệm hiểu, kiểm thử, chỉnh sửa và giải thích toàn bộ phần mình nộp.
