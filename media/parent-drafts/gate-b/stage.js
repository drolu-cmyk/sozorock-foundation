import * as T from './node_modules/three/build/three.module.js'
const N='#071D3B',B='#0644AD',M='#6E9BDF',L='#A9C6F0',W='#FFFFFF',R='#0B2F6E',P='#EFF5FF',pi=Math.PI
const film=document.querySelector('canvas'),c=film.getContext('2d'),ease=x=>(1-Math.cos(pi*Math.min(1,Math.max(0,x))))/2
let i,plan,road,states,cues,scene,cam,renderer,g,actors,key,ratio
function rect(x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function text(s,x,y,size,col=W,align='left',width=860,bold=true){
 c.font=(bold?'700 ':'400 ')+size+'px SR';c.textAlign=align;c.fillStyle=col
 let len=c.measureText(s).width;if(len>width)c.font=(bold?'700 ':'400 ')+size*width/len+'px SR'
 c.fillText(s,x,y)
}
function center(s,y,z,col=W,w=858){text(s,480,y,z,col,'center',w)}
function obj(geo,col,x=0,y=0,z=0,parent=g){
 let o=new T.Mesh(geo,new T.MeshStandardMaterial({color:col,roughness:.46,metalness:.08}));o.position.set(x,y,z);parent.add(o);return o
}
function box(x,y,z,w,d,h,col=W,p=g){return obj(new T.BoxGeometry(w,d,h),col,x,y,z,p)}
function disk(x,y,z,r,h,col){let o=obj(new T.CylinderGeometry(r,r,h,72),col,x,y,z);o.rotation.x=pi/2;return o}
function group(){let a=new T.Group();g.add(a);return a}
function rod(a,b,r,col){let v=a.map((e,j)=>(e+b[j])/2),d=new T.Vector3(...b).sub(new T.Vector3(...a));let o=obj(new T.CylinderGeometry(r,r,d.length(),10),col,...v);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
function view(x,y,z,a,b,h,angle=34){cam.position.set(x,y,z);cam.up.set(0,0,1);cam.lookAt(a,b,h);cam.fov=angle;cam.updateProjectionMatrix()}
function reset(k){
 if(key===k)return false
 key=k;if(g)g.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
 scene=new T.Scene();scene.background=new T.Color(N);g=groupRoot();actors=[]
 let sun=new T.DirectionalLight(0xffffff,2.05);sun.position.set(-4,-5,8);scene.add(sun,new T.HemisphereLight(0xeef5ff,0x6e9bdf,1.65))
 let rim=new T.DirectionalLight(0xa9c6f0,1.3);rim.position.set(1,4,1);scene.add(rim);return true
}
function groupRoot(){let x=new T.Group();scene.add(x);return x}
function show(x,y,w,h){let a=Math.round(w*.8),b=Math.round(h*.8);if(renderer.domElement.width!==a||renderer.domElement.height!==b)renderer.setSize(a,b,false);cam.aspect=w/h;cam.updateProjectionMatrix();renderer.render(scene,cam);c.drawImage(renderer.domElement,x,y,w,h)}
function span(u,mode){
 if(reset('bridge')){
 let bus=group();actors=[bus]
 for(let j=0;j<2;j++)for(let m=0;m<5;m++){
 let vs=[]
 for(let [type,mat,...v] of road)if(type===j&&mat===m)for(let a of [0,1,2,2,3,0])vs.push(...v.slice(a*3,a*3+3))
 if(!vs.length)continue
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));geo.computeVertexNormals()
 let o=obj(geo,[N,B,M,L,W][m],0,0,0,j?bus:g);o.material.side=T.DoubleSide
 }
 bus.scale.setScalar(1.38);let next=bus.clone();g.add(next);actors.push(next)
 for(let x of [-7,7])for(let s of [-42,42])box(x,s,-11,6,7,18,R)
 }
 let mobile=i===1
 actors[0].position.y=mode==='loop'?-8+156*(u-.07*Math.sin(2*pi*u)):-39+76*ease(u)
 actors[1].position.y=actors[0].position.y-156;actors[1].visible=mode==='loop';if(mode==='loop'){
 if(mobile)view(52,-36,22,0,0,5,39)
 else view(78,-56,29,0,-10,8,37)
 }else if(mode==='ride')view(25,-32+48*ease(u),11,0,actors[0].position.y,2,33)
 else view(62,-72,25,0,0,6,31)
}
function hero(t){
 span(t/10,'loop')
 if(i===1){
 show(0,433,540,527);text('The SozoRock Foundation',34,61,25);text('Pause',433,61,23)
 ;['Healthier communities.','Stronger systems.',"A say in what's next."].forEach((v,j)=>text(v,34,148+47*j,42,W,'left',474))
 ;['We help people reach primary care,','train teams to protect health systems','and involve communities in AI decisions.'].forEach((s,j)=>text(s,34,295+27*j,22,P,'left',477,false))
 rect(34,378,225,52,W,26);text('Explore our work',146,412,23,N,'center')
 }else{
 show(390,0,570,540);rect(0,0,421,540,N);rect(0,0,960,72,N)
 text('The SozoRock Foundation',34,47,22);text('Pause',843,47,21)
 ;['Healthier communities.','Stronger systems.',"A say in what's next."].forEach((s,j)=>text(s,34,167+46*j,37,W,'left',361))
 ;['We help people reach primary care,','train teams to protect health systems','and involve communities in AI decisions.'].forEach((s,j)=>text(s,34,314+25*j,19,P,'left',360,false))
 rect(34,407,206,48,W,24);text('Explore our work',137,438,20,N,'center')
 }
}
window.setup=async a=>{
 ;window.isShort=a.short;({i,plan,states}=a);road=a.road.trim().split('\n').map(l=>l.split(' ').map(Number));let time=s=>s.split(':').reduce((a,b)=>60*a+Number(b),0)
 cues=a.cues.trim().split(/\n\n/).slice(1).map(s=>{let [ts,...l]=s.split('\n');return [...ts.split(' --> ').map(time),l.join(' ')]})
 film.width=i===1?432:768;film.height=i===1?768:432;c.scale(.8,.8)
 await Promise.all([document.fonts.load('700 44px SR'),document.fonts.load('400 24px SR')])
 renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});cam=new T.PerspectiveCamera(34,1,.05,750)
}
window.frame=t=>{rect(0,0,960,960,N);if(i<2)hero(t);else if(i===9)site(t);else if(window.isShort)short(t);else movie(t);return film.toDataURL('image/jpeg',.957)}
function model(id,u,k){
 const start=reset(id+k),v=ease((u-.04)/.77)
 if(start){
 if(id==='clock'){
 disk(0,0,0,3.16,.24,B);disk(0,0,.16,3,.16,N)
 for(let j=0;j<60;j++){let a=j*pi/30;box(2.65*Math.sin(a),2.65*Math.cos(a),.28,j%5?.034:.09,j%5?.16:.37,.06,j%5?M:W).rotation.z=-a}
 let hand=group();box(0,1.14,.4,.086,2.6,.11,W,hand);actors.push(hand)
 disk(0,0,.49,.17,.2,L);box(-.7,0,.32,1.4,.12,.09,M)
 }
 if(id==='doors'){
 for(let j=-3;j<=3;j++){
 for(let x of [-1.56,1.56])box(x,j*1.34,1.65,.18,.23,3.3,j===0?W:M)
 box(0,j*1.34,3.36,3.3,.24,.16,j===0?W:L)
 box(0,j*1.34,-.09,3.3,1.31,.16,R)}
 box(0,-2.6,.02,.045,5.2,.015,W);actors.push(box(0,0,1.65,2.91,.12,3.26,B))
 }
 if(id==='work'){
 for(let j=0;j<4;j++){
 let p=group();actors.push(p);for(let y of [-.8,.8]){
 box((j-1.5)*1.55,y,.12,1.4,1.41,.24,R)
 for(let r=0;r<6;r++)box((j-1.5)*1.55,y,.47+r*.44,1.08,1.1,.41,r%2?L:j===2?W:B,p)}
 box((j-1.5)*1.55,0,3.01,1.42,3,.18,W,p)}
 actors.push(box(0,0,3.38,6.65,2.98,.46,M))
 }
 if(id==='table'){
 disk(0,0,.5,1.45,1,B);disk(0,0,1.1,2.45,.2,L);disk(0,0,1.22,2.38,.08,R)
 for(let j=0;j<9;j++){
 let p=group();p.rotation.z=j*2*pi/9;let col=j===4?W:M
 box(0,2.91,.68,.86,.84,.15,col,p);box(0,3.29,1.2,.86,.11,1.12,col,p)
 for(let x of [-.32,.32])for(let y of [2.59,3.17])box(x,y,.34,.057,.057,.68,col,p)
 box(0,1.8,1.29,.6,.45,.04,col,p)}
 for(let j=0;j<7;j++)actors.push(box(0,0,1.32+j*.046,.98,1.27,.04,j===6?B:W))
 }
 if(id==='archive'||id==='jobs'){
 for(let j=0;j<(id==='archive'?53:100);j++){
 let p=group();actors.push(p)
 if(id==='archive'){
 let x=(j-26)*.146,col=j===7?W:j<7?L:j%5===0?M:B
 box(x,0,1.12,.132,2,2.24,col,p);box(x,(j%3-1)*.55,2.32,.132,.51,.16,col,p);box(x,-1.005,1.84,.1,.02,.36,L,p)
 }else box((j%10-4.5)*.56,(Math.floor(j/10)-4.5)*.56,.5,.5,.5,1,j===0?W:M,p)
 }}
 if(id==='town'){
 let rand=42;const rn=()=>((rand=rand*16807%2147483647)/2147483647)
 for(let j=-5;j<=5;j++)for(let r=-4;r<=4;r++){
 let x=1.42*j,y=1.42*r;box(x,y,-.12,1.22,1.22,.21,R)
 if(j===-2&&r===-1){box(x,y,.3,.79,.74,.6,W);for(let a of [-1,1])box(x+a*.22,y,.8,.61,.96,.09,W).rotation.y=a*.74;box(x,y-.38,.21,.22,.05,.42,B)}
 else if(j===0&&r===0){for(let a=-2;a<=2;a++)box(x+a*.2,y-.38,.35,.1,.12,.7,L);box(x,y,.72,1.16,1,.1,L);box(x,y,.3,.94,.55,.6,M)}
 else if(j===2&&r===1){for(let a=0;a<4;a++)box(x,y,.14+a*.26,.92,.94,.24,L)}
 else for(let a of [-1,1]){let h=.07+.54*rn();box(x+a*.27,y+.22*rn(),h/2,.44,.48+rn()*.44,h,rn()>.63?B:R)}
 }
 let path=k===3?[[-2.84,-2.13],[-.71,-2.13],[-.71,0],[0,0]]:[[-2.84,-2.13],[-3.55,-2.13],[-3.55,2.13],[2.84,2.13],[2.84,1.85]]
 for(let j=1;j<path.length;j++){let [x,y]=path[j-1],[a,b]=path[j];actors.push([box(x,y,.08,.091,.091,.078,W),x,y,a-x,b-y])}
 disk(-2.84,-2.13,.11,.16,.13,W)
 }}
 if(id==='clock'){actors[0].rotation.z=.92-3.61*v;if(i===7&&k===1)view(.01,-.1,12,0,0,0);else view(3,-6,5.7,0,.3,0,42)}
 if(id==='doors'){
 let shut=i===5&&k!==5||k===3||k===5&&i!==5;actors[0].position.x=3.19*(shut?1-v:i===5&&k===5?v:1)
 if(i===5&&k===5)view(-1,-7,2.6,0,0,1.5,39);else if(i===4&&k===2)view(4.4-v,-6,5,0,0,1.5,45);else if(i===5&&k===0)view(4,-6,4,0,0,1.55,39)
 else view(k%2?.8:0,-7+(shut?0:2.35*v),1.36,0,0,1.76,46)
 }
 if(id==='table'){
 view(...(k%2?[0,-.05,14,0,0,1.1,36]:[4.2,-7.7,6,0,0,1.2,39]))
 if(k<3)g.rotation.z=.66*v-.52; if(k===4)view(3,-5,4.6,0,0,1.55,30);if(k===5)view(6-5*v,-8,6,0,0,1,40)
 actors.forEach((o,j)=>{let h=k===5?1:k===4?ease(u*2-j*.14):j===0?v:0;o.visible=k>=3&&h>0;o.position.y=(1-h)*1.79;o.rotation.z=.22*h})
 }
 if(id==='work'){view(k===5?-6+8*v:3,k===5?-13:-11,5,0,0,1.7,35);if(k===5)return;actors.forEach((a,j)=>{let h=ease(u*7-j);if(j<4)a.scale.z=Math.max(h,.001);else a.position.z=6-2.62*h;a.visible=h>0})}
 if(id==='archive'){view(-5+9*v,-9,5.4,0,0,1.3,k===5?48:36);if(k===1){view(-3,-6,3.9,-2.8,0,1.6,32);actors[7].position.z=v*.84}}
 if(id==='jobs'){view(k===2?-5+6*v:5,-7,5.5,0,0,.57,41);actors.forEach((p,j)=>p.scale.z=.22+(j===0?1.44*(k===2?1:v):0))}
 if(id==='town'){
 if(k===1)view(.1-1.1*v,-6,3.4,-2.6,-1.61,.4,29)
 else if(k===3)view(0,-8,9,-1,-.8,0,36)
 else view(0,-.5,15,0,0,0,30)
 actors.forEach(([p,x,y,a,b],j)=>{let h=k===1?1:ease(v*actors.length-j);p.position.set(x+a*h/2,y+b*h/2,.08);p.scale.set(1+Math.abs(a)*h/.091,1+Math.abs(b)*h/.091,1);p.visible=h>0})
 }
}
function cycle(u){
 const x=480,y=238,r=120;let level=4*ease((u-.05)/.74)
 for(let j=0;j<4;j++){
 let a=(j-1)*pi/2
 for(let [w,col] of [[1,R],[Math.min(1,Math.max(0,level-j)),L]]){
 c.beginPath();c.lineWidth=13;c.strokeStyle=col;c.arc(x,y,r,a,a+w*pi/2);c.stroke()}
 let X=x+r*Math.cos(a),Y=y+r*Math.sin(a)
 rect(X-11,Y-11,22,22,level>=j?W:M,11)
 text(['Listen','Study','Build','Prove'][j],x+212*Math.cos(a),y+163*Math.sin(a)+10,33,level>=j?W:L,'center')
 }
 center('A visit',y+11,38)
}
function bars(u,job,k,siteMode=false){
 let fg=job?N:W;rect(0,0,960,540,job?W:N)
 let n=job?[11.7,42.6]:[k===2?50:53,8],labels=job?['All US payroll jobs','Net jobs added over the prior year']:['Privacy and change time','Time until protection could fail']
 if(k===2&&!job)labels[0]='Privacy time'
 let sub=job?'US Bureau of Labor Statistics, Nov. 6, 2026. SozoRock calculation.':'Example only. The SozoRock Foundation, December 2026.'
 text(sub,62,405,23,fg,'left',832,false)
 let m=job?2:k===4?2:1
 for(let j=0;j<m;j++){
 let y=147+j*119,h=ease((u-.06-.21*j)/.16)
 if(!job&&k===3)h=(50+3*h)/53
 if(!job&&k===4&&!j)h=1
 let w=n[j]*h*(job?12:11.5)
 text(labels[j],62,y,28,fg)
 rect(62,y+17,w,37,job?B:j?L:W)
 if(h>.999)text(n[j]+(job?'%':' years'),83+w,y+48,31,fg)
 }
 let title=job?'Health care drove a larger share of growth':k===2?'How long must a record stay private?':k===3?'Allow time to change encryption':'The gap is 45 years in this example'
 c.save();c.globalAlpha=ease((u-.44)/.08);text(title,60,77,46,fg,'left',835);c.restore()
 if(job)text('Health care in October 2026',62,357,23,N)
 if(!job&&k===4){let q=ease((u-.32)/.12);rect(154,283,517.5*q,37,B);if(q===1)text('45 years',335,312,26,W)}
}
const storyboard={
 2:[['clock','Your shift starts Tuesday.'],['ride','So does your appointment.'],['doors','Who can open your record?'],['table','Who can question a decision?'],['cycle',''],['wide','Discuss a project']],
 3:[['town','The bus arrives too late.'],['town','What will the trip cost?'],['clock','What should I bring?'],['town','A closer place to connect'],['ride','Licensed providers deliver care.'],['wide','Find help with care']],
 4:[['doors','A staff member changes roles.'],['doors','Test the old login.'],['doors','Can the record still open?'],['doors','Can a mentor verify the fix?'],['work','Cybersecurity for health systems'],['work','Host a cohort']],
 5:[['doors','Imagine a course application stalls.'],['table','Did a person check?'],['table','Can I ask for a review?'],['table','Who decides?'],['table','Put the answer in writing.'],['doors','Bring your question.']],
 6:[['archive','What must stay private?'],['archive','Someone could keep a copy.'],['bars',''],['bars',''],['bars',''],['archive','Try the Shelf Life Test']],
 7:[['clock','An update is out.'],['clock','Attempts within a day'],['doors','Who confirms the fix?']],
 8:[['jobs','Health care added jobs.'],['bars',''],['jobs','Read the December Outlook']]
}
function movie(t){
 let k=plan.shots.findIndex(a=>a.end>t),s=plan.shots[k],u=(t-s.start)/(s.end-s.start),[id,title]=storyboard[i][k]
 let brand='The SozoRock Foundation',section=[,,brand,'Health Access','Workforce Capacity','AI & Society','The Shelf Life Test','SozoRock Security Review, No. 1','SozoRock Outlook'][i]
 let credit=i===7?k===0?'The SozoRock Foundation, December 11, 2026':k===1?'Kaspersky, December 2026':'Read the first issue':i===8?'December 2026':i===4&&k===0?'Training example':i===5&&k===0?'Illustration':i===3&&k===3?'Spaces depend on availability and reservation.':''
 if(id==='cycle')cycle(u)
 else if(id==='bars')bars(u,i===8,k)
 else{
 if(id==='ride'||id==='wide')span(u,id)
 else model(id,u,k)
 let mode=([2,4,6,8].includes(i)?[0,1,2,3,1,2]:[1,0,3,2,1,0])[k]
 if(i===7&&k===2)mode=1
 if(i===4&&k===4)mode=1
 if(i===3&&k===3)mode=2;if(i===3&&k===4)mode=3
 if(mode===0||mode===2){
 let x=mode===0?46:551
 show(mode===0?436:0,0,524,444)
 let words=title.split(' '),lines=['']
 for(let word of words){let j=lines.length-1;let next=(lines[j]+' '+word).trim();if(next.length>16&&lines[j])lines.push(word);else lines[j]=next}
 text(!k?section:section,x,94,24,L,'left',373)
 lines.forEach((l,j)=>text(l,x,236-(lines.length-1)*27+54*j,47,W,'left',368))
 if(credit){if(i===3){text('Spaces depend on availability',x,367,21,L,'left',366,false);text('and reservation.',x,394,21,L,'left',365,false)}else text(credit,x,386,21,L,'left',365,false)}
 }else{
 let upper=mode===1
 show(0,upper?101:0,960,337)
 text(section,50,upper?37:368,23,L,'left',465)
 if(credit)text(credit,908,upper?37:368,21,L,'right',390,false)
 text(title,48,upper?86:421,45,W,'left',856)
 if(id==='work'){rect(0,381,960,59,N);let j=Math.min(3,Math.floor(u*7));center(['Cloud','Security','Identity','Governance','Cloud   /   Security   /   Identity   /   Governance'][u>.65?4:j],419,28,L)}
 }
 }
 rect(0,441,960,99,N)
 let sub=cues.find(a=>a[0]<=t&&a[1]>t)
 if(sub)center(sub[2],502,29,W,850)
}
function site(t){
 let k=Math.floor(t/4),s=t%4,u=s/4,h=ease((s-.2)/.8)
 if(!k){hero(Math.min(s,1.55));if(s>=1.55){rect(820,10,140,52,N);text('Play',843,47,21)}return}
 if(k===1){cycle(u);return}
 if(k===2){
 rect(0,0,960,540,P);text('Primary care access',55,86,32,B)
 text(Math.round(102*ease((s-.25)/1.1))+' million',52,251,125,N)
 text('people lived in US areas with a designated shortage',55,326,32,N,'left',840,false)
 text('of primary care professionals.',55,365,32,N,'left',840,false)
 text('Health Resources and Services Administration, September 30, 2026',55,463,22,B,'left',845,false);return
 }
 if(k===3){bars(u,true,1);text('View the data',62,482,24,B);return}
 if(k===4){
 if(reset('usa')){
 for(let [id,paths] of states)for(let path of paths){
 if(path.length<6)continue
 let shape=new T.Shape(path.map(([x,y])=>new T.Vector2((x-487)/100,(300-y)/100)))
 let o=obj(new T.ExtrudeGeometry(shape,{depth:id==='36'?.23:.08,bevelEnabled:false}),id==='36'?W: M)
 if(id==='36')actors.push(o)
 }}
 view(-1.9+3.5*ease((s-.3)/1.35),-7,14,0,0,0,29)
 show(0,100,648,394);text('Health Access',48,80,46);text('New York State',650,207,34,W,'left',276)
 ;['Primary care access','is planned statewide.','Funding is pending.'].forEach((l,j)=>text(l,650,263+34*j,25,L,'left',279,false))
 text('The SozoRock Foundation, program terms, December 2026',48,495,21,L);return
 }
 if(k<8){
 let [id,name,a,b]=[['town','Access','Plan a ride to a','licensed provider.'],['work','Capacity','Test who can open','a health record.'],['table','Trust','Ask for a review','of an AI decision.']][k-5]
 model(id,1,k===6?5:k===7?2:3)
 let left=k!==6,x=left?48:547;show(left?440:0,0,520,540)
 rect(x-24,0,435,540,N);c.save();c.globalAlpha=h;c.translate(0,14*(1-h));text(name,x,177,31,L);text(a,x,251,42,W,'left',387);text(b,x,302,42,W,'left',387);c.restore();return
 }
 rect(0,0,960,540,P);text('Bring a question to SozoRock.',62,193,56,N)
 let focus=ease((s-1.48)/.22),hover=ease((s-.35)/.21)-ease((s-1.17)/.23)
 if(focus){c.save();c.globalAlpha=focus;rect(56,271,291,88,N,44);c.restore()}
 rect(61,276,281,78,P,39);rect(66,281,271,68,B,34)
 c.save();c.globalAlpha=hover;rect(66,281,271,68,N,34);c.restore();text('Discuss a project',201,325,26,W,'center')
 let f=ease((s-2.58)/.22);if(f){rect(56,271,291,88,P,44);rect(66,281,271,68,B,34);text('Discuss a project',201,325,26,W,'center');rect(364,271,88,88,N,44)}
 rect(369,276,78,78,P,39);rect(374,281,68,68,B,34)
 c.strokeStyle=W;c.lineWidth=3;c.beginPath();c.moveTo(394,315);c.lineTo(422,315);c.moveTo(411,304);c.lineTo(422,315);c.lineTo(411,326);c.stroke()
}
function short(t){
 const n=i-2,d=[9,7,7,7,11,10,10][n],u=t/d
 const [subject,title,finish,source]=[
 ['The SozoRock Foundation','Your shift starts Tuesday.','So does your appointment.',''],
 ['Health Access','The bus arrives too late.','Plan a ride to a licensed provider.',''],
 ['Workforce Capacity','A staff member changes roles.','Should the old login still work?','Training example'],
 ['AI & Society','A course application stalls.','Who can ask for a review?','Illustration'],
 ['The Shelf Life Test','How long must a record stay private?','Allow time to change encryption.',''],
 ['SozoRock Security Review','Attempts within a day','Who confirms the fix?','Kaspersky, December 2026'],
 ['SozoRock Outlook','Health care accounted for more hiring','Read the December Outlook.','']
 ][n]
 if(i===8){
 bars(.65,true,1);if(t>3.3){let f=ease((t-3.3)/.83);c.save();c.globalAlpha=f;rect(62,164,141,37,M);c.restore()}rect(0,442,960,98,N);center(t<5?'SozoRock Outlook':'Read the December Outlook.',504,35);return
 }
 if(i===2)span(.25+.58*ease(u),'ride')
 else model(['','town','doors','table','archive','clock'][n],.16+.74*u,[0,3,3,3,1,1][n])
 show(0,90,960,333)
 text(subject,50,59,32,L);if(source)text(source,910,59,24,L,'right',382,false)
 let a=ease((t-d*.45)/.22);c.save();c.globalAlpha=1-a;center(title,493,43);c.restore()
 c.save();c.globalAlpha=ease((t-d*.45-.19)/.43);center(finish,493,43);c.restore()
}
