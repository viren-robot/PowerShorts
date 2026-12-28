// Scenes for this video. Each scene is (t,a,b): t = video time, a/b = scene start/end in seconds.
const K=require(process.env.KIT||'../scripts/kit.js');
const {createCanvas,W,H,TAU,sin,cos,abs,min,max,exp,pow,floor,PI,TM,cv,c,cl,lerp,fr,R,io,out,inn,seg,back,nz,word,D,st,scr,FC,SK,SK2,SL,SL2,PB,dy,cam,E,RR,P,L,lin,glow,blobs,fire,smoke,burst,pan,gas,curtain,windowR,utensil,kitchen,handGlass,label,gasRow,drop,oilWorld,meteor,lid,runner,house,sky,truck,captions}=K;
const TI=1.18; // fireball impact
function kitchenHook(T){const tau=T-TI,on=tau>=0;
  // camera
  let z,cx,cy,r,sh=on?46*exp(-tau*3.2)+5:3;
  if(!on){const u=seg(T,-1.05,TI);z=lerp(.86,1.2,pow(u,1.6));cx=lerp(130,30,u);cy=lerp(-330,-215,u);r=lerp(-.09,.035,u)}
  else{const k=1-exp(-tau*9),u=io(seg(T,1.55,3.0));z=lerp(lerp(1.2,.8,k),1.02,io(seg(T,1.7,4.2)));cx=lerp(30,0,k)+sin(T*1.5)*40*u;cy=lerp(-215,-1120,u);r=lerp(.035,-.05,k)+u*.1*sin(T*1.2)}
  cam(cx,cy,z,r,T,sh);
  const fl=.85+.15*sin(T*21);kitchen(T,{g:on?2:1,sway:on?1+3*exp(-tau*1.2):1});
  glow(0,-250,on?1500:900,'255,110,30',(on?.75:.5)*fl);
  if(on)smoke(T,0,-900,1500,700,240,20,'#3a1a33',60);
  pan(false);
  const kk=on?1+1.2*exp(-tau*.5):1+.1*sin(T*3);
  fire(T+3,{y:14,w:500,h:on?1500:560,r:on?170:92,n:on?60:48,k:on?min(1,.6+tau):1,lean:nz(T,3)*60});
  // water
  const w=T<0?lerp(-.12,.42,pow(seg(T,-1.05,0),1.3)):lerp(.42,1.0,seg(T,0,TI)),end=on?tau*1.4:0,mx=165,my=-560,bl=[],hi=[];
  for(let i=0;i<70;i++){const v=w+end-R(i+600)*.62-i*.002;if(v<=0||v>=1)continue;const j=(R(i*3+600)-.5),jj=(R(i*5+601)-.5),x=lerp(mx,-30+j*150,v)-sin(v*PI)*130+j*70*v,y=my+20*v+520*v*v-60*sin(v*PI)+jj*90*v+sin(T*9+i)*6;bl.push([x,y,(22+34*R(i+640))*(1-.35*v)])}
  blobs(bl,'#1c86d8',1.12);blobs(bl,'#4bbcf7',.96);blobs(bl.filter((b,i)=>i%4==0),'#d8f5ff',.4,-.3);
  burst(tau,0,-40,1);pan(true);
  if(on){// ceiling roll
    const a=cl((tau-.25)*1.6),mk=(n,s)=>{const b=[];for(let i=0;i<n;i++){const sd=R(i+s)<.5?-1:1,u=fr(T*.55+R(i*3+s)),x=sd*u*1050*a;b.push([x,-1500+20+R(i*7+s)*150*(1-u*.6)+sin(T*5+i)*26-u*40,(190-90*u)*(.6+.5*R(i+s+9))*a])}return b};
    const A=mk(60,700);blobs(A,'#3a1a33',1.25,-.4);blobs(A,FC[0],1);blobs(A,FC[1],.74,.12);blobs(A,FC[2],.48,.2);blobs(A.slice(0,30),FC[3],.26,.25);
    glow(0,-1400,1100,'255,130,40',.55*a*fl);
    for(let i=0;i<26;i++){const u=fr(T*(.5+R(i)*.4)+R(i+31));E((R(i*3)-.5)*1300+sin(T*3+i)*50,-1450+u*1000,9*(1-u),9*(1-u),'#ffd25a')}}
  const tl=T<0?io(seg(T,-.95,0)):1,rec=on?1-exp(-tau*6):0;handGlass(lerp(330,270,tl)+rec*420,lerp(-250,-520,tl)+rec*160+sin(T*8)*5,lerp(-.1,-1.95,tl)-rec*.4,cl(1-w*.95,0,.9),T);
  scr();if(on&&tau<.16){c.fillStyle=`rgba(255,246,214,${1-tau/.16})`;c.fillRect(0,0,W,H)}}
