(()=>{
 const page=location.pathname.split('/').pop().slice(0,3)
 const routes={
 'Tổng quan lớp':'gv09','Lớp CSE122':'gv09','Bài giảng':'gv10','Bài tập':'gv12','Duyệt & chấm':'gv13','Hồ sơ cây trồng':'gv11','Thư viện sâu bệnh':'d08','Tiến độ lớp':'gv09','Nhật ký hoạt động':'gv13','Giao bài tập':'gv12','Xem hàng đợi':'gv13','Duyệt ngay':'gv13','Xem bài nộp':'gv13','Tất cả 6':'gv13','Xem phía sinh viên':'d05','Mở ngân hàng câu hỏi':'gv14','Thiết lập giao bài':'gv15','Sửa':'gv12','Thêm vào đề':'gv12','Thêm vào bài tập':'gv12','Tạo câu hỏi':'gv12','Xem trước':'d17','Giao bài':'gv13','Mở tiến độ lớp':'gv09'}
 if(page==='m12')routes['Phát hành']='gv15'
 if(page==='m15')routes['Hủy']='gv12'
 const dialog=document.createElement('dialog')
 dialog.style.cssText='padding:28px;border:0;border-radius:20px;margin:auto;max-width:460px;color:#163328;box-shadow:0 16px 120px #1238'
 dialog.innerHTML='<form method="dialog"><h2></h2><p style="margin:15px 0 22px;font-size:16px;white-space:pre-wrap"></p><button style="background:#13674d;padding:10px 22px;color:white;border-radius:10px">Đóng</button></form>'
 document.body.append(dialog)
 function info(a,b){dialog.querySelector('h2').textContent=a;dialog.querySelector('p').textContent=b;dialog.showModal()}
 const key='agri-draft-'+page
 const fields=Array.from(document.querySelectorAll('input:not([type=file]),textarea,select'))
 try{const draft=JSON.parse(sessionStorage.getItem(key));if(draft)fields.forEach((el,i)=>{if(draft[i]){el.value=draft[i].v;el.checked=draft[i].c}})}catch{}
 for(const a of document.querySelectorAll('a.nav-item'))a.href='#'
 document.addEventListener('click',e=>{
  const el=e.target.closest('button,a,[data-nav]')
  if(!el||dialog.contains(el))return
  const l=el.textContent.trim().replace(/\s+/g,' ').replace(/^Duyệt & chấm.*/,'Duyệt & chấm')
  const ref=el.dataset.nav||el.getAttribute('href')||''
  const to=ref.match(/^m(\d\d)-/)?.[1]
  const target=to?'gv'+to:routes[l]
  if(page==='m09'&&['Tiến độ lớp','Mở tiến độ lớp','Lớp CSE122'].includes(l)){
   e.preventDefault();info('Lớp CSE122','32 sinh viên  ·  Học kỳ 2\nLúa – Vụ Đông Xuân\n\n6 nhật ký và 2 bài nộp đang chờ duyệt.\nChọn “Duyệt & chấm” để xem từng bài.');return
  }
  if(target){e.preventDefault();e.stopImmediatePropagation();window.parent.postMessage(target,'*');return}
  if(l==='Xuất báo cáo'){
   const rows=Array.from(document.querySelectorAll('table tr')).map(tr=>Array.from(tr.cells,c=>'"'+c.innerText.replaceAll('"','""')+'"').join(','))
   const a=document.createElement('a');a.download='Bao-cao-CSE122.csv';a.href=URL.createObjectURL(new Blob(['\uFEFFLớp,Sinh viên,Nhật ký chờ duyệt,Bài nộp chờ chấm\r\nCSE122,32,6,2\r\n\r\n'+rows.join('\r\n')],{type:'text/csv;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  }else if(['Lưu nháp','Phát hành','Gửi duyệt','Trả điểm','Yêu cầu bổ sung'].includes(l)){
   try{
    sessionStorage.setItem(key,JSON.stringify(fields.map(el=>({v:el.value,c:el.checked}))))
    info(l,'Đã ghi nhận trong phiên demo trên máy này. Dữ liệu không được gửi đến lớp thật.')
   }catch{info(l,'Đây là thao tác mô phỏng. Trình duyệt hiện không cho phép lưu phiên.')}
  }else if(['Trả lời','Nhắn'].includes(l))info(l,'Đây là bản demo. Tính năng nhắn tin chưa kết nối với tài khoản thật.')
 },true)
})()
