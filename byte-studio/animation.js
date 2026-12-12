'use strict';

// Original Byte Studio canvas illustration supplied by Anubhab.
let c=document.querySelector('canvas'),g=c.getContext('2d'),ink='#10132c',aqua='#61ffda',cream='#ffdd99',pi=Math.PI,S=Math.sin
function r(x,y,w,h,f,b=0){g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,b);g.fill()}
function e(x,y,w,h,f){g.fillStyle=f;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill()}
function l(f,w,...p){g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()}
function glow(x,y,s,f){let a=g.createRadialGradient(x,y,0,x,y,s);a.addColorStop(0,f);a.addColorStop(1,'transparent');r(x-s,y-s,s*2,s*2,a)}
function label(s,x,y,z,f){g.font='bold '+z+'px monospace';g.fillStyle=f;g.fillText(s,x,y)}
function graph(x,y,k,q,n){g.save();g.translate(x,y);g.scale(k,k);let nodes=[[0,-30],[-56,20],[56,20],[0,38]];for(let i=1;i<4;i++)if(q>i*.19){let [u,v]=nodes[i];l('#4ea2ae',3,0,-30,u,v);let h=(q*7+i*.3)%1;e(u*h,-30+(v+30)*h,3,3,cream)}
nodes.forEach(([u,v],i)=>{if(q<i*.19)return;g.save();g.translate(u,v);r(-19,-16,38,32,aqua,8);r(-17,-14,34,28,'#193553',7);let j=(i+n)%4;if(j==0){for(let a of [-8,0,8]){r(-11,a-2,22,5,aqua,2);e(7,a,1.5,1.5,ink)}}if(j==1)for(let a of [6,0,-6]){e(0,a,10,5,aqua);e(0,a-2,10,4,'#326483')}if(j==2){l(aqua,3,0,-10,-10,-6,-7,4,0,10,7,4,10,-6,0,-10)}if(j==3)l(cream,3,-9,0,9,0,0,-8,0,8,-9,0);g.restore()});g.restore()}
function grad(y,h,...colors){let f=g.createLinearGradient(0,y,0,y+h);colors.forEach((c,i)=>f.addColorStop(i/(colors.length-1),c));return f}
function draw(T){let t=T%26,n=Math.floor(T/26)%4,cl=x=>Math.max(0,Math.min(1,x)),m=(a,b)=>{let x=cl((t-a)/(b-a));return x*x*(3-2*x)},day=m(1,6)-m(13,20),work=m(6,6.5)-m(20,20.5),rise=m(2,3)-m(23,24),walk=m(3,5.9)-m(20.8,23),sit=m(5.7,6.4)-m(20.2,21),moving=walk>0&&walk<1
g.setTransform(1.5,0,0,1.5,0,0);g.clearRect(0,0,640,360);r(0,0,640,360,'#0b1120')
r(13,10,614,338,'#191f3b',30);r(16,13,608,331,grad(13,310,'#141930','#393958','#1c233e'),28)
glow(300,100,330,'#434672');r(16,277,608,41,'#131831');r(16,287,608,31,'#313252');r(18,313,604,12,'#313252');r(25,324,590,9,'#313252');for(let i=0;i<5;i++)l('#232643',1,22,291+10*i,618,291+10*i)
for(let i=0;i<11;i++)l('#0f142744',1,38+55*i,288,10+61*i,330)
glow(570,199,155,'#ff914846');glow(96,200,130,'#9572e733')
for(let X of [45,416])e(X+62,308,91,10,'#10102680')
r(173,23,294,170,ink,8);g.save();g.beginPath();g.rect(180,30,280,155);g.clip()
function sky(a,b){let h=g.createLinearGradient(0,30,0,183);h.addColorStop(0,a);h.addColorStop(1,b);r(180,30,280,155,h)}
sky('#172860','#b67893');for(let i=0;i<38;i++)e(180+i*83%280,32+i*i*17%94,1,1,'#ffffffaa')
glow(407,65,50,"#fff6cf55");e(407,65,17,17,'#fff1bd');e(414,60,15,15,'#28356b');g.globalAlpha=cl(day*2);sky('#609dcf','#ffdab0');g.globalAlpha=S(day*pi);sky('#794789','#ff9666');g.globalAlpha=day;e(196+t*12,127-68*day,18,18,'#fff4b5');g.globalAlpha=1
for(let j=0;j<2;j++)for(let i=0;i<16;i++){let x=176+i*20+j*8,y=96+j*34+(i*37+j*11)%44;r(x,y,19,90,j?'#29365a':'#49537b');if(i%4==1)l('#49537b',2,x+9,y,x+9,y-17);for(let a=0;a<3;a++)for(let b=0;b<5;b++)if((a+b+i)%3==1)r(x+3+5*a,y+5+b*9,2,4,day>.6?'#7d9cad':'#ffc591')}
for(let i=0;i<18;i++){let px=186+(i*54.9)%267,py=120+(i*71)%58;glow(px,py,6,'rgba(255,178,90,'+(.29+.15*S(t*2+i))+')')}
for(let k=0;k<2;k++){let px=188+((T*10+k*120)%260);g.globalAlpha=day*.45;e(px,65+k*12,22,3,'white');e(px-7,63+k*12,9,4,'white')}g.globalAlpha=1
for(let i of [190,202,355])l('#fffdee10',8,i,32,i-48,183)
g.restore();for(let x of [249,386])r(x,27,6,160,'#141c39');r(180,95,280,5,'#141c39');r(166,185,308,9,'#966076',3);glow(300,140,230,'rgba(255,200,145,'+day*.24+')')
for(let x of [46,495]){r(x,104,100,7,'#ad7474',3);for(let i=0;i<6;i++)r(x+6+i*10,104-(26+i*7%18),8,26+i*7%18,['#ebac76','#6575a5','#6ac1b1','#cf7775'][i%4],2)}
for(let X of [46,495]){r(X,111,100,11,grad(111,11,'#090f2855','#090f2800'));for(let i=0;i<6;i++)r(X+7+10*i,98,6,2,'#ffe4bca0')}
for(let i=0;i<2;i++){let X=48+476*i;g.beginPath();g.moveTo(X-18,27);g.quadraticCurveTo(X+45,58,X+105,26);g.strokeStyle='#12152b';g.lineWidth=1;g.stroke();for(let j=0;j<7;j++){let q=j/6,px=X-18+123*q,py=27+61*q*(1-q);glow(px,py,14,'#ffad5070');e(px,py,2,2,'#ffe3a9')}}
function plant(x,y){for(let i=-2;i<=2;i++){g.save();g.translate(x,y);g.rotate(i*.57);e(0,-15,6,16,i%2?'#389b92':'#77d4ac');g.restore()}r(x-11,y,22,17,'#cb7163',5);r(x-13,y,26,5,'#ffb377',2)}
plant(126,87);plant(573,87)
e(293,309,198,23,'#1b203f');e(293,309,179,18,'#4b486b')
r(42,214,15,95,'#784358',5);r(215,265,12,44,'#784358');r(46,249,182,32,'#f8cfae',10);r(41,273,190,17,'#a75a5d',5);e(97,245,42,14,'#fff2d2')
r(131,228,102,48,grad(228,48,'#767bc8','#454482'),12);r(127,228,19,48,'#9893d8',7);for(let i=0;i<4;i++)e(155+i*18,248+i%2*11,3,3,cream)
r(317,201,23,75,'#121931',11);r(326,260,69,13,ink,6);l(ink,7,359,270,359,299);l(ink,6,336,304,359,298,383,304)
for(let x of [426,582])r(x,250,10,60,'#653b50',3)
r(405,241,201,12,'#ce7864',4);r(406,241,199,4,'#ffc280',2)
l('#13182e',7,501,219,501,238);r(479,236,46,5,ink,2);r(444,151,114,77,ink,7);r(449,156,104,65,'#172a40',4)
if(work){g.globalAlpha=work;glow(471,193,108,'#39ffda55');if(t<17.8){for(let i=0;i<9;i++){let y=164+i*6;r(456+i%3*5,y,10,2,i%2?aqua:'#f28fa5');r(479,y,9+(i*13+Math.floor(t*5))%52,2,'#add7ff')}}else graph(501,188,.53,t,n);g.globalAlpha=1}
glow(566,175,84,'#ffb96850');glow(560,237,62,'#ffc36733')
for(let i=0;i<12;i++){let u=535+55*S(i*48+t*.3),v=225-((13*i+t*3)%57);e(u,v,.8,.8,'#ffe3a96e')}
r(405,236,55,5,'#8385a2',2);l('#dc8c65',5,583,238,599,177,577,156);glow(568,173,84,'#ff9b3877');e(568,165,15,8,cream);r(550,146,36,19,'#ff985d',[18,18,2,2])
let x=143+219*walk,y=248+rise*31-sit*38,phase=walk*pi*6,step=Math.min(1,walk*12,(1-walk)*12),turn=m(20.45,20.91)-m(22.78,23.3),lean=m(8,9)-m(12.3,13.1),type=m(13,13.6)-m(17.8,18.3),sip=m(6.65,7.27)-m(7.72,8.35),stretch=m(18.4,19.1)-m(19.5,20.2),skin='#d89162'
y-=step*4*Math.abs(S(phase))
e(x,309,30*rise,5,'#11132a55')
g.save();g.translate(x,y);g.scale(turn>.5?-1:1,1-.05*S(turn*pi));g.rotate((1-rise)*-1.24)
for(let i of [-1,1]){let u=i*(10+step*S(phase)*15)+sit*20,v=23-step*Math.max(0,i*Math.cos(phase))*11+sit*i*2*S(t*4);l('#151d35',12,i*10,1,u,v);r(u-7,v-3,18,9,'#ed925b',4);r(u-7,v+3,19,3,'#fff0c7',1)}
g.rotate(-lean*.14+type*(.075+.025*S(t*8))-stretch*.14)
g.translate(0,S(t*3)*1.1)
r(-25,-37,52,51,grad(-37,51,'#437398','#23547c','#123455'),16);l('#85a4c0',1,5,-20,5,11);for(let a of [-14,-4,6])e(6,a,1.5,1.5,'#f8f3df')
function hand(i,u,v){let h=i*16;l('#0e445e',14,h,-17,h+(u-h)*.4,v+5,u,v);l('#386c93',10,h,-19,h+(u-h)*.4,v+3,u,v-1);e(u,v,6,6,skin);if(i<0){let w=u+(h-u)*.17;e(w,v,5,5,ink);e(w,v,3.5,3.5,'#c7d9ec');e(w-1,v-1,1,1,'white')}}
hand(1,22+type*42+stretch*21+step*S(phase)*13,-2-type*5+type*S(t*26)*3-stretch*55)
g.save();g.translate(0,-55);g.rotate(.04*S(t*2)-sip*.18+lean*-.07+type*.08)
let hair='#241e31'
e(-1,-2,36,34,hair);e(3,1,32,30,grad(-20,55,'#ffc590','#db8e60','#ae5b47'))
e(-29,5,7,9,skin);e(-29,5,3,5,'#ac6047')
g.fillStyle=hair;g.fill(new Path2D('M-30 2 Q-44 -31 -10 -37 C13 -48 41 -43 33 -22 L29 -12 Q23 -26 12 -25 C-10 -25 -12 -10 -24 -8 L-26 4Z'))
for(let j=0;j<3;j++){g.beginPath();g.moveTo(-32,-9-j*4);g.bezierCurveTo(-18,-19-j*5,5,-47+j*3,28,-32+j*2);g.strokeStyle=['#554452','#423545','#362e40'][j];g.lineWidth=1.6;g.stroke()}
g.fillStyle='#33232c';g.fill(new Path2D('M-26 5 Q-18 20 -7 18 Q4 8 18 16 Q24 20 33 6 Q29 34 6 34 Q-21 34 -26 5Z'))
e(6,21,10,4,'#bc7155');l('#302029',3,-5,18,3,15,8,16,12,15,18,18)
for(let u of [-7,19]){l(hair,3,u-6,-9,u,-11,u+6,-10);r(u-12,-6,24,19,'#ffffff22',7);g.strokeStyle=ink;g.lineWidth=2.1;g.stroke();if(rise<.7||t%3.7<.14||stretch>.5||sip>.8)l(ink,2,u-4,4,u,6,u+4,4);else{let p=u+3-lean*6;e(p,4-lean*3,3.6,5,ink);e(p+1,2-lean*3,1.3,1.3,'white')}}
l(ink,3,-27,-4,-19,0);l(ink,2,4,1,8,1)
l('#b86850',2,7,6,10,11,6,12);l('#ffe2cb',1.7,0,20,6,22,13,20)
g.restore()
hand(-1,-22+type*73+lean*40+sip*56-stretch*16-step*S(phase)*15,-1-type*6-type*S(t*26)*3-lean*31-sip*33-stretch*53)
g.restore()
let mx=434-43*sip,my=230-31*sip
e(mx+9,my,6,6,cream);e(mx+9,my,4,4,ink);r(mx-9,my-8,18,19,'#ffe9c7',3);e(mx,my-7,8,2,'#854f40')
if(rise<.99){g.globalAlpha=cl((1-rise)*3);r(123,227,110,48,grad(227,48,'#898dd7','#43477e'),12);r(121,227,17,48,'#ada8e2',7);g.globalAlpha=1}
glow(425,203,90,'rgba(97,255,218,'+work*.18+')')
if(rise<.3)for(let i=0;i<3;i++)label('z',75+i*13,155-i*14+4*S(t*3+i),14+i*4,'#bfd6fa')
let b=m(8,8.5)-m(12.6,13.2);if(b){g.save();g.globalAlpha=b;e(336,142,4,4,aqua);e(321,130,7,7,aqua);r(205,21,186,103,aqua,32);r(207,23,182,99,'#172640',30);graph(298,69,.86,(t-8.5)/5,n);g.restore()}
}

// The résumé never loads this script. Opening this page starts the scene,
// unless the visitor has asked for reduced motion.
const toggle = document.getElementById('toggle-motion');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let time = 0;
let last = null;
let frame = null;
let playing = false;

function render(now) {
  if (!playing) return;
  if (last !== null) time += Math.min((now - last) / 1000, 0.08);
  last = now;
  draw(time);
  frame = requestAnimationFrame(render);
}

function setPlaying(next) {
  if (playing === next) return;
  playing = next;
  toggle.textContent = next ? 'Pause animation' : 'Play animation';
  if (next) {
    last = null;
    frame = requestAnimationFrame(render);
  } else if (frame !== null) {
    cancelAnimationFrame(frame);
    frame = null;
  }
}

draw(time);
toggle.disabled = false;
toggle.addEventListener('click', () => setPlaying(!playing));
c.addEventListener('click', () => setPlaying(!playing));
motion.addEventListener('change', event => { if (event.matches) setPlaying(false); });
if (!motion.matches) setPlaying(true);
