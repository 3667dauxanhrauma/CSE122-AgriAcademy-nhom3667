// Local static preview. Only serve the public frontend.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const mime={html:'text/html',css:'text/css',js:'text/javascript',json:'application/json',jpg:'image/jpeg',png:'image/png',woff2:'font/woff2',ttf:'font/ttf',txt:'text/plain'}
http.createServer((req,res)=>{
  const target=req.url.split('?')[0].slice(1)||'index.html'
  if(!/^(index\.html|db\.json|(?:assets|css|pages|js)\/[a-z0-9_/-]+\.[a-z0-9]+)$/i.test(target)){
    res.writeHead(404).end();return
  }
  fs.readFile(path.join(__dirname,target),(err,body)=>{
    if(err){res.writeHead(404).end();return}
    res.writeHead(200,{'Content-Type':mime[path.extname(target).slice(1)]||'application/octet-stream','X-Content-Type-Options':'nosniff'})
    res.end(body)
  })
}).listen(8080,'127.0.0.1',()=>console.log('AgriAcademy http://127.0.0.1:8080/'))
