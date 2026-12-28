// Drawing kit: camera, shapes, cel fire, props, captions. Run from the project folder.
const {createCanvas,GlobalFonts}=require(require.resolve('@napi-rs/canvas',{paths:[process.cwd()]}));const fs=require('fs');
GlobalFonts.registerFromPath(__dirname+'/../assets/Lilita.ttf','Lil');
const W=1080,H=1920,TAU=Math.PI*2,{sin,cos,abs,min,max,exp,pow,floor,PI}=Math;
const TM=JSON.parse(fs.readFileSync(process.cwd()+'/timing.json'));
const cv=createCanvas(W,H),c=cv.getContext('2d');
const cl=(x,a=0,b=1)=>max(a,min(b,x)),lerp=(a,b,u)=>a+(b-a)*u,fr=x=>x-floor(x);
const R=i=>fr(sin(i*127.1+11.7)*43758.5453);
const io=u=>{u=cl(u);return u*u*(3-2*u)},out=u=>1-pow(1-cl(u),3),inn=u=>pow(cl(u),3);
const seg=(t,a,b)=>cl((t-a)/(b-a)),back=u=>{u=cl(u)-1;return 1+2.7*u*u*u+1.7*u*u};
const nz=(t,s)=>(sin(t*1.7+s)+sin(t*2.9+s*2.3)*.6+sin(t*5.3+s*4.1)*.25)/1.85;
const word=(re,n=0)=>TM.words.filter(w=>re.test(w.w))[n].a;
const D=Math.round(TM.dur*30)/30,st=id=>TM.lines.find(l=>l.id==id).t0;
// ---------- basics
function cam(x,y,z,r,t,sh=0){c.setTransform(1,0,0,1,W/2,H/2);
  const hx=nz(t,1)*9+sin(t*61)*sh,hy=nz(t,5)*11+cos(t*53+1)*sh,hr=nz(t*.8,9)*.008+sin(t*47)*sh*.0007;
  c.translate(hx,hy);c.rotate(r+hr);c.scale(z,z);c.translate(-x,-y);}
const scr=()=>c.setTransform(1,0,0,1,0,0);
function E(x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,max(0,rx),max(0,ry),rot,0,TAU);c.fillStyle=f;c.fill()}
function RR(x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
function P(f,...p){c.beginPath();p.forEach((q,i)=>i?(q.length==2?c.lineTo(...q):q.length==4?c.quadraticCurveTo(...q):c.bezierCurveTo(...q)):c.moveTo(...q));c.closePath();c.fillStyle=f;c.fill()}
function L(x0,y0,x1,y1,w,f){c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=w;c.lineCap='round';c.strokeStyle=f;c.stroke()}
function lin(x0,y0,x1,y1,...s){const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g}
function glow(x,y,r,rgb,a){if(a<=0||r<=0)return;c.save();c.globalCompositeOperation='screen';const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.5})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function blobs(list,f,s=1,dy=0,st=1){c.beginPath();for(const b of list){const r=b[2]*s;if(r<1)continue;c.moveTo(b[0]+r,b[1]+dy*b[2]);c.ellipse(b[0],b[1]+dy*b[2],r,r*st,0,0,TAU)}c.fillStyle=f;c.fill()}
const FC=['#e8321a','#ff7a18','#ffc02e','#fff2b8'];
function fire(t,o){const {x=0,y=0,w=400,h=600,n=46,r=80,lean=0,k=1,s=0,cols=FC}=o;if(k<=.02)return;
  const S=[1,.74,.5,.28],HS=[1,.84,.64,.42];
  for(let l=0;l<4;l++){c.beginPath();for(let i=0;i<n;i++){const a=R(i+s),b=R(i*3.3+s+7),u=fr(t*(.75+b*.7)+a*5),env=1-pow(abs(b*2-1),2)*.55;
    const px=x+(b-.5)*w*(1-u*.62)+sin(t*6+i*1.7)*r*.35*u+lean*u*u,py=y-u*h*k*HS[l]*(.55+.6*R(i*7+s))*env-(1-S[l])*r*-.12;
    const q=r*S[l]*(.55+.6*a)*pow(1-u,.75)*min(1,u*7+.45)*(.35+.65*k);if(q<1)continue;c.moveTo(px+q,py);c.ellipse(px,py,q,q*(1.35+u*.7),lean*.0006,0,TAU)}
    c.fillStyle=cols[l];c.fill()}
  // loose sparks
  c.beginPath();for(let i=0;i<14;i++){const u=fr(t*(.5+R(i+90+s)*.5)+R(i+s+50)),px=x+(R(i+s+20)-.5)*w*1.1+sin(t*3+i)*40+lean*u*1.4,py=y-h*k*(.3+u*1.2),q=(1-u)*r*.11;c.moveTo(px+q,py);c.arc(px,py,q,0,TAU)}c.fillStyle='#ffd25a';c.fill()}
