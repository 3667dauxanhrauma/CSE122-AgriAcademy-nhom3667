// Only submitted answers count. Never restore a radio selection in a new question.
const quizRuns = new Map()
function showQuiz(i){
 const box=document.querySelector('#course')
 const bank=cropQuiz[i], name=courses[i][0]
 const key=j=>'agri.quiz.v1.'+accounts.user.email+'.'+j
 const run=quizRuns.get(key(i))||[]
 quizRuns.set(key(i),run)
 function best(j){
  try{return localStorage.getItem(key(j))}catch{return null}
 }
 document.title='Bài tập · '+name+' · AgriAcademy'
 box.innerHTML=`${studyNav('17',i)}
 <div class="study quiz">
 <aside><h2>Bài tập theo cây</h2><div class="plants">
 ${courses.map(([crop],j)=>`<a href="#d17-${j}" ${j===i?'aria-current="page"':''}><img src="${pics[j]}" alt=""><span>${crop}<small></small></span></a>`).join('')}
 </div></aside>
 <div class="reader">
 <div class="quiz-head"><div><strong>TRẮC NGHIỆM THỰC HÀNH</strong><h1>${name}</h1><a href="#d05-${i}">Ôn lại bài học</a></div><img src="${pics[i]}" alt="${name}"></div>
 <div class="quiz-body"></div></div></div>`
 const body=box.querySelector('.quiz-body')
 const letters='ABC'
 function updateScores(){
  box.querySelectorAll('.plants a').forEach((link,j)=>{
   const score=best(j)
   link.querySelector('small').textContent=score===null?'3 câu hỏi':'Cao nhất · '+score+'/3'
   link.classList.toggle('read',score!==null)
  })
 }
 function score(){return run.filter((choice,n)=>choice===bank[n][2]).length}
 function question(focus){
  const n=run.length
  if(n===bank.length){summary();return}
  const [prompt,answers,correct,why]=bank[n]
  body.innerHTML=`<div class="quiz-progress"><b>Câu ${n+1} / ${bank.length}</b>
  ${bank.map((q,j)=>`<span class="${j===n?'now':j<n?'past':''}"></span>`).join('')}</div>
  <form autocomplete="off"><fieldset><legend tabindex="-1">${prompt}</legend>
  ${answers.map((answer,j)=>`<label><input type="radio" name="choice" value="${j}" required autocomplete="off"><span>${letters[j]}.</span> ${answer}</label>`).join('')}
  </fieldset><div role="status" class="quiz-result"></div>
  <div class="quiz-actions"><small>Chọn một đáp án rồi bấm nộp.</small><button type="submit" disabled>Nộp đáp án</button></div></form>`
  const form=body.querySelector('form'),submit=form.querySelector('button'),feedback=form.querySelector('[role=status]')
  if(focus)body.querySelector('legend').focus()
  const inputs=[...form.querySelectorAll('input')]
  inputs.forEach(r=>r.checked=false)
  form.onchange=()=>{submit.disabled=!form.querySelector('input:checked')}
  form.onsubmit=e=>{
   e.preventDefault()
   const checked=form.querySelector('input:checked')
   if(!checked||run.length!==n)return
   const chosen=Number(checked.value),ok=chosen===correct
   run.push(chosen)
   inputs.forEach((input,j)=>{
    input.disabled=true
    if(j===correct)input.parentElement.classList.add('right')
    else if(j===chosen)input.parentElement.classList.add('wrong')
   })
   feedback.classList.add(ok?'right':'wrong')
   feedback.innerHTML=`<b>${ok?'Chính xác!':'Bạn chọn '+letters[chosen]+'. Đáp án đúng là '+letters[correct]+'.'}</b><p>${why}</p>`
   const finished=run.length===bank.length
   if(finished){
    try{localStorage.setItem(key(i),String(Math.max(score(),Number(best(i)))))}catch{}
    updateScores()
   }
   form.querySelector('small').textContent='Đúng '+score()+' / '+run.length+' câu đã nộp'
   submit.type='button'
   submit.textContent=finished?'Xem kết quả':'Câu tiếp theo'
   submit.onclick=()=>question(true)
   feedback.scrollIntoView({block:'nearest'})
  }
 }
 function summary(){
  body.innerHTML=`<h2 tabindex="-1">Kết quả · ${score()} / ${bank.length} câu đúng</h2>
   ${bank.map(([prompt,answers,correct,why],j)=>`<details class="${run[j]===correct?'right':'wrong'}">
   <summary>Câu ${j+1} · ${run[j]===correct?'Đúng':'Chưa đúng'} · ${prompt}</summary>
   <p>Bạn chọn ${letters[run[j]]}. ${answers[run[j]]}</p>
   <p><b>Đáp án ${letters[correct]}. ${answers[correct]}</b></p><p>${why}</p></details>`).join('')}
   <div class="quiz-actions"><button>Làm lại</button><a href="#d17-${(i+1)%6}">Luyện tiếp · ${courses[(i+1)%6][0]}</a></div>`
  body.querySelector('button').onclick=()=>{run.length=0;question(true)}
  body.querySelector('h2').focus({preventScroll:true})
 }
 updateScores()
 question(false)
}
