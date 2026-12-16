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
