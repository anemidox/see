const slider=document.querySelector('#front')
// Rf is stored in thousandths. Compute distance in micrometres.
let distance=(front,rf)=>front*rf
function update(){
  document.querySelector('#size').value=slider.value+' mm'
  for(const row of document.querySelectorAll('[data-rf]')){
    const mm=distance(+slider.value,+row.dataset.rf)/1000
    row.querySelector('output').value=mm.toFixed(2)+' mm'
    row.querySelector('b').style.width=mm/45*100+'%'
  }
}
slider.oninput=update
update()
// (func (export "mul") (param i32 i32) (result i32) local.get 0 local.get 1 i32.mul)
if(window.WebAssembly) WebAssembly.instantiate(new Uint8Array([
0,97,115,109,1,0,0,0,1,7,1,96,2,127,127,1,127,3,2,1,0,
7,7,1,3,109,117,108,0,0,10,9,1,7,0,32,0,32,1,108,11
])).then(({instance})=>{distance=instance.exports.mul;update()}).catch(update)

// Index the published titles without fetching LinkedIn or sending queries.
const search=document.querySelector('#search')
const topic=document.querySelector('#topic')
const titles=[...document.querySelectorAll('#archive li')]
const prev=document.querySelector('#prev'),next=document.querySelector('#next')
let offset=0
const narrow=matchMedia('(max-width:700px)')
function filterPosts(move=0){
  const query=search.value.trim().toLowerCase()
  const results=titles.filter(item=>{
    const group=[5,11,18,22].findIndex(end=>item.value<=end)+1
    return (!+topic.value || +topic.value===group) &&
      ('part '+item.value+' '+item.textContent.toLowerCase()).includes(query)
  })
  const size=narrow.matches?4:10
  offset=move?Math.max(0,offset+move*size):0
  for(const item of titles)item.hidden=true
  for(const item of results.slice(offset,offset+size))item.hidden=false
  const found=results.length
  document.querySelector('#count').textContent=found?found+' of 22 posts':'No matches. Try another topic or clear the filters.'
  document.querySelector('.pages').hidden=found<=size
  document.querySelector('#page').textContent=(offset/size+1)+' / '+Math.ceil(found/size)
  prev.disabled=!offset
  next.disabled=offset+size>=found
}
prev.onclick=()=>filterPosts(-1)
next.onclick=()=>filterPosts(1)
narrow.addEventListener('change',()=>filterPosts())
document.querySelector('.tools').hidden=false
search.oninput=topic.onchange=()=>filterPosts()
document.querySelector('#reset').onclick=()=>{
  search.value=''
  topic.value='0'
  filterPosts()
  search.focus()
}
filterPosts()

const panels=[...document.querySelectorAll('main>section')]
const names={
  home:'Home',about:'About & experience',interests:'Research interests',projects:'Lab work',
  reports:'Lab reports',energy:'Solar reports',writing:'Science writing',archive:'Post archive',sample:'Solar data demo',
  credentials:'Training',skills:'Skills & languages',contact:'Contact'
}
const shortcuts={about:'education internship banking',projects:'chromatography practical lab work',
  sample:'energy chart csv',credentials:'certificates workshops',archive:'pcr posts index',contact:'linkedin'}
const dialog=document.querySelector('#directory')
const finder=document.querySelector('#find')
const matches=document.querySelector('#matches')
const nothing=document.querySelector('#nothing')
function addResult(label,url,keywords=''){
  const a=document.createElement('a')
  a.href=url
  a.textContent=label
  a.dataset.text=(label+' '+keywords).toLowerCase()
  matches.append(a)
}
for(const panel of panels)addResult(names[panel.id],'#'+panel.id,shortcuts[panel.id])
for(const card of document.querySelectorAll('.reports article')){
  addResult(card.querySelector('h3').textContent,card.querySelector('a').getAttribute('href'),card.querySelector('small').textContent)
}
for(const card of document.querySelectorAll('.annual article')){
  const link=card.querySelector('a')
  addResult(link.textContent+' · simulated data',link.getAttribute('href'),'annual solar energy CSV PDF')
}
addResult('Download CV','Nethmi-Shwetha.pdf','resume')
matches.lastChild.download=''
function find(){
  const words=finder.value.toLowerCase().trim().split(/\s+/)
  for(const link of matches.children)link.hidden=!words.every(w=>link.dataset.text.includes(w))
  nothing.hidden=!!matches.querySelector('a:not([hidden])')
  matches.scrollTop=0
}
finder.oninput=find
finder.onkeydown=e=>{
  if(e.key==='Enter')matches.querySelector('a:not([hidden])')?.click()
}
function showMenu(keyboard=false){
  finder.value=''
  find()
  dialog.showModal()
  if(keyboard)finder.focus()
}
document.querySelectorAll('.open-menu').forEach(b=>b.onclick=()=>showMenu())
document.querySelector('#close').onclick=()=>dialog.close()
dialog.onclick=event=>{
  if(event.target.closest('a'))dialog.close()
  if(event.target===dialog){
    const r=dialog.getBoundingClientRect()
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()
  }
}
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault()
    if(dialog.open)dialog.close()
    else showMenu(true)
  }
})

// Each section is directly linkable and the browser back button restores the last section.
function route(focus){
  const active=panels.find(s=>'#'+s.id===location.hash)||panels[0]
  for(const panel of panels)panel.hidden=panel!==active
  const key=({archive:'writing',energy:'reports'})[active.id]||active.id
  for(const a of document.querySelectorAll('nav a,#matches a')){
    if(a.hash==='#'+(a.closest('nav')?key:active.id))a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  }
  document.querySelector('.dock button').classList.toggle('current',!document.querySelector('.dock a[aria-current]'))
  document.title='Nethmi Shwetha · '+(key==='home'?'Biosystems Technology':names[active.id])
  if(focus){
    active.tabIndex=-1
    active.focus({preventScroll:true})
  }
  window.scrollTo({top:0,behavior:'instant'})
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
window.addEventListener('hashchange',()=>route(true))
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]')
  if(link && link.hash===location.hash)route(true)
})
document.body.classList.add('screens')
route(false)

// Keep all experiments within reach above the chart.
const practicals=document.querySelectorAll('#projects details')
const choices=document.querySelector('#practical-switch')
function choosePractical(index){
  practicals.forEach((item,i)=>{
    item.hidden=i!==index
    item.open=i===index
    item.querySelector('summary').inert=true
    choices.children[i].setAttribute('aria-pressed',String(i===index))
  })
}
choices.hidden=false
Array.from(choices.children).forEach((button,i)=>button.onclick=()=>choosePractical(i))
choosePractical(0)

// Keep long interest descriptions compact on narrow screens.
const phone=narrow
const interests=[...document.querySelectorAll('#interests article')]
function layoutInterests(){
  for(const [i,card] of interests.entries()){
    if(phone.matches&&!card.querySelector('details')){
      const section=document.createElement('details')
      const summary=document.createElement('summary')
      summary.append(card.querySelector('h3'))
      section.append(summary,...card.childNodes)
      section.name='interests'
      section.open=i===0
      card.append(section)
    }else if(!phone.matches&&card.querySelector('details')){
      card.replaceChildren(card.querySelector('h3'),card.querySelector('p'),card.querySelector('a'))
    }
  }
}
phone.addEventListener('change',layoutInterests)
layoutInterests()
