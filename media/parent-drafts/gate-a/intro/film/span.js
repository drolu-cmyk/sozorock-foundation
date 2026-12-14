(()=>{
const c=document.getElementById('crossing').getContext('2d');
const N='#071d3b',R='#0b2f6e',B='#0644ad',L='#6e9bdf',I='#a9c6f0',W='#eff5ff';
const q={v:0};const tl=gsap.timeline({paused:true});
const ease=a=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,a)));
function draw(){
const t=q.v, u=ease((t-.8)/1.82), yaw=.38-.27*u, dist=108+19*u;
const proj=([x,y,z])=>{const d=dist+x*Math.sin(yaw)+y*Math.cos(yaw),s=1400/d;return [960+s*(x*Math.cos(yaw)-y*Math.sin(yaw)),866+s*(15-z)-1400*15/dist]};
function poly(points,fill,width=0){c.beginPath();for(const p of points)c.lineTo(...proj(p));if(width){c.lineWidth=width;c.strokeStyle=fill;c.stroke()}else{c.closePath();c.fillStyle=fill;c.fill()}}
function box(x,y,z,a,b,h,f=I,l=L,d=B){
 const r=x-a/2,s=x+a/2,m=y-b/2,n=y+b/2,H=z+h;
 poly([[r,m,z],[s,m,z],[s,m,H],[r,m,H]],l);
 let k=x<-dist*Math.sin(yaw)?s:r;
 poly([[k,m,z],[k,n,z],[k,n,H],[k,m,H]],d);
 poly([[r,m,H],[s,m,H],[s,n,H],[r,n,H]],f)
}
c.fillStyle=N;c.fillRect(0,0,1920,1080)
function cable(x){let r=Math.abs(x);return r<49?5+28*(r/49)**2:1+32*(Math.max(0,107-r)/58)**2}
function side(y,front){
 for(const x of [49,-49]){
 box(x,y,-35,5,6,28,L,B,R);box(x,y,-7,3.3,3.3,40.6,W,front?I:L,front?B:R);
 box(x-.75,y-1.68,-7,.34,.1,40.6,W,front?W:I,B);
 box(x,y,33.6,3.6,3.6,.55,W,L,B)
 }
 for(let x=-105;x<=105;x+=3)if(Math.abs(Math.abs(x)-49)>1.6)poly([[x,y,0],[x,y,cable(x)]],front?I:L,front?1.45:1.25)
 const pts=[];for(let x=-107;x<=107;x+=.5)pts.push([x,y,cable(x)]);
 poly(pts,front?L:B,6);poly(pts.map(([x,y,z])=>[x,y,z+.18]),front?W:I,2.6)
}
side(6.5,false);
for(const x of [-49,49])for(const z of [9,20,30])box(x,0,z,2.7,13,1.35,W,L,B)
box(0,0,-2.5,420,13,2.5,B,R,N)
for(let x=-150;x<150;x+=5){
 poly([[x,-6.6,-2.5],[x+2.5,-6.6,0],[x+5,-6.6,-2.5]],B,2.6)
 poly([[x,0,.05],[x+2.8,0,.05]],I,1.6)
}
for(let y of [-6.45,6.45]){box(0,y,0,400,.3,.45,W,L,R);box(0,y,.92,400,.15,.15,W,I,B)}
const x=-36+96*ease((t-2.62)/5.33),y=-2.6;
for(const a of [-3.35,3.35]){const [X,Y]=proj([x+a,y-1.37,.8]);c.beginPath();c.arc(X,Y,9,0,7);c.fillStyle="#0c1b2c";c.fill();c.beginPath();c.arc(X,Y,3.4,0,7);c.fillStyle=I;c.fill()}
box(x,y,.97,10,2.7,3.02,'#fff',W,I);box(x,y,3.99,5.9,2.22,.27,W,I,L);
for(let i=0;i<6;i++)box(x-4.12+i*1.65,y-1.36,2.14,1.37,.05,1.35,N,R,N);
box(x+5.03,y,1.93,.07,2.55,1.33,N,N,R);
box(x,y-1.38,1.46,9.9,.04,.32,B,B,B);
side(-6.5,true)
}
tl.from('#line',{opacity:0,y:16,duration:.79,ease:'power3.out'},0)
tl.to(q,{v:10,duration:10,ease:'none',onUpdate:draw},0);
draw();window.__timelines=window.__timelines||{};window.__timelines.main=tl;
})();
