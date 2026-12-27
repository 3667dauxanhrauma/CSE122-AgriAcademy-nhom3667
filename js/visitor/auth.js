/* Tài khoản mô phỏng. Phiên đăng nhập chỉ tồn tại trong trang đang mở. */
const accounts = (() => {
  const roles = ['Sinh viên','Giáo viên','Quản trị viên'];
  const demo = ['sv','gv','admin'].map((id,role)=>({
    email:id+'@agri.test',role,name:['Minh Anh','Giáo viên','Quản trị viên'][role]
  }));
  const key = 'agri.students.v1';
  let students = [];
  try { students = JSON.parse(localStorage.getItem(key)||'[]') } catch {}
  let user = null, ready, signup=false;
  const box=document.createElement('dialog');
  box.id='agri-auth';
  box.setAttribute('aria-labelledby','ag-title');
  box.innerHTML=`
    <button type="button" class="close" aria-label="Đóng">×</button>
    <div class="brand">AgriAcademy</div>
    <h2 id="ag-title">Chào mừng trở lại</h2>
    <div class="switch"><button>Đăng nhập</button><button>Đăng ký</button></div>
    <form>
      <label hidden>Họ và tên<input name="fullname" maxlength="45" autocomplete="name" placeholder="Nguyễn Minh Anh"></label>
      <label>Email<input name="email" required type="email" autocomplete="username" placeholder="ban@example.com"></label>
      <label>Mật khẩu<span class="field"><input name="pass" required type="password" minlength="8" placeholder="Ít nhất 8 ký tự"><button type="button">Hiện</button></span></label>
      <label hidden>Nhập lại mật khẩu<input name="again" type="password" autocomplete="new-password" placeholder="Xác nhận mật khẩu"></label>
      <div role="status"></div>
      <button class="submit">Đăng nhập</button>
    </form>
    <section><strong>Điền nhanh tài khoản mẫu</strong><div class="samples"></div></section>
    <p>Bản mô phỏng trên thiết bị này. Hãy dùng mật khẩu thử nghiệm.</p>`;
  document.body.append(box);
  const q=s=>box.querySelector(s), form=q('form'), {fullname,email,pass,again}=form.elements;
  const msg=q('[role=status]'), tabs=box.querySelectorAll('.switch button');
  const show=q('.field button');
  function reveal(on){pass.type=on?'text':'password';show.textContent=on?'Ẩn':'Hiện'}
  show.onclick=()=>reveal(pass.type==='password');
  function change(reg){
    signup=reg;
    pass.minLength=reg?8:1;
    pass.placeholder=reg?'Ít nhất 8 ký tự':'Mật khẩu';
    form.reset();reveal(false);msg.textContent='';
    tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(reg)));
    for(const field of [fullname,again]){
      field.closest('label').hidden=!reg;field.disabled=!reg;field.required=reg;
    }
    q('section').hidden=reg;
    pass.autocomplete=reg?'new-password':'current-password';
    q('h2').textContent=reg?'Tạo tài khoản sinh viên':'Chào mừng trở lại';
    q('.submit').textContent=reg?'Tạo tài khoản':'Đăng nhập';
  }
  tabs.forEach((b,i)=>b.onclick=()=>change(!!i));
  q('.close').onclick=()=>box.close();
  box.onclick=e=>{if(e.target===box && !box.matches(':hover'))box.close()};
  box.onclose=()=>{form.reset();if(!user)ready=null};
  demo.forEach(d=>{
    const b=document.createElement('button');b.textContent=roles[d.role];
    b.onclick=()=>{email.value=d.email;pass.value='Agri2026';msg.textContent='';q('.submit').focus()};
    q('.samples').append(b);
  });
  async function derive(password,salt){
    const enc=new TextEncoder();
    const material=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:600000,hash:'SHA-256'},material,256);
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
  }
  form.onsubmit=async e=>{
    e.preventDefault();
    const addr=email.value.trim().toLowerCase(),pw=pass.value,name=fullname.value.trim();
    const sample=demo.find(d=>d.email===addr);
    const managed=loadState().users.find(u=>sample?u.id===['u3','u4','u5'][sample.role]:u.email===addr);
    const saved=students.find(d=>d.email===addr);
    const fail=t=>msg.textContent=t;
    if(signup){
      if(!name)return fail('Vui lòng nhập họ tên.');
      if(pw!==again.value)return fail('Hai mật khẩu chưa khớp.');
      if(saved||sample||managed)return fail('Email đã được đăng ký.');
    }
    const callback=ready;
    const controls=box.querySelectorAll('button:not(.close)');
    controls.forEach(b=>b.disabled=true);
    try{
      if(signup){
        const salt=crypto.randomUUID(),hash=await derive(pw,salt);
        if(!box.open||ready!==callback)return;
        const updated=[...students,{name,email:addr,salt,hash}];
        localStorage.setItem(key,JSON.stringify(updated));students=updated;
        change(false);email.value=addr;pass.focus();
        msg.textContent='Đã tạo tài khoản. Hãy đăng nhập để tiếp tục.';
        return;
      }
      const ok=managed?(sample&&managed.password==='123456'?pw==='Agri2026':pw===managed.password):saved && (await derive(pw,saved.salt))===saved.hash;
      if(!box.open||ready!==callback)return;
      if(!ok)return fail('Email hoặc mật khẩu chưa đúng.');
      if(managed?.status==='locked')return fail('Tài khoản đã bị khóa.');
      user=managed?{id:managed.id,role:['student','teacher','admin'].indexOf(managed.role),name:managed.name,email:managed.email}:{role:0,email:addr,name:saved.name};
    }catch{return fail('Không thể lưu hoặc đọc tài khoản. Hãy mở bằng localhost và cho phép lưu dữ liệu.')}
    finally{controls.forEach(b=>b.disabled=false)}
    box.close();callback(user);
  };
  return {
    roles,get user(){return user},
    open(fn){if(box.open)return;ready=fn;change(false);box.showModal();email.focus()},
    logout(){user=null;ready=null;box.close()}
  };
})();