function sRew(t,a,b){const u=seg(t,a,b),T=u<.62?lerp(a,.78,io(u/.62)):lerp(.78,.6,(u-.62)/.38);kitchenHook(T);scr();
  const k=u<.62?1:.45;for(let i=0;i<7;i++){const y=fr(R(i)+t*(1.1+R(i+2)))*H,h=10+R(i+5)*50;const dx=(R(i+floor(t*20))-.5)*90*k;c.drawImage(cv,0,y,W,h,dx,y,W,h);c.fillStyle=`rgba(150,220,255,${.16*k})`;c.fillRect(0,y,W,h)}
  c.fillStyle='rgba(30,60,160,.16)';c.fillRect(0,0,W,H);
  for(let i=0;i<2;i++){const x=470+i*120-fr(t*3)*50,y=330;P('#fff',[x+70,y-70],[x+70,y+70],[x-50,y])}}
function sTemp(t,a,b){const h1=word(/^hundred/),h2=word(/^three/);let d=lerp(5,100,io(seg(t,a,h1+.1)))+lerp(0,245,io(seg(t,h2-.55,h2+.45)));d+=sin(t*9)*2+seg(t,h2+.45,b)*18;
  const cy=max(-2590-60*seg(t,h2,b),dy(d)+lerp(-120,40,seg(t,a,b))),z=lerp(1.75,.98,out(seg(t,a,a+.6)))+.12*seg(t,h2+.3,b);cam(lerp(-150,20,out(seg(t,a,a+.6))),cy,z,lerp(-.12,.05,seg(t,a,b)),t,d>300?9:1);
  c.fillStyle=lin(0,300,0,-3600,'#12307c','#2766c4','#7a4bb0','#e2542f','#ff8a1f','#ffb52e');c.fillRect(-1200,-4400,2400,5200);
  for(let i=0;i<34;i++){const y=600-i*150-fr(t*.6)*0,x=((R(i)*1.0-.5)*1500+sin(t*1.5+i)*50),yy=y-fr(t*.5+R(i+7))*260;const hot=yy<-1700;if(hot)E(x,yy,26*R(i+1)+8,(26*R(i+1)+8)*1.7,'rgba(255,238,160,.55)');else{c.beginPath();c.arc(x,yy,20+36*R(i+1),0,TAU);c.lineWidth=7;c.strokeStyle='rgba(190,230,255,.4)';c.stroke()}}
  // boiling pot at 100
  c.save();c.translate(250,dy(100)+330+sin(t*40)*3);smoke(t,0,-110,260,330,70,12,'rgba(235,247,255,.75)',5,.8);RR(-190,-110,380,220,40,'#e9e2ff');RR(-190,-110,380,60,24,'#4bbcf7');for(let i=0;i<9;i++){const u=fr(t*2+R(i));E(-160+i*40,-104-u*26,18*(1-u)+5,18*(1-u)+5,'#c9efff')}RR(-240,-60,60,40,16,'#a59bd0');RR(180,-60,60,40,16,'#a59bd0');E(0,146,170,26,'#1b2f73');gasRow(t);c.restore();
  c.save();c.translate(255,dy(300)+330);c.scale(.62,.62);pan(false);fire(t,{y:10,w:480,h:520,r:92});pan(true);c.restore();
  // tube
  const X=-250;RR(X-92,-3500,184,3600,92,'rgba(255,255,255,.92)');E(X,130,170,170,'rgba(255,255,255,.92)');RR(X-62,-3460,124,3560,62,'#2a2150');const hot=cl(d/300),hq=pow(hot,2.2),col=`rgb(${lerp(60,255,hq)|0},${lerp(170,66,hq)|0},${lerp(255,40,hq)|0})`;
  E(X,130,140,140,col);c.beginPath();c.moveTo(X-62,130);c.lineTo(X-62,dy(d));for(let i=0;i<=8;i++)c.lineTo(X-62+i*15.5,dy(d)+sin(t*14+i*.9)*12);c.lineTo(X+62,130);c.closePath();c.fillStyle=col;c.fill();
  for(let i=0;i<26;i++){const u=fr(t*.8+R(i)),y=lerp(130,dy(d)+30,u);if(abs(y-cy)<1100)E(X+(R(i+3)-.5)*80,y,7+9*R(i),7+9*R(i),'rgba(255,255,255,.5)')}L(X-30,60,X-30,dy(d)+60,14,'rgba(255,255,255,.35)');
  for(let k=0;k<=38;k++)L(X+100,dy(k*10),X+(k%10?136:190),dy(k*10),k%10?9:16,'#fff');
  glow(X,dy(d),420,hot>.7?'255,140,50':'120,200,255',.5);
  label(-30,dy(100)+40,'100°C','water boils','#8fe0ff',back(seg(t,h1-.15,h1+.2)));label(-30,dy(300)+40,'300°C+','burning oil','#ffd23e',back(seg(t,h2-.1,h2+.25)))}
