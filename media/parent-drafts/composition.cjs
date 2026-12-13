const fs=require('node:fs')
const {interpolate,Easing}=require('remotion')
const reels=require('./scripts.json')
const pad=n=>String(n).padStart(2,'0')
const code=n=>{ const ms=Math.round(n*1000);return '00:'+pad(Math.floor(ms/60000))+':'+pad(Math.floor(ms/1000)%60)+'.'+String(ms%1000).padStart(3,'0') }
const ease=Easing.bezier(.35,0,.45,1)
const curve=(t,a,b)=>interpolate(t,[a,b],[0,1],{easing:ease,extrapolateLeft:'clamp',extrapolateRight:'clamp'})
// Balance each cue at a phrase boundary before breaking it into two lines.
function cues(shot){
 const {start,end}=shot,words=shot.line.replaceAll('A I','AI').split(' ')
 const score=Array(words.length+1).fill(1e6),next=[];score[words.length]=0
 for(let a=words.length-1;a>=0;a--)for(let b=a+1;b<=words.length;b++){
  const line=words.slice(a,b).join(' ')
  if(line.length>61)break
  const cost=(line.length-47)**2/40+(b<words.length?(/[.?]$/.test(line)?-4:/[,;]$/.test(line)?-2:6):0)+(line.length<15?11:0)+score[b]
  if(cost<score[a]){score[a]=cost;next[a]=b}
 }
 let list=[],rel=0
 for(let i=0;i<words.length;i=next[i]){
  const part=words.slice(i,next[i]).join(' '),mass=part.length+7
  list.push({a:rel,b:rel+mass,line:part});rel+=mass
 }
 // Keep articles with their nouns and make short questions their own beats.
 const breaks={
  laptop:['that visit.','open it?','mentors'],
  cards:['helps decide','appointment,','the decision?'], day:['questions.'],
  prep:['bring?'],folder:['also seeks sponsors','year of access.'],
  keys:['needs answered.'],review:['should help,','should decide'],
  cohort:['Capacity program','mentors together','security projects.'],
  voices:['forums bring','educators,'],clock:['Kaspersky reported','a Microsoft fix.'],
  edition2:['for employers','higher premiums?']
 }[shot.frame]
 if(breaks){
  let tail=words.join(' ');list=[];rel=0
  for(const phrase of [...breaks,null]){
   const at=phrase===null ? tail.length : tail.indexOf(phrase)
   if(at<0) throw Error("Missing caption boundary "+phrase)
   const part=tail.slice(0,at+(phrase?.length ?? 0)),mass=part.length+7
   list.push({a:rel,b:rel+mass,line:part});rel+=mass
   tail=tail.slice(part.length).trim()
  }
 }
 let dur=end-start-.38
 return list.map(c=>({start:start+.18+dur*c.a/rel,end:start+.18+dur*c.b/rel,line:c.line}))
}
for(const r of reels) {
 const shots=r.shots;let timeline=[],sub=[],data=[]
 for(const s of shots) {
  if (s.start*24!==timeline.length || s.end<=s.start) throw Error('Invalid shot '+s.frame)
  const captions=r.code==='F1'?[]:cues(s)
  sub.push(...captions)
  const src=({clock:'Kaspersky, December 2026',issue:'December 11, 2026',edition:'December 2026',pay:'US Bureau of Labor Statistics, November 6, 2026',application:'Illustrative example',identity:'Training example',privacy:'Example   /   SozoRock, December 2026',change:'Example   /   SozoRock, December 2026',gap:'Example   /   SozoRock, December 2026'})[s.frame]||''
  data.push([s.start,s.end,s.frame,s.overlay,src].join('|'))
  for(let i=s.start*24;i<s.end*24;i++){
   let t=i/24-s.start,d=s.end-s.start,u=t/d
   // Camera progress, title and cue timing share a common timebase.
   let m=curve(u,0,1),move=.55*u+.45*m
   let shift=s.start===0?0:curve(t,0,.54)-1
   let cue=sub.findIndex(c=>i/24>=c.start&&i/24<c.end)
   timeline.push([move,shift,cue].map(x=>Number(x.toFixed(6))).join(" "))
  }
 }
 if (timeline.length!==r.duration*24) throw Error('Invalid duration '+r.code)
 fs.writeFileSync('prep/'+r.code+'.txt',data.join('\n')+'\n')
 fs.writeFileSync('prep/'+r.code+'.timing',timeline.join('\n')+'\n')
 if(sub.length){
  fs.writeFileSync('prep/'+r.code+'.lines',sub.map(c=>c.line).join('\n')+'\n')
  fs.writeFileSync('render/'+r.code+'.vtt','WEBVTT\n\n'+sub.map(c=>code(c.start)+' --> '+code(c.end)+'\n'+c.line+'\n').join('\n'))
 }
 console.log(r.code,timeline.length,sub.length)
}
