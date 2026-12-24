// Store the bind pose once. Skin each vertex once per frame, sharing the
// resulting dynamic buffer between the depth pass and the colour pass.
const deform7=new WeakMap();
function bind7(fn,weight){
 let b=new MeshBuilder;fn(b);
 let data=new Float32Array(b.a),blend=new Float32Array(data.length/10);
 for(let i=0;i<data.length;i+=10)blend[i/10]=weight(data[i+1]);
 return {data,blend}
}
function skinPart7(owner,id,rest,proximal,distal,distance,tint=white){
 let slots=deform7.get(owner);
 if(!slots){slots={};deform7.set(owner,slots)}
 let m=slots[id],src=rest.data,w=rest.blend;
 if(!m)m=slots[id]={b:soft?null:gl.createBuffer()};
 if(m.rest!==rest){m.data=src.slice();m.count=src.length/10;m.rest=rest}
 let dst=m.data,A=proximal,B=distal,x0=A[12],y0=A[13],z0=A[14];
 let bx=B[12]+B[4]*distance-x0,by=B[13]+B[5]*distance-y0,bz=B[14]+B[6]*distance-z0;
 for(let i=0,k=0;i<src.length;i+=10,k++){
 let f=w[k],h=1-f;
 let a=A[0]*h+B[0]*f,b=A[1]*h+B[1]*f,c=A[2]*h+B[2]*f,d=A[4]*h+B[4]*f,e=A[5]*h+B[5]*f,g=A[6]*h+B[6]*f,j=A[8]*h+B[8]*f,l=A[9]*h+B[9]*f,n=A[10]*h+B[10]*f;
 let x=src[i],y=src[i+1],z=src[i+2];
 dst[i]=a*x+d*y+j*z+bx*f;dst[i+1]=b*x+e*y+l*z+by*f;dst[i+2]=c*x+g*y+n*z+bz*f;
 x=src[i+3];y=src[i+4];z=src[i+5];
 dst[i+3]=a*x+d*y+j*z;dst[i+4]=b*x+e*y+l*z;dst[i+5]=c*x+g*y+n*z
 }
 let drawn=model(x0,y0,z0);
 // Keep the cloth weave relative to the shoulders as the waist flexes.
 if(id===4){
 let u=unit([A[0],A[1],A[2]]),v=unit([A[4],A[5],A[6]]),w=unit([A[8],A[9],A[10]]);
 drawn=joint7([x0,y0,z0],u,v,w);
 for(let i=0;i<dst.length;i+=10)for(let t=i;t<=i+3;t+=3){
 let x=dst[t],y=dst[t+1],z=dst[t+2];
 dst[t]=u[0]*x+u[1]*y+u[2]*z;
 dst[t+1]=v[0]*x+v[1]*y+v[2]*z;
 dst[t+2]=w[0]*x+w[1]*y+w[2]*z
 }
 }
 if(!soft){gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.bufferData(gl.ARRAY_BUFFER,dst,gl.DYNAMIC_DRAW)}
 draw(m,drawn,tint)
}
const armSkin7=bind7(b=>{
 loft(b,[[-.666,.028,.032,.002],[-.643,.034,.038],[-.607,.035,.037],[-.571,.038,.04,.003],[-.523,.043,.048,.005],[-.478,.05,.055,.006],[-.417,.062,.063,.008],[-.383,.061,.063,.009],[-.352,.056,.057,.004],[-.325,.051,.055,-.003],[-.304,.05,.053,-.002],[-.275,.052,.057,.004],[-.237,.06,.067,.009],[-.201,.067,.074,.009],[-.159,.074,.074,.007],[-.109,.072,.071,.004],[-.055,.077,.076],[0,.071,.074],[.025,.047,.046],[.042,.002,.002]],(k,j)=>col(white,[.8,.95,.98,.96,.99,1,1.01,.97,.95,.94,.98,.99,1,.99,.98,.98,.96,.96,.94,.85][j]),18,(p,a,j)=>{
 if(j>3&&j<9)p[0]+=.003*Math.sin(a*3+j*.13);
 if(j===9)p[2]-=.009*Math.max(0,-Math.cos(a))**6;
 return p
 })
},y=>smooth(clamp((-.256-y)/.135,0,1)));
const trousers7=bind7(b=>{
 loft(b,[[-.688,.074,.081],[-.621,.086,.093,-.01],[-.576,.092,.094,-.013],[-.538,.091,.092,-.012],[-.504,.083,.083,-.007],[-.474,.077,.083],[-.454,.078,.082,.008],[-.427,.078,.087,.013],[-.401,.079,.088,.01],[-.379,.085,.088,.004],[-.362,.083,.091],[-.334,.092,.097],[-.281,.099,.112,.003],[-.204,.113,.123,.007],[-.153,.12,.133],[-.108,.121,.139,-.004],[-.052,.115,.137,-.005],[.018,.094,.108],[.063,.038,.042]],(i,j)=>col(obsidian,[.68,.92,1,1,.87,.97,.87,.98,1,.79,.95,.89,1,1,.97,.96,.94,.87,.8][j]),20,(p,a,j)=>{
 if(j>4&&j<13){
 let fold=Math.sin(j*2.4+a*3);
 p[1]+=.007*fold;p[0]+=.004*fold*Math.sin(a);p[2]+=.003*fold*Math.cos(a)
 }
 return p
 })
},y=>smooth(clamp((-.349-y)/.15,0,1)));
const thighStrap7=meshFrom(b=>{
 b.mat=9;
 for(let j of [0,1]){
 let y=-.284+j*.045;
 loft(b,[[y,.106+j*.01,.121+j*.008],[y+.022,.108+j*.01,.124+j*.008]],leather,20,(p,a)=>{p[1]-=.018*Math.cos(a);return p})
 }
 b.mat=5;for(let j of [0,1])oval(b,0,-.29+j*.045,.124,.016,.011,.006,brass,10,5)
});
const palms7=[0,1,2].map(curl=>meshFrom(b=>{
 let shut=curl===2;
 loft(b,[[-.096,.003,.018,-.004,.009],[-.086,.02,.044,0,.006],[-.065,.025,.048,0,.003],[-.035,.026,.046],[-.009,.025,.038],[.017,.027,.036],[.031,.017,.02]],white,14);
 for(let i=0;i<4;i++){
 let d=.034-.0225*i,len=[.076,.083,.078,.063][i],angle=.16+.066*i+.33*curl,r=i===3?.0096:.0119;
 let x=.005,y=-.075,z=d,pts=[[x,y,z]];
 for(let j=0;j<3;j++){
 let q=len*[.47,.31,.22][j];x+=q*Math.sin(angle);y-=q*Math.cos(angle);z+=(1.5-i)*.0015;
 pts.push([x,y,z]);angle+=.23+.27*curl
 }
 cord(b,pts,[r*1.08,r,r*.87,r*.72],col(white,1-i*.026),8);
 oval(b,x,y,z,r*.76,r*.82,r*.77,white,7,4);
 oval(b,0,-.071,d,.016,.018,r,white,8,4)
 }
 oval(b,.018,-.044,.029,.019,.032,.02,white,10,6);
 let end=shut?[.056,-.086,.024]:[.048,-.087,.062];
 cord(b,[[.012,-.028,.024],[.024,-.046,.046],[.034,-.066,.056],end],[.019,.017,.014,.011],white,9);
 oval(b,...end,.011,.012,.011,white,9,5)
}));
const grip7=meshFrom(b=>{
 // Local Z follows the handle. Each finger closes around its axis.
 oval(b,-.036,.002,0,.023,.046,.055,white,14,9);
 for(let i=0;i<4;i++){
 let z=.036-.0235*i,r=i===3?.010:.0126;
 let pts=Array.from({length:7},(_,k)=>{let t=2.95+k*.618;return [.043*Math.cos(t),.044*Math.sin(t),z-.001*k]});
 cord(b,pts,[r*1.25,r*1.14,r*1.08,r,r,r*.86,r*.73],col(white,.99-.02*i),8);
 oval(b,...pts[6],r*.8,r*.8,r*.8,white,8,4)
 }
 cord(b,[[-.035,.019,.035],[-.023,.041,.045],[.007,.048,.041],[.036,.031,.024],[.042,.014,.015]],[.022,.02,.017,.015,.012],white,10);
 oval(b,.042,.014,.015,.012,.013,.012,white,8,4)
});
function hands7(m,k,player,glove,skin){
 let wrist=m.arms[k][2],held=player&&(studio6()?!lab7.unarmed:gripping10()),grip=!k&&held;
 let tone=glove?finishes[glove][1]:skin,scale=(glove?1.14:1)*m.cfg.limb**.39;
 if(grip){
 let bow=P.classId==='Ranger',basis=bow?pose(m.blade,0,0,.013,-PI*.5):m.blade;
 draw(grip7,scaled7(basis,scale,scale,scale),tone);
 draw(heel7,scaled7(wrist,scale,1,scale),tone)
 }else{
 let curl=m.wind>.31||held&&P.classId==='Vanguard'&&lookSlots()[0]>=2?2:m.v>.33?1:0;
 draw(palms7[curl],scaled7(wrist,k?-scale:scale,scale,scale),tone)
 }
}
const filler7=meshFrom(b=>oval(b,0,-.079,0,.084,.154,.093,obsidian));
const heel7=meshFrom(b=>oval(b,-.012,-.033,0,.035,.055,.041,white,13,7));
function settle7(m){
 let p=pt(m.arms[0][2],.007,-.071,0);
 for(let i=0;i<3;i++)m.blade[12+i]=p[i];
 return m
}
const lab7={clip:'Idle',time:0,rate:1,unarmed:false};
function resetLab7(){
 lab7.rate=1;lab7.unarmed=false;$('bare7').textContent='Hide weapon';$('pace7').textContent='1×';
 choose7('Idle')
}
function choose7(c){
 lab7.clip=c;lab7.time=0;$('clips7').value=c;portrait=false;
 $('inspect').querySelector('button:nth-child(2)').textContent='Portrait'
}
function bodyControls7(){
 for(let key of ['stature','muscle']){
 let input=$(key);input.value=P[key];input.oninput=()=>{P[key]=+input.value;$(key+'Read').textContent=input.value+'%'}
 }
}
function previewHeight7(){
 if(lab7.clip!=='Jump')return 0;
 let u=lab7.time%2-.36;return Math.max(0,7.2*u-9.5*u*u)
}
function previewBody7(){
 let o=newBody7({dir:spin,x:0,z:0}),{clip,time}=lab7;
 o.speed=clip==='Walk'?1.53:clip==='Run'?5.64:0;o.forward=1;
 o.phase=(time*stepParams(o.speed).hz)%1;
 if(clip==='Jump'){
 let t=time%2-.36;
 o.flight=smooth(clamp(previewHeight7()/.8,0,1));o.dy=7.2-19*t;
 if(t<0)o.land=.156*Math.sin(PI*(t+.36)/.36)**2;
 if(t>7.2/9.5){let b=t-7.2/9.5;o.land=.43*Math.exp(-8.5*b)*Math.sin(11*b)}
 }
 if(clip==='Recoil'){
 let t=time%1.85,k=Math.sin(10.4*t)*Math.exp(-6*t);
 o.bend=-.65*k;o.roll=.33*k;o.neck=.68*Math.sin(t*13.7)*Math.exp(-7*t)
 }
 return o
}
function labSwing7(){
 let age=lab7.time%1.65;
 return lab7.clip==='Strike'&&age<.92?{age,duration:.92,side:1}:null
}