function sSink(t,a,b){const h=a+.5,s=t<h?lerp(-760,0,pow(seg(t,a,h),1.7)):lerp(0,PB-95,pow(seg(t,h,b),.82));const x=sin(t*2.2)*60;
  cam(x*.6,s+lerp(60,-120,seg(t,a,b)),lerp(.92,1.35,io(seg(t,a,b))),sin(t*1.3)*.09,t,t>h?14*exp(-(t-h)*5)+2:2);oilWorld(t);
  for(let i=1;i<7;i++){const y=s-120-R(i)*500+sin(t*3+i)*40;if(y<(t>h?40:-9e9)&&t>h)continue;drop((R(i+20)-.5)*900,y,24+26*R(i+4),t+i,.5)}
  if(t>h)for(let i=0;i<24;i++){const u=fr(t*1.1+R(i));E(x+(R(i+9)-.5)*130*(1+u)+sin(t*6+i)*14,s-90-u*520,(6+16*R(i+3))*(1-u),(6+16*R(i+3))*(1-u),'rgba(255,246,200,.85)')}
  if(t>h&&t<h+.9){const q=t-h,d=[];for(let i=0;i<26;i++){const an=-PI/2+(R(i+70)-.5)*2,v=600+900*R(i+80);d.push([cos(an)*v*q,sin(an)*v*q+1700*q*q,26*(1-q)])}blobs(d,FC[1]);blobs(d,FC[3],.5)}
  drop(x,s,112,t,t<h?1:.45);
  scr();for(let i=0;i<9;i++){const y=fr(R(i)-t*(.5+R(i+4)*.6))*(H+400)-200;E(R(i*3)*W,y,40+60*R(i),40+60*R(i),'rgba(255,214,110,.16)')}}
function sSteam(t,a,b){const f=word(/^flashes/)+.12,q=t-f,g=word(/^seventeen/);
  if(q<0){cam(sin(t*2.2)*20,PB-110,lerp(1.35,2.1,inn(seg(t,a,f))),sin(t*1.3)*.09,t,10*seg(t,a,f));oilWorld(t);const sq=seg(t,a,f);c.save();c.translate(sin(t*70)*7*sq,0);drop(sin(a*2.2)*60*(1-sq),PB-85,112,t*2.5,-.6*sq);c.restore();glow(0,PB,500,'255,240,200',sq);for(let i=0;i<14;i++){const u=fr(t*3+R(i));E((R(i+5)-.5)*260,PB-10-u*120,14*(1-u),14*(1-u),'#fff')}}
  else{const u=1-exp(-q*1.5),z=lerp(2.1,.3,1-exp(-q*2.4))*(1+.05*seg(t,g,b));cam(0,lerp(PB-110,250,1-exp(-q*2.4)),z,.1*sin(q*2)*exp(-q*.4),t,34*exp(-q*1.6)+5);oilWorld(t);
    const S=1500*u,mk=(n,s,k)=>{const l=[];for(let i=0;i<n;i++){const an=R(i+s)*TAU,d=S*pow(R(i*3+s),.5)*k,up=max(0,-sin(an));l.push([cos(an)*d*.86,PB-S*.45+sin(an)*d*(up?.55+1.25*u*up:.32),S*(.2+.14*R(i*7+s))*(1+.07*sin(t*8+i))])}return l};
    const O=mk(46,800,1.05);blobs(O,FC[0],1.32,-.1);blobs(O,FC[1],1.16,-.05);blobs(O,'#9fc4e6',1);blobs(mk(40,800,1),'#d7ecfa',.86,-.12);blobs(mk(34,840,.8),'#ffffff',.8,-.2);
    const d=[];for(let i=0;i<60;i++){const an=-PI/2+(R(i+900)-.5)*2.2,v=1300+2600*R(i+930),qq=fr(q*.75+R(i+960)*.9);d.push([cos(an)*v*qq,200+sin(an)*v*qq+1300*qq*qq,(46+50*R(i))*(1-qq*.5)*min(1,q*3)])}blobs(d,FC[0]);blobs(d,FC[1],.75);blobs(d,FC[3],.4);
    scr();if(q<.14){c.fillStyle=`rgba(255,255,255,${1-q/.14})`;c.fillRect(0,0,W,H)}
    const k=pow(seg(t,f+.05,g+.75),2.2),n=max(1,Math.round(1700*k)),p=1+.07*abs(sin(t*18))*(k<1?1:.3);c.save();c.translate(W/2,400+sin(t*5)*8);c.scale(p,p);c.rotate(sin(t*4)*.025);c.textAlign='center';c.font='250px Lil';c.lineJoin='round';c.lineWidth=34;c.strokeStyle='#1a1233';const s='×'+n.toLocaleString('en-US');c.strokeText(s,0,0);c.fillStyle='#fff';c.fillText(s,0,0);c.restore()}}
