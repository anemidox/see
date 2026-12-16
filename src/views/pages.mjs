import {readFileSync} from 'node:fs'
import {icon,profile,pdfLink,picture,esc,galleryDialog} from './layout.mjs'
import {articles,training,gallery} from '../content/journal.mjs'
import {reports} from '../content/reports.mjs'
import {scenarios} from '../reports/energy.mjs'

const read=view=>readFileSync(new URL(view+'.html',import.meta.url),'utf8').trim()
const series=JSON.parse(readFileSync(new URL('../content/series.json',import.meta.url)))
const path=(title,href)=>`<a class="inline" href="${href}">${title}</a>`
const section=(id,content,cls='')=>`<section id="${id}" class="block ${cls}"><div class="wrap">${content}</div></section>`
const heading=(eyebrow,title,link='')=>`<div class="heading"><div><small>${eyebrow}</small><h2>${title}</h2></div>${link}</div>`
const lead=(eyebrow,title,desc,links='')=>`<div class="lead"><div class="wrap"><small>${eyebrow}</small><h1>${title}</h1><p>${desc}</p>${links}</div></div>`
const jumps=items=>`<div class="jumps">${items.map(([text,id])=>`<a href="#${id}">${text}</a>`).join('')}</div>`
const next=(caption,url)=>`<div class="next"><div class="wrap flex"><small>Explore next</small><a href="${url}">${caption} ${icon('next')}</a></div></div>`
const stats=[['lab','3','Lab practicals','research.html#projects'],['book','22','Science posts','writing.html#archive'],['docs','7','Reports','reports.html'],['badge','4','Workshops & training','training.html']]
const hero=`<section id="home"><div class="wrap hero">
<div class="intro"><small>BBST (Hons) · Year 2</small>
<h1>Nethmi <br><i>Shwetha.</i></h1>
<h2>Industrial Biosystems Technology</h2>
<p>I study at the University of Sri Jayewardenepura and write about molecular biology, analytical chemistry and renewable energy.</p>
<div class="actions"><a class="button" href="research.html">Explore my work</a><a class="button outline" href="reports.html">View reports</a></div></div>
${read('portrait')}</div></section>
<div class="wrap stats">${stats.map(([svg,n,label,href])=>`<a href="${href}">${icon(svg)}<b>${n}</b><span>${label}</span></a>`).join('')}</div>`
const labCards=`<div class="cards">${reports.map(r=>`<article class="card"><div class="cover">${picture(r.id)}</div><div class="copy">
<small>${r.area}</small><h3><a class="stretch" href="reports/${r.id}.html">${esc(r.title)}</a></h3><p>${esc(r.intro)}</p>
<div class="card-tools">${pdfLink('reports/'+r.id+'.pdf')}<a href="reports/${r.id}.pdf" download aria-label="Download ${r.area} PDF">${icon('download')} PDF</a></div></div></article>`).join('')}</div>`
const homeAbout=section('profile',`<div class="story"><div><small>About me</small><h2>From banking <br>to <i>biosystems.</i></h2></div><div><p>During six months at Regional Development Bank, I learned to check a figure carefully and explain it clearly to a customer. I draw on both skills when I interpret lab results and write for other students.</p>${path('Education, experience & skills','about.html')}</div></div>`)
const featured=section('featured',heading('Selected practicals','Inside the <i>lab.</i>',path('Browse all reports','reports.html'))+labCards+'<p class="note">Based on my coursework posts. Cover images are AI illustrations.</p>','mist')
const journal=`<div class="journal">${articles.map(({title,image,topic,slug,intro},i)=>`<article><div class="cover">${picture(image)}</div><div><small>${topic}</small><h3><a class="stretch" href="${slug}.html">${title}</a></h3>${i===0?`<p>${intro}</p>`:''}</div></article>`).join('')}</div>`
const timeline=short=>`<div class="timeline">${training.slice(0,short?3:4).map(([date,name,issuer,note,id])=>`<div class="event"><span>${date}</span><div><h3>${name}</h3><p>${issuer}</p>${short?'':`<p>${note}</p>${id?`<b>Credential ID ${id}</b>`:''}`}</div></div>`).join('')}</div>`
const trainingBlock=section('milestones',`<div class="split"><div><small>Professional development</small><h2>Training &<br><i>workshops.</i></h2>${path('All training records','training.html')}</div>${timeline(true)}</div>`,'mist')
const homeWriting=section('journal',heading('Science writing','From my <i>notebook.</i>',path('Visit the journal','writing.html'))+journal)
const strip=section('visuals',heading('Illustrated gallery','Science in <i>pictures.</i>',path('Open gallery','gallery.html'))+`<div class="strip">${[1,3,6,2].map(i=>`<a href="gallery.html#${gallery[i][0]}">${picture(gallery[i][0],gallery[i][1])}</a>`).join('')}</div><p class="note">AI illustrations inspired by the topics in this portfolio.</p>`)
const home=hero+homeAbout+featured+homeWriting+section('demo',read('sample'),'dark')+trainingBlock+strip

