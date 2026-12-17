export function render(report, next) {
  const {id,title,intro,area,sections}=report
  return `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} — Nethmi Shwetha</title>
<meta property="og:image" content="https://see.dhanuja.me/media/nethmi-shwetha.jpg">
<link rel="stylesheet" href="../fonts/type.css" media="screen">
<meta name="theme-color" content="#101932">
<style>
*{box-sizing:border-box}
body{margin:0;color:#152141;background:#f8f9fe;font:17px/1.58 "DM Sans",Arial,sans-serif}
main{max-width:760px;margin:auto;padding:32px 6% 64px;box-sizing:content-box}
nav,footer,aside{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
a{color:#5346ab;text-underline-offset:5px}
aside{justify-content:flex-start;border-block:1px solid #dbe0ee;padding:18px 0;font-size:15px}
img{width:56px;height:56px;border-radius:50%}
small{display:block;margin:60px 0 16px;letter-spacing:2px;text-transform:uppercase;color:#5346ab;font-weight:bold}
h1{font:clamp(40px,6vw,70px)/1.04 Newsreader,Georgia,serif;letter-spacing:-.04em;margin:0}
h1+p{font:24px/1.36 Newsreader,Georgia,serif}
h2{font:28px Newsreader,Georgia,serif;margin:32px 0 6px}
p{margin:0 0 18px}h1+p{margin-top:18px}
footer{border-top:1px solid #dbe0ee;margin-top:32px;padding-top:22px}
figure{margin:22px 0 0;position:relative}
figure img{width:100%;height:clamp(155px,24vw,280px);object-fit:cover;display:block;border-radius:18px}
figcaption{position:absolute;bottom:10px;right:10px;color:white;background:#101932ce;border-radius:12px;padding:3px 10px;font-size:.8rem}
nav{z-index:1}
@media screen{
main{padding-top:0}
nav{position:sticky;top:0;background:#f8f9fe;border-bottom:1px solid #dbe0ee;padding-block:10px}
nav a,footer a{display:inline-flex;align-items:center;padding-inline:15px;min-height:44px;border:1px solid #b5c1df;border-radius:30px;text-decoration:none;font:600 .92rem "DM Sans",Arial,sans-serif}
nav a[download]{background:#101932;color:white;border-color:transparent}
small{margin-top:32px}
aside>div{flex:1}
:focus-visible{outline:3px solid #7464db;outline-offset:3px}
}
@media screen and (max-width:600px){
main{padding-inline:5%}
body{font-size:1rem;line-height:1.5}
nav,footer{gap:6px}
small{font-size:.77rem;letter-spacing:1.4px}
h1{font-size:clamp(2rem,9vw,3rem)}
h1+p{font-size:1.25rem}
aside{font-size:.88rem}
nav a,footer a{font-size:.85rem;padding-inline:12px}
h2{font-size:1.45rem;margin-top:20px}
}
@page{size:A4;margin:20mm}
@media print{figure,nav,footer{display:none}body{font-size:11pt;background:white}main{padding:0}small{margin-top:0}h1{font-size:32pt}h1+p{font-size:15pt}h2{font-size:16pt;margin-top:16px}}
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
<main><nav><a href="../reports.html">← All reports</a><a download href="${id}.pdf">Download PDF</a></nav>
<small>${area} · Practical summary</small><h1>${title}</h1><p>${intro}</p>
<aside><img src="../media/portrait.webp" alt=""><div>Based on <a href="https://www.linkedin.com/in/nethmi-shwetha-b63365310/recent-activity/all/">Nethmi Shwetha’s LinkedIn post</a><br>Portfolio summary of undergraduate coursework</div></aside>
<figure><img src="../media/${id}.webp" alt=""><figcaption>AI illustration</figcaption></figure>
${sections.map(([heading,body])=>`<h2>${heading}</h2><p>${body}</p>`).join('\n')}
<footer><a href="../research.html#projects">Lab work</a><a href="${next.id}.html">Next · ${next.area}</a></footer></main></html>`
}
