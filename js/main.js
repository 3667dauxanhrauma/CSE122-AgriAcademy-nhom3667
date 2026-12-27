const $=s=>document.querySelector(s), outer=$('#garden'), list=$('#teacher-pages'), lecturer=$('#teacher'), frame=$('#teacher iframe'), admin=$('#admin-view')
const lessons=['Tổng quan lớp','Soạn bài giảng','Hồ sơ cây trồng','Soạn bài tập','Chấm và trả bài','Ngân hàng câu hỏi','Thiết lập giao bài','Lớp CSE122','Thư viện sâu bệnh','Tiến độ lớp','Nhật ký hoạt động']
const sections={admin:'Quản trị hệ thống',config:'Cấu hình',review:'Thư viện sâu bệnh',accounts:'Quản lý tài khoản'}
const adminRoutes={admin:'a-dashboard',accounts:'a-users',review:'a-pests',config:'a-config'}
const teacherSearch = document.createElement('input');
teacherSearch.type = 'search';
teacherSearch.placeholder = 'Tìm trang giảng viên…';
teacherSearch.setAttribute('aria-label', 'Tìm trang giảng viên');
teacherSearch.style.maxWidth = '220px';
const teacherHome = document.createElement('button');
teacherHome.type = 'button';
teacherHome.textContent = 'Về tổng quan lớp';
teacherHome.addEventListener('click', () => go('gv09'));
const session = document.getElementById('session');
if (session) {
  const accountBtn = document.getElementById('ag-account');
  if (accountBtn) session.insertBefore(teacherSearch, accountBtn);
  if (accountBtn) session.insertBefore(teacherHome, accountBtn);
}
teacherSearch.hidden = true;
teacherHome.hidden = true;
function filterTeacherPages() {
  const q = teacherSearch && teacherSearch.value ? teacherSearch.value.trim().toLowerCase() : '';
  Array.from(list.options).forEach(o => {
    o.hidden = q !== '' && !o.text.toLowerCase().includes(q);
  });
}
if (teacherSearch) {
  teacherSearch.addEventListener('input', filterTeacherPages);
  window.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      teacherSearch.focus();
    }
  });
}
window.isRegisteredStudent=email=>JSON.parse(localStorage.getItem('agri.students.v1')||'[]').some(u=>u.email===email)
window.activeAdminId=()=>accounts.user?.role===2 ? accounts.user.id : null
function showAdmin(key){
 const url='pages/admin/index.html#/'+adminRoutes[key]
 if(admin.contentWindow.location.href!==new URL(url,location.href).href)admin.src=url
}
window.addEventListener('message',e=>{
 if(room!=='admin'||e.origin!==location.origin||e.source!==admin.contentWindow)return
 if(e.data?.admin==='logout')return $('#ag-account').click()
 const key=Object.keys(adminRoutes).find(k=>adminRoutes[k]===e.data?.admin)
 if(key){
  history.replaceState(null,'','#'+key)
  document.title=sections[key]+' · AgriAcademy'
 }
})
let room,fit=false
const fitBar=document.createElement('div')
fitBar.className='fitBar'
fitBar.innerHTML='<span>Vuốt ngang để xem thêm</span><button>Thu vừa màn hình</button>'
lecturer.before(fitBar)
fitBar.querySelector('button').onclick=()=>{
 fit=!fit
 fitBar.querySelector('span').textContent=fit?'Toàn cảnh lớp học':'Vuốt ngang để xem thêm'
 fitBar.querySelector('button').textContent=fit?'Phóng to':'Thu vừa màn hình'
 scale()
}

function go(key){if(location.hash==='#'+key)draw();else location.hash=key}
function scale(){
 const width=document.documentElement.clientWidth
 if(room==='gv'){
   const s=Math.min(1,Math.max(fit?0:.68,width/1440))
   frame.style.transform='scale('+s+')'
   lecturer.style.height=Math.ceil(1000*s)+'px'
   lecturer.scrollLeft=location.hash==='#gv15'?1440*s:0
 }
}
const landing=()=>['d04','gv09','admin'][accounts.user.role]
const sessionBar=$('#session')
let lastPublic='d18'
$('#ag-account').onclick=()=>{
 quizRuns.clear()
 accounts.logout()
 frame.removeAttribute('src')
 admin.removeAttribute('src')

 history.replaceState(null,'','#d18')
 draw()
}
function draw(){
 const raw=location.hash.slice(1).replace(/^m(?=\d)/,'d')
 const key=/^d(18|01|02(f|c[0-5])?|03|04(score)?|05(b|-[0-5])?|0[678][a-z]*|17([a-z]*|-[0-5])|19)$/.test(raw)||Object.hasOwn(files,raw)||Object.hasOwn(sections,raw)?raw:'d18'
 const guest=/^d(18|01|02|03)/.test(key)
 const teacher=Object.hasOwn(files,key),adminPage=Object.hasOwn(sections,key)
 if(!guest&&!accounts.user){
   history.replaceState(null,'','#'+lastPublic)
   draw()
   accounts.open(user=>go(user.role===0&&!teacher&&!adminPage?key:landing()))
   return
 }
 if(guest)lastPublic=key
 if((teacher&&accounts.user.role!==1)||(adminPage&&accounts.user.role!==2)){go(landing());return}
 room=guest?'home':teacher?'gv':adminPage?'admin':'sv'
 sessionBar.hidden=!accounts.user
 teacherSearch.hidden = !(accounts.user && room==='gv')
 teacherHome.hidden = !(accounts.user && room==='gv')
 if(accounts.user){
  $('#workspace').textContent=accounts.roles[accounts.user.role]
  $('#workspace').href='#'+landing()
 }
 list.hidden=fitBar.hidden=lecturer.hidden=!teacher
 list.replaceChildren()
 admin.hidden=!adminPage
 outer.hidden=!guest
 outer.replaceChildren()
 $('#course').hidden=room!=='sv'
 $('#course').replaceChildren()
 window.scrollTo(0,0)
 if(guest)return showGuest(key)
 if(teacher){
  Object.keys(files).forEach((k,i)=>list.add(new Option(lessons[i],k)))
  list.value=key
  document.title=lessons[Object.keys(files).indexOf(key)]+' · AgriAcademy'
  if(frame.getAttribute('src')!==files[key])frame.src=files[key]
  scale()
  filterTeacherPages()
  return
 }
 if(adminPage){document.title=sections[key]+' · AgriAcademy';showAdmin(key);return}
 const topic=key.includes('-')?Number(key.split('-')[1]):recentCourse()
 switch(key.slice(1,3)){
  case '04':return showDashboard()
  case '05':return showCourse(topic)
  case '06':case '07':return farmApp.open(key.startsWith('d07'),key)
  case '08':return showDiagnosis()
  case '17':return showQuiz(topic)
  case '19':return showCards()
 }
}
list.onchange=()=>go(list.value)
window.addEventListener('resize',scale)
window.addEventListener('message',e=>{
 if(e.source!==frame.contentWindow||e.origin!==location.origin||room!=='gv')return
 if(e.data?.__aa==='route'){
  const name=String(e.data.page).split(/[?#]/)[0].split('/').pop()
  if(Object.hasOwn(teacherRoutes,name))go(teacherRoutes[name])
 }
})
window.onhashchange=draw
draw()
