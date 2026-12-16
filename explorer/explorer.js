const el=id=>document.getElementById(id)
const month=el('month'),metric=el('metric'),day=el('day'),records=el('records')
const months='January February March April May June July August September October November December'.split(' ')
months.forEach((name,i)=>month.add(new Option(name,i+1)))
const buildings=energyData()
let rows,column,unit,url,page=0
const size=7
const views=[el('plot'),records,el('quiz')]
const tabs=[...document.querySelectorAll('.modes button')]
function view(index){
  views.forEach((area,i)=>{
    area.hidden=i!==index
    tabs[i].setAttribute('aria-pressed',String(i===index))
  })
  table()
}
tabs.forEach((button,i)=>button.onclick=()=>view(i))
const paths=document.querySelectorAll('path'),lines=document.querySelectorAll('line')
function inspect(){
  const i=+day.value
  const x=900*i/(rows.length-1)
  lines[1].setAttribute('x1',x)
  lines[1].setAttribute('x2',x)
  const label=rows[i][0]+' · '+rows[i][column].toFixed(1)+' '+unit
  el('reading').value=label
  day.setAttribute('aria-valuetext',label)
}
function table(){
  if(records.hidden)return
  const pages=Math.ceil(rows.length/size)
  el('pages').textContent=(page+1)+' / '+pages
  el('next').disabled=page+1===pages
  el('prev').disabled=page===0
  document.querySelector('tbody').innerHTML=rows.slice(page*size,(page+1)*size).map(row=>'<tr>'+row.map((v,i)=>'<td>'+(i?v.toFixed(1):v)+'</td>').join('')+'</tr>').join('')
}
function draw(){
  column=metric.selectedIndex+1
  unit=column===4?'h':'kWh'
  const values=rows.map(r=>r[column])
  const low=Math.min(...values),high=Math.max(...values)
  const floor=Math.min(0,Math.floor(low)),ceiling=Math.ceil(high)
  const y=v=>220*(ceiling-v)/(ceiling-floor)
  const coords=values.map((v,i)=>(900*i/(rows.length-1)).toFixed(2)+','+y(v).toFixed(2)).join(' ')
  paths[0].setAttribute('d','M'+coords+' L900,220 0,220Z')
  paths[1].setAttribute('d','M'+coords)
  for(const attr of ['y1','y2'])lines[0].setAttribute(attr,y(0))
  const stats=[values.reduce((a,b)=>a+b)/values.length,low,high]
  document.querySelectorAll('strong').forEach((s,i)=>s.textContent=stats[i].toFixed(1)+' '+unit)
  el('scale').textContent=floor+' to '+ceiling+' '+unit
  el('days').textContent=rows.length+' days'
  el('first').textContent=rows[0][0]
  el('last').textContent=rows.at(-1)[0]
  inspect()
}
function period(){
  page=0
  const selected=el('building')
  rows=buildings[selected.selectedIndex].filter(r=>!+month.value||+r[0].slice(5,7)===+month.value)
  day.max=rows.length-1
  day.value=0
  draw()
  table()
  questions()
  if(url)URL.revokeObjectURL(url)
  const csv='simulated_building,date,solar_kWh,use_kWh,net_kWh,sunshine_hours\r\n'+rows.map(row=>selected.value+','+row.join(',')).join('\r\n')
  url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}))
  el('csv').href=url
  el('csv').download='simulated-energy-'+selected.value.toLowerCase()+'-'+rows[0][0]+'.csv'
}
el('building').onchange=month.onchange=period
metric.onchange=draw
day.oninput=inspect
el('prev').onclick=()=>{page--;table()}
el('next').onclick=()=>{page++;table()}
const options=new URLSearchParams(location.search)
const site=['house','library','workshop','school'].indexOf(options.get('building'))
if(site>=0)el('building').selectedIndex=site
if(+options.get('month')>=1&&+options.get('month')<=12)month.value=String(+options.get('month'))
view(0)
period()
el('panel').hidden=false

const chart=document.querySelector('svg')
chart.addEventListener('click',event=>{
  const rect=chart.getBoundingClientRect()
  day.value=Math.round((event.clientX-rect.left)/rect.width*(rows.length-1))
  inspect()
})
function questions(){
  const peak=Math.max(...rows.map(r=>r[1]))
  const sun=Math.max(...rows.map(r=>r[4]))
  const brightest=rows.filter(r=>r[4]===sun)
  const best=rows.filter(r=>r[1]===peak)
  const count=rows.filter(r=>r[3]>0).length
  const net=rows.reduce((sum,r)=>sum+r[3],0)
  el('peak').textContent=best.map(r=>r[0]).join(', ')+' · '+peak.toFixed(1)+' kWh. Compare the daily generation values in the table.'
  el('surplus').textContent=count+' of '+rows.length+' days ('+Math.round(count/rows.length*100)+'%) had a positive energy balance.'
  el('balance').textContent=net.toFixed(1)+' kWh. This is the sum of all daily differences between generation and use in this period.'
  el('sunny').textContent=(brightest.some(r=>best.includes(r))?'Yes. ':'No. ')+brightest.map(r=>r[0]+' had '+sun+' hours of sunshine and generated '+r[1]+' kWh.').join(' ')+' The simulated output per hour varies by day.'

}
