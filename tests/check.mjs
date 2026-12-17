import assert from 'node:assert/strict'
import {readFileSync,readdirSync,existsSync,statSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {dirname,join,resolve} from 'node:path'
import {pages} from '../src/views/pages.mjs'
import {layout} from '../src/views/layout.mjs'
import {articles,gallery,training} from '../src/content/journal.mjs'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const html=readFileSync('dist/index.html','utf8')
const documents=readdirSync('dist',{recursive:true}).filter(path=>path.endsWith('.html'))
for(const page of pages){
 const markup=readFileSync('dist/'+page.file+'.html','utf8')
 assert.equal(markup,layout(page),page.file+' needs a rebuild')
 assert(markup.includes('id="directory"') && markup.includes('id="contact"'),page.file+' global navigation')
}
for(const asset of ['scripts/app.js','scripts/reader.js','styles/style.css']){
 assert(readFileSync('dist/'+asset.split('/')[1]).equals(readFileSync('src/'+asset)),asset+' needs a rebuild')
}
assert.equal(articles.length,4)
assert.equal(gallery.length,8)
assert.equal(training.length,4)
const redirects=JSON.parse(html.match(/const map=(\{.+?\}),key=location/)[1])
for(const old of ['about','archive','credentials','energy','interests','projects','reports','sample','skills','writing']){
 const [route,anchor]=redirects[old].split('#')
 assert(documents.includes(route),'missing route '+route)
 if(anchor)assert(readFileSync('dist/'+route,'utf8').includes('id="'+anchor+'"'),'missing target '+anchor)
}
let count=0
for(const path of documents){
 const page=readFileSync('dist/'+path,'utf8')
 assert.equal(page.match(/<h1[ >]/g)?.length,1,path+' h1')
 const ids=Array.from(page.matchAll(/\sid="([^"]+)"/g),m=>m[1])
 assert.equal(new Set(ids).size,ids.length,path+' duplicate IDs')
 for(const [,url] of page.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(url.startsWith('https://')||url.startsWith('data:'))continue
  const [address,hash]=url.split('#')
  const local=address?join(dirname(path),address.split('?')[0]):path
  const file='dist/'+local
  assert(existsSync(file),path+' missing '+url)
  if(hash){
   const dest=readFileSync(file,'utf8')
   assert(dest.includes('id="'+hash+'"')||(local==='gallery.html'&&dest.includes('media/'+hash+'.webp')),path+' '+url)
  }
  count++
 }
}
console.log(documents.length,'HTML documents and',count,'internal references passed')
const js=readFileSync('dist/app.js','utf8')
assert(readFileSync('dist/Nethmi-Shwetha.pdf').toString('ascii',0,5)==='%PDF-')
const bytes=js.match(/new Uint8Array\(\[([\d,\s]+)\]/)[1].split(',').map(Number)
const {instance}=await WebAssembly.instantiate(Uint8Array.from(bytes))
for(let x=50;x<=150;x++)for(const y of [92,262,46])assert.equal(instance.exports.mul(x,y),x*y)
const assets=new Set(['style.css','fonts/type.css','media/portrait.webp'])
for(const css of ['style.css','fonts/type.css']){
 for(const [,url] of readFileSync('dist/'+css,'utf8').matchAll(/url\(([^)]+)\)/g)){
  const asset=join(dirname(css),url)
  const bytes=readFileSync('dist/'+asset)
  assert(bytes.equals(readFileSync('src/'+asset)),asset+' needs a rebuild')
  if(asset.endsWith('.woff2'))assert.equal(bytes.toString('ascii',0,4),'wOF2')
  assets.add(asset)
 }
}
const size=Buffer.byteLength(html)+Buffer.byteLength(js)+Array.from(assets).reduce((n,f)=>n+statSync('dist/'+f).size,0)
console.log('Links, assets and 303 WebAssembly cases passed. Home HTML, JS, CSS, fonts, SVG and portrait in bytes:',size)

import {reports} from '../src/content/reports.mjs'
import {render} from '../src/reports/render.mjs'
assert.equal(readFileSync("dist/writing.html","utf8").match(/<li value="/g).length,22)
assert.equal(reports.length,3)
for(const [i,report] of reports.entries()){
 const page=readFileSync('dist/reports/'+report.id+'.html','utf8')
 assert.equal(page,render(report,reports[(i+1)%reports.length]))
 for(const [,link] of page.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(link.startsWith('https:'))continue
   const [path,hash]=link.split('#')
   const file=resolve('dist/reports',path)
   assert(existsSync(file),file)
   if(hash)assert(readFileSync(file,"utf8").includes('id="'+hash+'"'))
   if(file.endsWith('.pdf'))assert(readFileSync(file).toString('ascii',0,5)==='%PDF-')
 }
}
console.log('22 post titles and all report pages, links and PDFs passed')

import energyData from '../src/explorer/data.js'
const buildings=energyData()
assert.equal(buildings.length,4)
for(const dataset of buildings){
assert.equal(dataset.length,365)
for(const [i,[date,solar,use,net,sun]] of dataset.entries()){
 assert.equal(date,new Date(Date.UTC(2025,0,1+i)).toISOString().slice(0,10))
 assert.equal(Math.round((solar-use)*10),Math.round(net*10))
 assert(sun>0&&sun<24)
}
}
const dataset=buildings[0]
const preview=[...html.matchAll(/<div style="height:\d+%">([\d.]+)<\/div>/g)].map(m=>Number(m[1]))
assert.deepEqual(preview,Array.from(dataset.slice(0,7),row=>row[1]))
console.log('All 1,460 simulated building days and preview chart values passed')

import {scenarios,energyReport} from '../src/reports/energy.mjs'
assert.equal(readFileSync('dist/CNAME','utf8').trim(),'see.dhanuja.me')
for(const scenario of scenarios){
  const base='dist/reports/'+scenario.id
  assert.equal(readFileSync(base+'.html','utf8'),energyReport(scenario))
  const csv=readFileSync(base+'.csv','utf8')
  assert.equal(csv,scenario.csv)
  assert.equal(csv.split('\r\n').length,13)
  const pdf=readFileSync(base+'.pdf').toString('latin1')
  assert(pdf.startsWith('%PDF-')&&!pdf.includes('file://'))
  assert.equal(pdf.match(/\/Type \/Page\b/g).length,1)
  for(let month=1;month<=12;month++){
    assert(pdf.includes('https://see.dhanuja.me/explorer/index.html?building='+scenario.id+'&month='+month+')'))
    const rows=scenario.rows.filter(row=>Number(row[0].slice(5,7))===month)
    for(const i of [1,2,3]){
      const total=rows.reduce((sum,r)=>sum+Math.round(10*r[i]),0)/10
      assert.equal(total,scenario.monthly[month-1][i])
    }
  }
}
console.log('4 annual reports, 48 PDF links and monthly CSV totals passed')