function smoke(t,x,y,w,h,r,n,col,s=0,sp=.35){const b=[];for(let i=0;i<n;i++){const u=fr(t*sp*(.7+R(i+s)*.6)+R(i*2+s+3));b.push([x+(R(i*5+s)-.5)*w*(.5+u)+sin(t*1.4+i)*30*u,y-u*h,r*(.35+u*.9)*(1-pow(u,3))])}blobs(b,col)}
function burst(tau,x,y,sc){ // cel fireball
  if(tau<0)return;const mk=(n,sd,D,Rr,rise)=>{const a=[];for(let i=0;i<n;i++){const an=-PI/2+(R(i+sd)-.5)*3.6,d=D*(.25+.85*R(i*3+sd))*(1-exp(-tau*5.5));
    a.push([x+cos(an)*d*sc*.95,y+min(40,sin(an)*d*sc)-rise*sc*(1-exp(-tau*1.6))*(.3+R(i*9+sd)*.9),Rr*sc*(.6+.7*R(i*7+sd))*(1-exp(-tau*9))*(1+.06*sin(tau*13+i))])}return a};
  const f=cl(1-tau/2.6);blobs(mk(46,300,620,170,900),'#3a1a33',1.12,-.35);blobs(mk(46,300,600,160,820),FC[0],.55+.45*f);blobs(mk(40,340,520,140,700),FC[1],.4+.55*f);
  blobs(mk(34,380,420,120,520),FC[2],.15+.8*f);blobs(mk(26,410,300,105,320),FC[3],max(0,1-tau*1.1));
  const d=[];for(let i=0;i<34;i++){const an=-PI/2+(R(i+500)-.5)*3,v=900+R(i+520)*1500;d.push([x+cos(an)*v*tau*sc,y+sin(an)*v*tau*sc+900*tau*tau*sc,(20+20*R(i))*sc*cl(1.5-tau)])}
  blobs(d,FC[1]);blobs(d,FC[3],.5)}
// ---------- kitchen
const SK='#d08a5c',SK2='#a9643f',SL='#19b3a4',SL2='#0e8a80';
function pan(front,oil=true){ if(!front){L(280,0,600,-40,54,'#191426');L(300,-6,596,-44,34,'#c2452f');L(320,-16,580,-50,7,'#ff8f6b');
    E(0,0,292,54,'#4a4263');E(0,4,270,44,'#17121f');if(oil)E(0,8,262,38,'#e08a17');return}
  c.beginPath();c.moveTo(-292,0);c.bezierCurveTo(-285,70,-250,100,-200,102);c.lineTo(200,102);c.bezierCurveTo(250,100,285,70,292,0);c.ellipse(0,0,292,54,0,0,PI);c.closePath();c.fillStyle=lin(-290,0,290,0,'#6a5f86','#2c2540','#241d36','#4b3b58');c.fill();
  c.beginPath();c.ellipse(0,0,290,53,0,.02,PI-.02);c.lineWidth=9;c.strokeStyle='#8d80ad';c.stroke()}
