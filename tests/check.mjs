import assert from 'node:assert/strict'
import {readFileSync,existsSync,statSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const html=readFileSync('dist/index.html','utf8')
for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
 if(url.startsWith('https://')||url.startsWith('data:'))continue
 assert(url.startsWith('#')?html.includes('id="'+url.slice(1)+'"'):existsSync('dist/'+url),url)
}
assert(html.includes('<style>')&&html.includes('<script>'))
assert(readFileSync('dist/Nethmi-Shwetha.pdf').toString('ascii',0,5)==='%PDF-')
const bytes=html.match(/new Uint8Array\(\[([\d,\s]+)\]/)[1].split(',').map(Number)
const {instance}=await WebAssembly.instantiate(Uint8Array.from(bytes))
for(let x=50;x<=150;x++)for(const y of [92,262,46])assert.equal(instance.exports.mul(x,y),x*y)
const size=Buffer.byteLength(html)+statSync('dist/media/portrait.webp').size
console.log('Links, assets and 303 WebAssembly cases passed. Initial bytes:',size)

import {reports} from '../src/content/reports.mjs'
import {render} from '../src/reports/render.mjs'
import {resolve} from 'node:path'
assert.equal(html.match(/<li value="/g).length,22)
assert.equal(reports.length,3)
for(const [i,report] of reports.entries()){
 const page=readFileSync('dist/reports/'+report.id+'.html','utf8')
 assert.equal(page,render(report,reports[(i+1)%reports.length]))
 for(const [,link] of page.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(link.startsWith('https:'))continue
   const [path,hash]=link.split('#')
   const file=resolve('dist/reports',path)
   assert(existsSync(file),file)
   if(hash)assert(html.includes('id="'+hash+'"'))
   if(file.endsWith('.pdf'))assert(readFileSync(file).toString('ascii',0,5)==='%PDF-')
 }
}
console.log('22 post titles and all report pages, links and PDFs passed')
