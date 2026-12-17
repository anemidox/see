// Build with Node alone. Keep shared assets in separate cacheable files.
import {readdirSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
import {pages} from './src/views/pages.mjs'
import {layout} from './src/views/layout.mjs'

mkdirSync('dist/fonts',{recursive:true})
for(const file of readdirSync('src/fonts'))copyFileSync('src/fonts/'+file,'dist/fonts/'+file)
mkdirSync('dist/media',{recursive:true})
for(const page of pages)writeFileSync('dist/'+page.file+'.html',layout(page))
copyFileSync('src/styles/style.css','dist/style.css')
copyFileSync('src/scripts/app.js','dist/app.js')
copyFileSync('src/Nethmi-Shwetha.pdf','dist/Nethmi-Shwetha.pdf')
for(const image of readdirSync('src/media').filter(name=>/\.(jpg|webp|svg)$/.test(name))){
  copyFileSync('src/media/'+image,'dist/media/'+image)
}
console.log('Built '+pages.length+' portfolio pages')

import {reports} from './src/content/reports.mjs'
import {render} from './src/reports/render.mjs'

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
for(const scenario of scenarios){
  const base='dist/reports/'+scenario.id
  writeFileSync(base+'.html',energyReport(scenario))
  writeFileSync(base+'.csv',scenario.csv)
  if(!process.argv.includes('--html-only'))copyFileSync('src/reports/'+scenario.id+'.pdf',base+'.pdf')
}
copyFileSync('src/scripts/reader.js','dist/reader.js')
