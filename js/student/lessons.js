function recentCourse(){
 try{
   const value=Number(localStorage.getItem('agri.last.'+accounts.user.email))
   return courses[value]?value:0
 }catch{return 0}
}
function showCourse(i){
 try{localStorage.setItem('agri.last.'+accounts.user.email,i)}catch{}
 const [name,region,headline,intro,...parts]=courses[i]
 const practice=parts.pop()
 const box=document.querySelector('#course')
 const url=j=>'#d05-'+j
 box.innerHTML=`${studyNav('05',i)}
 <div class="study">
 <aside><h2>Kỹ thuật trồng trọt</h2>
 <div class="plants">${courses.map(([v,r],j)=>`<a href="${url(j)}" ${j===i?'aria-current="page"':''}><img alt="" src="${pics[j]}"><span>${v}<small>${r}</small></span></a>`).join('')}</div></aside>
 <div class="reader">
 <section class="cover"><div><strong>BÀI ${i+1} / 6 &nbsp; · &nbsp; ${region}</strong><h1>Kỹ thuật trồng ${name.toLowerCase()}</h1><p>${headline}</p></div><img src="${pics[i]}" alt="${name}"></section>
 <div class="pages">
 <p class="intro">${intro}</p>
 ${parts.map(([heading,...texts],j)=>`<section><h2><b>0${j+1}</b>${heading}</h2>${texts.map(t=>'<p>'+t+'</p>').join('')}</section>`).join('')}
 <section class="practice"><h2>Thực hành quan sát</h2><p>${practice}</p><label for="observation">Ghi chép của bạn về ${name.toLowerCase()}</label><textarea id="observation" maxlength="3000" rows="3" placeholder="Ngày quan sát, điều kiện tại vườn hoặc ruộng, điều bạn nhận thấy…"></textarea><small role="status"></small></section>
 <div class="further"><a href="#d17-${i}">Làm bài tập · 3 câu</a><a href="#d02c${i}">Hồ sơ cây trồng</a><a target="_blank" rel="noopener" href="${cropSources[i]}">Đọc thêm · ${[0,2].includes(i)?'Trung tâm Khuyến nông Quốc gia':'Đại học Minnesota'} (${[0,2].includes(i)?'tiếng Việt':'tiếng Anh'})</a></div>
 <div class="continue"><button aria-pressed="false"></button><a href="${i===5?'#d04':url(i+1)}">${i===5?'Về tổng quan':'Bài tiếp theo · '+courses[i+1][0]}</a></div>
 </div></div></div>`
 const note=box.querySelector('textarea'),info=box.querySelector('[role=status]'),done=box.querySelector('button')
 const key='agri.study.v1.'+accounts.user.email+'.'
 function refresh(){
  box.querySelectorAll('.plants a').forEach((a,j)=>a.classList.toggle('read',localStorage.getItem(key+j)==='yes'))
  const read=localStorage.getItem(key+i)==='yes'
  done.textContent=read?'Đã đọc xong':'Đánh dấu đã đọc'
  done.setAttribute('aria-pressed',String(read))
 }
 info.textContent='Ghi chép tự lưu trên trình duyệt này.'
 try{note.value=localStorage.getItem(key+'note'+i)||'';refresh()}catch{info.textContent='Trình duyệt đang chặn lưu dữ liệu.';done.hidden=true}
 note.oninput=()=>{try{localStorage.setItem(key+'note'+i,note.value);info.textContent='Đã lưu trên trình duyệt này.'}catch{info.textContent='Không thể lưu. Hãy sao chép ghi chép trước khi chuyển bài.'}}
 done.onclick=()=>{try{localStorage.setItem(key+i,done.getAttribute('aria-pressed')==='true'?'no':'yes');refresh()}catch{info.textContent='Không thể lưu trạng thái đọc.'}}
 document.title='Kỹ thuật trồng '+name.toLowerCase()+' · AgriAcademy'
}

function studyNav(active,i){
 const nav=[['04','Tổng quan'],['05','Bài học'],['17','Bài tập'],['19','Thẻ ôn tập'],['06','Lịch mùa vụ'],['07','Nhật ký'],['08','Tra sâu bệnh'],['02','Thư viện cây']]
 return `
 <nav aria-label="Không gian học tập"><a class="mark" href="#d18"><img src="assets/icon16.png" alt="">AgriAcademy</a>
 <div>${nav.map(([k,v])=>`<a href="#d${k}${(k==='05'||k==='17')?'-'+i:''}" ${k===active?'aria-current="page"':''}>${v}</a>`).join('')}</div></nav>
`
}
