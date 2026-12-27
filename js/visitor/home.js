const groups=['Lương thực','Lương thực','Công nghiệp','Rau quả','Rau quả','Họ đậu']
const cropNames=courses.map(c=>c[0])
const guestBar=()=>`<header class="guest-nav"><a class="logo" href="#d18"><i class="ti ti-plant"></i>AgriAcademy</a>
<nav><a href="#d18">Trang chủ</a><a href="#d02">Thư viện cây</a><a href="#d03">Mùa vụ</a><a href="#d01">Học phần</a></nav>
<button class="lime" id="enter">${accounts.user?'Không gian của tôi':'Đăng nhập / Đăng ký'}</button></header>`
function plantTile(i){
 const [name,area,title]=courses[i]
 return `<a class="plant-tile" href="#d02c${i}"><img src="${pics[i]}" alt=""><div><small>${groups[i]} · ${area}</small><h3>${name}</h3><p>${title}</p></div></a>`
}
function showGuest(key){
 const el=document.querySelector('#garden')
 const view=key.slice(1)
 const detail=view.match(/^02c([0-5])$/)
 let title='Nông nghiệp thực hành'
 let body=''
 if(view==='18'){
  body=`<section class="hero"><div class="hero-copy">
   <small class="eyebrow"><i class="ti ti-school"></i> HỌC PHẦN NÔNG NGHIỆP</small>
   <h1>Học từ hạt giống<br><em>đến mùa gặt.</em></h1>
   <p>Quan sát cây trồng, lên lịch chăm sóc và ghi lại từng thay đổi ngay tại ruộng vườn.</p>
   <div class="actions"><a class="lime" href="#d02">Khám phá cây trồng</a><a class="outline" href="#d05">Vào bài học</a></div>
   <div class="figures"><span><b>06</b> Cây trồng</span><span><b>24</b> Phần học</span><span><b>18</b> Câu hỏi</span></div>
   </div><div class="specimen"><div class="rice"></div>
   <div class="observation"><b>Lúa nước <em>Oryza sativa</em></b><p class="plant-text" aria-live="polite"></p></div></div>
  </section><div class="heading"><h2>Thư viện cây trồng</h2><a href="#d02">Xem cả 6 cây</a></div><div class="tiles">${[0,2,3].map(plantTile).join('')}</div>`
 }else if(detail){
  const i=Number(detail[1]),[name,area,topic,description,...parts]=courses[i]
  title=name
  body=`<div class="heading"><a href="#d02">Thư viện cây trồng</a></div><section class="feature"><img src="${pics[i]}" alt="${name}"><div><small>${groups[i]} · ${area}</small><h1>${name}</h1><h2>${topic}</h2><p>${description}</p><div class="actions"><a class="lime" href="#d05-${i}">Học kỹ thuật trồng</a><a class="outline" href="#d17-${i}">Làm bài tập</a></div></div></section>
  <div class="heading"><h2>Quan sát thực tế</h2></div><div class="tiles">${['Khảo sát khu trồng','Chăm sóc','Theo dõi'].map((v,j)=>`<div class="plant-tile"><img src="assets/journal/${i}-${j}.jpg" alt="${v}"><div><h3>${v}</h3></div></div>`).join('')}</div>`
 }else if(view.startsWith('02')){
  title='Thư viện cây trồng'
  body=`<h1>${title}</h1><div class="filters"><input type="search" placeholder="Tìm cây trồng…" aria-label="Tên cây"><select aria-label="Nhóm cây"><option value="">Tất cả nhóm cây</option>${[...new Set(groups)].map(x=>'<option>'+x+'</option>').join('')}</select>
  <select aria-label="Vùng canh tác"><option value="">Tất cả vùng</option>${[...new Set(courses.map(c=>c[1]))].map(x=>'<option>'+x+'</option>').join('')}</select></div><div class="tiles" aria-live="polite"></div>`
 }else if(view==='03'){
  title='Hướng dẫn mùa vụ'
  body=`<h1>${title}</h1><p>Chọn cây để xem các việc cần theo dõi. Điều chỉnh ngày thực hiện theo giống, thời tiết và lịch thời vụ tại địa phương.</p><div class="filters"><select aria-label="Chọn cây">${cropNames.map((c,i)=>'<option value="'+i+'">'+c+'</option>').join('')}</select></div><div id="season-guide"></div><a class="lime" href="#d06">Lập lịch cá nhân</a>`
 }else{
  title='Học phần Nông nghiệp'
  body=`<h1>${title}</h1><p>Học cách nhận biết giai đoạn sinh trưởng, giải thích dấu hiệu trên cây và lựa chọn cách chăm sóc. Bắt đầu bằng một cây bạn có thể quan sát tại nơi ở.</p>
  <div class="tiles">${[['d02','Quan sát','Xem hồ sơ, ảnh thực địa và kỹ thuật trồng.'],['d06','Thực hành','Xếp lịch, theo dõi cây và ghi nhật ký bằng ảnh.'],['d19','Ôn tập','Lật thẻ ghi nhớ, sau đó tự kiểm tra qua các tình huống.']].map(([k,v,t],i)=>`<a class="plant-tile" href="#${k}"><img src="${pics[['land','water','bench'][i]]}" alt=""><div><h3>${v}</h3><p>${t}</p></div></a>`).join('')}</div>`
 }
 document.title=title+' · AgriAcademy'
 el.innerHTML=guestBar()+'<div class="wrap">'+body+'</div>'
 el.querySelector('#enter').onclick=()=>accounts.user?go(landing()):accounts.open(()=>go(landing()))
 if(view==='18')mountRice()
 if(!detail&&view.startsWith('02')){
  const [query,group,region]=el.querySelectorAll('input,select')
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim()
  function filter(){
   el.querySelector('.tiles').innerHTML=courses.map(([v,a],i)=>norm(v).includes(norm(query.value))&&(!group.value||groups[i]===group.value)&&(!region.value||a===region.value)?plantTile(i):'').join('')||'<p>Không tìm thấy cây phù hợp. Hãy đổi từ khóa hoặc bộ lọc.</p>'
  }
  for(const control of [query,group,region])control.oninput=filter
  filter()
 }
 if(view==='03'){
  const pick=el.querySelector('select')
  pick.onchange=()=>{el.querySelector('#season-guide').innerHTML=courses[pick.value].slice(4,8).map(([label,text])=>`<details><summary>${label}</summary><p>${text}</p></details>`).join('')}
  pick.onchange()
 }
}
