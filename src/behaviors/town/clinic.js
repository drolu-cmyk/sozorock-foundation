// The mobile clinic from the Health Access Day film. Front to +x, open side to +z.
import {T, M, lam, flatM, RB, mesh, cv, C, G, seg, font, decal, ext, markTex, wordTex} from './kit.js';
/* ---------- clinic: front to +x, open side to +z, ground at y=0. About 8 long, 3.3 high */
export function clinic(){const o=new T.Group(),bl=M('#0a3f9e',{roughness:.34,clearcoat:.5,clearcoatRoughness:.25,envMapIntensity:.38}),wh=M('#fafcff',{roughness:.45,envMapIntensity:.25}),inn=lam('#f3f7fd'),gl=M('#0c1a30',{roughness:.08,clearcoat:1,envMapIntensity:.8}),dk=M('#141a24',{roughness:.8}),st=M('#cfd8e6',{metalness:.8,roughness:.28,envMapIntensity:.8});
 const x0=-3.7,x1=2.35,L=x1-x0,cx=(x0+x1)/2,y0=.62,H=2.45,W=2.25,t=.09;
 mesh(RB(L,.16,W,.04),bl,cx,y0,0,o);mesh(RB(L-.1,.03,W-.12,.01,1),lam('#dbe6f6'),cx,y0+.095,0,o);
 mesh(RB(L,H,t,.035),bl,cx,y0+H/2,-W/2+t/2,o);mesh(RB(L-.1,H-.1,.03,.01,1),inn,cx,y0+H/2,-W/2+t+.02,o);
 for(const [x,s] of[[x0+t/2,1],[x1-t/2,-1]]){mesh(RB(t,H,W-.02,.035),bl,x,y0+H/2,0,o);mesh(RB(.03,H-.1,W-.1,.01,1),inn,x+s*(t/2+.02),y0+H/2,0,o)}
 /* roof and near wall come away */
 const rf=G(o,cx,y0+H,0);mesh(RB(L+.06,.14,W+.06,.05),wh,0,.05,0,rf);mesh(RB(1.1,.26,.9,.05),wh,-1.6,.24,0,rf);mesh(RB(.8,.2,.8,.05),lam('#dfe7f3'),1.3,.2,0,rf);
 for(let i=0;i<3;i++)mesh(RB(.52,.03,1.5,.01,1),M('#1c3c74',{roughness:.2,envMapIntensity:.6}),-.45+i*.6,.14,0,rf);
 const hz=G(o,cx,y0+H,W/2-t/2);const nw=G(hz,0,-H/2,0);const ws=new T.Shape();{const a=-L/2,b=-H/2;ws.moveTo(a,b);ws.lineTo(a+L,b);ws.lineTo(a+L,b+H);ws.lineTo(a,b+H);const hole=(x,y,w,h)=>{const p=new T.Path();p.moveTo(x,y);p.lineTo(x,y+h);p.lineTo(x+w,y+h);p.lineTo(x+w,y);ws.holes.push(p)};hole(-.35,-H/2+.1,.92,2.0);hole(1.35,.12,1.2,.72)}
 mesh(ext(ws,t-.03,.012),bl,0,0,0,nw);mesh(RB(1.26,.78,.03,.02,1),gl,1.95,.48,-.01,nw);
 const sg=cv(1500,560,x=>{x.fillStyle='#fff';x.font=font(236,700);x.letterSpacing='-9px';x.fillText('Health',8,232);x.fillText('Access Day',8,468)});sg.anisotropy=8;const sd=decal(sg,2.34,.874);sd.position.set(-1.72,.36,t/2+.004);nw.add(sd);const wd=decal(wordTex('#ffffff'),1.7,.332);wd.position.set(-2.14,-.62,t/2+.004);nw.add(wd);
 const sm=decal(markTex(C.blue,'#fff',512),.78,.78);sm.position.set(1.95,-.52,t/2+.004);nw.add(sm);mesh(RB(L,.06,.02,.005,1),flatM('#ffffff'),0,-H/2+.12,t/2+.004,nw);
 const door=G(nw,-.33,-H/2+.1,.02);mesh(RB(.88,1.96,.05,.02),wh,.44,.98,0,door);mesh(RB(.5,.62,.02,.02,1),gl,.44,1.5,.03,door);mesh(RB(.05,.2,.05,.01,1),st,.76,.95,.045,door);
 /* back side and rear lettering */
 const b2=decal(sg,2.7,1.01);b2.position.set(cx,y0+1.5,-W/2-.004);b2.rotation.y=Math.PI;o.add(b2);const b3=decal(markTex(C.blue,'#fff',512),1.0,1.0);b3.position.set(x0-.004,y0+1.35,0);b3.rotation.y=-Math.PI/2;o.add(b3);for(const s of[-1,1])mesh(RB(.03,.42,.1,.01,1),flatM('#e5383b'),x0-.012,y0+.5,s*.92,o);
 /* cab */
 const s=new T.Shape();s.moveTo(2.3,.5);s.lineTo(2.3,2.55);s.quadraticCurveTo(2.85,2.55,3.0,2.32);s.lineTo(3.42,1.55);s.quadraticCurveTo(3.98,1.42,4.02,1.05);s.lineTo(4.04,.5);mesh(ext(s,1.98,.06,{curveSegments:12}),bl,0,0,0,o);
 const wsh=new T.Shape();wsh.moveTo(-.9,0);wsh.lineTo(.9,0);wsh.lineTo(.8,.84);wsh.lineTo(-.8,.84);const wn=mesh(ext(wsh,.02,.008),gl,3.475,1.6,0,o);wn.rotation.order='YXZ';wn.rotation.y=Math.PI/2;wn.rotation.x=-.50;
 for(const q of[-1,1]){const w=new T.Shape();w.moveTo(0,0);w.lineTo(.74,0);w.lineTo(.4,.62);w.lineTo(0,.62);mesh(ext(w,.02,.008),gl,2.5,1.62,q*1.055,o);mesh(RB(.1,.3,.14,.03),gl,3.1,1.75,q*1.2,o);mesh(RB(.03,.16,.34,.02),flatM('#fff6df'),4.09,1.02,q*.68,o);
  for(const x of[-2.45,2.75]){const a=mesh(new T.CylinderGeometry(.47,.47,.3,40),dk,x,.47,q*.95,o);a.rotation.x=Math.PI/2;const h=mesh(new T.CylinderGeometry(.27,.27,.32,28),st,x,.47,q*.96,o);h.rotation.x=Math.PI/2}}
 mesh(RB(.2,.16,2.0,.04),dk,4.06,.52,0,o);const fm=decal(markTex('#fff',null),.4,.4);fm.position.set(4.1,.86,0);fm.rotation.y=Math.PI/2;
 /* inside: exam chair, counter, screen, stool, curtain */
 const I=G(o,0,y0+.11,0);o.inside=I;const cb=M(C.blue,{roughness:.5});
 {const c=G(I,-1.95,0,-.1);mesh(RB(.5,.42,.5,.05),wh,0,.21,0,c);const a=mesh(RB(.78,.14,.62,.06),cb,.05,.5,0,c);const b=mesh(RB(.14,.86,.62,.06),cb,-.42,.86,0,c);b.rotation.z=.34;const l=mesh(RB(.62,.12,.56,.05),cb,.62,.36,0,c);l.rotation.z=-.5;mesh(RB(.24,.16,.4,.06),wh,-.53,1.3,0,c)}
 mesh(RB(1.7,.86,.46,.03),wh,-.1,.43,-.78,I);mesh(RB(1.74,.05,.5,.015,1),M('#2a5fb8',{roughness:.4}),-.1,.885,-.78,I);for(let i=0;i<3;i++)mesh(RB(.5,.03,.02,.005,1),st,-.66+i*.56,.7,-.54,I);
 mesh(RB(1.7,.5,.3,.03),wh,-.1,1.82,-.88,I);const scT=cv(512,320,x=>{x.fillStyle='#071D3B';x.fillRect(0,0,512,320);x.strokeStyle='#6E9BDF';x.lineWidth=12;x.lineJoin='round';x.beginPath();x.moveTo(20,180);x.lineTo(170,180);x.lineTo(205,80);x.lineTo(260,260);x.lineTo(300,180);x.lineTo(492,180);x.stroke()});mesh(RB(.86,.56,.05,.03),dk,-1.95,1.7,-.98,I);const sc=new T.Mesh(new T.PlaneGeometry(.78,.48),new T.MeshBasicMaterial({map:scT}));sc.position.set(-1.95,1.7,-.95);I.add(sc);
 mesh(RB(.3,.12,.26,.03),cb,-.5,.97,-.76,I);for(let i=0;i<3;i++)mesh(new T.CylinderGeometry(.06,.06,.2,18),i?wh:cb,.1+i*.17,1.0,-.78,I);
 for(let i=0;i<9;i++)mesh(new T.CylinderGeometry(.06,.06,1.8,12),lam(i%2?'#cfe0fb':'#e3edfd'),1.05,.98,-.86+i*.11,I);mesh(new T.CylinderGeometry(.02,.02,1.9,10),st,1.05,1.92,0,I).rotation.x=Math.PI/2;
 mesh(RB(.8,.72,.5,.03),wh,1.75,.36,-.7,I);mesh(RB(.5,.36,.04,.02),dk,1.75,1.0,-.75,I);mesh(RB(.4,.4,.4,.08),cb,1.75,.25,.15,I);
 /* awning and steps */
 const aw=G(o,cx-.35,y0+H-.12,W/2+.03);const ac=G(aw);const at=cv(512,256,x=>{for(let i=0;i<10;i++){x.fillStyle=i%2?C.blue:'#ffffff';x.fillRect(i*51.2,0,52,256)}});const am=new T.MeshStandardMaterial({map:at,roughness:.8,side:T.DoubleSide});const ag=new T.BoxGeometry(4.4,.03,1.75);ag.translate(0,0,.875);const aM=mesh(ag,am,0,0,0,ac);aM.rotation.x=.18;const vt=new T.BoxGeometry(4.4,.2,.02);vt.translate(0,-.1,0);const vl=mesh(vt,am,0,-.31,1.73,ac);const lg=[-2.1,2.1].map(x=>{const a=G(ac,x,-.32,1.68);const c=new T.CylinderGeometry(.03,.03,2.55,10);c.translate(0,-1.275,0);mesh(c,st,0,0,0,a);return a});mesh(RB(4.5,.12,.12,.04),wh,0,0,.02,aw);
 o.awn=k=>{ac.scale.z=Math.max(.02,k);ac.visible=k>.01;for(const l of lg)l.scale.y=Math.max(.02,seg(k,.55,1))};
 const sp=G(o,cx+.11,0,W/2);const S=[.44,.24].map((h,i)=>mesh(RB(.96,.07,.34,.02),st,0,h,.2+i*.34,sp));for(const q of[-1,1])mesh(RB(.05,.05,.8,.01,1),dk,q*.46,.26,.38,sp).rotation.x=.52;o.steps=k=>{sp.scale.z=Math.max(.01,k);sp.visible=k>.01};
 o.door=k=>door.rotation.y=-k*2.0;o.wall=k=>{hz.rotation.x=-k*1.78};o.moving=[hz,door,ac,sp];
 o.wall(0);o.door(0);o.awn(0);o.steps(0);return o}