function gas(t,k){if(k<=0)return;for(let i=0;i<11;i++){const x=-190+i*38,h=(34+12*sin(t*23+i*2))*k;P('#3aa0ff',[x-13,142],[x-14,142-h*.6,x,142-h],[x+14,142-h*.6,x+13,142]);P('#c9f0ff',[x-6,142],[x-6,142-h*.3,x,142-h*.55],[x+6,142-h*.3,x+6,142])}}
function curtain(x,y,w,h,t,dir,col,col2){c.beginPath();c.moveTo(x,y);const n=10;for(let i=0;i<=n;i++){const v=i/n;c.lineTo(x+dir*(w*(1-.35*sin(v*PI*.9))+sin(t*2.4-v*4)*22*v),y+h*v)}c.lineTo(x+sin(t*2.4-4)*10,y+h);c.closePath();c.fillStyle=col;c.fill();
  for(let k=1;k<4;k++){c.beginPath();for(let i=0;i<=n;i++){const v=i/n;c[i?'lineTo':'moveTo'](x+dir*(w*k/4*(1-.35*sin(v*PI*.9))+sin(t*2.4-v*4)*20*v*k/4),y+h*v)}c.lineWidth=9;c.strokeStyle=col2;c.stroke()}}
function windowR(t,x,y,w,h){RR(x-22,y-22,w+44,h+44,14,'#6d5a92');c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=lin(0,y,0,y+h,'#0b1238','#28407e');c.fillRect(x,y,w,h);E(x+w*.68,y+h*.28,46,46,'#fff4cf');E(x+w*.68-16,y+h*.28-8,40,40,'#101a48');
  for(let i=0;i<26;i++){const u=fr(t*(1.3+R(i)*.5)+R(i+4));L(x+R(i*3)*w*1.2-u*50,y-40+u*(h+80),x+R(i*3)*w*1.2-u*50-9,y-40+u*(h+80)+40,4,'#6f93da')}c.restore();
  RR(x+w/2-8,y,16,h,0,'#6d5a92');RR(x,y+h*.52,w,14,0,'#6d5a92');RR(x-44,y+h+18,w+88,30,8,'#8b75b4')}
