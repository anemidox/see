const menu=document.querySelector('button'), links=document.querySelector('nav')
function toggle(open){
  links.classList.toggle('show',open)
  menu.setAttribute('aria-expanded',open)
}
menu.onclick=()=>toggle(!links.classList.contains('show'))
links.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('show')){toggle(false);menu.focus()}})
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
function dismiss(event){
  if(!links.contains(event.target)&&!menu.contains(event.target))toggle(false)
}
document.addEventListener('pointerdown',dismiss)
document.addEventListener('focusin',dismiss)

// Index the published titles without fetching LinkedIn or sending queries.
const search=document.querySelector('#search')
const topic=document.querySelector('#topic')
const titles=[...document.querySelectorAll('#archive li')]
function filterPosts(){
  const query=search.value.trim().toLowerCase()
  let found=0
  for(const item of titles){
    const group=[5,11,18,22].findIndex(end=>item.value<=end)+1
    item.hidden=(+topic.value!==0 && +topic.value!==group) ||
      !('part '+item.value+' '+item.textContent.toLowerCase()).includes(query)
    if(!item.hidden)found++
  }
  document.querySelector('#count').textContent=found?found+' of 22 posts':'No matches. Try another topic or clear the filters.'
}
document.querySelector('.tools').hidden=false
search.oninput=topic.onchange=filterPosts
document.querySelector('#reset').onclick=()=>{
  search.value=''
  topic.value='0'
  filterPosts()
  search.focus()
}
filterPosts()

// Keep navigation in sync with the section below the sticky header.
const sections=[...document.querySelectorAll('main>section')]
let pending=false
function markSection(){
  pending=false
  const bottom=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2
  const active=bottom?sections.at(-1):sections.findLast(s=>s.getBoundingClientRect().top<=Math.max(100,innerHeight*.25))
  for(const link of links.children){
    if(active && link.hash==='#'+active.id){
      if(!link.hasAttribute('aria-current'))link.setAttribute('aria-current','location')
    }else if(link.hasAttribute('aria-current'))link.removeAttribute('aria-current')
  }
}
function queueSection(){
  if(!pending){pending=true;requestAnimationFrame(markSection)}
}
addEventListener('scroll',queueSection,{passive:true})
addEventListener('resize',queueSection)
markSection()
