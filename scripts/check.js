const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const load=p=>fs.readFileSync(p,'utf8')
const scripts=['lessons','library','quiz','cases'].map(f=>load('js/data/'+f+'.js'))
const data=vm.runInNewContext(scripts.join('\n;')+';({courses,cropSources,cropQuiz,cases,pics,files})')
const {courses,cropSources,cropQuiz,cases,pics,files}=data
assert.equal(courses.length,6)
const db={crops:[],lessons:[],exercises:[],pests:[],seasons:[],cropJournals:[],submissions:[]}
courses.forEach(([name,region,title,intro,...parts],id)=>{
  db.crops.push({id,name,region,image:pics[id]})
  const practice=parts.pop()
  assert.equal(parts.length,4)
  db.lessons.push({cropId:id,title,intro,parts,practice,source:cropSources[id]})
  assert.equal(cropQuiz[id].length,3)
  cropQuiz[id].forEach(([question,answers,correct,why],j)=>{
    assert.ok(answers[correct]&&why&&new Set(answers).size===3)
    db.exercises.push({id:id*3+j,cropId:id,question,answers,correct,why})
    assert.ok(fs.existsSync('assets/journal/'+id+'-'+j+'.jpg'))
  })
  for(const [symptoms,label,impact,action] of cases[id])db.pests.push({cropId:id,symptoms,label,impact,action})
})
for(const f of [...Object.values(files),...Object.values(pics)])assert.ok(fs.existsSync(f),f)
for(const [,url] of load('index.html').matchAll(/(?:src|href)="((?:css|js|assets)\/[^"]+)"/g)){
  assert.ok(fs.existsSync(url),url)
  if(url.endsWith('.js'))new vm.Script(load(url),{filename:url})
}
const out=JSON.stringify(db,null,2)+'\n'
if(process.argv.includes('--export'))fs.writeFileSync('db.json',out)
assert.equal(load('db.json').replaceAll('\r\n','\n'),out)
console.log('OK: 6 crops, 24 sections, 18 questions, 18 journal photos, scripts and page links')

assert.equal(Object.keys(files).length,11)
for(const page of Object.values(files)){
  const html=load(page)
  assert.match(html,/window.__AA_PAGE__/)
  for(const [,code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){
    new vm.Script(code,{filename:page})
  }
}
const admin=load('pages/admin/index.html')
for(const file of ['css/admin.css','js/admin/store.js','js/admin/dashboard.js']){
  assert.ok(admin.includes('../../'+file))
  assert.ok(fs.existsSync(file))
  if(file.endsWith('.js'))new vm.Script(load(file),{filename:file})
}
const users=vm.runInNewContext(load('js/admin/store.js')+';seed.users')
for(const [i,role] of ['student','teacher','admin'].entries()){
  assert.equal(users.find(u=>u.id==='u'+(i+3)).role,role)
}
console.log('OK: teacher pages, admin assets and demo roles')