function utensil(x,y,t,k,i){c.save();c.translate(x,y);c.rotate(sin(t*2.6+i*1.3)*.13*k);L(0,0,0,120,14,'#b9b3d6');if(i%3==0){E(0,170,44,56,'#d9d4ee');E(-8,162,26,34,'#aaa3cc')}else if(i%3==1){RR(-38,115,76,104,16,'#d9d4ee');for(let j=-1;j<2;j++)RR(j*20-5,132,10,68,5,'#4c4580')}else{c.beginPath();for(let j=-2;j<3;j++){c.moveTo(0,118);c.quadraticCurveTo(j*34,180,0,235)}c.lineWidth=7;c.strokeStyle='#d9d4ee';c.stroke()}c.restore()}
function kitchen(t,o={}){const {g=1,clock=0,gasK=1,sway=1}=o;
  c.fillStyle=lin(0,-1500,0,100,'#251f56','#39408a','#2b3277');c.fillRect(-2600,-1500,5200,1700);
  c.beginPath();for(let y=-660;y<100;y+=108){c.moveTo(-2600,y);c.lineTo(2600,y)}for(let r=0;r<8;r++)for(let x=-2592;x<2600;x+=216){const xx=x+(r%2)*108,y=-660+r*108;c.moveTo(xx,y);c.lineTo(xx,min(100,y+108))}c.lineWidth=6;c.strokeStyle='#272d6d';c.stroke();
  RR(-2600,-690,5200,34,0,'#e0657f');
  // ceiling plane
  P(lin(0,-2200,0,-1500,'#1b163c','#4b4284'),[-2600,-2300],[2600,-2300],[2600,-1500],[-2600,-1500]);c.beginPath();for(let i=-9;i<10;i++){c.moveTo(i*190,-1500);c.lineTo(i*420,-2300)}c.lineWidth=8;c.strokeStyle='#332c63';c.stroke();RR(-2600,-1512,5200,40,0,'#7a6bb0');
  windowR(t,-480,-1240,330,440);curtain(-530,-1290,150,560,t,1,'#ef6a86','#c94468');curtain(-100,-1290,140,560,t+1,-1,'#ef6a86','#c94468');L(-590,-1292,-40,-1292,20,'#ffcf7a');
  // shelf
  RR(90,-1010,470,30,8,'#a5623f');for(let i=0;i<4;i++){const j=sin(t*30+i)*2*sway;RR(118+i*108+j,-1010-(90+R(i+3)*70),84,90+R(i+3)*70,16,['#ffcf5c','#49c7b6','#ef6a86','#8fb4ff'][i]);RR(112+i*108+j,-1030-(90+R(i+3)*70),96,28,8,'#e9e2ff')}
  L(100,-900,550,-900,14,'#ffcf7a');for(let i=0;i<4;i++)utensil(150+i*115,-896,t,sway,i);
  // clock
  c.save();c.translate(-320,-440);E(0,0,112,112,'#ffcf7a');E(0,0,92,92,'#fdf4e3');for(let i=0;i<12;i++){c.save();c.rotate(i*TAU/12);RR(-4,-84,8,18,3,'#3b2f63');c.restore()}const m=t*.4+clock;c.rotate(m);L(0,0,0,-66,10,'#3b2f63');c.rotate(-m+m/12+1);L(0,0,0,-44,12,'#e0436a');E(0,0,10,10,'#3b2f63');c.restore();
  // lamp
  c.save();c.translate(-10,-1500);c.rotate(sin(t*2.1)*.09*sway);L(0,0,0,190,8,'#161233');P('#ffcf5c',[-40,180],[40,180],[110,280],[-110,280]);E(0,284,60,18,'#fff7d6');glow(0,300,330,'255,220,140',.4);c.restore();
  // counter + stove
  RR(-2600,140,5200,60,0,'#ffd9ad');RR(-2600,196,5200,900,0,'#5b3f86');for(let i=-5;i<6;i++)if(i){RR(i*470-205,240,410,800,18,'#6e4d9e');RR(i*470+(i<0?130:-160),290,28,150,12,'#ffcf7a')}
  RR(-430,122,860,1000,22,'#241d3d');RR(-430,122,860,34,16,'#5a4f80');RR(-400,180,800,130,20,'#3a3160');
  for(let i=0;i<4;i++){c.save();c.translate(-285+i*190,245);E(0,0,46,46,'#1a1430');E(0,0,36,36,'#cfc7ec');c.rotate(i==1?.9*gasK:0);RR(-6,-36,12,34,5,'#e0436a');c.restore()}
  RR(-370,340,740,600,30,'#171129');const f=.8+.2*sin(t*17)*sin(t*11);RR(-320,430,640,420,24,lin(0,430,0,850,`rgb(${90+90*g*f|0},${40+30*g*f|0},60)`,'#241736'));RR(-330,372,660,26,13,'#cfc7ec');
  L(-230,146,230,146,16,'#0f0b1c');gas(t,gasK);for(let i=-2;i<3;i++)L(i*95,112,i*95,146,14,'#0f0b1c')}
function handGlass(x,y,rot,fill,t){c.save();c.translate(x,y);
  // arm from lower-right (screen-stable)
  const ex=430,ey=620;L(70,60,ex,ey,190,SL2);L(60,40,ex,ey,170,SL);L(120,150,ex+30,ey-10,20,SL2);c.save();c.translate(85,95);c.rotate(-.65);RR(-105,-30,210,62,26,'#f4fffb');c.restore();
  E(38,28,98,92,SK);c.rotate(rot);
  P('rgba(190,232,255,.42)',[-88,-190],[88,-190],[66,170],[-66,170]);if(fill>.02)P('#4bbcf7',[-86+20*(1-fill),170-330*fill],[86-20*(1-fill),170-330*fill],[64,160],[-64,160]);
  c.lineWidth=9;c.strokeStyle='#e8f8ff';c.beginPath();c.moveTo(-88,-190);c.lineTo(-66,170);c.lineTo(66,170);c.lineTo(88,-190);c.stroke();c.beginPath();c.ellipse(0,-190,88,22,0,0,TAU);c.stroke();
  L(-52,-140,-42,100,14,'rgba(255,255,255,.75)');
  for(let i=0;i<4;i++){const yy=-62+i*50;L(84,yy+6,-36+abs(i-1)*9,yy+6,50,SK2);L(84,yy,-36+abs(i-1)*9,yy,46,SK);E(-40+abs(i-1)*9,yy-2,12,14,'#f3c19b')}c.restore()}
