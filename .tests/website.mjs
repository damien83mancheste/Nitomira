import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
const root=path.resolve('dist'),origin='https://www.nitomira.com'
const known=process.env.NITOMIRA_ASSET_MANIFEST?new Set(JSON.parse(fs.readFileSync(process.env.NITOMIRA_ASSET_MANIFEST,'utf8'))):new Set()
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(n=>n.isDirectory()?walk(path.join(dir,n.name)):[path.join(dir,n.name)])}
const files=walk(root),htmlFiles=files.filter(f=>f.endsWith('.html'));let links=0,scripts=0
for(const file of htmlFiles){
 const html=fs.readFileSync(file,'utf8'),page='/'+path.relative(root,file).replaceAll(path.sep,'/').replace(/index\.html$/,'')
 assert.match(html,/<title>[^<]+<\/title>/,file+' title')
 assert.match(html,/name="viewport"/,file+' viewport')
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,file+' duplicate IDs')
 for(const [,link] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  if(/^(?:mailto:|data:|tel:)/.test(link))continue
  const u=new URL(link,origin+page);if(u.origin!==origin)continue
  const relative=decodeURIComponent(u.pathname).slice(1),candidate=path.resolve(root,relative||'index.html')
  assert(candidate.startsWith(root+path.sep)||candidate===root,'Link escapes dist: '+link)
  const dest=fs.existsSync(candidate)&&fs.statSync(candidate).isDirectory()?path.join(candidate,'index.html'):candidate
  assert(fs.existsSync(dest)||known.has('dist/'+relative),file+' broken link '+link)
  if(u.hash&&dest.endsWith('.html')&&fs.existsSync(dest)){
   const target=fs.readFileSync(dest,'utf8'),id=decodeURIComponent(u.hash.slice(1));assert(target.includes('id="'+id+'"')||(u.pathname==='/account/'&&target.includes('/go845.js')&&['overview','computers','devices','subscription','history','support','notifications'].includes(id)),file+' missing anchor '+link)
  }links++
 }
 for(const [,attrs,body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g))if(!attrs.includes('src=')){new Function(body);scripts++}
}
for(const file of files.filter(f=>f.endsWith('.js'))){new Function(fs.readFileSync(file,'utf8'));scripts++}
for(const file of ['download/index.html','download/pl/index.html'])assert(!fs.readFileSync(path.join(root,file),'utf8').includes('1.0.131'),'Stale Host download label')
assert.match(fs.readFileSync(path.join(root,'account/index.html'),'utf8'),/workers\.dev\/portal/)
assert.match(fs.readFileSync(path.join(root,'register/index.html'),'utf8'),/workers\.dev\//)
console.log('PASS public website:',htmlFiles.length,'pages,',links,'internal links/assets and',scripts,'scripts')
