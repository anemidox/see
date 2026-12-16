// Build with Node alone. Inline small assets to avoid blocking stylesheet requests.
import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=path=>readFileSync('src/'+path,'utf8').trim()
const html=read('index.html')
const css=read('styles/style.css')
const js=read('scripts/app.js')
const page=html.replace('<link rel="stylesheet" href="styles/style.css">','<style>'+css+'</style>')
  .replace('<script defer src="scripts/app.js"></script>','')
  .replace('</body>','<script>'+js+'</script></body>')
mkdirSync('dist/media',{recursive:true})
writeFileSync('dist/index.html',page)
for(const asset of ['Nethmi-Shwetha.pdf','media/portrait.webp'])copyFileSync('src/'+asset,'dist/'+asset)
console.log('Built dist/index.html')

import {reports} from './src/content/reports.mjs'
import {render} from './src/reports/render.mjs'
copyFileSync('src/media/nethmi-shwetha.jpg','dist/media/nethmi-shwetha.jpg')
mkdirSync('dist/reports',{recursive:true})
reports.forEach((report,index)=>{
  writeFileSync('dist/reports/'+report.id+'.html',render(report,reports[(index+1)%reports.length]))
  if(!process.argv.includes('--html-only')) copyFileSync('src/reports/'+report.id+'.pdf','dist/reports/'+report.id+'.pdf')
})

mkdirSync('dist/explorer',{recursive:true})
for(const file of ['index.html','explorer.js','data.js'])copyFileSync('src/explorer/'+file,'dist/explorer/'+file)

import {scenarios,energyReport} from './src/reports/energy.mjs'
writeFileSync('dist/CNAME','see.dhanuja.me')
writeFileSync('dist/.nojekyll','')
for(const id of [...reports.map(r=>r.id),'solar']){
  copyFileSync('src/media/'+id+'.webp','dist/media/'+id+'.webp')
}
for(const scenario of scenarios){
  const base='dist/reports/'+scenario.id
  writeFileSync(base+'.html',energyReport(scenario))
  writeFileSync(base+'.csv',scenario.csv)
  if(!process.argv.includes('--html-only'))copyFileSync('src/reports/'+scenario.id+'.pdf',base+'.pdf')
}
