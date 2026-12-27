function readLocal(key){
 try{return localStorage.getItem(key)}catch{return null}
}
function showDashboard(){
 const who=accounts.user.email
 const read=courses.filter((_,i)=>readLocal('agri.study.v1.'+who+'.'+i)==='yes').length
 const best=courses.map((_,i)=>readLocal('agri.quiz.v1.'+who+'.'+i))
 const farm=farmApp.overview()
 const i=recentCourse()
 const box=document.querySelector('#course')
 document.title='Tổng quan · AgriAcademy'
 box.innerHTML=studyNav('04',i)+`<div class="student-hub"><h1></h1>
 <div class="metrics"><a href="#d05">Bài đã đọc<b>${read} / 6</b></a><a href="#d17">Bộ câu hỏi đã làm<b>${best.filter(x=>x!==null).length} / 6</b></a><a href="#d17">Tổng điểm tốt nhất<b>${best.reduce((n,x)=>n+Number(x),0)} / 18</b></a></div>
 <div class="split"><section class="feature-card"><img src="${pics[i]}" alt=""><div><small>HỌC TIẾP</small><h2>${courses[i][0]}</h2><p>${courses[i][2]}</p><a href="#d05-${i}">Mở bài học</a><a href="#d19">Thẻ ôn tập</a></div></section>
 <section class="feature-card"><img src="${pics[farm.img]}" alt=""><div><small>VỤ ĐANG XEM</small><h2 id="season-name"></h2><p id="schedule"></p><a href="#d06">Lịch mùa vụ</a><a href="#d07">Nhật ký</a></div></section></div>
 <h2>Ôn tập theo cây</h2>${courses.map(([name],j)=>`<a class="result-row" href="#d17-${j}"><img src="${pics[j]}" alt="">${name}<span>${best[j]===null?'Làm bài':best[j]+' / 3 · Ôn lại'}</span></a>`).join('')}</div>`
 box.querySelector('h1').textContent='Chào '+accounts.user.name+'!'
 box.querySelector('#season-name').textContent=farm.labels['Lúa nước   /   Vụ xuân']
 box.querySelector('#schedule').textContent=farm.labels['Ghi nhận đợt bón phân']+(farm.dates[2]?' · '+farm.dates[2].split('-').reverse().join('/'):'')
}
function showCards(){
 const box=document.querySelector('#course')
 document.title='Thẻ ôn tập · AgriAcademy'
 let i=recentCourse(),n=0,flipped=false
 box.innerHTML=studyNav('19',i)+`<div class="student-hub deck"><h1>Thẻ ôn tập</h1><select aria-label="Chọn cây">${cropNames.map((name,j)=>`<option value="${j}">${name}</option>`).join('')}</select><button class="flip"></button><div class="deck-controls"><button>Thẻ trước</button><a>Làm bài tập</a><button>Thẻ sau</button></div></div>`
 const face=box.querySelector('.flip'),picker=box.querySelector('select')
 picker.value=i
 function display(){
  const [q,answers,index,why]=cropQuiz[i][n]
  face.innerHTML=`<img alt="" src="assets/journal/${i}-${n}.jpg"><span><small>${cropNames[i]} · ${n+1} / 3</small><b>${flipped?answers[index]:q}</b>${flipped?why:''}<em>${flipped?'Trở về câu hỏi':'Lật thẻ để xem lời giải'}</em></span>`
  box.querySelector('.deck-controls a').href='#d17-'+i
  box.querySelector('nav').outerHTML=studyNav('19',i)
 }
 picker.onchange=()=>{i=Number(picker.value);n=0;flipped=false;display()}
 face.onclick=()=>{flipped=!flipped;display()}
 box.querySelectorAll('.deck-controls button').forEach((b,j)=>b.onclick=()=>{n=(n+(j?1:2))%3;flipped=false;display()})
 display()
}
function showDiagnosis(){
 const box=document.querySelector('#course')
 let i=recentCourse()
 document.title='Tra cứu dấu hiệu · AgriAcademy'
 box.innerHTML=studyNav('08',i)+`<div class="student-hub deck"><h1>Tra cứu dấu hiệu trên cây</h1><p>Đối chiếu dấu hiệu với tình huống trong bài học. Đây là gợi ý quan sát ban đầu.</p>
 <form id="diagnosis"><label>Cây trồng<select>${cropNames.map((name,j)=>`<option value="${j}">${name}</option>`).join('')}</select></label><label>Mô tả triệu chứng<textarea required rows="3" maxlength="600"></textarea></label><button>Tra cứu</button></form><div id="finding" aria-live="polite"></div></div>`
 const form=box.querySelector('form'),picker=form.querySelector('select'),input=form.querySelector('textarea'),result=box.querySelector('#finding')
 picker.value=i
 picker.onchange=()=>{
  i=Number(picker.value);result.replaceChildren();input.value='';input.placeholder='Ví dụ: '+cases[i][0][0]
  box.querySelector('nav').outerHTML=studyNav('08',i)
 }
 picker.onchange()
 const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
 form.onsubmit=e=>{
  e.preventDefault()
  const query=norm(input.value.trim())
  const record=loadState().pests.find(p=>p.status==='approved' &&
   norm(p.crop).startsWith(norm(cropNames[i])) &&
   [p.name,...p.symptoms].some(term=>term.trim()&&query.includes(norm(term.trim()))))
  if(record){
   result.replaceChildren()
   for(const [tag,text] of [['h2',record.name],['p',record.signs],['p',record.remedy]]){
    const el=document.createElement(tag)
    el.textContent=text
    result.append(el)
   }
   const link=document.createElement('a')
   link.href='#d07new'
   link.textContent='Ghi nhật ký'
   result.append(link)
   return
  }
  const found=cases[i].find(([symptoms])=>symptoms.some(term=>norm(input.value).includes(norm(term))))
  if(!found){result.textContent='Chưa đủ dấu hiệu trùng khớp. Hãy mô tả vị trí, hình dạng và màu sắc cụ thể hơn.';return}
  const [,title,harm,action]=found
  result.innerHTML=`<h2>${title}</h2><p><b>Ảnh hưởng có thể gặp.</b> ${harm}</p><p>${action}</p><a href="#d05-${i}">Xem bài học</a> · <a href="#d07new">Ghi nhật ký</a>`
 }
}
