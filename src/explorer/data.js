function energyData(){
  let seed=127
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  const round=n=>Math.round(n*10)/10
  const year=Array.from({length:365},(_,i)=>{
    const date=new Date(Date.UTC(2025,0,i+1)).toISOString().slice(0,10)
    const sun=round(5.5+Math.sin(i/58)*1.8+5*(random()-.5))
    const solar=round(sun*(3.1+random()))
    const use=round(14+random()*10)
    return [date,solar,use,round(solar-use),sun]
  })
  // All buildings share the same synthetic weather series.
  const buildings=[year,...[[2.1,1.65,.55],[3,3.2,.85],[2.5,2.4,.32]].map(([capacity,demand,weekend])=>
    year.map(([date,generation,usage,,sun])=>{
      const closed=[0,6].includes(new Date(date).getUTCDay())
      const solar=round(generation*capacity)
      const use=round(usage*demand*(closed?weekend:1))
      return [date,solar,use,round(solar-use),sun]
    })
  )]
  return buildings
}
if(typeof module!=="undefined")module.exports=energyData
