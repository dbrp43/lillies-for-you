const $=i=>document.getElementById(i),cv=$('gl'),gl=cv.getContext('webgl',{antialias:true,alpha:false});
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+rnd()*(b-a);
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>add(a,b,-1),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const norm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const mix=(a,b,k)=>add(a,sub(b,a),Math.max(0,Math.min(1,k))),LIGHT=norm([-.4,.6,.7]);
const P=[],H=[],W=[]; // petals, hairs, streaks
function put(A,p,c,a=1,s=[0,0,0]){A.push(p[0],p[1],p[2],c[0],c[1],c[2],a,s[0],s[1],s[2],rnd())}
function hair(p,d,len){put(H,p,[1,.93,.95],.6);put(H,add(p,d,len),[1,1,1],0)}
function frame(c,axis){const Z=norm(axis),X=norm(cross([0,1,0],Z)),Y=cross(Z,X);return(x,y,z)=>add(add(add(c,X,x),Y,y),Z,z)}

function petal(F,ang,L,Wd,open,curl){
 const T=[[0,0]];let r=0,h=0;
 for(let i=1;i<=50;i++){const u=i/50,th=open+curl*u*u;r+=Math.sin(th)*L/50;h+=Math.cos(th)*L/50;T.push([r,h])}
 const ca=Math.cos(ang),sa=Math.sin(ang);
 const S=(u,v)=>{const i=Math.min(49,Math.floor(u*50)),f=u*50-i,rad=T[i][0]+(T[i+1][0]-T[i][0])*f,z=T[i][1]+(T[i+1][1]-T[i][1])*f;
  const w=Wd*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(u,.85))),.8)+.02*(1-u),x=v*w;
  const lift=(v*v*.45-Math.exp(-v*v*50)*.12)*w+Math.sin(u*23+v*4)*.022*Math.abs(v*v*v);
  return F(ca*rad-sa*x,sa*rad+ca*x,z+lift)};
 const spots=Array.from({length:75},()=>[rr(.14,.78),rr(-.7,.7),rr(.006,.019)]);
 for(let i=0;i<6500;i++){
  const u=rnd(),v=rr(-1,1),p=S(u,v),n=norm(cross(sub(S(Math.min(1,u+.01),v),p),sub(S(u,v+.02),p)));
  let c=mix([.72,.07,.27],[.9,.3,.47],(Math.abs(v)-.35)*1.8);
  c=mix(c,[.45,.01,.14],Math.exp(-v*v*25)*u);
  c=mix(c,[.85,.82,.08],(1-u/.6)*Math.exp(-v*v*11)*1.7);
  if(spots.some(s=>(u-s[0])**2+((v-s[1])*.3)**2<s[2]**2))c=[.27,0,.07];
  c=mix(c,[1,.9,.93],(Math.max(Math.abs(v),u*.93)-.82)*6*rr(.5,1.2));
  const l=(.55+.5*Math.abs(dot(n,LIGHT)))*rr(.88,1.1);
  put(P,p,c.map(x=>x*l));
 }
 for(let i=0;i<230;i++){const u=rr(.08,1),v=rnd()<.5?-1:1,p=S(u,v),o=norm(sub(p,S(u*.93,v*.6)));
  hair(p,norm(add(o,[rr(-.6,.6),rr(-.6,.6),rr(-.3,.3)])),rr(.012,.06))}
}
function tube(a,b,c,rad,col,n){for(let i=0;i<n;i++){const t=rnd(),m=1-t,q=rnd()*6.283;
 const p=[0,1,2].map(k=>m*m*a[k]+2*m*t*b[k]+t*t*c[k]);
 put(P,add(p,[Math.cos(q),0,Math.sin(q)],rad),col.map(x=>x*(.75+.35*Math.sin(q))))}}
function blob(c,ax,len,rad,col,n){ax=norm(ax);const X=norm(cross(ax,[.1,.2,1])),Y=cross(ax,X);
 for(let i=0;i<n;i++){const z=rr(-1,1),q=rnd()*6.283,r=Math.sqrt(1-z*z)*rad;
  put(P,add(add(add(c,ax,z*len),X,Math.cos(q)*r),Y,Math.sin(q)*r),col.map(x=>x*rr(.65,1.2)))}}
