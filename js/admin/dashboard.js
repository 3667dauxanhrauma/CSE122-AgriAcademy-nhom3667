const showAdmin=(()=>{
 const el=id=>document.getElementById(id)
 const roles=['Sinh viên','Giảng viên','Quản trị viên']
 const users=['Lê Thị Hoa','Nguyễn Thị Mai','Phạm Minh Khoa','Bùi Tuấn Anh','Vũ Thu Trang','Nguyễn Văn Bình']
 const ids=['SV031','GV006','SV024','SV018','SV011','SV027']
 const data=[['Lúa nước','Sâu cuốn lá nhỏ','Lá non cuộn thành ống, có vệt trắng dọc phiến lá.'],['Ngô','Sâu keo mùa thu','Lá nõn bị thủng, có phân sâu ở đọt.'],['Cà chua','Bệnh mốc sương','Vết nâu lan dần từ mép lá sau mưa.'],['Lúa nước','Rầy nâu','Côn trùng nâu tập trung ở gốc lúa.'],['Cà phê','Bệnh gỉ sắt','Mặt dưới lá xuất hiện bột màu cam.'],['Ngô','Đốm lá','Lá có nhiều vết dài hình thoi.']]
 let mode,statuses=['Chờ duyệt','Đã duyệt','Cần bổ sung']
 let state={roles:[0,1,0,0,0,0],status:data.map(()=>0),errors:3}
 try{let old=JSON.parse(localStorage.getItem('agri-admin-demo-1'));if(old&&old.roles?.length===6&&old.status?.length===6)state=old}catch{}
 const modal=el('edit')
 function open(title,detail,action,fn,extra=false){
  el('editTitle').textContent=title;el('detail').innerHTML=detail;el('accept').textContent=action;el('extra').hidden=!extra
  modal.returnValue=''
  modal.onclose=()=>{if(!['ok','more'].includes(modal.returnValue))return;fn(modal.returnValue);try{localStorage.setItem('agri-admin-demo-1',JSON.stringify(state))}catch{}refresh()}
  modal.showModal()
 }
 function refresh(){
  let limit=mode==='admin'?3:6
  el('pending').textContent=state.status.filter(x=>!x).length
  el('errors').textContent=state.errors
  const add=(id,html,handler)=>{
    const line=el(id).insertRow();line.innerHTML=html;line.querySelector('button').onclick=handler
  }
  el('rows').replaceChildren();el('people').replaceChildren()
  const f=el('filter').selectedIndex-1
  data.forEach(([plant,pest,note],i)=>{
   const status=state.status[i],code='BC-0'+(86-i)
   if((f!==-1&&f!==status)||el('rows').rows.length>=limit)return
   add('rows','<td>'+code+'</td><td>'+users[(i+2)%6]+'</td><td>'+plant+'</td><td>'+(19-i)+'/03 · 08:2'+i+'</td><td><span class="tag s'+Number(status)+'">'+statuses[status]+'</span></td><td><button>Đối chiếu</button></td>',()=>open(code+' · '+plant,'<strong>'+pest+'</strong><p>'+note+'</p><p>Người báo cáo · '+users[(i+2)%6]+'</p>','Duyệt',v=>state.status[i]=v==='ok'?1:2,true))
  })
  users.forEach((name,i)=>{
   if(!(name+' '+ids[i]).toLowerCase().includes(el('search').value.trim().toLowerCase())||el('people').rows.length>=limit)return
   add('people','<td><b>'+name+'</b></td><td>'+ids[i]+'</td><td>'+roles[state.roles[i]]+'</td><td><span class="tag s1">Hoạt động</span></td><td><button>Sửa quyền</button></td>',()=>open('Phân quyền · '+name,'<label>Vai trò trong hệ thống<select id="role">'+roles.map((r,j)=>'<option '+(j===state.roles[i]?'selected':'')+'>'+r+'</option>').join('')+'</select></label>','Lưu thay đổi',()=>state.roles[i]=el('role').selectedIndex))
  })
  for(const id of ['rows','people'])if(!el(id).rows.length)el(id).innerHTML='<tr><td colspan="6">Không có kết quả phù hợp.</td></tr>'
 }
 el('sync').onclick=()=>open('Đồng bộ dữ liệu',state.errors?'Ba nhật ký của lớp CSE122 đang chờ đồng bộ.':'Các nhật ký đã được đồng bộ trong bản demo.',state.errors?'Đồng bộ lại':'Xong',()=>state.errors=0)
 el('filter').onchange=el('search').oninput=refresh
 return key=>{
  mode=key
  el('crumb').textContent=el('heading').textContent=sections[key]
  el('reports').hidden=key==='accounts';el('users').hidden=key==='review'
  document.querySelector('#admin .numbers').hidden=key!=='admin'
  for(const a of document.querySelectorAll('#admin aside a'))a.classList.toggle('selected',a.hash==='#'+key)
  for(const a of document.querySelectorAll('#admin .all'))a.hidden=key!=='admin'
  el('filter').selectedIndex=0;el('search').value='';refresh()
 }
})()