const dy=d=>-d*9;
function label(x,y,big,sub,col,k){if(k<=0)return;c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.05);c.textAlign='left';c.font='158px Lil';c.lineJoin='round';c.lineWidth=26;c.strokeStyle='#1a1233';c.strokeText(big,0,0);c.fillStyle=col;c.fillText(big,0,0);c.font='68px Lil';c.lineWidth=18;c.strokeText(sub,6,84);c.fillStyle='#fff';c.fillText(sub,6,84);c.restore()}
function gasRow(t){for(let i=0;i<8;i++){const x=-140+i*40,h=36+14*sin(t*23+i*2);P('#7fd0ff',[x-14,150],[x-14,150-h*.6,x,150-h],[x+14,150-h*.6,x+14,150])}}
function drop(x,y,r,t,st=0){c.save();c.translate(x,y);const w=sin(t*9)*.07;c.scale(1+w-st*.18,1-w+st*.28);c.beginPath();c.moveTo(0,-r*(1+st*.8));c.bezierCurveTo(r*.55,-r*.75,r,-r*.35,r,r*.1);c.arc(0,r*.1,r,0,PI);c.bezierCurveTo(-r,-r*.35,-r*.55,-r*.75,0,-r*(1+st*.8));c.fillStyle='#1c86d8';c.fill();E(0,r*.12,r*.84,r*.82,'#4bbcf7');E(-r*.32,-r*.18,r*.2,r*.3,'#e6faff',.5);E(r*.3,r*.55,r*.3,r*.12,'#8fdcff',-.5);c.restore()}
const PB=1700;
function oilWorld(t){c.fillStyle='#2a1140';c.fillRect(-5000,-6000,10000,6100);glow(0,-300,2200,'255,100,30',.7);
  c.save();c.beginPath();c.rect(-1500,-4000,3000,4002);c.clip();
  fire(t+9,{y:60,w:2900,h:1100,r:210,n:90,s:40});c.restore();
  const wv=x=>sin(x*.006+t*5)*18+sin(x*.013-t*7)*9;c.beginPath();c.moveTo(-1500,PB);for(let x=-1500;x<=1500;x+=60)c.lineTo(x,wv(x));c.lineTo(1500,PB);c.closePath();c.fillStyle=lin(0,0,0,PB,'#ffc23a','#f0951a','#c9620f','#8f3410');c.fill();
  c.save();c.clip();for(let i=0;i<9;i++){const x=-1300+i*320+sin(t*.9+i)*90;P('rgba(255,236,150,.13)',[x,-20],[x+120,-20],[x-60+sin(t+i)*60,PB],[x-330+sin(t+i)*60,PB])}
  for(let i=0;i<70;i++){const u=fr(t*(.18+.2*R(i))+R(i+2)),y=PB-u*PB,x=(R(i*3)-.5)*2900+sin(t*2+i)*30,r=8+26*R(i+8);E(x,y,r,r,'rgba(255,225,130,.55)');E(x-r*.3,y-r*.3,r*.3,r*.3,'rgba(255,255,230,.8)')}
  glow(0,PB,1500,'255,70,20',.75+.15*sin(t*8));c.restore();
  c.beginPath();c.moveTo(-1500,-150);c.lineTo(-1500,PB-300);c.quadraticCurveTo(-1500,PB+6,-1200,PB+6);c.lineTo(1200,PB+6);c.quadraticCurveTo(1500,PB+6,1500,PB-300);c.lineTo(1500,-150);c.lineTo(1640,-150);c.lineTo(1640,PB-260);c.quadraticCurveTo(1640,PB+170,1220,PB+170);c.lineTo(-1220,PB+170);c.quadraticCurveTo(-1640,PB+170,-1640,PB-260);c.lineTo(-1640,-150);c.closePath();c.fillStyle='#3a2f55';c.fill();
  c.fillStyle=lin(0,PB,0,PB+170,'#ff5a26','#a02430','#3a2f55');c.fillRect(-1200,PB+4,2400,160);
  c.fillStyle='#160f2a';c.fillRect(-5000,PB+400,10000,3000);for(let i=0;i<24;i++){const x=-1150+i*100,h=190+60*sin(t*21+i*2);P('#3aa0ff',[x-45,PB+400],[x-46,PB+400-h*.5,x,PB+400-h],[x+46,PB+400-h*.5,x+45,PB+400]);P('#c9f0ff',[x-20,PB+400],[x,PB+400-h*.6],[x+20,PB+400])}}