const about=lead('About me','Banking & <i>biosystems.</i>','I’m Nethmi Shwetha, a second-year undergraduate in Sri Lanka. I’m interested in scientific research, laboratory innovation and the practical side of bringing new ideas to industry.',jumps([['Education & work','experience'],['Skills & languages','skills'],['Career interests','goals']]))+
section('experience',`<div class="split profile"><div>${picture('portrait','Nethmi Shwetha',true)}<div class="actions">${pdfLink('Nethmi-Shwetha.pdf','View my CV')}${path('LinkedIn',profile)}</div></div>
<div><small>Education & experience</small><h2>My <i>path.</i></h2>
<div class="timeline"><div class="event"><span>Year 2</span><div><h3>BBST (Hons) in Industrial Biosystems Technology</h3><p>University of Sri Jayewardenepura · Sri Lanka</p><p>Department of Biosystems Technology, Faculty of Technology</p></div></div>
<div class="event"><span>Oct 2024 – Mar 2025</span><div><h3>Trainee Banking Assistant</h3><p>Regional Development Bank · Ratnapura District</p><p>During this six-month internship I helped customers with savings account enquiries, processed transactions and maintained account records and documentation.</p></div></div></div>
</div></div>`)+section('skills',read('skills'),'mist')+section('goals',`<div class="story"><div><small>Career interests</small><h2>What comes <i>next?</i></h2></div><div><p>I want to explore how laboratories and industry can work together on sustainable technology. I’m particularly interested in opportunities that combine careful analysis, clear communication and customer service.</p>${path('Get in touch','#contact')}</div></div>`)+next('Research & lab work','research.html')

const research=lead('Research & coursework','Questions from the <i>lab.</i>','Explore three undergraduate practicals, the topics I’m studying and a separate interactive example built with simulated data.',jumps([['Lab work','projects'],['Research interests','interests'],['Data explorer','sample']]))+
section('projects',read('lab'))+section('interests',read('themes'),'dark')+section('sample',read('sample'),'mist')+next('Reports & downloads','reports.html')

const annual=`<div class="annual-intro"><div>${picture('solar','Solar panels overlooking palm trees')}<span>AI illustration</span></div><div><h3>A year of rooftop solar</h3><p>Explore daily readings for four fictional buildings in 2025. Each worked example includes monthly totals and a CSV. All readings are simulated and separate from my coursework.</p><a href="explorer/index.html" class="button">Explore the dataset</a></div></div>
<div class="annual">${scenarios.map(s=>`<article><div><small>Simulated · 2025</small><h3><a class="stretch" href="reports/${s.id}.html">${s.label} solar report</a></h3><p>${s.question}</p></div><div class="card-tools">${pdfLink('reports/'+s.id+'.pdf')}<a href="reports/${s.id}.csv" download>${icon('download')} CSV</a></div></article>`).join('')}</div>`
const reportPage=lead('Report library','Read the <i>results.</i>','Three coursework summaries and four sample energy reports. Read online, preview a PDF or download a copy.')+
section('library',`<div class="pills"><a href="#library" data-group="all">All 7</a><a href="#coursework" data-group="coursework">Lab work · 3</a><a href="#energy" data-group="energy">Sample data · 4</a></div>
<div id="coursework" data-set><h2>Laboratory <i>reports.</i></h2><p>Summaries of my practicals, adapted from LinkedIn. The images are AI illustrations.</p>${labCards}</div>
<div id="energy" data-set><h2>Sample <i>reports.</i></h2>${annual}</div>`)+next('Science writing','writing.html')
const writing=lead('Science journal','Notes on <i>science.</i>','Short reads adapted from my LinkedIn posts, with an index of the 22-part PCR Learning Series.',jumps([['Featured reads','reads'],['PCR archive','archive']]))+
section('reads',journal+`<p class="note">Editorial summaries of student writing. All journal covers are AI illustrations.</p>`)+
section('archive',`<small>Molecular biology</small><h2>PCR Learning <i>Series.</i></h2><p>Search 22 titles by topic, name or part number. The original posts are on LinkedIn.</p>
<div class="tools" hidden><label>Search titles<input type="search" placeholder="Try DNA or part 7" id="search"></label>
<label>Topic<select id="topic"><option value="0">All topics</option><option value="1">Origins</option><option value="2">PCR types</option><option value="3">Vocabulary</option><option value="4">Reading results</option></select></label>
<button type="button" id="reset" class="button outline">Clear filters</button></div>
<p id="count" role="status"></p><ol>${series.map((item,i)=>`<li value="${i+1}">${item}</li>`).join('')}</ol>
<div class="pages" hidden><button id="prev" class="button outline">Previous</button><span id="page" aria-live="polite"></span><button id="next" class="button outline">Next</button></div>
${path('Original posts on LinkedIn',profile+'recent-activity/all/')}`,'mist')+next('Illustrated gallery','gallery.html')

