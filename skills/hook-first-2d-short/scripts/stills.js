// node stills.js <out.jpg> <t1,t2,...> [columns=6] [scale=.3]   (run in the project folder)
const path=require('path');process.env.KIT=path.join(__dirname,'kit.js');const {createCanvas}=require(process.env.KIT);const {frame,cuts,D}=require(process.cwd()+'/scenes.js');
const ts=process.argv[3].split(',').map(Number),co=+process.argv[4]||6,s=+process.argv[5]||.3,o=createCanvas(1080*s*co,1920*s*Math.ceil(ts.length/co)),x=o.getContext('2d');
ts.forEach((t,i)=>x.drawImage(frame(t),i%co*1080*s,Math.floor(i/co)*1920*s,1080*s,1920*s));
require('fs').writeFileSync(process.argv[2],o.toBuffer('image/jpeg',90));console.log('length',D.toFixed(2),'cuts at',cuts.map(c=>c[0].toFixed(2)).join(' '));
