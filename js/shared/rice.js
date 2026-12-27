// Botanical illustration in a 520 × 480 coordinate system.
function riceDrawing(){
 let roots='',leaves='',panicle=''
 for(let i=-18;i<=18;i++){
  const bend=6*i,base=255+i/2
  roots+=`<path d="M${base} 364 q${bend*.55} 12 ${bend*.64} ${26+3*(i+18)%25} t${bend*.36} ${25+19*Math.cos(i*4)}"/>`
 }
 for(let i=0;i<10;i++){
  const x=248+Math.sin(2*i)*16,sign=i%2?1:-1
  const y=368-i*14,tip=x+sign*(170-8*i),high=y-96-i*9
  leaves+=`<path fill="url(#blade)" d="M${x} ${y} Q${x+sign*49} ${high-21} ${tip} ${high} Q${x+sign*72} ${high+14} ${x} ${y}Z"/>
  <path fill="none" stroke="#e4f29e" opacity=".6" d="M${x} ${y} Q${x+sign*61} ${high-4} ${tip} ${high}"/>`
 }
 for(let i=0;i<12;i++){
  const x=244+10*i,y=66+1.08*(i-7)**2,dx=35+Math.sin(i*3)*23
  panicle+=`<path d="M${x} ${y} q${dx} 8 ${dx} ${50+i*2}" stroke="#dbb65a" stroke-width="1.6" fill="none"/>`
  for(let j=1;j<7;j++){
   const t=j/6,px=x+dx*(2*t-t*t)+(j%2?3:-3),py=y+t*t*(50+i*2)+16*t*(1-t)
   panicle+=`<ellipse cx="${px}" cy="${py}" rx="3.4" ry="8" transform="rotate(${j%2?-26:17} ${px} ${py})" fill="url(#grain)" stroke="#ad8032" stroke-width=".6"/>`
  }
 }
 return `<svg viewBox="0 0 520 480" aria-label="Cây lúa có bông vàng, lá, thân và bộ rễ chùm" role="img">
 <defs><linearGradient id="blade" x1="0" y1="0" x2=".25" y2="1"><stop stop-color="#d7ee69"/><stop offset="1" stop-color="#238457"/></linearGradient>
 <linearGradient id="grain"><stop stop-color="#c88626"/><stop offset=".7" stop-color="#ffe694"/><stop offset="1" stop-color="#d8a03e"/></linearGradient></defs>
 <g fill="none" stroke="#bcf4c4" stroke-opacity=".15"><circle cx="260" cy="244" r="209"/><circle cx="260" cy="244" r="172" stroke-dasharray="3 7"/><path d="M37 366H483"/></g>
 <g stroke="#e3c68a" stroke-width="1.6" fill="none" opacity=".8">${roots}</g>
 <path d="M253 366Q221 143 250 105" stroke="#a8c956" stroke-width="9" fill="none"/>
 <path d="M230 294h25M227 213h22" stroke="#d1db77" stroke-width="5"/>
 ${leaves}<path d="M239 156Q270 18 370 91" stroke="#d9b35c" stroke-width="4" fill="none"/>${panicle}
 <path d="M361 98H420L441 78M151 157H88L64 134M245 312H410L435 292M213 410H84" fill="none" stroke="#efffce" opacity=".68" stroke-dasharray="4 3"/>
 </svg>`
}
function mountRice(){
 const parts=[
 ['Bông','Sau thụ phấn, các hoa trên bông hình thành hạt. Hãy so sánh độ chắc của hạt ở đầu và gốc bông.'],
 ['Lá','Phiến lá đón ánh sáng để quang hợp. Vệt bạc đi kèm tơ và mép lá cuộn là dấu hiệu cần kiểm tra sâu cuốn lá.'],
 ['Thân','Thân gồm các đốt và lóng. Quan sát sát gốc để nhận ra nhánh mới mọc từ mắt ở các đốt thấp.'],
 ['Rễ','Rễ chùm bám đất và hút nước, chất khoáng. Khi so sánh hai khóm lúa, hãy ghi cả mực nước quanh gốc.']
 ]
 const box=document.querySelector('.rice')
 box.innerHTML=riceDrawing()+parts.map(([name],i)=>`<button class="part n${i}" aria-pressed="false">${name}</button>`).join('')
 const buttons=box.querySelectorAll('button')
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(other=>other.setAttribute('aria-pressed',other===b))
  document.querySelector('.plant-text').textContent=parts[i][1]
 })
 buttons[0].click()
}
