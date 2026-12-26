$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot

$template = @'
<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AgriAcademy — BTL-31 Process Report</title>
<style>
:root{--bg:#f5f5f7;--ink:#1d1d1f;--muted:#6e6e73;--line:rgba(0,0,0,.08);--brand:#2f7d4f;--card:#fff}
*{box-sizing:border-box}
body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;background:var(--bg);color:var(--ink);line-height:1.6}
.wrap{max-width:1080px;margin:0 auto;padding:56px 24px 80px}
.hero{background:linear-gradient(180deg,#fff,#eef7f0);border:1px solid var(--line);border-radius:28px;padding:48px;margin-bottom:28px}
.eyebrow{font-size:13px;font-weight:700;color:var(--brand);letter-spacing:.02em;margin-bottom:12px}
h1{font-size:48px;line-height:1.08;letter-spacing:-.03em;margin:0 0 16px}
h2{font-size:28px;letter-spacing:-.02em;margin:38px 0 14px}
h3{font-size:18px;margin:22px 0 8px}
p{margin:0 0 12px;color:var(--muted)}
.lead{font-size:19px;max-width:760px}
.card{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:28px;margin-bottom:18px}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{text-align:left;padding:12px 10px;border-bottom:1px solid #eee;vertical-align:top}
th{color:#86868b;font-size:12px}
a{color:var(--brand);font-weight:600;word-break:break-all}
.pill{display:inline-block;background:#ecf6ef;color:#2a7349;border-radius:999px;padding:5px 12px;font-size:12px;font-weight:700;margin:2px 4px 2px 0}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.shot{background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px;margin-bottom:14px}
.shot img{width:100%;height:auto;border-radius:12px;display:block;background:#eee}
.cap{font-size:13px;color:#6e6e73;margin-top:8px;font-weight:600}
ol,ul{padding-left:22px;color:var(--muted)}
li{margin:8px 0}
@media(max-width:760px){.wrap{padding:28px 16px 56px}.hero{padding:28px}h1{font-size:34px}.grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="wrap">
  <section class="hero">
    <div class="eyebrow">BTL-31 · MÔN NÔNG NGHIỆP · NHÓM 3667</div>
    <h1>AgriAcademy.<br>Quá trình tạo một hệ thống học nông nghiệp thực tế.</h1>
    <p class="lead">Báo cáo quá trình thiết kế và phát triển giao diện Apple-inspired, gồm 4 vai trò, 17 route tương tác, các phương thức truyền tải kiến thức và bản dùng thử công khai.</p>
    <span class="pill">Lưu Hồng Đức · 2551271135</span><span class="pill">Nguyễn Đình Sang · 2551271210</span><span class="pill">Trần Huy Đức An · 2551271113</span>
  </section>

  <section class="card">
    <h2 style="margin-top:0">Bộ deliverables</h2>
    <table>
      <tr><th>Sản phẩm</th><th>Liên kết công khai</th></tr>
      <tr><td>Web tương tác (single-file HTML)</td><td><a href="https://htmlpreview.github.io/?https://github.com/ducanhtranhuyducanh47-cyber/agriacademy-btl31-apple/blob/main/index.html">Mở bản dùng thử</a></td></tr>
      <tr><td>Figma design (đã chia sẻ xem)</td><td><a href="https://www.figma.com/design/iy58APTcRqCZAYM72DKILL/AgriAcademy-BTL-31-%C2%B7-Apple-inspired-UI?node-id=0-1">AgriAcademy BTL-31 · Apple-inspired UI</a></td></tr>
      <tr><td>Video quá trình (54s, VI subtitles)</td><td><a href="https://files.catbox.moe/dmkukb.mp4">video.mp4</a> · <a href="https://raw.githubusercontent.com/ducanhtranhuyducanh47-cyber/agriacademy-btl31-apple/main/video.mp4">backup</a></td></tr>
      <tr><td>Phụ đề VI / EN</td><td><a href="https://files.catbox.moe/dq0vyk.srt">VI .srt</a> · <a href="https://files.catbox.moe/thgm6f.srt">EN .srt</a></td></tr>
      <tr><td>Báo cáo dạng Markdown</td><td><a href="https://raw.githubusercontent.com/ducanhtranhuyducanh47-cyber/agriacademy-btl31-apple/main/report.md">report.md</a></td></tr>
    </table>
  </section>

  <section class="card">
    <h2 style="margin-top:0">Quá trình thực hiện</h2>
    <ol>
      <li><strong>Phân tích đề tài:</strong> trích xuất yêu cầu BTL-31 — 12 màn hình bắt buộc, 4 vai trò, các thực thể dữ liệu và lựa chọn AI/phương thức truyền tải.</li>
      <li><strong>Ánh xạ &amp; wireframe:</strong> gom các file HTML yêu cầu thành SPA có route riêng, giữ nguyên luồng nghiệp vụ; dựng 8 khung màn hình trong Figma.</li>
      <li><strong>Xây prototype:</strong> HTML/CSS/JS thuần + LocalStorage mock API; đầy đủ CRUD, lọc/tìm kiếm, chẩn đoán rule-based, chấm điểm và thông báo.</li>
      <li><strong>Redesign Apple-style:</strong> system font, glass bar, thẻ bo góc, khoảng trắng lớn, nút pill, màu xanh tinh tế và ảnh nông nghiệp lớn.</li>
      <li><strong>Kiểm thử:</strong> 17 route/4 vai trò, thêm giai đoạn lịch vụ, thêm nhật ký + xuất CSV, chẩn đoán triệu chứng, nộp bài có 5 lời giải, chấm bài giảng viên. Không còn lỗi console.</li>
      <li><strong>Công bố:</strong> nhúng CSS/JS thành 1 file HTML, upload web; render video 1280×720 H.264/AAC với phụ đề tiếng Việt.</li>
    </ol>
  </section>

  <section class="card">
    <h2 style="margin-top:0">Ánh xạ yêu cầu BTL-31</h2>
    <table>
      <tr><th>Màn hình yêu cầu</th><th>Route</th><th>Chức năng chính</th></tr>
      <tr><td>index.html</td><td>#/home</td><td>Trang chủ, KPI, 4 luồng vai trò, thông điệp ứng dụng thực tế</td></tr>
      <tr><td>visitor-crop-library.html</td><td>#/library</td><td>Tìm kiếm/lọc cây trồng, modal hồ sơ &amp; quy trình chăm sóc</td></tr>
      <tr><td>student-season-calendar.html</td><td>#/s-calendar</td><td>Lịch tháng, giai đoạn mã màu, tiến độ %, thêm/sửa/xóa</td></tr>
      <tr><td>student-crop-journal.html</td><td>#/s-journal</td><td>Nhật ký ngày/giai đoạn/công việc/vấn đề/ảnh, CRUD + CSV</td></tr>
      <tr><td>student-pest-diagnose.html</td><td>#/s-diagnose</td><td>Khớp triệu chứng → gợi ý sâu bệnh, mức hại, cách xử lý</td></tr>
      <tr><td>student-exercise-do.html</td><td>#/s-exercises</td><td>Bài tình huống, nộp bài, điểm và lời giải từng câu</td></tr>
      <tr><td>teacher-crop-manage.html</td><td>#/t-crops</td><td>CRUD hồ sơ cây trồng, vùng, quy trình</td></tr>
      <tr><td>teacher-lesson-manage.html</td><td>#/t-lessons</td><td>Quản lý bài giảng/video/slide &amp; trạng thái xuất bản</td></tr>
      <tr><td>teacher-grading.html</td><td>#/t-grading</td><td>Chấm 0–10, phản hồi, cập nhật trạng thái nộp bài</td></tr>
      <tr><td>admin-dashboard.html</td><td>#/a-dashboard</td><td>Tổng quan người dùng, nội dung, báo cáo sâu bệnh</td></tr>
      <tr><td>admin-user-management.html</td><td>#/a-users</td><td>CRUD tài khoản, phân quyền 4 vai trò</td></tr>
      <tr><td>admin-pest-management.html</td><td>#/a-pests</td><td>CRUD hồ sơ sâu bệnh, triệu chứng, mức hại, phòng trị</td></tr>
      <tr><td>Shared / bổ sung</td><td>#/guide, dashboards, #/t-reports, #/a-config</td><td>Hướng dẫn lịch vụ, dashboard, báo cáo lớp, cấu hình hệ thống</td></tr>
    </table>
    <p style="margin-top:14px"><strong>Thực thể:</strong> users, crops, seasons, cropJournals, pests, lessons, exercises, exerciseQuestions, submissions, pestReports, notifications, settings.</p>
  </section>

  <section class="grid">
    <div class="card">
      <h3 style="margin-top:0">Phương thức truyền tải kiến thức</h3>
      <ul>
        <li>Lịch mùa vụ tương tác theo giai đoạn và tiến độ.</li>
        <li>Nhật ký canh tác hằng ngày có ảnh, vấn đề và xuất CSV.</li>
        <li>Chẩn đoán sâu bệnh từ triệu chứng kèm hướng xử lý an toàn.</li>
        <li>Bài tập tình huống có lời giải từng bước và ngưỡng IPM.</li>
        <li>Thư viện cây trồng trực quan + phản hồi của giảng viên.</li>
      </ul>
    </div>
    <div class="card">
      <h3 style="margin-top:0">Tính ứng dụng thực tế</h3>
      <ul>
        <li>Dữ liệu Việt hóa: lúa ĐBSH, cà chua Lâm Đồng, ngô Tây Nguyên, sầu riêng, cà phê Robusta.</li>
        <li>Quy trình lớp học khép kín: lập lịch → ghi nhật ký → chẩn đoán → làm bài → chấm/phản hồi.</li>
        <li>Giảm giấy tờ với nhật ký có cấu trúc, CSV, dashboard và báo cáo.</li>
        <li>Chuyển vai trò một cú chạm, LocalStorage lưu thay đổi, nút đặt lại dữ liệu để thuyết trình.</li>
        <li>Thiết kế Apple-inspired giúp nội dung nông nghiệp gọn, dễ đọc, phù hợp trình chiếu &amp; di động.</li>
      </ul>
    </div>
  </section>

  <h2>Các bước ghi hình trong video</h2>
  <div class="grid">
    <div class="shot"><img src="__HOME__"><div class="cap">01 · Trang chủ — định hướng sản phẩm</div></div>
    <div class="shot"><img src="__LIBRARY__"><div class="cap">02 · Thư viện cây trồng — hồ sơ kỹ thuật</div></div>
    <div class="shot"><img src="__CALENDAR__"><div class="cap">03 · Lịch mùa vụ — giai đoạn &amp; tiến độ</div></div>
    <div class="shot"><img src="__JOURNAL__"><div class="cap">04 · Nhật ký canh tác — ghi chép ngoài đồng</div></div>
    <div class="shot"><img src="__DIAGNOSE__"><div class="cap">05 · Chẩn đoán theo triệu chứng</div></div>
    <div class="shot"><img src="__EXERCISES__"><div class="cap">06 · Bài tập tình huống &amp; lời giải</div></div>
    <div class="shot"><img src="__TEACHER__"><div class="cap">07 · Giảng viên chấm bài &amp; phản hồi</div></div>
    <div class="shot"><img src="__ADMIN__"><div class="cap">08 · Quản trị &amp; công bố sản phẩm</div></div>
  </div>

  <section class="card">
    <h2 style="margin-top:0">Kiểm định kỹ thuật</h2>
    <p>HTML5 · CSS3 (system font, backdrop-filter, grid/flex) · JavaScript ES6 · LocalStorage mock API. Bundle public nhúng toàn bộ CSS/JS; ảnh nạp từ Unsplash. Video 54 giây, 1280×720, 30 fps, H.264/AAC, phụ đề tiếng Việt được đốt vào khung hình, kèm file .srt VI/EN.</p>
    <p><strong>Kết quả kiểm thử:</strong> 17 route render đúng, 0 lỗi console; thêm giai đoạn lịch vụ ✓; thêm nhật ký &amp; xuất CSV ✓; chẩn đoán ra “Sâu cuốn lá lúa” ✓; nộp bài 10/10 với 5 lời giải ✓; giảng viên chấm sub2 = 9 và lưu phản hồi ✓.</p>
  </section>
</div>
</body>
</html>
'@

$html = $template
$map = @{
  '__HOME__'     = '01-home.png'
  '__LIBRARY__'  = '02-library.png'
  '__CALENDAR__' = '03-calendar.png'
  '__JOURNAL__'  = '04-journal.png'
  '__DIAGNOSE__' = '05-diagnose.png'
  '__EXERCISES__'= '06-exercises.png'
  '__TEACHER__'  = '07-teacher.png'
  '__ADMIN__'    = '08-admin.png'
}
foreach ($key in $map.Keys) {
  $path = Join-Path $root (Join-Path 'video-assets' $map[$key])
  $base64 = [Convert]::ToBase64String([System.IO.File]::ReadAllBytes($path))
  $html = $html.Replace($key, ('data:image/png;base64,' + $base64))
}
$out = Join-Path $root 'report.html'
[System.IO.File]::WriteAllText($out, $html, [System.Text.UTF8Encoding]::new($false))
Write-Output ((Get-Item $out).FullName + ' ' + (Get-Item $out).Length)
