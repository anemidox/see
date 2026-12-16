// Rebuild portable PDFs with public URLs even when printed from local HTML.
import {execFileSync} from 'node:child_process'
import {mkdtempSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {energyReport,scenarios} from './src/reports/energy.mjs'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const temp=mkdtempSync(join(tmpdir(),'solar-reports-'))
for(const scenario of scenarios){
  const file=join(temp,scenario.id+'.html')
  const content=energyReport(scenario).replace('<title>','<base href="https://see.dhanuja.me/reports/"><title>')
  writeFileSync(file,content)
  const target=resolve('src/reports',scenario.id+'.pdf')
  execFileSync(process.env.CHROMIUM||'chromium',[
    '--headless','--user-data-dir='+temp+'/profile','--no-pdf-header-footer',
    '--print-to-pdf='+target,pathToFileURL(file).href
  ],{stdio:'inherit'})
}