function sFace(t,a,b){const u=seg(t,a,b);cam(0,-160-u*60,lerp(.62,1.0,inn(u))+.05,lerp(-.16,.12,u),t,14);kitchen(t,{g:2,sway:3});glow(0,-250,1500,'255,100,30',.8);smoke(t,0,-560,1300,700,300,34,'#3a1a33',20,.6);pan(false);fire(t,{y:14,w:560,h:1050,r:170,n:56});pan(true);
  scr();c.translate(W/2,H/2+60);c.rotate(t*.5);for(let i=0;i<26;i++){const an=i/26*TAU+R(i),l=fr(t*2.2+R(i+5));L(cos(an)*(380+l*700),sin(an)*(380+l*700),cos(an)*(480+l*1000),sin(an)*(480+l*1000),7+10*l,'rgba(255,220,130,.6)')}
  c.setTransform(1,0,0,1,W/2,H/2+60);const l=[];for(let i=0;i<20;i++){const p=fr((t-a)*.95+R(i*3+44)),z=lerp(7,.32,p);l.push([z,i,p])}l.sort((p,q)=>q[0]-p[0]);for(const [z,i,p] of l){const an=R(i+13)*TAU,d=(110+130*R(i+3)),x=cos(an)*d*2.2/z,y=(sin(an)*d*2.6-60*sin(p*PI))/z;meteor(x,y,84*min(1,p*5)/z,Math.atan2(y,x),t,i)}
  const p=inn(seg(t,b-.42,b));if(p>0){scr();const s=[];for(let i=0;i<14;i++)s.push([W/2+(R(i)-.5)*900*p,H/2+(R(i+9)-.5)*1300*p,520*p*(.6+R(i+4))]);blobs(s,FC[0]);blobs(s,FC[1],.8);blobs(s,FC[2],.55);blobs(s,FC[3],.3)}}