function lily(c,axis,L,a0,open,curl){
 const F=frame(c,axis);
 for(let k=0;k<6;k++)petal(F,a0+k*Math.PI/3,L*(k%2?.95:1),L*(k%2?.2:.27),open+(k%2?0:.1),curl);
 for(let k=0;k<7;k++){const a=a0+k*.9+.4,s=L*(k<6?rr(.25,.42):.08),e=F(Math.cos(a)*s,Math.sin(a)*s,L*(k<6?rr(.4,.55):.66));
  tube(F(0,0,.03),F(Math.cos(a)*s*.2,Math.sin(a)*s*.2,L*.4),e,.007,[.8,.93,.1],700);
  if(k<6)blob(e,[-Math.sin(a),Math.cos(a),.2],L*.085,L*.028,[.88,.45,.03],550);
  else blob(e,[0,1,0],.026,.026,[.5,.65,.12],350)}
}
function bud(a,b,R,c1,c2){const d=sub(b,a),X=norm(cross(d,[0,0,1])),Y=norm(cross(X,d));
 for(let i=0;i<7000;i++){const u=rnd(),q=rnd()*6.283,r=R*Math.pow(Math.sin(Math.PI*Math.pow(u,.75)),.85),o=add([0,0,0],X,Math.cos(q));
  const n=add(o,Y,Math.sin(q)),p=add(add(a,d,u),n,r),l=(.55+.5*Math.max(0,dot(n,LIGHT)))*(Math.cos(q*6)>.8?.7:1)*rr(.85,1.15);
  put(P,p,mix(c1,c2,u+Math.sin(q*3)*.3).map(x=>x*l));
  if(i%14==0)hair(p,n,rr(.008,.025))}}

lily([.47,0,.1],[.05,.08,1],.72,1.88,1.15,.85);
lily([-.3,.37,-.1],[-.85,.22,.45],.55,.5,.55,1.7);
lily([-.42,-.98,0],[-.35,.35,.85],.66,1.3,.8,1.4);
bud([.33,.62,-.1],[.3,1.08,-.05],.085,[.25,.42,.05],[.65,.72,.1]);
bud([.68,-1.25,.05],[.8,-.72,.1],.14,[.7,.68,.15],[.75,.38,.38]);
const G=[.1,.3,.06];
tube([.1,-1.55,-.2],[.2,-.7,-.3],[.47,0,0],.022,G,3500);
tube([.1,-1.55,-.2],[0,-.3,-.3],[-.3,.37,-.12],.02,G,3500);
tube([.15,-1.55,-.2],[.15,0,-.4],[.33,.63,-.1],.017,G,3000);
tube([.2,-1.55,-.2],[.4,-1.3,-.1],[.68,-1.25,.05],.017,G,1500);
for(let i=0;i<750;i++){const y=rr(-1.1,.75),x=rr(-.55,.25),n=rr(.15,.65),z=rr(-.35,-.1);
 put(W,[x,y,z],[.9,.92,.95],rr(.08,.3));put(W,[x+n,y+rr(-.012,.012),z],[1,1,1],0)}