const visuals=lead('Illustrated gallery','A closer <i>look.</i>','Eight AI illustrations inspired by my coursework and reading. Open an image to explore the science behind it.')+
section('collection',`<div class="pills" hidden>${['All',...new Set(gallery.map(g=>g[2]))].map(label=>`<button>${label}</button>`).join('')}</div>
<div class="collection">${gallery.map(([image,title,category,caption,url],i)=>`<article data-category="${category}"><a href="media/${image}.webp" class="art" data-caption="${esc(caption)}"><div>${picture(image,title,i===0)}${icon('zoom')}</div><h3>${title}</h3></a>${path('Related work',url)}</article>`).join('')}</div>${galleryDialog}`)+next('Training & workshops','training.html')

const credentials=lead('Professional development','Training & <i>workshops.</i>','Four learning milestones across laboratory safety, molecular biology, intellectual property and energy conversion.')+
section('credentials',`<div class="split training"><figure>${picture('microscope','Microscope in sunlight',true)}<figcaption>AI illustration</figcaption></figure>${timeline(false)}</div>`)+next('Skills & languages','about.html#skills')

const make=(file,active,title,description,body,image)=>({file,active,title:title+' · Nethmi Shwetha',description,body,image})
export const pages=[
{file:'index',active:'Home',title:'Nethmi Shwetha — Industrial Biosystems Technology',description:'Undergraduate portfolio at the University of Sri Jayewardenepura. Explore laboratory work, science writing and renewable energy examples.',body:home},
make('about','About','About','Education, experience, skills and career interests.',about),
make('research','Research','Research and laboratory work','Laboratory practicals, research interests and interactive science charts.',research,'chromatography.webp'),
make('reports','Reports','Report library','Read seven summaries and worked examples online or download PDF and CSV files.',reportPage,'seaweed.webp'),
make('writing','Writing','Science journal','Read about spectroscopy, renewable energy, chromatography and genetics.',writing,'dna.webp'),
make('gallery','Gallery','Illustrated gallery','Explore eight AI illustrations of science and energy topics.',visuals,'fern.webp'),
make('training','Training','Training and workshops','Undergraduate workshops and training at the University of Sri Jayewardenepura and SciPraX EdTech.',credentials,'microscope.webp'),
...articles.map(({title,slug,topic,intro,body,image,related},i)=>{
  const more=articles[(i+1)%articles.length]
  return make(slug,'Writing',title,intro,section('story',`<article class="reader">${path('Science journal','writing.html')}<small>${topic}</small><h1>${title}</h1><p class="dek">${intro}</p>
  <div class="byline">${picture('portrait','')}<span>Nethmi Shwetha<br>Adapted from LinkedIn</span><button data-share class="round" aria-label="Share article">${icon('share')}</button><span role="status"></span></div>
  <figure>${picture(image,'',true)}<figcaption>AI illustration</figcaption></figure>
  ${body.map(([head,text])=>`<h2>${head}</h2><p>${text}</p>`).join('')}
  <div class="actions">${path(related[1],related[0])}${path('LinkedIn posts',profile+'recent-activity/all/')}</div></article>`)+next(more.title,more.slug+'.html'),image+'.webp')
})]
