const progress=document.createElement('div')
progress.className='reading'
const topLink=document.createElement('a')
topLink.href='#top'
topLink.className='backtop'
topLink.textContent='Back to top'
document.documentElement.id='top'
document.body.append(progress,topLink)
function refresh(){
  topLink.hidden=scrollY<420
  progress.style.width=(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%'
}
addEventListener('scroll',refresh,{passive:true})
addEventListener('resize',refresh)
refresh()
