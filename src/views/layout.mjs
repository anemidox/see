import {articles} from '../content/journal.mjs'
import {scenarios} from '../reports/energy.mjs'
import {reports} from '../content/reports.mjs'

const symbols={
  arrow:'M4 12h16m-6-6 6 6-6 6',
  menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5L19 19M5 19L19 5',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6',
  home:'M3 10 12 3l9 7v10H15v-7H9v7H3Z',
  lab:'M8 3h8M10 3v6L3.5 19Q3 21 5 21H19Q21 21 20.5 19L14 9V3M7 14h10',
  docs:'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h4',
  book:'M3 5Q7 3 12 6Q17 3 21 5V20Q17 18 12 21Q7 18 3 20ZM12 6V21',
  grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  download:'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5',
  badge:'M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM8 15 6 22l6-3 6 3-2-7M9 9l2 2 4-4',
  up:'M12 20V4m-7 7 7-7 7 7',more:'m6 9 6 6 6-6',
  zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6M7 10h6m-3-3v6',
  pin:'M20 10Q20 15 12 22Q4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',share:'M8 12h-2a3 3 0 1 0 0 .1M8 11l8-5M8 13l8 5M22 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0'
}
export const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${symbols[name]}"/></svg>`
export const profile='https://www.linkedin.com/in/nethmi-shwetha-b63365310/'
export const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
export const picture=(id,alt='',priority=false)=>`<img src="media/${id}.webp" alt="${esc(alt)}" width="${id==='portrait'?400:id==='solar'?600:762}" height="${id==='portrait'?400:id==='solar'?397:506}" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`
const mark='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="38" height="38" aria-hidden="true" fill="none" stroke-linecap="round"><g transform="rotate(35 20 20)"><path stroke="#b2a6fe" stroke-width="3.3" d="M10 2c0 18 20 18 20 36"/><path stroke="#6ae3d3" stroke-width="3.3" d="M30 2c0 18-20 18-20 36"/><path stroke="#6ae3d3" stroke-width="2" d="M11 6h18m-15 6h12m-12 16h12m-15 6h18"/></g></svg>'
export const logo=`<a class="logo" href="index.html" aria-label="Nethmi Shwetha home">${mark}<span>Nethmi<b>.</b></span></a>`
export const pdfLink=(url,label='View PDF')=>`<a class="preview-pdf" href="${url}" data-preview>${label}</a>`
const routes=[
  ['Home','index.html','home'],['About','about.html','grid'],['Research','research.html','lab'],
  ['Reports','reports.html','docs'],['Writing','writing.html','book'],['Gallery','gallery.html','zoom']
]
const secondary=[['Training & workshops','training.html'],['Skills & languages','about.html#skills'],['Research interests','research.html#interests'],['Solar data explorer','explorer/index.html'],['Sample reports','reports.html#energy'],['PCR post archive','writing.html#archive'],['Contact','index.html#contact']]
const directory=[...routes,...secondary,['View CV','Nethmi-Shwetha.pdf','Curriculum vitae'],...reports.map(r=>[r.title,'reports/'+r.id+'.html',r.area]),...scenarios.map(s=>[s.label+' solar report','reports/'+s.id+'.html','Sample data']),...articles.map(a=>[a.title,a.slug+'.html',a.topic])]
const close=`<button class="round" data-close aria-label="Close">${icon('close')}</button>`
export const galleryDialog=`<dialog id="lightbox" aria-label="Image viewer">
<div class="dialog-top"><span id="position"></span>${close}</div>
<img id="enlarged" alt="">
<div class="caption"><div><h3></h3><p></p><a class="inline">Related work</a></div><div class="controls"><button data-slide="-1" aria-label="Previous illustration" class="round">${icon('prev')}</button><button data-slide="1" aria-label="Next illustration" class="round">${icon('next')}</button></div></div></dialog>`
export const pdfDialog=`<dialog id="preview" aria-label="Preview document"><div class="dialog-top"><a target="_blank" rel="noopener">Open PDF</a><a download>${icon('download')} Download</a>${close}</div><div id="document"></div></dialog>`
const findDialog=`<dialog id="directory" aria-labelledby="directory-title">
<div class="dialog-top"><h2 id="directory-title">Explore</h2>${close}</div>
<label class="finder">${icon('search')}<input type="search" placeholder="Search pages, reports and writing" aria-label="Find pages, reports or writing"></label>
<div class="results">${directory.map(([label,url,meta],i)=>`<a href="${url}" ${i>=routes.length+secondary.length?'class="wide"':''}>${esc(label)}${i>=routes.length+secondary.length?`<span>${meta}</span>`:''}</a>`).join('')}</div>
<p hidden>No matches. Try “lab”, “energy” or “skills”.</p></dialog>`
const moreLinks=secondary.map(([title,url])=>`<a href="${url}">${title}</a>`).join('')
function header(active){
  const item=([label,url,symbol],mobile=false)=>`<a href="${url}"${active===label?' aria-current="page"':''}>${mobile?icon(symbol):''}${label}</a>`
  const dock=routes.filter((_,i)=>[0,2,3,4].includes(i))
  return `<a class="skip" href="#content">Skip to content</a>
<header class="top"><div class="wrap flex">
${logo}
<nav aria-label="Main" class="desktop">${routes.map(r=>item(r)).join('')}
<details id="more"><summary>More ${icon('more')}</summary><div>${moreLinks}</div></details></nav>
<button data-open="directory" class="round search" aria-label="Find a page or report" title="Search (Ctrl or ⌘ + K)">${icon('search')}</button>
<a class="button header-cv" href="Nethmi-Shwetha.pdf" download>${icon('download')}Download CV</a>
</div><div id="progress"></div></header>
<nav aria-label="Mobile" class="dock">${dock.map(r=>item(r,true)).join('')}<button data-open="directory" class="${dock.some(r=>r[0]===active)?'':'current'}">${icon('grid')}More</button></nav>`
}
const footer=`<footer id="contact">
<div class="wrap"><div class="contact"><div><small>Contact</small><h2>Let’s <i>connect.</i></h2><p>I’d love to hear from people working in biotechnology, renewable energy and science communication.</p></div>
<div class="contact-actions"><a class="button" href="${profile}">Connect on LinkedIn</a><a class="button outline" data-preview href="Nethmi-Shwetha.pdf">View CV</a></div></div>
<div class="sitemap"><div>${logo}<p>Industrial Biosystems Technology<br>University of Sri Jayewardenepura<br>Sri Lanka</p></div><div>${routes.map(([name,url])=>`<a href="${url}">${name}</a>`).join('')}</div><div>${moreLinks}</div></div>
<div class="bottom"><span>© 2026 Nethmi Shwetha</span><a href="#top">Back to top ${icon('up')}</a></div></div></footer>
<a href="#top" aria-label="Back to top" class="round floating" hidden>${icon('up')}</a>`
const aliases={about:'about.html',interests:'research.html#interests',projects:'research.html#projects',reports:'reports.html',energy:'reports.html#energy',writing:'writing.html',archive:'writing.html#archive',sample:'research.html#sample',skills:'about.html#skills',credentials:'training.html',gallery:'gallery.html'}
export function layout({file,title,active,description,image='nethmi-shwetha.jpg',body}){
  const url='https://see.dhanuja.me/'+(file==='index'?'':file+'.html')
  return `<!doctype html>
<html lang="en" id="top"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}"><meta name="theme-color" content="#101932">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="https://see.dhanuja.me/media/${image}"><meta property="og:url" content="${url}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(mark)}">
<link rel="preload" href="fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="fonts/type.css">
${file==='index'?`<script>{const map=${JSON.stringify(aliases)},key=location.hash.slice(1);if(Object.hasOwn(map,key))location.replace(map[key])}</script>`:''}
<link rel="stylesheet" href="style.css?v=2"><script defer src="app.js"></script>
<noscript><style>button,.dock,.switch,.tools{display:none!important}.desktop{display:flex;flex-wrap:wrap;order:4;width:100%}.top{position:static}.top .flex{flex-wrap:wrap}.morelink{display:inline}</style></noscript></head>
<body>${header(active)}<main id="content">${body}</main>${footer}${findDialog}${pdfDialog}</body></html>`
}