function meteor(x,y,r,an,t,i){c.save();c.translate(x,y);c.rotate(an);const w=1+.08*sin(t*30+i);[[1,FC[0],2.6],[.78,FC[1],2],[.55,FC[2],1.4],[.32,FC[3],.8]].forEach(([s,f,l])=>{c.beginPath();c.arc(0,0,r*s*w,-PI/2,PI/2);c.quadraticCurveTo(-r*l*.6,r*s*.9,-r*l*1.25,sin(t*22+i)*r*.2);c.quadraticCurveTo(-r*l*.6,-r*s*.9,0,-r*s*w);c.fillStyle=f;c.fill()});c.restore()}
function lid(x,y,rot,t,mitt=1){c.save();c.translate(x,y);c.rotate(rot);E(0,6,330,62,'#5d5196');E(0,-2,330,60,'#cfc7ec');E(0,-4,308,50,'#8f83c0');c.beginPath();c.moveTo(-304,-4);c.bezierCurveTo(-285,-120,-120,-172,0,-172);c.bezierCurveTo(120,-172,285,-120,304,-4);c.ellipse(0,-4,304,48,0,0,PI);c.closePath();c.fillStyle=lin(-300,0,300,0,'#f1edff','#c3b9ea','#8f83c0');c.fill();P('rgba(255,255,255,.6)',[-250,-20],[-215,-118,-80,-140],[-185,-90,-200,-6]);RR(-20,-190,40,50,8,'#4a3f78');
  if(mitt){L(20,-230,560,-560,200,SL2);L(12,-240,560,-570,176,SL);c.save();c.translate(110,-292);c.rotate(-.55);RR(-46,-118,92,236,36,'#fff3d6');c.restore();E(24,-226,118,92,'#e0436a',-.5);L(-20,-190,-62,-150,64,'#c22f57');L(-14,-200,-56,-160,58,'#e0436a');for(let i=0;i<3;i++)L(0+i*36,-262-i*18,28+i*36,-206-i*18,6,'#ff9db5')}else RR(-60,-226,120,46,22,'#4a3f78');c.restore()}
