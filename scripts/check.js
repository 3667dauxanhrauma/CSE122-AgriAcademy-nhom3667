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