function sArm(t,a,b){const u=seg(t,a,b),q=t-a;cam(lerp(-900,0,out(u*2.2))+u*70,lerp(-60,40,u),lerp(1.05,1.32,u),lerp(-.22,.04,out(u*1.5)),t,14);c.fillStyle=lin(-600,-900,600,900,'#ff9a2a','#d13a26','#4a1440');c.fillRect(-2600,-2000,5200,4000);
  for(let i=0;i<22;i++){const y=(R(i)-.5)*2200;const x=fr(R(i+3)-t*2)*3600-1800;L(x,y,x+260+200*R(i),y-90,12,'rgba(255,226,140,.55)')}
  const j=sin(t*26)*9;c.save();c.translate(j-260,j*.6);
  for(const [ox,oy,rr] of [[130,170,-.04],[-60,-190,.1]]){c.save();c.translate(ox,oy);c.rotate(-.42+rr);L(-1100,0,170,0,290,SL2);L(-1100,-14,160,-14,256,SL);for(let i=0;i<4;i++)L(-160-i*190+sin(t*9+i)*8,-110,-200-i*190,80,16,SL2);RR(120,-158,96,300,40,'#f4fffb');L(230,-8,420,-8,200,SK2);L(230,-18,415,-18,184,SK);for(let k=0;k<4;k++){L(470,-96+k*52,610-abs(k-1)*22,-120+k*62,56,SK2);L(470,-100+k*52,606-abs(k-1)*22,-124+k*62,50,SK)}E(470,-20,105,110,SK);L(440,60,520,160,58,SK);c.restore()}
  c.restore();for(let i=0;i<11;i++){const e=R(i+2)*.55,x=-560+R(i*3+1)*900,y=-300+R(i*5)*560-x*.42,p=(q-e)/.22;if(p<0)continue;if(p<1)meteor(lerp(x+1000,x,p),lerp(y-700,y,p),52,PI-.6,t,i);else{const k=p-1;fire(t+i,{x,y:y+30,w:130,h:260*min(1,k),r:46,n:16,s:i*9,k:min(1,k*.7+.3)});for(let m=0;m<6;m++){const an=m/6*TAU;E(x+cos(an)*k*90,y+sin(an)*k*90,cl(14-k*7,0,14),cl(14-k*7,0,14),FC[3])}}}}
function sCurt(t,a,b){const u=seg(t,a,b);cam(lerp(500,0,out(u*2.4)),lerp(330,-430,io(u)),lerp(1.15,.98,u),lerp(.14,-.04,u),t,9);c.fillStyle=lin(0,-1300,0,1000,'#251f56','#39408a');c.fillRect(-2500,-1500,5000,3200);for(let i=-9;i<10;i++)L(i*170,-1500,i*170,1500,8,'#2f347a');
  windowR(t,-300,-760,600,1150);L(-620,-850,620,-850,30,'#ffcf7a');curtain(-590,-840,330,1500,t*1.8,1,'#ef6a86','#c94468');curtain(590,-840,330,1500,t*1.8+1,-1,'#ef6a86','#c94468');
  const k=lerp(.25,1.2,u);for(const s of [-1,1])for(let j=0;j<5;j++){const y=680-j*300*k;fire(t+j*.3,{x:s*(430-10*j),y,w:340,h:520*k,r:120,n:30,s:j*20+s*7,k:min(1,k)})}glow(0,300-u*500,1300,'255,110,30',.65);smoke(t,0,-640,1500,420,260,34,'#3a1a33',33,.7)}
function sKnob(t,a,b){const h=word(/^Heat/),v=io(seg(t,h-.05,h+.42)),q=t-(h+.42);cam(lerp(60,0,v),lerp(-240,20,io(seg(t,a,h))),lerp(.8,1.12,io(seg(t,a,h)))+.12*seg(t,h,b),lerp(.2,-.12,v)+.03*sin(t*2),t,q>0?20*exp(-q*9):2);
  c.fillStyle=lin(-600,-900,600,900,'#57499a','#3a3078','#241d4e');c.fillRect(-1800,-1600,3600,3600);for(let i=0;i<6;i++){const x=-1500+fr(t*.35+i/6)*3400;P('rgba(255,255,255,.05)',[x,-1600],[x+150,-1600],[x-500,1900],[x-650,1900])}
  c.fillStyle='#17112b';c.fillRect(-1800,-1600,3600,1010);RR(-1800,-610,3600,44,0,'#8778c4');const g=1-v;L(-520,-640,520,-640,46,'#0c0818');
  for(let i=0;i<13;i++){const x=-480+i*80,hh=(250+50*sin(t*23+i*2))*g;if(hh>4){P('#3aa0ff',[x-38,-660],[x-40,-660-hh*.5,x,-660-hh],[x+40,-660-hh*.5,x+38,-660]);P('#c9f0ff',[x-18,-660],[x,-660-hh*.6],[x+18,-660])}else smoke(t+i,x,-670,30,260,24,3,'rgba(200,200,230,.35)',i)}glow(0,-760,900,'70,150,255',.6*g);
  for(let i=0;i<13;i++){const an=-PI/2+i*.36;L(cos(an)*318,sin(an)*318,cos(an)*(i?356:385),sin(an)*(i?356:385),i?14:24,i==0?(v>.95?'#5dffa0':'#fff'):(i*.36<2.3*g?'#ff7a3a':'#7d70b8'))}
  c.textAlign='center';c.font='110px Lil';c.fillStyle=v>.95?'#5dffa0':'#fff';c.fillText('OFF',0,-420);
  if(q>0)for(let i=0;i<2;i++){c.beginPath();c.arc(0,0,300+(q-i*.08)*900,0,TAU);c.lineWidth=max(0,34*(1-q*2.2));if(c.lineWidth>1&&q<.44){c.strokeStyle='#5dffa0';c.stroke()}}
  E(14,26,292,292,'#120d26');E(0,0,286,286,'#b9afe2');E(0,0,262,262,'#e9e4fb');c.save();c.rotate(2.3*g);c.save();c.beginPath();c.arc(0,0,262,0,TAU);c.clip();RR(-74,-300,148,600,60,'#a79bd6');RR(-60,-300,104,600,50,'#d3cbf0');c.restore();RR(-13,-248,26,130,12,'#e0436a');c.restore();
  // hand
  c.save();c.rotate(1.0*g-.25);L(250,420,620,1300,300,SL2);L(236,420,600,1300,270,SL);c.save();c.translate(262,455);c.rotate(-.4);RR(-180,-40,360,90,40,'#f4fffb');c.restore();E(200,300,170,165,SK2);E(192,290,165,160,SK);
  L(90,300,-120,150,104,SK2);L(90,290,-122,140,92,SK);E(-140,124,26,32,'#f3c19b',-.8);for(let i=0;i<3;i++){L(270-i*8,220,196-i*66,-100-i*26+i*i*16,98,SK2);L(268-i*8,214,190-i*66,-108-i*26+i*i*16,88,SK);E(186-i*66,-122-i*26+i*i*16,22,28,'#f3c19b')}c.restore()}