const VS=`attribute vec3 p,s;attribute vec4 c;attribute float r;uniform float t,m,px,sz,mode;uniform vec2 sc;uniform vec4 tint;varying vec4 v;
vec2 rot(vec2 a,float g){float C=cos(g),S=sin(g);return vec2(a.x*C-a.y*S,a.x*S+a.y*C);}
void main(){float k=clamp(m*1.6-r*.6,0.,1.);k=k*k*(3.-2.*k);vec3 q=mix(s,p,k);v=c*tint;float size=sz;
if(mode<.5){q.x+=sin(k*3.1416)*sin(r*6.283)*.035;
 q.x+=sin(t*1.1+p.y*2.5)*.012*(p.y+1.6);float a=sin(t*.45)*.28*k;q.xz=rot(q.xz,a);q.y+=.18;v.rgb*=smoothstep(0.,.35,k);}
else{q.x+=sin(t*.4+r*40.)*.07;q.y=mod(q.y+t*(.025+.05*r)+1.5,3.)-1.5;size*=.4+r;v.a*=.55+.45*sin(t*1.3+r*60.);}
float w=1.-q.z*.15;gl_Position=vec4(q.xy*sc/w,-q.z*.3,1.);gl_PointSize=max(1.,size*px/w);}`;
let prog,U={},BP,BH,BW,GB,w,h,sc,t0=0,run=false;
function buf(a){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return{b,n:a.length/11}}
function init(){
 prog=gl.createProgram();
 [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,'precision mediump float;varying vec4 v;uniform float soft;void main(){float a=soft>.5?smoothstep(.5,0.,length(gl_PointCoord-.5)):1.;gl_FragColor=vec4(v.rgb,v.a*a);}']].forEach(([ty,src])=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(prog,s)});
 gl.linkProgram(prog);gl.useProgram(prog);
 ['t','m','px','sz','mode','sc','tint','soft'].forEach(n=>U[n]=gl.getUniformLocation(prog,n));
 const g=[];for(let i=0;i<260;i++){const p=[rr(-1.6,1.6),rr(-1.5,1.5),0];put(g,p,mix([1,.62,.38],[1,.86,.68],rnd()),rr(.35,.8),p)}
 GB=buf(g);
}
function draw(B,type,mode,m,sz,tint){
 gl.bindBuffer(gl.ARRAY_BUFFER,B.b);
 [['p',3,0],['c',4,3],['s',3,7],['r',1,10]].forEach(([n,len,o])=>{const l=gl.getAttribLocation(prog,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,len,gl.FLOAT,false,44,o*4)});
 gl.uniform1f(U.mode,mode);gl.uniform1f(U.m,m);gl.uniform1f(U.sz,sz);gl.uniform4fv(U.tint,tint);gl.uniform1f(U.soft,mode>1?1:0);
 gl.drawArrays(type,0,B.n);
}
function size(){const d=Math.min(2,devicePixelRatio||1);w=cv.width=innerWidth*d;h=cv.height=innerHeight*d;sc=Math.min(.72,w/h/1.12)}
function glow(on){on?gl.enable(gl.BLEND):gl.disable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.depthMask(!on)}
function loop(now){
 if(!run)return;requestAnimationFrame(loop);
 const t=(now-t0)/1000,f=Math.max(0,(t-5.8)/5);
 gl.viewport(0,0,w,h);gl.depthMask(true);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniform1f(U.t,t);gl.uniform1f(U.px,h/2*sc);gl.uniform2f(U.sc,sc*h/w,sc);
 if(f>0){
  gl.enable(gl.DEPTH_TEST);glow(false);draw(BP,gl.POINTS,0,f,.0095,[1,1,1,1]);
  const a=Math.max(0,Math.min(1,(f-.7)*2.5));glow(true);
  draw(BH,gl.LINES,0,f,0,[1,1,1,a]);draw(BW,gl.LINES,0,f,0,[1,1,1,a*(.8+.2*Math.sin(t*1.5))]);
  if(f>1)$('bar').hidden=false;
 }
 const n=Math.min(1,t/1.5)*Math.max(0,Math.min(1,(8-t)/2));
 if(n>0){gl.disable(gl.DEPTH_TEST);glow(true);draw(GB,gl.POINTS,2,1,.035,[1,1,1,n*.8])}
}
const LIST=[['01-auld-lang-syne','Auld Lang Syne'],['02-greensleeves','Greensleeves'],['03-amazing-grace','Amazing Grace'],['04-scarborough-fair','Scarborough Fair'],['05-my-bonnie','My Bonnie'],['06-long-long-ago','Long, Long Ago'],['07-clementine','Clementine']];
let cur=0;const au=new Audio();
function load(i){cur=(i+LIST.length)%LIST.length;au.src='songs/'+LIST[cur][0]+'.mp3';$('title').textContent='Now playing: '+LIST[cur][1]}
load(0);
au.onended=()=>{load(cur+1);au.play()};
au.onerror=()=>$('snd').textContent='Song missing';
$('next').onclick=()=>{load(cur+1);au.play();$('snd').textContent='Sound off'};
function music(){au.play().catch(()=>{if(!au.error)$('snd').textContent='Sound on'})}
let busy=false;
async function go(){
 const name=$('nm').value.trim();
 if(!name){$('msg').textContent='Type a name first.';return}
 if(busy)return;busy=true;
 try{music()}catch(e){}
 $('msg').textContent='Growing your lilies…';
 try{await Promise.race([document.fonts.load('100px "Great Vibes"',name),new Promise(r=>setTimeout(r,1500))])}catch(e){}
 [P,H,W].forEach(A=>{for(let i=0;i<A.length;i+=11){A[i+7]=A[i]*.6+rr(-.04,.04);A[i+8]=A[i+1]*.7-.3+rr(-.04,.04);A[i+9]=A[i+2]*.5}});
 [BP,BH,BW].forEach(B=>B&&gl.deleteBuffer(B.b));
 BP=buf(P);BH=buf(H);BW=buf(W);
 $('start').hidden=true;$('msg').textContent='';$('nm').blur();
 const who=$('who');who.textContent=name;who.style.fontSize='';$('hello').hidden=false;
 const max=innerWidth*.92;
 if(who.scrollWidth>max)who.style.fontSize=parseFloat(getComputedStyle(who).fontSize)*max/who.scrollWidth+'px';
 busy=false;run=true;t0=performance.now();requestAnimationFrame(loop);
}
$('go').onclick=go;
$('nm').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)go()};
$('again').onclick=()=>{run=false;gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT);$('bar').hidden=true;$('hello').hidden=true;$('start').hidden=false};
$('snd').onclick=()=>{if(au.error)return;au.paused?au.play():au.pause();$('snd').textContent=au.paused?'Sound on':'Sound off'};
try{size();init();addEventListener('resize',size)}catch(e){$('msg').textContent='This browser can’t draw the flowers. Try Chrome or Safari with WebGL on.';$('go').disabled=true}