function runner(x,y,s,t,dir=-1){c.save();c.translate(x,y-abs(sin(t*11))*16*s);c.scale(s*-dir,s);c.rotate(-.14);c.scale(-1,1);const A=sin(t*11),leg=(p,col)=>{const h=p*.9,kx=sin(h)*70,ky=cos(h)*70,b=h-(.5+.6*max(0,-p));L(0,0,kx,ky,34,col);L(kx,ky,kx+sin(b)*70,ky+cos(b)*70,30,col);RR(kx+sin(b)*70-14,ky+cos(b)*70-6,56,24,10,'#fff')};
  const arm=(p,col,ph)=>{const ex=sin(p)*52,ey=-110+cos(p)*52;L(0,-110,ex,ey,28,col);const hx=ph?ex+6:ex+44,hy=ph?ey-74:ey-22;L(ex,ey,hx,hy,26,col);E(hx,hy,17,17,SK);if(ph)RR(hx-2,hy-34,18,46,5,'#d7f3ff')};
  arm(-A*.9,SL2,0);leg(-A,'#2b2360');leg(A,'#3d3390');L(0,-10,6,-116,66,SL);E(16,-182,42,46,SK);c.beginPath();c.ellipse(10,-196,48,42,-.2,PI*.95,TAU*1.0);c.fillStyle='#2a1638';c.fill();E(-26,-190,20,30,'#2a1638');arm(.9,SL,1);c.restore()}
function house(t,k){smoke(t,190,-640,300,1200,190,20,'#4a2f5c',11,.35);
  P('#6e4d9e',[-470,0],[-470,-520],[470,-520],[470,0]);for(let i=1;i<9;i++)L(-466,-i*58,466,-i*58,5,'#5e418a');P('#c2456a',[-570,-500],[0,-900],[570,-500]);P('#e0657f',[-570,-500],[0,-900],[0,-850],[-500,-500]);RR(-590,-520,1180,40,14,'#8f2d52');RR(250,-900,100,220,6,'#8b75b4');
  const w=(x,y,ww,h,s)=>{RR(x-16,y-16,ww+32,h+32,8,'#fff3d6');c.save();c.beginPath();c.rect(x,y,ww,h);c.clip();c.fillStyle=lin(0,y,0,y+h,'#ffb52e','#ff5a26');c.fillRect(x,y,ww,h);fire(t+s,{x:x+ww/2,y:y+h+20,w:ww*1.1,h:h*1.25,r:ww*.22,n:26,s});c.restore();RR(x+ww/2-6,y,12,h,0,'#fff3d6');glow(x+ww/2,y+h/2,ww*2,'255,120,40',.55+.12*sin(t*19+s))};
  w(140,-410,230,220,3);w(-80,-740,160,130,8);
  RR(-330,-330,190,330,10,'#fff3d6');RR(-314,-314,158,314,4,'#ff9a2a');P('#19b3a4',[-314,-314],[-390,-344],[-390,30],[-314,0])}
function sky(t){c.fillStyle=lin(0,-2600,0,0,'#0b0b2e','#231c5c','#5a3478');c.fillRect(-4000,-3600,8000,3700);for(let i=0;i<90;i++){const r=(3+5*R(i))*(.6+.4*sin(t*4+i));E((R(i*3)-.5)*5000,-300-R(i*7)*2600,r,r,'#ffe9b8')}E(-420,-1500,130,130,'#fff4cf');E(-370,-1530,112,112,'#1b1750');
  for(let i=0;i<6;i++){const x=fr(R(i)+t*.02)*5000-2500;E(x,-1050-R(i+4)*500,230,40,'rgba(130,110,190,.35)')}c.fillStyle='#2c2566';for(let i=0;i<16;i++)c.fillRect(-2400+i*300,-260-R(i)*260,210,600);
  c.fillStyle='#1d4a4a';c.fillRect(-4000,-10,8000,140);c.fillStyle='#2b2748';c.fillRect(-4000,120,8000,1800);for(let i=-9;i<10;i++)RR(i*330-90,330,180,22,8,'#ffcf5c')}