function sLid(t,a,b){const u=seg(t,a+.1,b-.28),x=lerp(1150,0,io(u)),q=t-(b-.28);cam(x*.62+20,lerp(-250,-170,u),lerp(1.12,1.28,u),lerp(.09,-.03,u),t,q>0?18*exp(-q*9):4);kitchen(t,{gasK:0});
  const le=x-300,wL=-250,wR=min(250,le),ww=max(0,wR-wL);glow(-100,-200,900,'255,110,30',.5*ww/500);pan(false);if(ww>14)fire(t,{x:(wL+wR)/2,y:14,w:ww,h:500*(.4+.6*ww/500),r:90*(.35+.65*ww/500),n:46,lean:-240*cl(1-(le+100)/900)});
  if(q>0)for(const s of [-1,1])smoke(t,s*300,-20,60,260,50,7,'rgba(205,200,235,.6)',s+4,1.1);pan(true);lid(x,4-60*sin(u*PI)-60*(1-out(u*3)),lerp(-.12,0,u)+sin(t*20)*.006,t)}
function sAir(t,a,b){const e=word(/^No$/,1),k=1-io(seg(t,a,e+.25)),q=t-e-.25;cam(0,lerp(-160,-90,seg(t,a,b)),lerp(.95,1.75,io(seg(t,a,b))),lerp(-.07,.07,seg(t,a,b)),t,3);
  c.fillStyle='#0d0920';c.fillRect(-2000,-2000,4000,4000);c.beginPath();c.moveTo(-640,60);c.quadraticCurveTo(-600,-620,0,-640);c.quadraticCurveTo(600,-620,640,60);c.closePath();c.fillStyle=lin(0,-640,0,60,'#3a3068','#231b45');c.fill();c.lineWidth=60;c.strokeStyle='#a79bd6';c.stroke();c.lineWidth=16;c.strokeStyle='#efeaff';c.stroke();
  glow(0,-60,800,'255,110,30',.75*k);
  for(let i=0;i<34;i++){const g=seg(k,R(i)*.9,R(i)*.9+.12);const x=(R(i+1)-.5)*950+sin(t*2+i)*40,y=-80-R(i+6)*400+cos(t*2.3+i)*30;if(g>0){E(x,y,17*g,17*g,'#8fe0ff');E(x-5,y-5,6*g,6*g,'#fff')}}
  smoke(t,0,0,800,560,110,16,`rgba(150,140,190,${.55*(1-k)})`,8,.5);
  E(0,70,640,70,'#3a2f55');E(0,66,600,54,'#c9760f');fire(t,{y:76,w:760*(.12+.88*k),h:560*k+40,r:100*(.2+.8*k),n:46,k:q>0?cl(1-q*6)*.4:max(.3,k)});
  if(q>0){const p=[];for(let i=0;i<14;i++){const an=-PI/2+(R(i)-.5)*2.6,d=260*out(q*1.8);p.push([cos(an)*d,20+sin(an)*d,70*(1-.4*q)*out(q*5)])}blobs(p,'#8d83b5');blobs(p,'#c9c1e6',.7,-.2)}
  c.beginPath();c.ellipse(0,70,660,90,0,0,PI);c.lineTo(-560,560);c.lineTo(560,560);c.closePath();c.fillStyle='#2c2540';c.fill()}
