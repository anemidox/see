import energyData from '../explorer/data.js'

const sites=[
  ['House','How often did a household generate enough solar electricity to cover a full day of use?'],
  ['Library','What happens to daily surplus when the library uses less electricity on weekends?'],
  ['Workshop','How does a workshop with high, relatively steady demand perform across the year?'],
  ['School','How does a school’s lighter weekend schedule affect the energy balance?']
]
const data=energyData()
const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
const total=(rows,i)=>rows.reduce((n,row)=>n+Math.round(10*row[i]),0)/10
const fmt=n=>n.toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1})
const mean=rows=>fmt(total(rows,3)/rows.length)
export const scenarios=sites.map(([label,question],i)=>{
  const id=label.toLowerCase()
  const rows=data[i]
  const surplus=rows.filter(r=>r[3]>=0).length
  const monthly=months.map((m,j)=>{
    const part=rows.filter(row=>+row[0].slice(5,7)===j+1)
    return [m,total(part,1),total(part,2),total(part,3)]
  })
  const max=Math.max(...monthly.map(m=>Math.abs(m[3])))
  const peak=monthly.reduce((a,b)=>a[3]>b[3]?a:b)
  const weekend=r=>[0,6].includes(new Date(r[0]).getUTCDay())
  const csv='simulated_building,month,solar_kWh,use_kWh,net_kWh\r\n'+monthly.map(m=>[label,...m].join(',')).join('\r\n')
  return {id,label,question,rows,surplus,monthly,max,peak,csv,weekendMean:mean(rows.filter(weekend)),weekdayMean:mean(rows.filter(r=>!weekend(r)))}
})

export function energyReport(s){
  const {id,label,question,rows,surplus,monthly,max,peak,weekendMean,weekdayMean}=s
  return `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${label} · Simulated solar energy report</title>
<meta name="description" content="2025 solar generation and demand for a fictional ${id}. Interactive monthly readings, annual balance and downloadable sample data.">
<link rel="stylesheet" href="../fonts/type.css" media="screen">
<meta name="theme-color" content="#101932">
<style>
*{box-sizing:border-box}
body{font:1rem/1.55 "DM Sans",Arial,sans-serif;color:#152141;background:#f8f9fe;margin:auto;padding:0 5vw 48px;max-width:980px}
nav,footer{display:flex;gap:8px;justify-content:space-between;align-items:center;flex-wrap:wrap}
nav{position:sticky;top:0;background:#f8f9fe;padding:12px 0;border-bottom:1px solid #dbe0ee;z-index:1}
a{color:#5346ab;font-weight:bold;text-underline-offset:4px}
nav a,footer a{font-size:.9rem;display:inline-flex;align-items:center;border:1px solid #b5c1df;border-radius:30px;padding:0 16px;min-height:44px;text-decoration:none}
nav a:last-child,footer a:first-child{background:#101932;color:white}
small{display:block;text-transform:uppercase;letter-spacing:1.6px;font-weight:bold;margin:32px 0 12px}
h1,h2{font:clamp(2.35rem,6vw,4rem)/1 Newsreader,Georgia,serif;letter-spacing:-.035em;margin:14px 0}
h2{font-size:1.65rem;margin-top:28px}
p{margin:10px 0 16px}
.stats{background:#101932;color:white;border-radius:18px;padding:20px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px}
b{display:block;color:#7be9d6;font:clamp(1.25rem,3vw,2rem) Newsreader,Georgia,serif}
table{width:100%;font-size:.95rem;font-variant-numeric:tabular-nums;border-collapse:collapse}
th,td{padding:10px 0;text-align:right;border-bottom:1px solid #dbe0ee}
th:first-child{text-align:left}
td:last-child{width:28%;background:linear-gradient(90deg,transparent 49.6%,#b5c1df 49.6% 50.4%,transparent 50.4%)}
span{display:block;height:10px;border-radius:3px;background:#157a73;margin-left:50%}
.negative{background:#b45b31}
footer{margin-top:24px}
@media(max-width:600px){table{font-size:.84rem}td:last-child{width:14%}.stats{font-size:.875rem;padding:14px}.stats div:last-child{flex-basis:100%}nav a,footer a{font-size:.84rem;padding:0 10px}}
@page{size:A4;margin:15mm}
@media print{body{padding:0;background:white;font-size:10pt}nav,footer{display:none}table{font-size:10pt}td,th{padding:4px 0}h1{font-size:28pt}h2{font-size:16pt}small{margin-top:0}.stats,span,td{print-color-adjust:exact}b{font-size:18pt}}
@media screen{html{scroll-padding-top:78px}body{padding-bottom:52px}.reading{height:3px;position:fixed;top:0;left:0;background:#7464db;z-index:4;width:0}.backtop{position:fixed;right:18px;bottom:16px;display:grid;place-items:center;height:44px;padding:0 14px;border-radius:24px;color:white;background:#152141;text-decoration:none;font:bold 14px "DM Sans",Arial,sans-serif}.backtop[hidden]{display:none}}
@media print{.backtop,.reading{display:none}}
@media screen{
nav a,footer a{font-weight:600}
nav a:focus-visible,footer a:focus-visible{outline:3px solid #7464db;outline-offset:2px}
nav a:hover,footer a:hover{background:#e6eafb;color:#152141}
.backtop:hover{background:#5346ab}
}
@media screen and (max-width:375px){nav a{font-size:.78rem;padding-inline:9px}}
</style><script defer src="../reader.js"></script>
<nav><a href="../reports.html#energy">← Sample reports</a><a href="${id}.pdf" download>Download PDF</a></nav>
<main><small>Simulated data · 2025</small>
<h1>${label} solar report</h1><p>${question}</p>
<div class="stats"><div>Solar generation<b>${fmt(total(rows,1))} kWh</b></div><div>Electricity use<b>${fmt(total(rows,2))} kWh</b></div><div>Annual balance<b>${fmt(total(rows,3))} kWh</b></div></div>
<h2>What the year shows</h2>
<p>Generation met or exceeded daily demand on ${surplus} of 365 days. The average daily balance was ${weekdayMean} kWh on weekdays and ${weekendMean} kWh on weekends. ${peak[0]} had the highest monthly balance at ${fmt(peak[3])} kWh.</p>
<h2>Monthly totals in kWh</h2>
<p>Choose a month to explore its daily readings. Bars to the left of centre show a deficit. Bars to the right show a surplus.</p>
<table><thead><tr><th>Month</th><th>Solar</th><th>Use</th><th>Net</th><th aria-label="Balance chart"></th></tr></thead><tbody>
${monthly.map(([m,g,u,n],i)=>{
 const width=48*Math.abs(n)/max
 return `<tr><th scope="row"><a href="../explorer/index.html?building=${id}&amp;month=${i+1}">${m}</a></th><td>${fmt(g)}</td><td>${fmt(u)}</td><td>${fmt(n)}</td><td><span class="${n<0?'negative':''}" style="width:${width}%;margin-left:${n<0?50-width:50}%"></span></td></tr>`
}).join('')}
</tbody></table>
<h2>About the data</h2><p>This fictional building shares the same simulated weather as the three other scenarios. Net energy is generation minus use. Daily totals do not show when power was needed, so a daily surplus does not imply independence from the grid.</p>
</main><footer><a href="../explorer/index.html?building=${id}">Explore daily data</a><a href="${id}.csv" download>Monthly CSV</a></footer></html>`
}
