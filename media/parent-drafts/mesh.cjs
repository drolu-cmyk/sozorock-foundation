const fs=require('node:fs'),T=require('three'),topo=require('topojson-client')
const d=require('us-atlas/counties-albers-10m.json')
// The contiguous country only. County outlines indicate geography, never a service area.
const continental=(id)=>![2,15,60,66,69,72,78].includes(+id)
const outlines=topo.merge(d,d.objects.states.geometries.filter(s=>continental(s.id))).coordinates
const rings=outlines.map(feature=>feature[0]).filter(ring=>ring.length>6).sort((a,b)=>b.length-a.length)
const maxX=Math.max(...rings[0].map(p=>p[0])),minX=Math.min(...rings[0].map(p=>p[0])),minY=Math.min(...rings[0].map(p=>p[1])),maxY=Math.max(...rings[0].map(p=>p[1]))
const cx=(maxX+minX)/2,cy=(maxY+minY)/2,sc=6.65/(maxX-minX)
const pt=xy=>new T.Vector2((xy[0]-cx)*sc,(cy-xy[1])*sc)
const plates=[],tri=[]
for(const r of rings) {
 let pts=r.map(pt).filter((v,i,a)=>i===0||v.distanceTo(a[i-1])>.002)
 if(pts.length<3)continue
 const idx=T.ShapeUtils.triangulateShape(pts,[])
 const vv=pts.map(p=>p.toArray())
 for(const [a,b,c] of idx)tri.push([...vv[a],...vv[b],...vv[c]])
 plates.push(vv)
}
const settings=[minX,maxX,minY,maxY,cx,cy,sc]
const encoded=[]
for(const [key,counties] of [['counties',true],['states',false]]){
 const lines=topo.mesh(d,d.objects[key],(a,b)=>a!==b&&continental(counties?a.id.slice(0,2):a.id)).coordinates
 const path=lines.map(l=>l.map(p=>pt(p).toArray())).filter(l=>l.length>=2)
 encoded.push(path)
}
const sets=[plates,...encoded]
fs.writeFileSync("prep/map.txt",[tri.length,...tri.map(r=>r.join(" ")),...sets.flatMap(g=>[g.length,...g.map(a=>a.length+" "+a.flat().join(" "))])].join("\n"))
console.log(settings,tri.length,sets.map(x=>x.length))
