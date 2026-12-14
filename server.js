// Optional zero-dependency server: serves this folder and relays Deriv REST calls
// (/deriv-rest/* -> https://api.derivws.com/*) so browsers that hit CORS limits can still log in.
// Usage:  node server.js   then open http://localhost:8080
const http=require('http'),https=require('https'),fs=require('fs'),path=require('path');
const PORT=process.env.PORT||8080,ROOT=__dirname;
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.png':'image/png','.webmanifest':'application/manifest+json','.json':'application/json','.txt':'text/plain'};
http.createServer((req,res)=>{
 if(req.url.startsWith('/deriv-rest/')){
  const headers={};for(const h of ['authorization','deriv-app-id','content-type','content-length'])if(req.headers[h])headers[h]=req.headers[h];
  const up=https.request({host:'api.derivws.com',path:req.url.slice('/deriv-rest'.length),method:req.method,headers},r=>{res.writeHead(r.statusCode,{'content-type':r.headers['content-type']||'application/json'});r.pipe(res)});
  up.on('error',e=>{res.writeHead(502,{'content-type':'application/json'});res.end(JSON.stringify({errors:[{message:'Relay could not reach Deriv: '+e.message}]}))});
  req.pipe(up);return}
 let p=decodeURIComponent(req.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';
 const f=path.join(ROOT,path.normalize(p));
 if(!f.startsWith(ROOT)){res.writeHead(403);return res.end()}
 fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('Not found')}res.writeHead(200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream'});res.end(d)})
}).listen(PORT,()=>console.log('MT5 Desk running at http://localhost:'+PORT));
