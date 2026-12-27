const farmApp=(()=>{
 const Q=(s,el=document)=>el.querySelector(s)
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
 const crops=courses.map(c=>c[0])
 const regions=[...new Set([...courses.map(c=>c[1]),'Miền núi phía Bắc','Bắc Trung Bộ','Duyên hải Nam Trung Bộ','Đông Nam Bộ','Đồng bằng sông Cửu Long'])]
 const phases=['Gieo trồng','Chăm sóc','Bón phân','Theo dõi','Thu hoạch']
 const care=['Kiểm tra mực nước','Vun gốc ngô','Tỉa cành sau thu hoạch','Buộc thân vào giàn','Kiểm tra lá ngoài','Kiểm tra độ ẩm đất']
 const inspect=['Quan sát lá lúa','Quan sát râu ngô','Theo dõi mầm hoa','Theo dõi vết nứt trên quả','Quan sát độ cuốn bắp','Quan sát nốt sần']
 const pad=n=>String(n).padStart(2,'0')
 const iso=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')
 const date=s=>new Date(s+'T12:00:00')
 const shift=(s,n)=>{let d=date(s);d.setDate(d.getDate()+n);return iso(d)}
 const fmt=s=>s.split('-').reverse().join('/')
 const id=()=>crypto.randomUUID()
 const range=s=>fmt(s.start)+' – '+fmt(s.end)
 const valid=(s,v)=>v>=s.start&&v<=s.end
 const options=(a,v)=>a.map(x=>'<option '+(x===v?'selected':'')+'>'+esc(x)+'</option>').join('')
 const field=(label,k,body)=>'<label>'+label+'<select name="'+k+'">'+body+'</select></label>'
 const area=(c,r)=>field('Cây trồng','crop',options(crops,c))+field('Khu vực canh tác','region',options(regions,r))
 const phase=k=>field('Giai đoạn','phase',options(phases,k))
 const badge=e=>'<span class="tag p'+phases.indexOf(e.phase)+'">'+esc(e.phase)+'</span>'
 const when=(key,label,v)=>'<label>'+label+'<input required type="date" name="'+key+'" min="1900-01-01" max="2200-12-31" value="'+v+'"></label>'
 const uid=()=>accounts.user?.email
 let dbPromise
 function database(){
  if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
   const op=indexedDB.open('agri-farm-v1',1)
   op.onupgradeneeded=()=>op.result.createObjectStore('farms')
   op.onerror=()=>reject(op.error)
   op.onsuccess=()=>resolve(op.result)
  })
  return dbPromise
 }
 async function store(owner,data){
  const db=await database()
  return new Promise((resolve,reject)=>{
   const tx=db.transaction('farms',data?'readwrite':'readonly'),tbl=tx.objectStore('farms')
   const req=data?tbl.put(data,owner):tbl.get(owner)
   tx.oncomplete=()=>resolve(req.result)
   tx.onabort=()=>reject(tx.error)
  })
 }
 const credits={"assets/journal/0-0.jpg":{"label": "Ruộng bậc thang ở La Pán Tẩn", "source": "https://commons.wikimedia.org/wiki/File:Lapantan.jpg"},
"assets/journal/0-1.jpg":{"label": "Mạ non trên mặt ruộng ngập nước", "source": "https://commons.wikimedia.org/wiki/File:Rice_Paddy_Closeup.jpg"},
"assets/journal/0-2.jpg":{"label": "Lá lúa trong ánh nắng", "source": "https://commons.wikimedia.org/wiki/File:Leafs_of_rice_plant.jpg"},
"assets/journal/1-0.jpg":{"label": "Toàn cảnh ruộng ngô", "source": "https://commons.wikimedia.org/wiki/File:Green_corn_rows_and_waves_of_the_agricultural_fields_(52340666758).jpg"},
"assets/journal/1-1.jpg":{"label": "Rễ chống quanh gốc ngô", "source": "https://commons.wikimedia.org/wiki/File:Prop_roots_of_Maize_plant.jpg"},
"assets/journal/1-2.jpg":{"label": "Râu ngô mới nhú", "source": "https://commons.wikimedia.org/wiki/File:Corn_blooming.jpg"},
"assets/journal/2-0.jpg":{"label": "Vườn cà phê gần Đà Lạt", "source": "https://commons.wikimedia.org/wiki/File:Vietnam_-_coffee_plantation.jpg"},
"assets/journal/2-1.jpg":{"label": "Tỉa cành cà phê vối", "source": "https://commons.wikimedia.org/wiki/File:To_cut_branch_of_coffee_tree.jpg"},
"assets/journal/2-2.jpg":{"label": "Nụ hoa cà phê vối", "source": "https://commons.wikimedia.org/wiki/File:Flower_Buds_Coffee_Robusta_Coorg_Feb24_D72_25939.jpg"},
"assets/journal/3-0.jpg":{"label": "Luống cà chua phủ màng", "source": "https://commons.wikimedia.org/wiki/File:Tomatoes_in_the_field_(4648307711).jpg"},
"assets/journal/3-1.jpg":{"label": "Dây đỡ giữa các cọc cà chua", "source": "https://commons.wikimedia.org/wiki/File:Tomato_Support_(5843173257).jpg"},
"assets/journal/3-2.jpg":{"label": "Quả cà chua nứt quanh cuống", "source": "https://commons.wikimedia.org/wiki/File:Cracked_tomato_2017_D.jpg"},
"assets/journal/4-0.jpg":{"label": "Các hàng bắp cải", "source": "https://commons.wikimedia.org/wiki/File:Cabbage_field.jpg"},
"assets/journal/4-1.jpg":{"label": "Lá ngoài của cây bắp cải", "source": "https://commons.wikimedia.org/wiki/File:Chou_pomm%C3%A9_01.jpg"},
"assets/journal/4-2.jpg":{"label": "Lá bắp cải cuốn thành bắp", "source": "https://commons.wikimedia.org/wiki/File:Brassica_oleracea_2011_G1.jpg"},
"assets/journal/5-0.jpg":{"label": "Ruộng đậu tương theo hàng", "source": "https://commons.wikimedia.org/wiki/File:Soybean_Field_Rows_(9620651911).jpg"},
"assets/journal/5-1.jpg":{"label": "Đất dưới tán đậu tương", "source": "https://commons.wikimedia.org/wiki/File:Soybean_Plants_in_the_Field_(9624015808).jpg"},
"assets/journal/5-2.jpg":{"label": "Nốt sần trên rễ đậu tương", "source": "https://commons.wikimedia.org/wiki/File:Soybean-root-nodules.jpg"}}
 // Replace only the original demo paths. Local uploads use data URLs.
 function refreshSamples(rows){
  for(const row of rows){
   row.photos=row.photos.map(src=>{
    const i=src===pics.leaf?0:crops.findIndex((_,j)=>pics[j]===src)
    if(i<0)return src
    const slot=['Khảo sát khu trồng',care[i],inspect[i]].indexOf(row.title)
    return slot<0?src:'assets/journal/'+i+'-'+slot+'.jpg'
   })
  }
 }
 function viewPhoto(x,src){
  const meta=credits[src]
  return '<img class="full" src="'+src+'" alt="'+esc(meta?.label||x.title)+'">'+(meta?'<p>'+esc(meta.label)+'</p><a target="_blank" rel="noopener noreferrer" href="'+esc(meta.source)+'">Nguồn ảnh · Wikimedia Commons</a>':'')
 }
 function initial(today){
  const seasons=crops.map((crop,i)=>({id:id(),crop,region:courses[i][1],name:'Vụ mẫu '+today.slice(0,4),start:shift(today,-30),end:shift(today,90)}))
  const tasks=[],notes=[]
  seasons.forEach((s,i)=>{
   for(const [day,p,title] of [[-30,0,i===2?'Bắt đầu vụ':'Gieo trồng'],[-6,1,care[i]],[0,3,inspect[i]],[4,2,'Bón phân'],[10,1,care[i]],[90,4,'Thu hoạch']])
     tasks.push({id:id(),season:s.id,date:shift(today,day),phase:phases[p],title})
   for(const [day,p,title,note,img] of [[-11,3,'Khảo sát khu trồng','Chụp toàn cảnh để đối chiếu ở lần sau.',i],[-6,1,care[i],'Kiểm tra lại sau lần tưới tiếp theo.',i],[0,3,inspect[i],'Ghi nhận tại hai vị trí trong cùng khu trồng.',i===0?'leaf':i]])
    notes.push({id:id(),season:s.id,date:shift(today,day),phase:phases[p],title,note,photos:[pics[img]]})
  })
  refreshSamples(notes)
  return {seasons,tasks,notes,active:seasons[0].id}
 }
 async function photo(file){
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>12*1024*1024)throw Error('Chọn ảnh JPG, PNG hoặc WebP tối đa 12 MB mỗi ảnh.')
  const bitmap=await createImageBitmap(file)
  const canvas=document.createElement('canvas'),ratio=Math.min(1,1600/Math.max(bitmap.width,bitmap.height))
  canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio))
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close()
  return canvas.toDataURL('image/jpeg',.83)
 }
 async function open(journal,key){
  const box=Q('#course'),owner=uid(),today=iso(new Date())
  const title=journal?'Nhật ký canh tác':'Lịch mùa vụ'
  document.title=title+' · AgriAcademy'
  box.innerHTML='<div class="farm">Đang tải '+title.toLowerCase()+'…</div>'
  const alive=()=>uid()===owner&&box.firstElementChild===loading
  const loading=box.firstElementChild
  let data
  try{data=await store(owner);if(!data){data=initial(today);await store(owner,data)}}
  catch{if(alive())loading.textContent='Không mở được dữ liệu. Hãy cho phép lưu dữ liệu trang web rồi tải lại.';return}
  if(!alive())return
  refreshSamples(data.notes)
  const season=()=>data.seasons.find(x=>x.id===data.active)
  let month=data.month||today.slice(0,7), filter='',term='',busy=false
  box.innerHTML=studyNav(journal?'07':'06',crops.indexOf(season().crop))+'<div class="farm"><div class="surface"></div><dialog aria-labelledby="farm-heading"></dialog><div class="notice" role="status"></div></div>'
  const root=Q('.farm',box),surface=Q('.surface',root),modal=Q('dialog',root)
  let timer
  function tell(t){const n=Q('.notice',root);n.textContent=t;clearTimeout(timer);timer=setTimeout(()=>n.textContent='',4200)}
  async function commit(next,msg=''){
   if(busy)return
   busy=true
   try{
    await store(owner,next)
    data=next;month=data.month||month
    if(!root.isConnected)return
    if(modal.open)modal.close()
    render()
    if(msg)tell(msg)
   }catch{
    if(modal.open&&Q('.error',modal))Q('.error',modal).textContent='Chưa lưu được. Kiểm tra dung lượng trình duyệt rồi thử lại.'
    else tell('Chưa lưu được thay đổi. Kiểm tra bộ nhớ trình duyệt.')
   }finally{busy=false}
  }
  function switchSeason(s){
   filter='';term=''
   const m=valid(s,today)?today:s.start
   commit({...data,active:s.id,month:m.slice(0,7)})
  }
  const seasonOptions=(list,selected)=>list.map(s=>'<option value="'+s.id+'" '+(selected===s.id?'selected':'')+'>'+esc(s.name)+'</option>').join('')
  function render(){
   const s=season(),idx=crops.indexOf(s.crop)
   try{
    const records=kind=>data[kind].filter(x=>x.season===s.id).sort((a,b)=>a.date.localeCompare(b.date))
    const tasks=records('tasks'),last=records('notes').at(-1)
    const feed=tasks.filter(t=>t.phase==='Bón phân')
    const task=feed.find(t=>t.date>=today)||feed.at(-1)||tasks.find(t=>t.date>=today)||tasks.at(-1)
    const brief=x=>x&&{date:x.date,title:x.title}
    localStorage.setItem('agri.overview.'+owner,JSON.stringify({s,task:brief(task),last:brief(last)}))
   }catch{}
   Q('nav',box).outerHTML=studyNav(journal?'07':'06',idx)
   surface.innerHTML=`
    <div class="farm-top"><div><h1>${title}</h1><p>${journal?'Lưu hoạt động, ghi chú và ảnh theo từng vụ.':'Kéo thẻ sang ngày khác hoặc chọn thẻ để chỉnh sửa.'}</p></div>
    <div class="buttons"><a href="#d${journal?'06':'07'}">${journal?'Xem lịch mùa vụ':'Nhật ký canh tác'}</a><button id="add">${journal?'Thêm ghi chép':'Thêm mốc'}</button></div></div>
    <div class="farm-pick"><img src="${pics[idx]}" alt=""><div class="filters">${area(s.crop,s.region)}
    ${field('Vụ trồng','season',seasonOptions(data.seasons.filter(v=>v.crop===s.crop&&v.region===s.region),s.id))}</div>
    <div class="buttons"><button class="light" id="change">Sửa vụ</button><button class="light" id="create">Tạo lịch mới</button></div></div>
    <div class="range">${range(s)} · ${s.name.startsWith('Vụ mẫu')?'Mốc minh họa, có thể điều chỉnh theo thực tế.':'Lịch cá nhân'}</div>
    <div class="content"></div><small>Dữ liệu và ảnh được lưu trên trình duyệt này theo tài khoản.</small>`
   Q('#add',root).onclick=()=>editor(journal?'notes':'tasks')
   Q('#create',root).onclick=()=>seasonEditor()
   Q('#change',root).onclick=()=>seasonEditor(s)
   const select=k=>Q('.filters [name='+k+']',root)
   select('season').onchange=e=>switchSeason(data.seasons.find(v=>v.id===e.target.value))
   select('crop').onchange=e=>{
    const crop=e.target.value,found=data.seasons.find(v=>v.crop===crop)
    if(found)switchSeason(found)
    else{e.target.value=s.crop;seasonEditor(null,courses[crops.indexOf(crop)][1],crop)}
   }
   select('region').onchange=e=>{
    const r=e.target.value,found=data.seasons.find(v=>v.crop===s.crop&&v.region===r)
    if(found)switchSeason(found)
    else{e.target.value=s.region;seasonEditor(null,r)}
   }
   const content=Q('.content',root)
   if(journal)diary(content,s);else calendar(content,s)
  }
  function dialog(title,html,save,action){
   modal.innerHTML=`<form><div class="farm-top"><h2 id="farm-heading">${esc(title)}</h2><button type="button" class="close light" aria-label="Đóng">×</button></div>
    ${html}<p role="alert" class="error"></p><div class="buttons end"><button class="light cancel" type="button">Hủy</button>${save?'<button class="save">'+save+'</button>':''}</div></form>`
   const f=Q('form',modal)
   Q('.close',f).onclick=Q('.cancel',f).onclick=()=>modal.close()
   f.onsubmit=e=>{e.preventDefault();if(action&&!busy)action(Object.fromEntries(new FormData(f)),f)}
   modal.showModal()
   return f
  }
  modal.onclose=()=>{if(!modal.open)modal.replaceChildren()}
  function seasonEditor(old,r,c){
   const s=old||season()
   dialog(old?'Sửa vụ trồng':'Tạo lịch mới',`<div class="grid2">${area(c||s.crop,r||s.region)}
    <label class="wide">Tên vụ<input name="name" required maxlength="52" value="${esc(old||r?s.name:'')}" placeholder="Ví dụ: Vụ xuân 2027"></label>
    ${when('start','Ngày bắt đầu',s.start)}${when('end','Ngày kết thúc',s.end)}</div>
    <p>${r?'Khu vực này chưa có lịch. Khi tạo vụ, các mốc của lịch đang xem sẽ được sao chép. Nhật ký được giữ riêng.':old?'Thay đổi cây hoặc khu vực sẽ áp dụng cho mọi mốc và ghi chép của vụ này.':'Lịch mới bắt đầu trống. Chọn ngày trên lịch để thêm mốc.'}</p>`,old?'Lưu thay đổi':'Tạo lịch',(v,f)=>{
     const error=Q('.error',f)
     v.name=v.name.trim()
     if(!v.name||v.end<v.start){error.textContent='Kiểm tra tên vụ và thứ tự ngày bắt đầu, kết thúc.';return}
     if(data.seasons.some(x=>x.id!==old?.id&&x.name===v.name&&x.crop===v.crop&&x.region===v.region)){error.textContent='Tên vụ đã có ở khu vực này.';return}
     if(old&&[...data.tasks,...data.notes].some(x=>x.season===old.id&&!valid(v,x.date))){error.textContent='Khoảng ngày cần bao gồm các mốc và ghi chép hiện có.';return}
     const updated={...v,id:old?.id||id()}
     const seasons=old?data.seasons.map(x=>x.id===old.id?updated:x):[...data.seasons,updated]
     filter=term=''
     const tasks=r?[...data.tasks,...data.tasks.filter(t=>t.season===s.id&&valid(v,t.date)).map(t=>({...t,id:id(),season:updated.id}))]:data.tasks
     commit({...data,tasks,seasons,active:updated.id,month:(valid(v,today)?today:v.start).slice(0,7)},'Đã lưu lịch '+v.name)
    })
  }
  function remove(kind,x){
   dialog(kind==='notes'?'Xóa ghi chép?':'Xóa mốc?',`<p>${esc(x.title)} · ${fmt(x.date)} · ${esc(season().name)}</p>`,'Xác nhận xóa',()=>commit({...data,[kind]:data[kind].filter(v=>v.id!==x.id)},'Đã xóa '+x.title))
  }

  function editor(kind,x,day){
   const isNote=kind==='notes',s=season()
   const photos=[...(x?.photos||[])]
   const heading=isNote?(x?'Sửa ghi chép':'Thêm ghi chép'):(x?'Điều chỉnh ngày '+x.title.toLowerCase():'Thêm mốc')
   const current=day||x?.date||(valid(s,today)&&(isNote||today.startsWith(month))?today:!isNote&&valid(s,month+'-01')?month+'-01':s.start)
   const f=dialog(heading,`<div class="grid2">${area(s.crop,s.region)}${field('Vụ trồng','season','')}
    ${phase(x?.phase||(isNote?'Theo dõi':'Chăm sóc'))}
    ${when('date',isNote?'Ngày ghi chép':'Ngày thực hiện',current)}
    <label>Hoạt động<input required maxlength="100" name="title" placeholder="Ví dụ: Kiểm tra độ ẩm" value="${esc(x?.title)}"></label>
    <small class="hint wide"></small>
    <label class="wide">Ghi chú<textarea rows="3" name="note" maxlength="3000" placeholder="Mô tả công việc và quan sát…">${esc(x?.note)}</textarea></label></div>
    ${isNote?'<label>Ảnh quan sát<input type="file" accept="image/jpeg,image/png,image/webp" multiple></label><small>Thêm tối đa 6 ảnh JPG, PNG hoặc WebP, mỗi ảnh tối đa 12 MB.</small><div class="gallery"></div>':''}
    ${x?'<button type="button" class="danger">Xóa '+(isNote?'ghi chép':'mốc')+'</button>':''}`,isNote?'Lưu ghi chép':'Lưu lịch',(v,form)=>{
     const msg=Q('.error',form)
     if(Q('.save',form).disabled)return
     v.title=v.title.trim()
     if(!v.title){msg.textContent='Nhập tên hoạt động.';return}
     let target=data.seasons.find(t=>t.id===v.season),seasons=data.seasons
     if(!target){
      target={...s,id:id(),crop:v.crop,region:v.region}
      seasons=[...seasons,target]
     }
     if(!valid(target,v.date)){msg.textContent='Chọn ngày trong vụ '+range(target);return}
     const item={id:x?.id||id(),season:target.id,date:v.date,title:v.title,phase:v.phase,note:v.note.trim()}
     if(isNote)item.photos=photos
     const rows=x?data[kind].map(row=>row.id===x.id?item:row):[...data[kind],item]
     filter=term=''
     commit({...data,seasons,active:target.id,[kind]:rows,month:v.date.slice(0,7)},'Đã lưu '+item.title+' · '+fmt(item.date))
    })
   const {crop,region,season:pick,date:dt}=f.elements
   const titleInput=f.elements.namedItem('title')
   f.elements.phase.onchange=()=>{
    if(!titleInput.value.trim()||phases.includes(titleInput.value))titleInput.value=f.elements.phase.value
   }
   function bounds(){
    const t=data.seasons.find(t=>t.id===pick.value)
    dt.min=(t||s).start;dt.max=(t||s).end
    Q('.hint',f).textContent=(t?'Thời gian của vụ: ':'Chưa có lịch tại đây. Khi lưu sẽ tạo vụ cùng khoảng ngày: ')+range(t||s)
   }
   function update(){
    const matches=data.seasons.filter(v=>v.crop===crop.value&&v.region===region.value)
    pick.innerHTML=matches.length?seasonOptions(matches,s.id):'<option value="">Tạo vụ khi lưu</option>'
    bounds()
   }
   crop.onchange=()=>{region.value=data.seasons.find(v=>v.crop===crop.value)?.region||courses[crops.indexOf(crop.value)][1];update()}
   region.onchange=update;pick.onchange=bounds;update()
   if(x)Q('.danger',f).onclick=()=>{modal.close();remove(kind,x)}
   if(!isNote)return
   const upload=Q('input[type=file]',f),gallery=Q('.gallery',f)
   function thumbs(){
    gallery.innerHTML=photos.map((src,j)=>`<div><img src="${src}" alt="${esc(credits[src]?.label||x?.title||'Ảnh quan sát')}"><button type="button" aria-label="Bỏ ảnh ${j+1}">×</button></div>`).join('')
    gallery.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{photos.splice(j,1);thumbs()})
   }
   thumbs()
   upload.onchange=async()=>{
    const files=Array.from(upload.files),msg=Q('.error',f),save=Q('.save',f)
    upload.value=''
    if(photos.length+files.length>6){msg.textContent='Mỗi ghi chép được lưu tối đa 6 ảnh.';return}
    save.disabled=upload.disabled=true
    msg.textContent='Đang xử lý ảnh…'
    try{
     const converted=[]
     for(const file of files)converted.push(await photo(file))
     photos.push(...converted);thumbs();msg.textContent=''
    }catch(err){msg.textContent=err.name==='Error'?err.message:'Không đọc được ảnh. Hãy chọn tệp khác.'}
    finally{save.disabled=upload.disabled=false}
   }
  }
  function diary(el,s){
   el.innerHTML=`<div class="farm-top"><label>Tìm hoạt động<input type="search" placeholder="Tên hoặc ghi chú" value="${esc(term)}"></label>
   <label>Lọc theo ngày<input type="date" value="${filter}"></label><button class="light">Xem cả vụ</button><a href="#d06">Xem lịch mùa vụ</a></div><div class="entries"></div>`
   const entries=Q('.entries',el)
   function rows(){
    const xs=data.notes.filter(x=>x.season===s.id&&(!filter||x.date===filter)&&(x.title+' '+x.note).toLowerCase().includes(term.trim().toLowerCase())).sort((a,b)=>b.date.localeCompare(a.date))
    entries.innerHTML=xs.map((x,i)=>`<section class="entry"><div><time>${fmt(x.date)}</time> ${badge(x)}<h2>${esc(x.title)}</h2><p>${esc(x.note)}</p>
     <div class="gallery">${x.photos.map((src,j)=>`<button data-photo="${j}" aria-label="Xem ảnh ${j+1} · ${esc(credits[src]?.label||x?.title||'Ảnh quan sát')}"><img alt="${esc(credits[src]?.label||x?.title||'Ảnh quan sát')}" src="${src}"></button>`).join('')}</div></div>
     <div class="buttons"><button class="light edit">Sửa</button><button class="danger">Xóa</button></div></section>`).join('')||'<p class="empty">Không có ghi chép phù hợp. Chọn “Thêm ghi chép” để bắt đầu.</p>'
    entries.querySelectorAll('.entry').forEach((row,i)=>{
     const x=xs[i]
     Q('.edit',row).onclick=()=>editor('notes',x)
     Q('.danger',row).onclick=()=>remove('notes',x)
     row.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>dialog(x.title,viewPhoto(x,x.photos[b.dataset.photo])))
    })
   }
   Q('input[type=search]',el).oninput=e=>{term=e.target.value;rows()}
   Q('input[type=date]',el).onchange=e=>{filter=e.target.value;rows()}
   Q('button',el).onclick=()=>{filter=term='';diary(el,s)}
   rows()
  }
  function calendar(el,s){
   const first=month+'-01',offset=(date(first).getDay()+6)%7
   const tasks=data.tasks.filter(t=>t.season===s.id).sort((a,b)=>a.date.localeCompare(b.date))
   const monthly=tasks.filter(t=>t.date.startsWith(month))
   const tag=t=>`<button type="button" class="event p${phases.indexOf(t.phase)}" data-id="${t.id}" title="${esc(t.phase+' · '+t.title)}">${esc(t.title)}</button>`
   const start=shift(first,-offset)
   const count=Math.ceil((offset+new Date(+month.slice(0,4),+month.slice(5),0).getDate())/7)*7
   let monthOptions=''
   for(let m=s.start.slice(0,7);m<=s.end.slice(0,7);m=shift(m+'-01',32).slice(0,7)){
    monthOptions+='<option value="'+m+'" '+(m===month?'selected':'')+'>Tháng '+Number(m.slice(-2))+', '+m.slice(0,4)+'</option>'
   }
   const fert=tasks.find(t=>t.phase==='Bón phân')
   el.innerHTML=`<div class="cal-wrap"><section class="calendar">
    <div class="cal-tools"><button class="light prev" aria-label="Tháng trước">‹</button><select aria-label="Tháng hiển thị">${monthOptions}</select><button class="light next" aria-label="Tháng sau">›</button>
    <button class="light today">${valid(s,today)?'Hôm nay':'Đầu vụ'}</button></div>
    <div class="legend">${phases.map(phase=>badge({phase})).join('')}</div>
    <div class="days">${['T2','T3','T4','T5','T6','T7','CN'].map(v=>'<b>'+v+'</b>').join('')}
    ${Array.from({length:count},(_,j)=>{
     const d=shift(start,j)
     return `<div class="day ${d.startsWith(month)?'':'muted'} ${d===today?'now':''}" data-date="${d}"><button aria-label="Thêm mốc ${fmt(d)}" ${valid(s,d)?'':'disabled'}>${+d.slice(-2)}</button>${tasks.filter(x=>x.date===d).map(tag).join('')}</div>`
    }).join('')}</div></section>
    <section class="agenda"><h2>Mốc trong tháng</h2>
    ${monthly.map(t=>`<button class="item" data-edit="${t.id}"><time>${fmt(t.date).slice(0,5)}</time><div>${badge(t)}<b>${esc(t.title)}</b>${t.note?'<small>'+esc(t.note)+'</small>':''}</div></button>`).join('')||'<p>Chọn ngày trên lịch để thêm mốc.</p>'}
    <button class="light fertilize">${fert?'Điều chỉnh ngày bón phân':'Thêm mốc bón phân'}</button>
    <a href="#d07new">Ghi nhật ký</a></section></div>`
   function change(m){
    if(!/^\d{4}-\d{2}$/.test(m)||m<s.start.slice(0,7)||m>s.end.slice(0,7)){tell('Chọn tháng trong thời gian của vụ.');calendar(el,s);return}
    month=m;calendar(el,s)
   }
   Q('.prev',el).disabled=month<=s.start.slice(0,7)
   Q('.next',el).disabled=month>=s.end.slice(0,7)
   Q('.prev',el).onclick=()=>change(shift(first,-1).slice(0,7))
   Q('.next',el).onclick=()=>change(shift(first,32).slice(0,7))
   Q('.today',el).onclick=()=>change((valid(s,today)?today:s.start).slice(0,7))
   Q('select',el).onchange=e=>change(e.target.value)
   Q('.fertilize',el).onclick=()=>{
    editor('tasks',monthly.find(t=>t.phase==='Bón phân')||fert)
    if(!fert){Q('[name=phase]',modal).value='Bón phân';Q('[name=title]',modal).value='Bón phân'}
   }
   el.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>editor('tasks',tasks.find(t=>t.id===b.dataset.edit)))
   el.querySelectorAll('.day').forEach(cell=>{
    cell.onclick=e=>{if(!e.target.closest('.event')&&valid(s,cell.dataset.date))editor('tasks',null,cell.dataset.date)}
   })
   el.querySelectorAll('.event').forEach(btn=>{
    const task=tasks.find(t=>t.id===btn.dataset.id)
    let moved=false
    btn.onclick=e=>{e.stopPropagation();if(!moved)editor('tasks',task);moved=false}
    btn.onpointerdown=e=>{
     if(!e.isPrimary||e.button!==0)return
     moved=false
     const x=e.clientX,y=e.clientY
     btn.setPointerCapture(e.pointerId)
     let cell=null
     btn.onpointermove=v=>{
      if(!moved&&Math.hypot(v.clientX-x,v.clientY-y)<6)return
      moved=true
      btn.style.transform='translate('+(v.clientX-x)+'px,'+(v.clientY-y)+'px)'
      btn.classList.add('moving')
      cell?.classList.remove('drop')
      cell=document.elementFromPoint(v.clientX,v.clientY)?.closest('.day')
      cell?.classList.add('drop')
     }
     function stop(v){
      btn.onpointermove=btn.onpointerup=btn.onpointercancel=btn.onlostpointercapture=null
      btn.style.transform='';btn.classList.remove('moving');cell?.classList.remove('drop')
      if(!moved||v.type!=='pointerup'||!cell)return
      const d=cell.dataset.date
      if(!valid(s,d)){tell('Ngày nằm ngoài thời gian của vụ.');return}
      if(d===task.date)return
      commit({...data,month:d.slice(0,7),tasks:data.tasks.map(t=>t.id===task.id?{...t,date:d}:t)},'Đã chuyển '+task.title+' sang '+fmt(d))
     }
     btn.onpointerup=btn.onpointercancel=btn.onlostpointercapture=stop
    }
   })
  }
  render()
  if(key.endsWith('07new'))editor('notes')
  if(key.endsWith('06new'))seasonEditor()
  if(key.endsWith('06edit'))Q('.fertilize',root).click()
 }
 function overview(){
  let record
  try{record=JSON.parse(localStorage.getItem('agri.overview.'+uid()))}catch{}
  const today=iso(new Date()),s=record?.s||initial(today).seasons[0]
  const last=record?record.last:{date:today,title:inspect[0]}
  const task=record?record.task:{date:shift(today,4),title:'Bón phân'}
  const dates=[last?.date,today,task?.date]
  const labels={'Vụ lúa của bạn':'Vụ đang xem','Lúa nước   /   Vụ xuân':s.crop+' / '+s.name,'Việc trong tuần':'Hoạt động','Kiểm tra lá lúa':last?.title||'Chưa có ghi chép','Ghi nhận đợt bón phân':task?.title||'Chưa có mốc','Thứ Tư, 18 tháng 3, 2026':date(today).toLocaleDateString('vi-VN',{dateStyle:'full'})}
  return {labels,dates,img:crops.indexOf(s.crop)}
 }
 return {open,overview}
})()
