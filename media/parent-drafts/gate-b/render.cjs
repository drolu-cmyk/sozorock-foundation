const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process'),{once}=require('events')
const input=require('./scripts.json')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--allow-file-access-from-files']})
try{
for(let n of process.argv.slice(2)){
let i=Number(n),name=['Desktop','Mobile','Foundation','Access','Capacity','Society','Shelf','Review','Outlook','Interactions'][i],d=i<2?10:i===9?36:input[i-1].duration
const short=!!process.env.SHORT;if(short){name+='-Short';d=[9,7,7,7,11,10,10][i-2]};const p=await b.newPage();p.on('pageerror',e=>console.error(e));p.on('console',msg=>{if(msg.type()==='error')console.log(msg.text())})
await p.goto('file://'+process.cwd()+'/stage.html')
let data={short,i,plan:input[i-1],road:fs.readFileSync('crossing.txt','utf8'),cues:i>=2&&i<9?fs.readFileSync('cues/'+input[i-1].code+'.vtt','utf8'):'',states:require('./states.json')}
await p.evaluate(async a=>await window.setup(a),data)
const sample=process.env.SAMPLE, frames=sample?(data.plan?.shots&&i>=2?data.plan.shots.map(s=>s.start+(s.end-s.start)*.56):i===9?[2,6,10,14,18,22,26,30,34]:[0,5,9]):Array.from({length:12*d},(_,i)=>i/12)
let enc;if(!sample)enc=cp.spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','12','-vcodec','mjpeg','-i','-','-an','-threads','2','-c:v','libx264','-crf','16','-preset','fast','-profile:v','high','-pix_fmt','yuv420p','-fflags','+bitexact','-flags:v','+bitexact','-bsf:v','filter_units=remove_types=6',name+'.mp4'],{stdio:['pipe','inherit','inherit']})
let k=0
for(let t of frames){
 const v=await p.evaluate(t=>window.frame(t),t),buf=Buffer.from(v.split(',')[1],'base64')
 if(sample)fs.writeFileSync('check/'+i+'-'+k+'.jpg',buf)
 else{if(!k)fs.writeFileSync('out/'+name+'.jpg',buf);if(!enc.stdin.write(buf))await once(enc.stdin,'drain')}
 k++;if(k%120===0)console.log(name,k,new Date().toISOString())
}
if(enc){enc.stdin.end();if((await once(enc,'exit'))[0])throw Error('encode')}
console.log(name,'done');await p.close()
}
}finally{await b.close()}
})()
