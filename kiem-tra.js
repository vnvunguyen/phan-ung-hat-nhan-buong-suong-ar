// Kiểm tra vật lí (bảo toàn năng lượng, động lượng) và bộ nhận diện marker. Chạy: node kiem-tra.js
const fs=require('fs'),h=fs.readFileSync(__dirname+'/index.html','utf8');
const get=id=>{const m={exports:{}};new Function('module',h.split(`<script id="${id}">`)[1].split('</script>')[0])(m);return m.exports};
const P=get('physics'),K=get('marker');
new Function(h.split('<script id="lab">')[1].split('</script>')[0]);
console.log('Q',P.Q,'Eth',P.Eth,'R',[5.3,7.69,8.78].map(P.range.a));
let me=0,mp=0,mx=[0,0,0];const ag=[];
for(const E of[5.3,7.69,8.78])for(const k of['react','elastic'])for(let i=0;i<3000;i++){const e=P.event(k,E,'N',[0,4,0],P.norm([1,.03,.1]));
 me=Math.max(me,Math.abs(e.b.E+e.B.E-e.E-(k=='react'?P.Q:0)));mp=Math.max(mp,P.len(P.add(P.add(e.b.p,e.B.p),P.mul(e.pa,-1))));
 if(k=='react'){mx[0]=Math.max(mx[0],e.b.E);mx[1]=Math.max(mx[1],e.B.E);mx[2]=Math.max(mx[2],e.b.ang)}if(![e.b.E,e.B.E,e.at[0]].every(isFinite))throw 1}
console.log('max energy err',me,'mom err',mp,'maxEp,EO,ang',mx);
// marker synth
const w=560,hh=315,f=.82*w;let ok=0,N=100,sai=0,worst=0,sum=0,rotE=0,flip=0;
const thu=["MIP1","4x4","278","MIP11"].map(x=>K.CARDS.find(c=>c.name===x)),dem={};
for(let n=0;n<N;n++){const C=thu[n%4],M=C.n+2;const tilt=Math.random()*1.1,az=Math.random()*6.28,sp=Math.random()*6.28,z=2+Math.random()*4;
 const mul=(A,B)=>{const o=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o.push(A[i*3]*B[j]+A[i*3+1]*B[j+3]+A[i*3+2]*B[j+6]);return o};
 const rz=a=>[Math.cos(a),-Math.sin(a),0,Math.sin(a),Math.cos(a),0,0,0,1],rx=a=>[1,0,0,0,Math.cos(a),-Math.sin(a),0,Math.sin(a),Math.cos(a)];
 const R=mul([1,0,0,0,-1,0,0,0,-1],mul(rz(az),mul(rx(tilt),rz(sp)))),t=[(Math.random()-.5)*.35*z,(Math.random()-.5)*.12*z,z];
 const g=new Uint8Array(w*hh);const N3=[R[2],R[5],R[8]],nt=N3[0]*t[0]+N3[1]*t[1]+N3[2]*t[2];
 for(let y=0;y<hh;y++)for(let x=0;x<w;x++){let s=0;for(const a of[.25,.75])for(const b of[.25,.75]){const d=[(x+a-.5-w/2)/f,(y+b-.5-hh/2)/f,1],l=nt/(N3[0]*d[0]+N3[1]*d[1]+N3[2]*d[2]);
  const q=[d[0]*l-t[0],d[1]*l-t[1],l-t[2]],u=R[0]*q[0]+R[3]*q[1]+R[6]*q[2],v=R[1]*q[0]+R[4]*q[1]+R[7]*q[2];
  const i=Math.floor((u+.5)*M),j=Math.floor((.5-v)*M);let c=110;if(l>0&&i>=-1&&i<=M&&j>=-1&&j<=M){c=205;if(i>=0&&i<M&&j>=0&&j<M)c=(i&&j&&i<M-1&&j<M-1&&C.cells[j-1][i-1])?205:35}s+=c}
  g[y*w+x]=Math.max(0,Math.min(255,s/4+(Math.random()-.5)*14+x*.05))}
 const c=K.detect(g,w,hh);if(!c)continue;ok++;if(c.name!==C.name)sai++;dem[C.name]=(dem[C.name]||0)+1;
 const T=[[-.5,.5],[.5,.5],[.5,-.5],[-.5,-.5]].map(([x,y])=>{const Z=R[6]*x+R[7]*y+t[2];return[(R[0]*x+R[1]*y+t[0])/Z*f+w/2,(R[3]*x+R[4]*y+t[1])/Z*f+hh/2]});
 const e=Math.max(...c.map((p,i)=>Math.hypot(p[0]-T[i][0],p[1]-T[i][1])));worst=Math.max(worst,e);sum+=e;
 const p=K.pose(c,f,w/2,hh/2,null);const an=Math.acos(Math.min(1,p.R[2]*R[2]+p.R[5]*R[5]+p.R[8]*R[8]))*57.3;if(an>15)flip++;else rotE+=an}
console.log('mỗi loại 25 ảnh:',dem,'nhầm loại',sai);console.log('detected',ok,'/',N,'corner mean',sum/ok,'worst',worst,'normal err deg',rotE/(ok-flip),'flips',flip);
let fp=0;for(let n=0;n<40;n++){const g=new Uint8Array(w*hh);for(let k=0;k<60;k++){const a=Math.random()*w|0,b=Math.random()*hh|0,c=Math.random()*255,s=20+Math.random()*90;for(let y=b;y<Math.min(hh,b+s);y++)for(let x=a;x<Math.min(w,a+s);x++)g[y*w+x]=c}if(K.detect(g,w,hh))fp++}console.log('false pos',fp);
const t0=Date.now(),g=new Uint8Array(w*hh).map(()=>Math.random()*255);for(let i=0;i<20;i++)K.detect(g,w,hh);console.log('ms/frame',(Date.now()-t0)/20);
const dat=me<1e-3&&mp<1e-9&&ok/N>.85&&worst<1&&flip===0&&fp===0&&sai===0;console.log(dat?'ĐẠT':'KHÔNG ĐẠT');process.exitCode=dat?0:1;