function truck(x,y,t){c.save();c.translate(x,y+sin(t*30)*4);RR(-60,-330,620,250,24,'#e02f3e');RR(-230,-290,220,210,30,'#e02f3e');RR(-210,-262,120,100,14,'#bfeaff');RR(-60,-180,620,30,0,'#fff');for(let i=0;i<4;i++)RR(20+i*130,-300,100,90,10,'#b5202f');L(-20,-372,560,-392,16,'#e9e4fb');L(-20,-342,560,-362,16,'#e9e4fb');for(let i=0;i<10;i++)L(i*60,-344-i*2,i*60,-374-i*2,10,'#e9e4fb');
  const f=sin(t*22)>0;RR(-170,-330,60,44,12,f?'#ff5a5a':'#5a1a2a');RR(-100,-330,60,44,12,f?'#1a2a5a':'#5ab0ff');glow(f?-140:-70,-310,900,f?'255,50,50':'60,130,255',.75);glow(-330,-130,420,'255,240,180',.6);
  for(const w of [-120,130,420]){E(w,-60,74,74,'#120d26');E(w,-60,38,38,'#cfc7ec');c.save();c.translate(w,-60);c.rotate(-t*14);L(-30,0,30,0,9,'#6a5f86');L(0,-30,0,30,9,'#6a5f86');c.restore()}c.restore()}
// captions
const chunks=[];{let cur=null;for(const w of TM.words){if(!cur||cur.l!=w.l||cur.ws.length>=3||(cur.ws.map(q=>q.w).join(' ')+' '+w.w).length>17||/[.,]$/.test(cur.ws.at(-1).w)){cur={l:w.l,ws:[]};chunks.push(cur)}cur.ws.push(w)}chunks.forEach((k,i)=>{k.a=k.ws[0].a-.04;k.b=min(k.ws.at(-1).b+.3,chunks[i+1]?chunks[i+1].ws[0].a-.04:D)})}
const vig=(()=>{const v=createCanvas(W,H),x=v.getContext('2d'),g=x.createRadialGradient(W/2,H/2,600,W/2,H/2,1180);g.addColorStop(0,'rgba(10,4,30,0)');g.addColorStop(1,'rgba(10,4,30,.6)');x.fillStyle=g;x.fillRect(0,0,W,H);return v})();
function captions(t){const k=chunks.find(k=>t>=k.a&&t<k.b);if(!k)return;scr();c.font='112px Lil';c.textAlign='left';c.lineJoin='round';const ws=k.ws.map(w=>w.w.replace(/[.,]+$/,'').toUpperCase()),sp=42,m=ws.map(w=>c.measureText(w).width);let tot=m.reduce((a,b)=>a+b,0)+sp*(ws.length-1);const p=min(1,940/tot)*(.7+.3*back(seg(t,k.a,k.a+.14)));
  c.translate(W/2,1440+sin(t*4)*7);c.rotate(sin(t*3)*.012);c.scale(p,p);let x=-tot/2;ws.forEach((w,i)=>{const q=k.ws[i],on=t>=q.a-.02&&(i==ws.length-1||t<k.ws[i+1].a-.02),j=on?1.06+.06*exp(-(t-q.a)*9):1;c.save();c.translate(x+m[i]/2,0);c.scale(j,j);c.textAlign='center';c.lineWidth=30;c.strokeStyle='#150c2e';c.strokeText(w,0,8);c.strokeText(w,0,0);c.fillStyle=on?'#ffdf3a':'#fff';c.fillText(w,0,0);c.restore();x+=m[i]+sp})}
const make=cuts=>{function frame(t){let i=cuts.length-1;while(i&&t<cuts[i][0])i--;scr();c.globalAlpha=1;c.fillStyle='#120c28';c.fillRect(0,0,W,H);cuts[i][1](t,cuts[i][0],cuts[i+1]?cuts[i+1][0]:D);scr();c.drawImage(vig,0,0);captions(t);return cv}
return {frame,cuts,D,cv,W,H}};
module.exports={make,createCanvas,W,H,TAU,sin,cos,abs,min,max,exp,pow,floor,PI,TM,cv,c,cl,lerp,fr,R,io,out,inn,seg,back,nz,word,D,st,scr,FC,SK,SK2,SL,SL2,PB,dy,cam,E,RR,P,L,lin,glow,blobs,fire,smoke,burst,pan,gas,curtain,windowR,utensil,kitchen,handGlass,label,gasRow,drop,oilWorld,meteor,lid,runner,house,sky,truck,captions};
