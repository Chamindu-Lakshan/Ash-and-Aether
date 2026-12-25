
makeRegions192();buildPlans193();ready192=true;makeLinks192();populate192();
init11();init12();menuState();
window.addEventListener('resize',resize);resize();let last=performance.now(),hudTime=0,streamTime=0,saveTime=0,acc=0;
function frame(now){let startedFrame=performance.now();
 let dt=clamp((now-last)/1000,0,.15);last=now;if(!scene12)inputs11(dt);soundscape12(dt);
 if(reel17)reelStep17(dt);else if(scene12)stepScene12(dt);else if(modal==="dialogue"){conversation15(dt)}else if(closeup){worldTime+=dt;render()}else if(started&&!modal){
 if(hitStop>0){hitStop=Math.max(0,hitStop-dt);dt*=.16}acc+=dt;while(acc>=1/60){update(1/60);acc-=1/60}
 streamTime+=dt;if(streamTime>.38){streamTime=0;stream()}
 hudTime+=dt;if(hudTime>.1){hudTime=0;updateHUD()}
 saveTime+=dt;if(saveTime>18){saveTime=0;save(true)}
 render();showLabels()
 }
 if(studio6()){worldTime+=dt*lab7.rate;lab7.time+=dt*lab7.rate;render()}
 frame11(now,startedFrame);requestAnimationFrame(frame)
}
requestAnimationFrame(frame);
