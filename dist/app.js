// Page controls are enhancements to ordinary links, forms and disclosure elements.
const one=(selector,base=document)=>base.querySelector(selector)
const all=(selector,base=document)=>[...base.querySelectorAll(selector)]
const more=one('#more')
const directory=one('#directory')
const finder=one('input',directory)
const matches=one('.results',directory)
function find(){
  const words=finder.value.trim().toLowerCase().split(/\s+/)
  for(const link of matches.children)link.hidden=!words.every(word=>link.textContent.toLowerCase().includes(word))
  one('p',directory).hidden=!!one('a:not([hidden])',matches)
  matches.scrollTop=0
}
function showMenu(keyboard){
  if(directory.open)return
  more.open=false
  finder.value=''
  find()
  directory.showModal()
  if(keyboard||matchMedia('(pointer:fine)').matches)finder.focus()
}
finder.oninput=find
finder.onkeydown=e=>{
  if(e.key==='Enter')one('a:not([hidden])',matches)?.click()
}
for(const button of all('[data-open]'))button.onclick=()=>showMenu(false)
for(const popup of all('dialog')){
  one('[data-close]',popup).onclick=()=>popup.close()
  popup.onclick=e=>{
    if(e.target.closest('a'))popup.close()
    if(e.target!==popup)return
    const r=popup.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close()
  }
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&more.open){more.open=false;one('summary',more).focus()}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault()
    if(directory.open)directory.close()
    else if(!one('dialog[open]'))showMenu(true)
  }
})
function dismiss(e){if(!more.contains(e.target)||(e.type==='click'&&e.target.closest('a')))more.open=false}
document.addEventListener('click',dismiss)
document.addEventListener('focusin',dismiss)
addEventListener('pageshow',e=>{if(e.persisted)more.open=false})

const progress=one('#progress')
const back=one('.floating')
let pending=false
function refresh(){
  pending=false
  const fraction=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
  progress.style.transform='scaleX('+Math.max(0,Math.min(1,fraction))+')'
  back.hidden=scrollY<innerHeight*.8
}
function queue(){if(!pending){pending=true;requestAnimationFrame(refresh)}}
addEventListener('scroll',queue,{passive:true})
addEventListener('resize',queue)
addEventListener('load',refresh)
refresh()

// A direct PDF link also works with JavaScript off. Touch browsers use the native PDF viewer.
const preview=one('#preview')
const target=one('#document')
for(const link of all('[data-preview]')){
  link.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||matchMedia('(pointer:coarse)').matches||navigator.pdfViewerEnabled===false)return
    e.preventDefault()
    const frame=document.createElement('iframe')
    frame.src=link.href
    frame.title=link.href.split('/').pop()
    all('a',preview).forEach(a=>a.href=link.href)
    target.replaceChildren(frame)
    preview.showModal()
  }
}
preview.onclose=()=>target.replaceChildren()
const share=one('[data-share]')
if(share)share.onclick=async()=>{
  const status=share.nextElementSibling
  try{
    if(navigator.share)await navigator.share({title:document.title,url:location.href})
    else {await navigator.clipboard.writeText(location.href);status.textContent='Link copied'}
  }catch(error){
    if(error.name!=='AbortError')status.textContent=location.href
  }
}

if(one('#library')){
  const sets=all('[data-set]')
  const tabs=all('[data-group]')
  function showGroup(){
    const key=sets.find(node=>node.id===location.hash.slice(1))?.id||'all'
    for(const section of sets)section.hidden=key!=='all'&&section.id!==key
    for(const a of tabs){
      if(a.dataset.group===key)a.setAttribute('aria-current','true')
      else a.removeAttribute('aria-current')
    }
    if(tabs.some(a=>a.hash===location.hash))one('#library').scrollIntoView({behavior:'instant'})
    queue()
  }
  tabs.forEach(a=>a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return
    e.preventDefault()
    if(a.hash!==location.hash)history.pushState(null,'',a.hash)
    showGroup()
  })
  window.addEventListener('popstate',showGroup)
  window.addEventListener('load',showGroup)
  showGroup()
}
if(one('#collection')){
  const light=one('#lightbox')
  const image=one('#enlarged')
  const cards=all('.collection article')
  const filters=all('#collection .pills button')
  function filter(current){
    for(const b of filters)b.setAttribute('aria-pressed',String(current===b))
    for(const card of cards)card.hidden=current!==filters[0]&&current.textContent!==card.dataset.category
    queue()
  }
  filters.forEach(b=>b.onclick=()=>filter(b))
  one('#collection .pills').hidden=false
  filter(filters[0])
  let selected
  function view(card){
    const visible=cards.filter(c=>!c.hidden)
    selected=card
    image.src=one('.art',card).href
    image.alt=one('img',card).alt
    one('#position').textContent='AI illustration · '+(visible.indexOf(card)+1)+' of '+visible.length
    one('h3',light).textContent=one('h3',card).textContent
    one('p',light).textContent=one('.art',card).dataset.caption
    one('a',light).href=one('.inline',card).href
    one('.controls',light).hidden=visible.length===1
    if(!light.open)light.showModal()
  }
  function slide(step){
    const visible=cards.filter(c=>!c.hidden)
    view(visible[(visible.indexOf(selected)+step+visible.length)%visible.length])
  }
  for(const card of cards){
    one('.art',card).onclick=e=>{
      if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();view(card)}
    }
  }
  for(const b of all('[data-slide]'))b.onclick=()=>slide(+b.dataset.slide)
  light.onkeydown=e=>{
    if(e.key==='ArrowRight')slide(1)
    if(e.key==='ArrowLeft')slide(-1)
  }
  let x
  image.ontouchstart=e=>{x=e.touches[0].clientX}
  image.ontouchend=e=>{
    const dx=e.changedTouches[0].clientX-x
    if(Math.abs(dx)>55)slide(dx>0?-1:1)
  }
  const requested=cards.find(c=>one('.art',c).href.endsWith('/'+location.hash.slice(1)+'.webp'))
  if(requested)view(requested)
}

if(one('#projects')){
  const practicals=all('#projects details')
  const choices=one('#practical-switch')
  function choose(index){
    practicals.forEach((item,i)=>{
      item.hidden=i!==index
      item.open=i===index
      const title=one('summary',item)
      title.tabIndex=-1
      title.onclick=e=>e.preventDefault()
      choices.children[i].setAttribute('aria-pressed',String(i===index))
    })
    queue()
  }
  choices.hidden=false
  Array.from(choices.children).forEach((b,i)=>b.onclick=()=>choose(i))
  choose(0)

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
}
if(one('#archive')){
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
}
