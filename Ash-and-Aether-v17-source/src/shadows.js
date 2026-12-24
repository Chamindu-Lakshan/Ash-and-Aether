// Depth is packed in two channels for WebGL 1 devices without a depth texture extension.
const lightProgram=program(`attribute vec3 pos,leafUV;attribute float medium;varying vec3 plant;uniform mat4 projection,object;
uniform float gustTime;
float wind8(vec3 p,float m,float v,float time){
 float tip=m>16.5?1.-fract(v*4.):m>11.5?clamp(1.-fract(v*2.),0.,1.):0.;
 float gust=.72+.4*sin(.51*time-.14*p.x-.18*p.z);
 float push=gust*(.12*sin(time*1.57-.4*p.x-.26*p.z)+.09*sin(time*.84-.14*p.x));
 float twig=(m>3.1&&m<3.3)||m>11.5&&v<.5?1.:0.;
 if(m>16.5)return tip*tip*(.57*push+.021*sin(p.x*4.3+p.z+time*3.7));
 return push*(tip*.68+twig*.45)+tip*.039*sin(3.12*time+p.z*1.45+p.x);
}
void main(){plant=vec3(leafUV.xy,medium);vec3 p=pos;if(medium>11.5||(medium>3.1&&medium<3.3)){float w=wind8(pos,medium,leafUV.y,gustTime);p.xz+=vec2(w,w*.37);}gl_Position=projection*object*vec4(p,1.);}`,
`precision highp float;
uniform sampler2D treeMap,treeBloom,treeCrop; varying vec3 plant;
void main(){if(plant.z>11.5){vec4 f=plant.z>16.5?texture2D(treeCrop,plant.xy):plant.z>15.5?texture2D(treeBloom,plant.xy):texture2D(treeMap,plant.xy);if(plant.z>16.5?f.a<.39:plant.z>15.5?max(f.r,max(f.g,f.b))<.18:f.a<.35||max(f.g,max(f.r,f.b))-min(f.r,min(f.g,f.b))<.19)discard;}float z=gl_FragCoord.z*255.;gl_FragColor=vec4(floor(z)/255.,fract(z),0.,1.);}`);
let lightDepth=null,drawQueue=[],quality='Balanced',shadowSize=0;
try{let q=localStorage.getItem('aether-graphics');if(['High','Performance','Balanced'].includes(q))quality=q}catch{}
const depthPos=gl.getAttribLocation(lightProgram,'pos'),depthVP=gl.getUniformLocation(lightProgram,'projection'),depthObj=gl.getUniformLocation(lightProgram,'object');
function setupLight(size){
 if(size===shadowSize)return;
 if(lightDepth){gl.deleteFramebuffer(lightDepth.fb);gl.deleteTexture(lightDepth.tex);gl.deleteRenderbuffer(lightDepth.z)}
 shadowSize=size;
 let tex=gl.createTexture(),fb=gl.createFramebuffer(),z=gl.createRenderbuffer();
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,size,size,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 for(let key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.NEAREST);
 for(let key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
 gl.bindRenderbuffer(gl.RENDERBUFFER,z);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,size,size);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,z);
 lightDepth={fb,tex,z,ready:gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE};
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE0)
}
function flushDraws(w,h,preview,sun){
 let angle=(P.time-12)*.10,beam=unit(preview?[.57,.66,.84]:P.realm==='abyss'?[.71,.52,-.42]:[.71+angle*.36,.34+.54*sun,.22+angle*.66]);
 setupLight(quality==='High'?2048:quality==='Balanced'?1024:1);
 let use=!low12&&quality!=='Performance'&&!preview&&lightDepth.ready,rad=quality==='High'?19:15;
 let center=[P.x,py+1,P.z],mat=view(center.map((v,i)=>v+beam[i]*60),center);
 for(let j of [12,13])mat[j]=Math.round(mat[j]*shadowSize/(rad*2))*rad*2/shadowSize;
 let sunVP=mul(new Float32Array([1/rad,0,0,0,0,1/rad,0,0,0,0,-1/60,0,0,0,-1,1]),mat);
 if(use){
 gl.bindFramebuffer(gl.FRAMEBUFFER,lightDepth.fb);
 gl.viewport(0,0,shadowSize,shadowSize);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.useProgram(lightProgram);gl.disable(gl.DITHER);gl.uniformMatrix4fv(depthVP,false,sunVP);
 for(let a of Object.values(A))gl.disableVertexAttribArray(a);
 gl.enableVertexAttribArray(depthPos);
 let leafIndex=gl.getAttribLocation(lightProgram,'leafUV'),med=gl.getAttribLocation(lightProgram,'medium');
 gl.enableVertexAttribArray(leafIndex);gl.enableVertexAttribArray(med);
 gl.uniform1i(gl.getUniformLocation(lightProgram,'treeCrop'),7);gl.uniform1i(gl.getUniformLocation(lightProgram,'treeMap'),5);gl.uniform1i(gl.getUniformLocation(lightProgram,'treeBloom'),6);gl.uniform1f(gl.getUniformLocation(lightProgram,'gustTime'),worldTime);
 for(let [m,modelMat] of drawQueue){
 if(m===shadowMesh||m===rig.spark||m===ringMesh||m===rig.arrow)continue;
 if(m.location&&Math.hypot(m.location[0]-P.x,m.location[1]-P.z)>rad+46)continue;if(modelMat!==I&&Math.hypot(modelMat[12]-P.x,modelMat[14]-P.z)>rad*1.65)continue;
 gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.vertexAttribPointer(depthPos,3,gl.FLOAT,false,40,0);gl.vertexAttribPointer(leafIndex,3,gl.FLOAT,false,40,24);gl.vertexAttribPointer(med,1,gl.FLOAT,false,40,36);gl.uniformMatrix4fv(depthObj,false,modelMat);
 gl.drawArrays(gl.TRIANGLES,0,m.count)
 }
 gl.enable(gl.DITHER);gl.disableVertexAttribArray(depthPos);gl.disableVertexAttribArray(leafIndex);gl.disableVertexAttribArray(med);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h)
 }
 gl.useProgram(prog);for(let a of Object.values(A))gl.enableVertexAttribArray(a);
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,lightDepth.tex);gl.activeTexture(gl.TEXTURE0);
 gl.uniform3fv(gl.getUniformLocation(prog,'vaultColor'),P.vault&&!preview?vaults8[P.vault.id].glow:[0,0,0]);gl.uniform1i(gl.getUniformLocation(prog,'portraits'),3);gl.uniform1i(gl.getUniformLocation(prog,'fabrics'),4);gl.uniform1i(gl.getUniformLocation(prog,'garden'),5);gl.uniform1i(gl.getUniformLocation(prog,'harvest17'),7);gl.uniform1i(gl.getUniformLocation(prog,'bloom8'),6);gl.uniform1f(gl.getUniformLocation(prog,'uWind'),worldTime);gl.uniform1i(U.Occlusion,2);gl.uniformMatrix4fv(U.SunVP,false,sunVP);
 gl.uniform1f(U.Pixel,use?1/shadowSize:0);gl.uniform3fv(U.Sun,beam);
 let t=home();
 gl.uniform4f(U.Fire,t&&!preview?t.x:1e6,t?t.z+6:0,worldTime,P.realm==='abyss'?1:0);
 for(let [m,world,tint] of drawQueue)if(!use||m!==shadowMesh)drawPass(m,world,tint);
 drawQueue.length=0
}