function sBack(t,a,b){const l=word(/^Lift/),k=word(/^comes/),s=b-.24;let lift=0;if(t>l&&t<k)lift=.5*io(seg(t,l,k));else if(t>=k)lift=lerp(.5,1,out(seg(t,k,k+.15)))*(1-inn(seg(t,s-.12,s)));
  const fk=t>k?back(seg(t,k-.03,k+.22))*(1-seg(t,s-.12,s)):0,q=t-k,qs=t-s;
  cam(lerp(-190,20,io(seg(t,a,l+.2))),lerp(-330,-190,io(seg(t,a,l)))-fk*170,lerp(1.2,1.5,io(seg(t,a,k)))-.55*fk,lerp(-.06,.06,seg(t,a,k))-fk*.12,t,(q>0?24*exp(-q*3):0)+(qs>0?26*exp(-qs*9):0)+2);
  kitchen(t,{gasK:0,g:fk,clock:12*io(seg(t,a,l+.3)),sway:1+fk*3});glow(0,-300,1200,'255,110,30',.75*fk);pan(false);if(lift>.02||qs>0)glow(-150,0,400,'255,120,40',.6*(lift+.2));if(fk>.02)fire(t,{x:-120,y:16,w:520,h:980*fk,r:140,n:56,lean:-160,k:min(1,fk)});else if(lift>.1)fire(t,{x:-190,y:10,w:180,h:150*lift*2,r:34,n:18});
  for(const e of [-1,1])smoke(t,e*300,-20,60,300,46,7,`rgba(205,200,235,${.5})`,e+4,.8);pan(true);lid(lift*190,4-lift*270,lift*.5,t,t>l-.45?1:0)}
function exterior(t,a){const g=word(/^get$/),cx=word(/^call/),rx=lerp(-240,-690,io(seg(t,g-.25,cx+1.6)))-seg(t,g-.25,9e3)*0;sky(t);house(t);glow(150,-250,1300,'255,110,40',.3);if(t>g-.35)runner(rx,20+60*seg(t,g-.25,g+.6),1.05,t);truck(lerp(1900,300,out(seg(t,cx-.1,cx+1.0))),470,t)}
function sOut(t,a,b){const g=word(/^get$/),cx=word(/^call/),u=io(seg(t,g,cx+.9));cam(lerp(lerp(190,-240,io(seg(t,a,g))),-190,u),lerp(-280,-400,u),lerp(lerp(2.1,1.7,io(seg(t,a,g))),.72,u),lerp(.07,-.03,u)+.02*sin(t),t,4);exterior(t)}
function sDive(t,a,b){const u=inn(seg(t,a,b)*1.0);cam(lerp(-190,255,io(seg(t,a,a+.55*(b-a)))),lerp(-400,-290,io(seg(t,a,a+.6*(b-a)))),.72*pow(11,pow(seg(t,a,b),1.8)),lerp(-.03,.25,u),t,6);exterior(t);scr();const f=pow(seg(t,b-.22,b),2);c.fillStyle=`rgba(255,196,70,${f})`;c.fillRect(0,0,W,H)}
const mid=st('loop')+.72;
const cuts=[[0,t=>kitchenHook(t)],[st('rew')-.1,sRew],[st('temp')-.1,sTemp],[st('sink')-.08,sSink],[st('steam')-.05,sSteam],[st('hurl')-.06,sFace],[st('hurl2')-.03,sArm],[st('hurl3')-.03,sCurt],[st('knob')-.14,sKnob],[st('lid')-.1,sLid],[st('air')-.08,sAir],[st('back')-.12,sBack],[st('out')-.12,sOut],[st('loop')-.1,sDive],[mid,(t)=>{kitchenHook(t-D);scr();const f=pow(1-seg(t,mid,mid+.25),2);c.fillStyle=`rgba(255,196,70,${f})`;c.fillRect(0,0,W,H)}]];
module.exports=K.make(cuts);
