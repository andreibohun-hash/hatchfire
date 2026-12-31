import{a as Q,b as It,c as Nt,d as jn,e as ki,f as Jt,g as as,h as fd}from"./chunk-ONJP4QMA.js";var Ma=Q.heavy,Vg=2*Math.PI,Kn=Jt.substep,Gg=Jt.gravity,[zo,dd,pd]=Jt.edge,Vo=Math.max,Go=Math.min,md=Math.sqrt,bh=.57,vh=21,Hg=29,_h=vh*Hg,Wg=(i,e,t)=>Math.floor((i+5.7)/bh)+Math.floor((t+7.98)/bh)*vh+Math.floor((e+1.14)/bh)*_h,xh=[];for(let i=-1;i<2;i++)for(let e=-1;e<2;e++)for(let t=-1;t<2;t++)xh.push(t+e*vh+i*_h);var gd=Ma?[[0,.45,-1.03,1.035],[0,.78,-1.5,.81],[0,.26,-.6,.91]]:[[0,.6,-1.54,.81],[0,.46,-.57,.79],[.54,.36,-.21,.4],[-.54,.36,-.21,.4],[.96,.52,-1.1,.32],[-.96,.52,-1.1,.32]],tn=0,yr=1,bd=2,yh=3,xd=4,Is=(i,e,t)=>Vo(e,Go(t,i));function vd(i){let e=ki[i-1],t=jn(Q.seed+i*74473),n=Array.from({length:e.n},(r,a)=>a%e.kinds);for(let r=e.n-1;r>0;r--){let a=Math.floor(t()*(r+1));[n[a],n[r]]=[n[r],n[a]]}let s=1-.075*(i-1)/3;return n.map((r,a)=>{let o=t(),c=Jt.heights[r]*(.928+.146*t())*s,l=c*Jt.radius[r],h=t()<(Ma?.7:.63),u=t()<(Ma?.46:.67),f=h?(t()-.5)*2.65:(t()-.5)*Vg,d=u?-.08-t()*.34:(-.3-t()*1.08)*(t()<.86?1:-1),b=(t()-.5)*(u?.76:3.85),x=l+(.48*c-l)*Math.abs(Math.cos(d)*Math.cos(b))**2,m=!!e.wrap&&a%e.wrap===2;return{i:a,k:r,h:c,r:l,floor:x,seed:o,ry:f,rx:d,rz:b,rare:!!e.rare&&a%e.rare===1&&!m,wrap:m,x:0,y:-20,z:0,vx:0,vy:0,vz:0,x0:0,y0:0,z0:0,st:xd,sleep:0,alive:0,age:0,cell:0,touch:!1,squish:0,tumble:0,until:0,shade:1,open:!0,hot:!1}})}var Ho=class{constructor(e){this.items=e,this.head=new Int32Array(_h*34),this.link=new Int32Array(e.length),this.active=[],this.tick=0,this.extra=0,this.rebuild=!0,this.lastSurface=-999}grid(){this.head.fill(-1);for(let e of this.items)if(e.st===tn){let t=e.cell=Wg(e.x,e.y,e.z);this.link[e.i]=this.head[t],this.head[t]=e.i}}wake(e){e.st===tn&&(e.alive||(e.alive=1,e.age=0,this.active.push(e)),e.sleep=0)}remove(e,t=yr){e.st=t;for(let n of this.items)if(n.st===tn){let s=n.x-e.x,r=n.z-e.z,a=n.y-e.y;a>-.34&&s*s+r*r<(.72+Vo(0,a)*.44)**2&&this.wake(n)}this.rebuild=!0}impulse(e=1,t=0){let n=0;for(let s of this.items)if(s.st===tn){let r=Math.hypot(s.x,s.z-Q.centerZ)||.01,a=e*(t?.66:Is((4.3-r)*.37,.03,1));if(a<.1||t&&s.seed<.29)continue;this.wake(s),++n,s.vx+=Go(a,1.17)*(t?1.82*t:2.21*s.x/r),s.vy+=a*(2.85+s.seed*2.7),s.vz+=Go(a,1.17)*(t?.33:1.88*(s.z-Q.centerZ)/r)}return n}advance(e){if(this.active.length){this.extra+=e;let t=Math.min(Jt.maxSteps,Math.floor(this.extra/Kn));this.extra%=Kn;for(let n=0;n<t&&this.active.length;n++)this.step(!1)}else this.extra=0;this.rebuild&&(!this.active.length||this.tick-this.lastSurface>=12)&&this.surface()}step(e){this.tick++;let t=this.active,n=this.items;for(let a=0;a<t.length;a++){let o=t[a];o.st===tn&&(o.x0=o.x,o.y0=o.y,o.z0=o.z,o.x+=o.vx*Kn,o.y+=(o.vy-=Gg*Kn)*Kn,o.z+=o.vz*Kn,o.touch=!1)}this.grid();let s=Jt.contact;for(let a=0;a<(e?3:2);a++)for(let o=0;o<t.length;o++){let c=t[o];if(c.st!==tn)continue;let l=c.cell;for(let h=0;h<27;h++){let u=l+xh[h];for(let f=this.head[u];f>=0;f=this.link[f]){let d=n[f];if(f===c.i||d.alive&&f<c.i)continue;let b=c.y-d.y,x=c.r+d.r;if(b>=x||b<=-x)continue;let m=c.x-d.x,p=c.z-d.z,v=m*m+b*b+p*p;if(v>=x*x||v<1e-10)continue;let y=md(v),g=x-y;!d.alive&&g>Jt.wakeMin&&(d.hot=!0);let M=s*g*(d.alive?.5:1)/y;c.x+=m*M,c.y+=b*M,c.z+=p*M,d.alive&&(d.x-=m*M,d.y-=b*M,d.z-=p*M),b>.11&&(c.touch=!0),b<-.11&&(d.touch=!0)}}if(Math.abs(c.x)<1.9&&c.z>-3&&c.z<1.17&&c.y<2)for(let h=0;h<gd.length;h++){let u=gd[h],f=c.x-u[0],d=c.y-u[1],b=c.z-u[2],x=u[3]+c.r,m=f*f+d*d+b*b;if(m<x*x){let p=md(m)||.001,v=(x-p)/p;c.x+=f*v,c.z+=b*v,c.y+=d*v,c.touch=!0}}c.x=Is(c.x,-zo+c.r,zo-c.r),c.z=Is(c.z,dd+c.r,pd-c.r),c.y<c.floor&&(c.touch=!0,c.y=c.floor)}let r=0;for(let a=0;a<t.length;a++){let o=t[a];if(o.st!==tn){o.alive=0;continue}let c=o.vy,l=o.y<=o.floor+8e-4,h=l?Ma?.833:.72:o.touch?Ma?.768:.657:.996,u=(o.x-o.x0)/Kn,f=(o.z-o.z0)/Kn,d=e?3.5:6.8;o.vx=Is(u*h,-d,d),o.vz=Is(f*h,-d,d),o.vy=Is((o.y-o.y0)/Kn,-12,e?6:9.25),l&&c<-.87&&(o.vy=-c*Jt.rebound,o.squish=Go(1,-c*.16)),(o.x<=-zo+o.r+1e-4||o.x>=zo-o.r-1e-4)&&(o.vx*=-.42),(o.z<=dd+o.r+1e-4||o.z>=pd-o.r-1e-4)&&(o.vz*=-.42),o.touch&&o.vy<.08&&o.vy>-.14&&(o.vy*=.8);let b=o.vx*o.vx+o.vy*o.vy+o.vz*o.vz;if(o.tumble+=Kn*(o.vx+o.vz)*1.6,o.squish*=.872,!e&&(o.age+=Kn,o.sleep=b<.01&&o.touch?o.sleep+Kn:0,o.sleep>Jt.nap||o.age>2.65&&o.touch&&b<.09)){o.alive=0,o.squish=o.vx=o.vy=o.vz=0;continue}t[r++]=o}if(t.length=r,!e){for(let a of n)a.hot&&(a.hot=!1,this.wake(a));this.rebuild=!0}}surface(){this.grid();for(let e of this.items)if(e.st===tn){let t=0;e.open=!0;for(let n=0;n<27;n++)for(let s=this.head[e.cell+xh[n]];s>=0;s=this.link[s]){if(s===e.i)continue;let r=this.items[s],a=r.y-e.y;if(a<-.17)continue;let o=r.x-e.x,c=r.z-e.z,l=o*o+c*c;l>.405||(a>.105&&l<.093&&(e.open=!1),t+=Vo(0,.41-l)*Vo(0,a+.17))}e.shade=Math.max(.56,1-.56*t)}this.rebuild=!1,this.lastSurface=this.tick}};function Ls(i,e,t=Jt.clipTime){let n=i.length,s=Is(t*Jt.clipHz,0,Jt.clipTime*Jt.clipHz),r=Math.floor(s),a=Math.ceil(s),o=s-r;if(e.length!==n*3*(1+Jt.clipTime*Jt.clipHz))throw Error("Fall data does not match level");for(let c=0;c<n;c++){let l=i[c],h=(r*n+c)*3,u=(a*n+c)*3;l.st=e[h+1]<0?xd:tn,l.x=(e[h]*(1-o)+e[u]*o)/2048,l.y=(e[h+1]*(1-o)+e[u+1]*o)/2048,l.z=(e[h+2]*(1-o)+e[u+2]*o)/2048}}var wh=Math.min,qo=Math.max,Ds=Math.hypot,Mh=Math.PI,Wo=i=>i-2*Mh*Math.floor((i+Mh)/(2*Mh)),Tn=(i,e,t)=>qo(e,wh(t,i)),Sh=(i,e,t)=>i+Tn(e-i,-t,t),qg=(i,e)=>Math.atan2(-i,-e),Xg=i=>i*i,jg=Q.heavy?.61:.52,Kg=i=>Q.slots.map(e=>Math.ceil(i*e));function Yg(i,e,t,n){let s=i.z-Q.centerZ,r=e-i.x,a=t-i.z,o=Q.baseRadius+.04,c=Ds(r,a)||1,l=r/c,h=a/c,u=Tn(-(i.x*l+s*h),0,c),f=i.x+u*l,d=s+u*h;if(u>.005&&f*f+d*d<o*o&&(e*e+Xg(t-Q.centerZ)>o*o||c>Q.reach)){let b=qo(.001,Ds(i.x,s)),x=i.x/b,m=s/b,p=n.side||(n.side=Math.sign(x*h-m*l)||1),v=Tn((b-o)/.72,-.4,.86),y=Math.sqrt(1-v*v);return[-x*v-m*y*p,-m*v+x*y*p]}return[l,h]}var Sa=class{constructor(e,t,n){this.level=e,this.spec=ki[e-1],this.n=this.spec.n,this.items=vd(e),Ls(this.items,t),this.pile=new Ho(this.items),this.events=[],this.queue=[],this.goal=null,this.move=null,this.time=0,this.slots=Q.startSlots,this.thresholds=Kg(this.n),this.me={x:Q.home[0],z:Q.home[1],y:Q.eye,yaw:0,pitch:Q.home[2],v:0,walked:0},this.hand=[],this.selected=-1,this.flying=[],this.count=Nt.map(()=>0),this.total=Nt.map(()=>0),this.available=Nt.map(()=>0),this.lock=Nt.map(()=>0);for(let s of this.items)this.total[s.k]++,this.available[s.k]++;this.loose=this.n,this.sorted=0,this.ended=!1,this.momentAt=-1e3,this.burstAt=-1e3,this.nextWind=68,this.nextHop=6.4,this.hopIndex=0,this.readyAt=1/0,this.observe=null,this.auto=!1,this.turning=!1,this.dragUntil=0,this.lastPick=-1,this.lastStep=-.1,this.since=0,this.didRestore=!1,this.hint="",this.revision=0,n&&this.restore(n),this.pile.surface()}get held(){let e=this.items[this.selected];return e&&e.st===yr?e.k:-1}get progress(){return this.sorted/this.n}get ready(){return this.sorted===this.n}get full(){return this.hand.length>=this.slots}get beat(){return this.time-this.momentAt}emit(e,t={}){this.events.push({name:e,t:this.time,...t})}clearInput(){this.auto=!1,this.observe=null,this.queue.length=0,this.goal=null,this.turning=!1}select(e){let t=this.hand[e];return t===void 0?!1:(this.selected=t,this.clearInput(),this.emit("select",{i:t,k:this.held}),!0)}look(e,t){let n=this.me;n.yaw=Wo(n.yaw-e),n.pitch=Tn(n.pitch-t,-1.37,.91),this.dragUntil=this.time+.2,this.observe=null,this.goal&&this.goal.auto&&(this.goal=null)}find(e=-1,t="smart"){let n=this.me,s=-Math.sin(n.yaw),r=-Math.cos(n.yaw),a=null,o=1/0,c=null,l=1/0;for(let h of this.items)if(h.st===tn){let u=h.x-n.x,f=h.z-n.z,d=Math.sqrt(u*u+f*f),b=(s*u+r*f)/qo(.01,d),x=t==="near"?0:(1-b)*1.76+Math.abs(Math.atan2(h.y-n.y,d)-n.pitch)*.8,m=d+x+(h.open?0:3.9)+(d<.76?.83:0)-.46*h.y;h.k===e&&m<o&&(a=h,o=m),m<l&&(c=h,l=m)}return a&&(t==="sort"||o<l+3.45)?a:c}suggest(e=-1,t="smart"){if(this.ready)return{type:"wake"};if(this.full||!this.loose)return this.held>=0?{type:"bin",k:this.held}:null;let n=this.items[e],s=t==="near"?-1:this.held,r=n&&n.st===tn&&(s<0||s===n.k)?n:this.find(s,t);return r?{type:"take",i:r.i}:this.hand.length?{type:"bin",k:this.held}:null}command(e,t=!1){if(!e||this.ended)return!1;let n={...e,auto:t};if(n.type==="wake")return this.ready?(this.ended=!0,this.clearInput(),this.emit("outro"),!0):!1;if(this.move)return!t&&this.queue.length<3&&this.queue.push(n),!1;if(n.type==="take"){let s=this.items[n.i];if(!s||s.st!==tn)return!1;if(this.full)return this.emit("full"),this.command({type:"bin",k:this.held},t)}else if(n.type==="bin"){if(!this.total[n.k])return!1;let s=this.hand.find(r=>this.items[r].k===n.k);if(s===void 0)return this.hand.length?this.emit("wrong",{k:n.k}):this.command({type:"walk",x:Nt[n.k].x*.67,z:Nt[n.k].z}),!1;this.selected=s,n.series=0}else if(n.type==="walk"){n.x=Tn(n.x,-Q.limits[0],Q.limits[0]),n.z=Tn(n.z,Q.limits[1],Q.limits[2]);let s=Ds(n.x,n.z-Q.centerZ);if(s<Q.baseRadius+.1){let r=(Q.baseRadius+.1)/(s||1);n.x*=r,n.z=Q.centerZ+(s?(n.z-Q.centerZ)*r:Q.baseRadius+.1)}}else return!1;return this.observe=null,this.goal=n,this.since=this.time,!0}start(e,t,n){this.move={type:e,i:t.i,k:t.k,start:this.time,end:this.time+n,u:0,contact:!1,series:this.goal?.series||0},this.emit(e,{i:t.i,k:t.k})}grasp(e){let t=this.items[e.i];t.st!==tn||this.full||(this.pile.remove(t),this.hand.push(t.i),this.selected=t.i,this.loose--,this.available[t.k]--,this.lastPick=t.i,this.emit("grab",{i:t.i,k:t.k,rare:t.rare}),this.revision++,this.full&&this.emit("full"))}release(e){let t=this.items[e.i],n=t.k,s=this.hand.indexOf(t.i);if(s<0||t.st!==yr)return;this.hand.splice(s,1),t.st=bd;let r=this.count[n]+this.flying.filter(c=>c.k===n).length,a={i:t.i,k:n,series:e.series,seat:r%Q.car,start:this.time,end:this.time+jg+(t.seed-.5)*.064};this.flying.push(a);let o=this.hand.find(c=>this.items[c].k===n);this.selected=o??this.hand[this.hand.length-1]??-1,o===void 0&&(this.observe={k:n,land:a.end,end:a.end+Q.admire}),!Q.heavy&&(r+1)%Q.car===0&&(this.lock[n]=a.end+1.66),this.goal?.type==="bin"&&this.goal.series++,this.emit("release",{...a}),this.revision++}land(e){let t=this.items[e.i],n=t.k;t.st=yh,this.sorted++,this.count[n]++,this.revision++,this.emit("land",{...e,rare:t.rare,count:this.count[n]}),this.count[n]%Q.car===0&&this.emit("depart",{k:n,count:this.count[n]}),this.count[n]===this.total[n]&&this.emit("done",{k:n});let s=Q.startSlots+this.thresholds.filter(r=>this.sorted>=r).length;s>this.slots&&(this.slots=s,this.emit("slot",{slots:this.slots})),this.progress>=this.spec.beat&&this.momentAt<0&&(this.momentAt=this.time+.8,this.emit("moment")),this.ready&&(this.readyAt=this.time,this.emit("ready"),this.goal=null,this.queue.length=0)}animate(){let e=this.move;for(e&&(e.u=Tn((this.time-e.start)/(e.end-e.start),0,1),!e.contact&&e.u>=(e.type==="throw"?Q.release:Q.touch)&&(e.contact=!0,e.type==="take"?this.grasp(e):e.type==="throw"?this.release(e):(this.items[e.i].wrap=!1,this.emit("open",{i:e.i,k:e.k}),this.revision++)),e.u>=1&&(this.emit("end",{type:e.type,i:e.i}),this.move=null,e.type==="throw"&&this.held!==e.k&&this.goal?.type==="bin"&&(this.goal=null),e.type==="take"&&this.goal?.type==="take"&&(this.goal=null)));this.flying.length&&this.time>=this.flying[0].end;)this.land(this.flying.shift())}tick(e,{axisX:t=0,axisY:n=0,hold:s=this.auto,focus:r=-1,mode:a="smart"}={}){if(this.ended||!(e>0))return;this.time+=e,this.animate(),this.pile.advance(e),this.weather(),!this.move&&this.queue.length&&this.command(this.queue.shift());let o=this.beat>=-.26&&this.beat<Q.moment-.94;if(o&&this.goal?.auto&&!this.move&&(this.goal=null),this.observe&&this.time>=this.observe.end&&(this.observe=null),s&&!o&&!this.observe&&!this.goal&&!this.move&&this.time>=this.dragUntil&&(!this.ready||this.time-this.readyAt>1.55)&&this.command(this.suggest(r,a),!0),this.ended)return;let c=this.me,l=c.x,h=c.z;if(t!==0||n!==0){this.goal=null,this.observe=null,this.queue.length=0;let x=Q.walk*e,m=Math.cos(c.yaw),p=Math.sin(c.yaw);c.x+=(m*t+p*n)*x,c.z+=(m*n-p*t)*x}else if(this.goal)this.go(e);else if(!o&&this.observe&&!this.move&&Q.heavy){let x=Nt[this.observe.k],m=Tn((this.time-this.observe.land-.09)*1.78,0,1);this.aim(e,x.x,1.52+.47*m,x.z,1.47)}else(o||this.ready)&&this.time>this.dragUntil+1.4&&!this.move&&this.aim(e,0,Q.heavy?1.4:1.18,Q.centerZ,2.67);c.x=Tn(c.x,-Q.limits[0],Q.limits[0]),c.z=Tn(c.z,Q.limits[1],Q.limits[2]);let f=Ds(c.x,c.z-Q.centerZ);f<Q.baseRadius&&(c.x=c.x*Q.baseRadius/(f||1),c.z=Q.centerZ+(f?(c.z-Q.centerZ)*Q.baseRadius/f:Q.baseRadius));let d=Ds(c.x-l,c.z-h);c.v=d/e,c.walked+=d,c.walked-this.lastStep>.91&&(this.emit("step"),this.lastStep=c.walked);let b=Q.eye;for(let x of this.items)if(x.st===tn){let m=x.x-c.x,p=x.z-c.z;m*m+p*p<.36&&(b=qo(b,x.y+x.r+.87))}c.y=Sh(c.y,b,e*2.7)}aim(e,t,n,s,r=Q.turn){let a=this.me,o=t-a.x,c=s-a.z,l=Ds(o,c),h=qg(o,c),u=Tn(Math.atan2(n-a.y,l),-1.19,.47),f=Wo(h-a.yaw),d=1-Math.exp(-e*12.2);return a.yaw=Wo(a.yaw+Tn(f*d,-e*r,e*r)),a.pitch=Sh(a.pitch,u,wh(e*r*.66,Math.abs(u-a.pitch)*d)),Math.abs(Wo(h-a.yaw))<.32&&Math.abs(u-a.pitch)<.29}go(e){let t=this.goal,n=this.me,s=t.type==="bin",r=t.type==="walk",a=r?t:s?Nt[t.k]:this.items[t.i];if(!s&&!r&&a.st!==tn){this.goal=null;return}let o=a.x,c=a.z,l=o-n.x,h=c-n.z,u=Ds(l,h),f=r?.07:s?Q.dock:1.25,d=s?Q.dropRange:Q.reach,b=!0,x=this.time-this.since;if(!this.move&&this.time>=this.dragUntil&&!r){let m=s?Q.heavy?1.52:1.28:a.y+Tn((u-1.9)*.13,0,.43);b=this.aim(e,o,m,c)}else this.time<this.dragUntil&&(b=!1);if(s&&Math.abs(l)<1.64&&u<Q.dropRange){if(n.x=Sh(n.x,a.side*(Math.abs(o)-1.78),e*Q.walk*.76),!this.move&&Math.abs(l)<1.56)return}else if(u>f&&(!this.move||s)){let[m,p]=Yg(n,o,c,t),v=(s&&this.move?2.36:Q.walk)*Tn((u-f)*3,.34,1),y=wh(u-f,v*e);n.x+=m*y,n.z+=p*y}if(r){(u<.12||x>5.5)&&(this.goal=null);return}if(!(this.move||!b)&&!(u>d+.002))if(s){if(this.lock[t.k]>this.time)return;let m=this.hand.find(p=>this.items[p].k===t.k);if(m===void 0){this.goal=null;return}this.selected=m,this.start("throw",this.items[m],Q.toss)}else this.full?this.goal=null:this.start(a.wrap?"unwrap":"take",a,a.wrap?.38:Q.grab)}weather(){if(this.beat>=1.57&&this.burstAt<this.momentAt&&(this.burstAt=this.time,this.pile.impulse(Q.heavy?1.59:1.73),this.emit("burst")),this.time>=this.nextWind&&this.loose>24){let e=this.nextWind%2?1:-1;this.nextWind+=67,this.pile.impulse(this.level===4?.94:.54,e),this.emit("gust",{side:e})}if(!Q.heavy&&this.spec.rare&&this.time>=this.nextHop){this.nextHop=this.time+3.1;for(let e=0;e<this.n;e++){this.hopIndex=(this.hopIndex+17)%this.n;let t=this.items[this.hopIndex];if(!(!t.rare||!t.open||t.st!==tn||t.i===this.goal?.i)){this.pile.wake(t),t.vy=2.75,t.vx=t.x>0?-.63:.63,t.vz=.43,this.emit("hop",{i:t.i});break}}}}save(){return{level:this.level,n:this.n,time:this.time,me:{...this.me},selected:this.selected,hand:[...this.hand],nextHop:this.nextHop,nextWind:this.nextWind,momentAt:this.momentAt,burstAt:this.burstAt,a:this.items.map(e=>e.st===tn?[Math.round(e.x*2048),Math.round(e.y*2048),Math.round(e.z*2048),+e.wrap,Math.round(e.tumble*1024)]:e.st===yr?1:2)}}restore(e){if(e.level!==this.level||e.n!==this.n||!Array.isArray(e.a)||e.a.length!==this.n||!Array.isArray(e.hand))return;let t=new Set(e.hand);if(!(t.size!==e.hand.length||e.hand.some(n=>e.a[n]!==1)||!e.a.every((n,s)=>n===1&&t.has(s)||n===2||Array.isArray(n)&&n.length===5&&n.every(Number.isFinite)))&&!(!e.me||!Number.isFinite(e.momentAt)||!Number.isFinite(e.burstAt)||t.size>Q.startSlots+Q.slots.length||!Object.keys(this.me).every(n=>Number.isFinite(e.me[n]))||!Number.isFinite(e.time))){this.time=e.time,this.me={...e.me,v:0},this.lastStep=this.me.walked,this.nextWind=e.nextWind||this.time+68,this.nextHop=e.nextHop||this.time+4,this.hand=e.hand.slice(),this.selected=t.has(e.selected)?e.selected:this.hand[0]??-1,this.momentAt=e.momentAt,this.burstAt=e.burstAt;for(let n=0;n<this.n;n++){let s=this.items[n],r=e.a[n];Array.isArray(r)?(s.x=r[0]/2048,s.y=r[1]/2048,s.z=r[2]/2048,s.wrap=!!r[3],s.tumble=r[4]/1024):(this.loose--,this.available[s.k]--,r===1?s.st=yr:(s.st=yh,this.count[s.k]++,this.sorted++))}this.progress>=this.spec.beat&&this.momentAt<0&&(this.momentAt=this.time+.7),this.slots=Q.startSlots+this.thresholds.filter(n=>this.sorted>=n).length,this.ready&&(this.readyAt=this.time),this.didRestore=!0}}};var cp=0,gu=1,lp=2;var rr=1,hp=2,$r=3,li=0,an=1,Dt=2,Li=0,zs=1,Bn=2,bu=3,xu=4,up=5;var ps=100,fp=101,dp=102,pp=103,mp=104,gp=200,bp=201,xp=202,vp=203,yc=204,Mc=205,_p=206,yp=207,Mp=208,Sp=209,wp=210,Tp=211,Ap=212,Ep=213,Rp=214,Sc=0,wc=1,Tc=2,Vs=3,Ac=4,Ec=5,Rc=6,Cc=7,tl=0,Cp=1,Pp=2,zn=0,vu=1,_u=2,yu=3,Mu=4,go=5,Su=6,wu=7,eu="attached",Ip="detached",Tu=300,vs=301,ar=302,Qr=303,nl=304,bo=306,hi=1e3,Jn=1001,ms=1002,$t=1003,il=1004;var or=1005;var Ct=1006,ea=1007;var ui=1008;var Pn=1009,Au=1010,Eu=1011,ta=1012,sl=1013,fi=1014,Vn=1015,ei=1016,rl=1017,al=1018,na=1020,Ru=35902,Cu=35899,Pu=1021,Iu=1022,Gn=1023,Si=1026,_s=1027,ol=1028,cl=1029,ys=1030,ll=1031;var hl=1033,xo=33776,vo=33777,_o=33778,yo=33779,ul=35840,fl=35841,dl=35842,pl=35843,ml=36196,gl=37492,bl=37496,xl=37488,vl=37489,Mo=37490,_l=37491,yl=37808,Ml=37809,Sl=37810,wl=37811,Tl=37812,Al=37813,El=37814,Rl=37815,Cl=37816,Pl=37817,Il=37818,Ll=37819,Dl=37820,Fl=37821,Nl=36492,Ul=36494,Ol=36495,kl=36283,Bl=36284,So=36285,zl=36286;var Gs=2300,Hs=2301,_c=2302,tu=2303,nu=2400,iu=2401,su=2402,Lp=2500;var Lu=0,wo=1,ia=2,Dp=3200;var To=0,Fp=1,Qi="",Rt="srgb",un="srgb-linear",Oa="linear",bt="srgb";var ks=7680;var ru=519,Np=512,Up=513,Op=514,Vl=515,kp=516,Bp=517,Gl=518,zp=519,Pc=35044,Hl=35048;var Du="300 es",ci=2e3,Or=2001;function Jg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vp(){let i=kr("canvas");return i.style.display="block",i}var _d={},Br=null;function ka(...i){let e="THREE."+i.shift();Br&&Br("log",e,...i)}function Gp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Gp(i);let e="THREE."+i.shift();if(Br)Br("warn",e,...i);else{let t=i[0];t&&t.isStackTrace}}function Je(...i){i=Gp(i);let e="THREE."+i.shift();if(Br)Br("error",e,...i);else{let t=i[0];t&&t.isStackTrace}}function Bs(...i){let e=i.join(" ");e in _d||(_d[e]=!0,Be(...i))}function Hp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wp={[Sc]:wc,[Tc]:Rc,[Ac]:Cc,[Vs]:Ec,[wc]:Sc,[Rc]:Tc,[Cc]:Ac,[Ec]:Vs},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,Da=Math.PI/180,Ws=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Fu(i,e){return(i%e+e)%e}function $g(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qg(i,e,t){return i!==e?(t-i)/(e-i):0}function Fa(i,e,t){return(1-t)*i+t*e}function e0(i,e,t,n){return Fa(i,e,1-Math.exp(-t*n))}function t0(i,e=1){return e-Math.abs(Fu(i,e*2)-e)}function n0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function i0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function s0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function r0(i,e){return i+Math.random()*(e-i)}function a0(i){return i*(.5-Math.random())}function o0(i){i!==void 0&&(yd=i);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function c0(i){return i*Da}function l0(i){return i*Ws}function h0(i){return(i&i-1)===0&&i!==0}function u0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function f0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function d0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),b=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*b,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*b,o*l);break;case"ZYZ":i.set(c*b,c*d,o*h,o*l);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Nu={DEG2RAD:Da,RAD2DEG:Ws,generateUUID:Zn,clamp:rt,euclideanModulo:Fu,mapLinear:$g,inverseLerp:Qg,lerp:Fa,damp:e0,pingpong:t0,smoothstep:n0,smootherstep:i0,randInt:s0,randFloat:r0,randFloatSpread:a0,seededRandom:o0,degToRad:c0,radToDeg:l0,isPowerOfTwo:h0,ceilPowerOfTwo:u0,floorPowerOfTwo:f0,setQuaternionFromProperEuler:d0,normalize:vt,denormalize:oi},Vu=class Vu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vu.prototype.isVector2=!0;var de=Vu,xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],b=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==d||h!==b){let m=c*f+l*d+h*b+u*x;m<0&&(f=-f,d=-d,b=-b,x=-x,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);p=Math.sin(p*v)/y,o=Math.sin(o*v)/y,c=c*p+f*o,l=l*p+d*o,h=h*p+b*o,u=u*p+x*o}else{c=c*p+f*o,l=l*p+d*o,h=h*p+b*o,u=u*p+x*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],b=r[a+3];return e[t]=o*b+h*u+c*d-l*f,e[t+1]=c*b+h*f+l*u-o*d,e[t+2]=l*b+h*d+o*f-c*u,e[t+3]=h*b-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),b=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*b,this._y=l*d*u-f*h*b,this._z=l*h*b+f*d*u,this._w=l*h*u-f*d*b;break;case"YXZ":this._x=f*h*u+l*d*b,this._y=l*d*u-f*h*b,this._z=l*h*b-f*d*u,this._w=l*h*u+f*d*b;break;case"ZXY":this._x=f*h*u-l*d*b,this._y=l*d*u+f*h*b,this._z=l*h*b+f*d*u,this._w=l*h*u-f*d*b;break;case"ZYX":this._x=f*h*u-l*d*b,this._y=l*d*u+f*h*b,this._z=l*h*b-f*d*u,this._w=l*h*u+f*d*b;break;case"YZX":this._x=f*h*u+l*d*b,this._y=l*d*u+f*h*b,this._z=l*h*b-f*d*u,this._w=l*h*u-f*d*b;break;case"XZY":this._x=f*h*u-l*d*b,this._y=l*d*u-f*h*b,this._z=l*h*b+f*d*u,this._w=l*h*u+f*d*b;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gu=class Gu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gu.prototype.isVector3=!0;var D=Gu,Th=new D,Md=new xt,Hu=class Hu{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],b=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],g=s[7],M=s[2],S=s[5],A=s[8];return r[0]=a*x+o*v+c*M,r[3]=a*m+o*y+c*S,r[6]=a*p+o*g+c*A,r[1]=l*x+h*v+u*M,r[4]=l*m+h*y+u*S,r[7]=l*p+h*g+u*A,r[2]=f*x+d*v+b*M,r[5]=f*m+d*y+b*S,r[8]=f*p+d*g+b*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,b=t*u+n*f+s*d;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/b;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(e,t)),this}rotate(e){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-e)),this}translate(e,t){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hu.prototype.isMatrix3=!0;var et=Hu,Ah=new et,Sd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p0(){let i={enabled:!0,workingColorSpace:un,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[un]:{primaries:e,whitePoint:n,transfer:Oa,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var ot=p0();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,Ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mr===void 0&&(Mr=kr("canvas")),Mr.width=e.width,Mr.height=e.height;let s=Mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m0=0,zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Eh(s[a].image)):r.push(Eh(s[a]))}else r=Eh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var g0=0,Rh=new D,Qt=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=Ct,a=ui,o=Gn,c=Pn,l=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Zn(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case ms:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case ms:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Tu;Qt.DEFAULT_ANISOTROPY=1;var Wu=class Wu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],b=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(b-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(b+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,g=(d+1)/2,M=(p+1)/2,S=(h+f)/4,A=(u+x)/4,_=(b+m)/4;return y>g&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=A/n):g>M?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=S/s,r=_/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=A/r,s=_/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-b)*(m-b)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-b)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wu.prototype.isVector4=!0;var pt=Wu,Lc=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Qt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ba=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var el=class el{constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,b,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,b,x,m)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,b,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=b,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,b=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+b*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=b+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,b=l*h,x=l*u;t[0]=f+x*o,t[4]=b*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-b,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,b=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=b+d*o,t[1]=d+b*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,b=o*h,x=o*u;t[0]=c*h,t[4]=b*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-b,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,b=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=b*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+b,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,b=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-b,t[2]=b*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(b0,e,x0)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),os.crossVectors(n,Nn),os.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),os.crossVectors(n,Nn)),os.normalize(),Xo.crossVectors(Nn,os),s[0]=os.x,s[4]=Xo.x,s[8]=Nn.x,s[1]=os.y,s[5]=Xo.y,s[9]=Nn.y,s[2]=os.z,s[6]=Xo.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],b=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],g=n[11],M=n[15],S=s[0],A=s[4],_=s[8],E=s[12],R=s[1],P=s[5],w=s[9],k=s[13],z=s[2],L=s[6],O=s[10],U=s[14],V=s[3],F=s[7],Y=s[11],W=s[15];return r[0]=a*S+o*R+c*z+l*V,r[4]=a*A+o*P+c*L+l*F,r[8]=a*_+o*w+c*O+l*Y,r[12]=a*E+o*k+c*U+l*W,r[1]=h*S+u*R+f*z+d*V,r[5]=h*A+u*P+f*L+d*F,r[9]=h*_+u*w+f*O+d*Y,r[13]=h*E+u*k+f*U+d*W,r[2]=b*S+x*R+m*z+p*V,r[6]=b*A+x*P+m*L+p*F,r[10]=b*_+x*w+m*O+p*Y,r[14]=b*E+x*k+m*U+p*W,r[3]=v*S+y*R+g*z+M*V,r[7]=v*A+y*P+g*L+M*F,r[11]=v*_+y*w+g*O+M*Y,r[15]=v*E+y*k+g*U+M*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],b=e[3],x=e[7],m=e[11],p=e[15],v=c*d-l*f,y=o*d-l*u,g=o*f-c*u,M=a*d-l*h,S=a*f-c*h,A=a*u-o*h;return t*(x*v-m*y+p*g)-n*(b*v-m*M+p*S)+s*(b*y-x*M+p*A)-r*(b*g-x*S+m*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],b=e[12],x=e[13],m=e[14],p=e[15],v=t*o-n*a,y=t*c-s*a,g=t*l-r*a,M=n*c-s*o,S=n*l-r*o,A=s*l-r*c,_=h*x-u*b,E=h*m-f*b,R=h*p-d*b,P=u*m-f*x,w=u*p-d*x,k=f*p-d*m,z=v*k-y*w+g*P+M*R-S*E+A*_;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/z;return e[0]=(o*k-c*w+l*P)*L,e[1]=(s*w-n*k-r*P)*L,e[2]=(x*A-m*S+p*M)*L,e[3]=(f*S-u*A-d*M)*L,e[4]=(c*R-a*k-l*E)*L,e[5]=(t*k-s*R+r*E)*L,e[6]=(m*g-b*A-p*y)*L,e[7]=(h*A-f*g+d*y)*L,e[8]=(a*w-o*R+l*_)*L,e[9]=(n*R-t*w-r*_)*L,e[10]=(b*S-x*g+p*v)*L,e[11]=(u*g-h*S-d*v)*L,e[12]=(o*E-a*P-c*_)*L,e[13]=(t*P-n*E+s*_)*L,e[14]=(x*y-b*M-m*v)*L,e[15]=(h*M-u*y+f*v)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,b=r*u,x=a*h,m=a*u,p=o*u,v=c*l,y=c*h,g=c*u,M=n.x,S=n.y,A=n.z;return s[0]=(1-(x+p))*M,s[1]=(d+g)*M,s[2]=(b-y)*M,s[3]=0,s[4]=(d-g)*S,s[5]=(1-(f+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(b+y)*A,s[9]=(m-v)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),c=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let l=1/a,h=1/o,u=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=ci,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),b,x;if(c)b=r/(a-r),x=a*r/(a-r);else if(o===ci)b=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Or)b=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ci,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),b,x;if(c)b=1/(a-r),x=a/(a-r);else if(o===ci)b=-2/(a-r),x=-(a+r)/(a-r);else if(o===Or)b=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=b,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};el.prototype.isMatrix4=!0;var qe=el,Sr=new D,si=new qe,b0=new D(0,0,0),x0=new D(1,1,1),os=new D,Xo=new D,Nn=new D,Td=new qe,Ad=new xt,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v0=0,Ed=new D,wr=new xt,Bi=new qe,jo=new D,wa=new D,_0=new D,y0=new xt,Rd=new D(1,0,0),Cd=new D(0,1,0),Pd=new D(0,0,1),Id={type:"added"},M0={type:"removed"},Tr={type:"childadded",child:null},Ch={type:"childremoved",child:null},Ut=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new fn,n=new xt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new et}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Pd,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Pd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jo.copy(e):jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(wa,jo,this.up):Bi.lookAt(jo,wa,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Bi),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Id),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M0),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Id),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,_0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new D(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},S0={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,b=.005;l.inputState.pinching&&f>d+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function Ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Fu(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ph(a,r,e+1/3),this.g=Ph(a,r,e),this.b=Ph(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=qp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return ot.workingToColorSpace(bn.copy(this),e),Math.round(rt(bn.r*255,0,255))*65536+Math.round(rt(bn.g*255,0,255))*256+Math.round(rt(bn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Rt){ot.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Ko);let n=Fa(cs.h,Ko.h,t),s=Fa(cs.s,Ko.s,t),r=Fa(cs.l,Ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new we;we.NAMES=qp;var qs=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new D,zi=new D,Ih=new D,Vi=new D,Ar=new D,Er=new D,Ld=new D,Lh=new D,Dh=new D,Fh=new D,Nh=new pt,Uh=new pt,Oh=new pt,ds=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),zi.subVectors(n,t),Ih.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(zi),c=ri.dot(Ih),l=zi.dot(zi),h=zi.dot(Ih),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,b=(a*h-o*c)*f;return r.set(1-d-b,b,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(a,Vi.y),c.addScaledVector(o,Vi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Nh.setScalar(0),Uh.setScalar(0),Oh.setScalar(0),Nh.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,n),Oh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Nh,r.x),a.addScaledVector(Uh,r.y),a.addScaledVector(Oh,r.z),a}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),zi.subVectors(e,t),ri.cross(zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ri.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,n),Er.subVectors(r,n),Lh.subVectors(e,n);let c=Ar.dot(Lh),l=Er.dot(Lh);if(c<=0&&l<=0)return t.copy(n);Dh.subVectors(e,s);let h=Ar.dot(Dh),u=Er.dot(Dh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ar,a);Fh.subVectors(e,r);let d=Ar.dot(Fh),b=Er.dot(Fh);if(b>=0&&d<=b)return t.copy(r);let x=d*l-c*b;if(x<=0&&l>=0&&b<=0)return o=l/(l-b),t.copy(n).addScaledVector(Er,o);let m=h*b-d*u;if(m<=0&&u-h>=0&&d-b>=0)return Ld.subVectors(r,s),o=(u-h)/(u-h+(d-b)),t.copy(s).addScaledVector(Ld,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Ar,a).addScaledVector(Er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ta),Jo.subVectors(this.max,Ta),Rr.subVectors(e.a,Ta),Cr.subVectors(e.b,Ta),Pr.subVectors(e.c,Ta),ls.subVectors(Cr,Rr),hs.subVectors(Pr,Cr),Fs.subVectors(Rr,Pr);let t=[0,-ls.z,ls.y,0,-hs.z,hs.y,0,-Fs.z,Fs.y,ls.z,0,-ls.x,hs.z,0,-hs.x,Fs.z,0,-Fs.x,-ls.y,ls.x,0,-hs.y,hs.x,0,-Fs.y,Fs.x,0];return!kh(t,Rr,Cr,Pr,Jo)||(t=[1,0,0,0,1,0,0,0,1],!kh(t,Rr,Cr,Pr,Jo))?!1:(Zo.crossVectors(ls,hs),t=[Zo.x,Zo.y,Zo.z],kh(t,Rr,Cr,Pr,Jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new D,new D,new D,new D,new D,new D,new D,new D],ai=new D,Yo=new On,Rr=new D,Cr=new D,Pr=new D,ls=new D,hs=new D,Fs=new D,Ta=new D,Jo=new D,Zo=new D,Ns=new D;function kh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),c=e.dot(Ns),l=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var nn=new D,$o=new de,w0=0,wt=class extends wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pc&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Va=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ga=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},T0=new On,Aa=new D,Bh=new D,An=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):T0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);let t=Aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Aa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(Bh)),this.expandByPoint(Aa.copy(e.center).sub(Bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},A0=0,Yn=new qe,zh=new Ut,Ir=new D,Un=new On,Ea=new On,ln=new D,ut=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jg(e)?Ga:Va)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Un.min,Ea.min),Un.expandByPoint(ln),ln.addVectors(Un.max,Ea.max),Un.expandByPoint(ln)):(Un.expandByPoint(Ea.min),Un.expandByPoint(Ea.max))}Un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ln.fromBufferAttribute(o,l),c&&(Ir.fromBufferAttribute(e,l),ln.add(Ir)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let _=0;_<n.count;_++)o[_]=new D,c[_]=new D;let l=new D,h=new D,u=new D,f=new de,d=new de,b=new de,x=new D,m=new D;function p(_,E,R){l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),f.fromBufferAttribute(r,_),d.fromBufferAttribute(r,E),b.fromBufferAttribute(r,R),h.sub(l),u.sub(l),d.sub(f),b.sub(f);let P=1/(d.x*b.y-b.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(b.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-b.x).multiplyScalar(P),o[_].add(x),o[E].add(x),o[R].add(x),c[_].add(m),c[E].add(m),c[R].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,E=v.length;_<E;++_){let R=v[_],P=R.start,w=R.count;for(let k=P,z=P+w;k<z;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new D,g=new D,M=new D,S=new D;function A(_){M.fromBufferAttribute(s,_),S.copy(M);let E=o[_];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),g.crossVectors(S,E);let P=g.dot(c[_])<0?-1:1;a.setXYZW(_,y.x,y.y,y.z,P)}for(let _=0,E=v.length;_<E;++_){let R=v[_],P=R.start,w=R.count;for(let k=P,z=P+w;k<z;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let b=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,b=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[b++]=l[d++]}return new wt(f,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new D,Xi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},E0=0,yn=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=zs,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Mc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yc&&(n.blendSrc=this.blendSrc),this.blendDst!==Mc&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new D,Vh=new D,Qo=new D,us=new D,Gh=new D,ec=new D,Hh=new D,Xs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vh.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),us.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Qo),o=us.dot(this.direction),c=-us.dot(Qo),l=us.lengthSq(),h=Math.abs(1-a*a),u,f,d,b;if(h>0)if(u=a*c-o,f=a*o-c,b=r*h,u>=0)if(f>=-b)if(f<=b){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-b?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=b?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vh).addScaledVector(Qo,f),d}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,s,r){Gh.subVectors(t,e),ec.subVectors(n,e),Hh.crossVectors(Gh,ec);let a=this.direction.dot(Hh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;us.subVectors(this.origin,e);let c=o*this.direction.dot(ec.crossVectors(us,ec));if(c<0)return null;let l=o*this.direction.dot(Gh.cross(us));if(l<0||c+l>a)return null;let h=-o*us.dot(Hh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dd=new qe,Us=new Xs,tc=new An,Fd=new D,nc=new D,ic=new D,sc=new D,Wh=new D,rc=new D,Nd=new D,ac=new D,$e=class extends Ut{constructor(e=new ut,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){rc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Wh.fromBufferAttribute(u,e),a?rc.addScaledVector(Wh,h):rc.addScaledVector(Wh.sub(t),h))}t.add(rc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(tc.containsPoint(Us.origin)===!1&&(Us.intersectSphere(tc,Fd)===null||Us.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(Dd.copy(r).invert(),Us.copy(e.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,x=f.length;b<x;b++){let m=f[b],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let g=v,M=y;g<M;g+=3){let S=o.getX(g),A=o.getX(g+1),_=o.getX(g+2);s=oc(this,p,e,n,l,h,u,S,A,_),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let b=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=b,p=x;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),g=o.getX(m+2);s=oc(this,a,e,n,l,h,u,v,y,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,x=f.length;b<x;b++){let m=f[b],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let g=v,M=y;g<M;g+=3){let S=g,A=g+1,_=g+2;s=oc(this,p,e,n,l,h,u,S,A,_),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let b=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=b,p=x;m<p;m+=3){let v=m,y=m+1,g=m+2;s=oc(this,a,e,n,l,h,u,v,y,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function R0(i,e,t,n,s,r,a,o){let c;if(e.side===an?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===li,o),c===null)return null;ac.copy(o),ac.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ac);return l<t.near||l>t.far?null:{distance:l,point:ac.clone(),object:i}}function oc(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,nc),i.getVertexPosition(c,ic),i.getVertexPosition(l,sc);let h=R0(i,e,t,n,nc,ic,sc,Nd);if(h){let u=new D;ds.getBarycoord(Nd,nc,ic,sc,u),s&&(h.uv=ds.getInterpolatedAttribute(s,o,c,l,u,new de)),r&&(h.uv1=ds.getInterpolatedAttribute(r,o,c,l,u,new de)),a&&(h.normal=ds.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new D,materialIndex:0};ds.getNormal(nc,ic,sc,f.normal),h.face=f,h.barycoord=u}return h}var Ra=new pt,Ud=new pt,Od=new pt,C0=new pt,kd=new qe,cc=new D,qh=new An,Bd=new qe,Xh=new Xs,js=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cc),this.boundingBox.expandByPoint(cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cc),this.boundingSphere.expandByPoint(cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qh.copy(this.boundingSphere),qh.applyMatrix4(s),e.ray.intersectsSphere(qh)!==!1&&(Bd.copy(s).invert(),Xh.copy(e.ray).applyMatrix4(Bd),!(this.boundingBox!==null&&Xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ud.fromBufferAttribute(s.attributes.skinIndex,e),Od.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ra.copy(t),t.set(0,0,0,0)):(Ra.set(...t,1),t.set(0,0,0)),Ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Od.getComponent(r);if(a!==0){let o=Ud.getComponent(r);kd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(C0.copy(Ra).applyMatrix4(kd),a)}}return t.isVector4&&(t.w=Ra.w),t.applyMatrix4(this.bindMatrixInverse)}},bs=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ti=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=$t,h=$t,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zd=new qe,P0=new qe,Ks=class i{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:P0;zd.multiplyMatrices(o,t[r]),zd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ti(t,e,e,Gn,Vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Be("Skeleton: No bone found with UUID:",r),a=new bs),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},xs=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new qe,Vd=new qe,lc=[],Gd=new On,I0=new qe,Ca=new $e,Pa=new An,Ys=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Gd.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Gd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Pa.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(n),e.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Vd.multiplyMatrices(n,Lr),Ca.matrixWorld=Vd,Ca.raycast(e,lc);for(let a=0,o=lc.length;a<o;a++){let c=lc[a];c.instanceId=r,c.object=this,t.push(c)}lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(s*this.count),s,this.count,ol,Vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jh=new D,L0=new D,D0=new et,_i=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jh.subVectors(n,t).cross(L0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||D0.getNormalMatrix(e),s=this.coplanarPoint(jh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new An,F0=new de(.5,.5),hc=new D,Gr=class{constructor(e=new _i,t=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],b=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],g=r[14],M=r[15];if(s[0].setComponents(l-a,d-h,p-b,M-v).normalize(),s[1].setComponents(l+a,d+h,p+b,M+v).normalize(),s[2].setComponents(l+o,d+u,p+x,M+y).normalize(),s[3].setComponents(l-o,d-u,p-x,M-y).normalize(),n)s[4].setComponents(c,f,m,g).normalize(),s[5].setComponents(l-c,d-f,p-m,M-g).normalize();else if(s[4].setComponents(l-c,d-f,p-m,M-g).normalize(),t===ci)s[5].setComponents(l+c,d+f,p+m,M+g).normalize();else if(t===Or)s[5].setComponents(c,f,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=F0.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(hc.x=s.normal.x>0?e.max.x:e.min.x,hc.y=s.normal.y>0?e.max.y:e.min.y,hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hr=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fc=new D,Nc=new D,Hd=new qe,Ia=new Xs,uc=new An,Kh=new D,Wd=new D,Js=class extends Ut{constructor(e=new ut,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fc.fromBufferAttribute(t,s-1),Nc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fc.distanceTo(Nc);e.setAttribute("lineDistance",new Xe(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,e.ray.intersectsSphere(uc)===!1)return;Hd.copy(s).invert(),Ia.copy(e.ray).applyMatrix4(Hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),b=Math.min(h.count,a.start+a.count);for(let x=d,m=b-1;x<m;x+=l){let p=h.getX(x),v=h.getX(x+1),y=fc(this,e,Ia,c,p,v,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(b-1),m=h.getX(d),p=fc(this,e,Ia,c,x,m,b-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),b=Math.min(f.count,a.start+a.count);for(let x=d,m=b-1;x<m;x+=l){let p=fc(this,e,Ia,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=fc(this,e,Ia,c,b-1,d,b-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Fc.fromBufferAttribute(o,s),Nc.fromBufferAttribute(o,r),t.distanceSqToSegment(Fc,Nc,Kh,Wd)>n)return;Kh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Kh);if(!(l<e.near||l>e.far))return{distance:l,point:Wd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var qd=new D,Xd=new D,Ha=class extends Js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)qd.fromBufferAttribute(t,s),Xd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qd.distanceTo(Xd);e.setAttribute("lineDistance",new Xe(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends Js{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wr=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jd=new qe,au=new Xs,dc=new An,pc=new D,qa=class extends Ut{constructor(e=new ut,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,e.ray.intersectsSphere(dc)===!1)return;jd.copy(s).invert(),au.copy(e.ray).applyMatrix4(jd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let b=f,x=d;b<x;b++){let m=l.getX(b);pc.fromBufferAttribute(u,m),Kd(pc,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let b=f,x=d;b<x;b++)pc.fromBufferAttribute(u,b),Kd(pc,b,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kd(i,e,t,n,s,r,a){let o=au.distanceSqToPoint(i);if(o<t){let c=new D;au.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xa=class extends Qt{constructor(e=[],t=vs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends Qt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Qt{constructor(e,t,n=fi,s,r,a,o=$t,c=$t,l,h=Si,u=1){if(h!==Si&&h!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Uc=class extends ji{constructor(e,t=fi,n=vs,s,r,a=$t,o=$t,c,l=Si){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ka=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ai=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,s,a,2),b("x","z","y",1,-1,e,n,-t,s,a,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function b(x,m,p,v,y,g,M,S,A,_,E){let R=g/A,P=M/_,w=g/2,k=M/2,z=S/2,L=A+1,O=_+1,U=0,V=0,F=new D;for(let Y=0;Y<O;Y++){let W=Y*P-k;for(let ne=0;ne<L;ne++){let he=ne*R-w;F[x]=he*v,F[m]=W*y,F[p]=z,l.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[p]=S>0?1:-1,h.push(F.x,F.y,F.z),u.push(ne/A),u.push(1-Y/_),U+=1}}for(let Y=0;Y<_;Y++)for(let W=0;W<A;W++){let ne=f+W+L*Y,he=f+W+L*(Y+1),_e=f+(W+1)+L*(Y+1),Te=f+(W+1)+L*Y;c.push(ne,he,Te),c.push(he,_e,Te),V+=6}o.addGroup(d,V,E),d+=V,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zs=class i extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new D,h=new de;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$s=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],b=0,x=[],m=n/2,p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function v(){let g=new D,M=new D,S=0,A=(t-e)/n;for(let _=0;_<=r;_++){let E=[],R=_/r,P=R*(t-e)+e;for(let w=0;w<=s;w++){let k=w/s,z=k*c+o,L=Math.sin(z),O=Math.cos(z);M.x=P*L,M.y=-R*n+m,M.z=P*O,u.push(M.x,M.y,M.z),g.set(L,A,O).normalize(),f.push(g.x,g.y,g.z),d.push(k,1-R),E.push(b++)}x.push(E)}for(let _=0;_<s;_++)for(let E=0;E<r;E++){let R=x[E][_],P=x[E+1][_],w=x[E+1][_+1],k=x[E][_+1];(e>0||E!==0)&&(h.push(R,P,k),S+=3),(t>0||E!==r-1)&&(h.push(P,w,k),S+=3)}l.addGroup(p,S,0),p+=S}function y(g){let M=b,S=new de,A=new D,_=0,E=g===!0?e:t,R=g===!0?1:-1;for(let w=1;w<=s;w++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),b++;let P=b;for(let w=0;w<=s;w++){let z=w/s*c+o,L=Math.cos(z),O=Math.sin(z);A.x=E*O,A.y=m*R,A.z=E*L,u.push(A.x,A.y,A.z),f.push(0,R,0),S.x=L*.5+.5,S.y=O*.5*R+.5,d.push(S.x,S.y),b++}for(let w=0;w<s;w++){let k=M+w,z=P+w;g===!0?h.push(z,z+1,k):h.push(z+1,z,k),_+=3}l.addGroup(p,_,g===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ya=class i extends ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new D,g=new D,M=new D;for(let S=0;S<t.length;S+=3)d(t[S+0],y),d(t[S+1],g),d(t[S+2],M),c(y,g,M,v)}function c(v,y,g,M){let S=M+1,A=[];for(let _=0;_<=S;_++){A[_]=[];let E=v.clone().lerp(g,_/S),R=y.clone().lerp(g,_/S),P=S-_;for(let w=0;w<=P;w++)w===0&&_===S?A[_][w]=E:A[_][w]=E.clone().lerp(R,w/P)}for(let _=0;_<S;_++)for(let E=0;E<2*(S-_)-1;E++){let R=Math.floor(E/2);E%2===0?(f(A[_][R+1]),f(A[_+1][R]),f(A[_][R])):(f(A[_][R+1]),f(A[_+1][R+1]),f(A[_+1][R]))}}function l(v){let y=new D;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(v),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function h(){let v=new D;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let g=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;a.push(g,1-M)}b(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],g=a[v+2],M=a[v+4],S=Math.max(y,g,M),A=Math.min(y,g,M);S>.9&&A<.1&&(y<.2&&(a[v+0]+=1),g<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let g=v*3;y.x=e[g+0],y.y=e[g+1],y.z=e[g+2]}function b(){let v=new D,y=new D,g=new D,M=new D,S=new de,A=new de,_=new de;for(let E=0,R=0;E<r.length;E+=9,R+=6){v.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),g.set(r[E+6],r[E+7],r[E+8]),S.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),M.copy(v).add(y).add(g).divideScalar(3);let P=m(M);x(S,R+0,v,P),x(A,R+2,y,P),x(_,R+4,g,P)}}function x(v,y,g,M){M<0&&v.x===1&&(a[y]=v.x-1),g.x===0&&g.z===0&&(a[y]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new de:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,c=new qe;for(let d=0;d<=e;d++){let b=d/e;s[d]=this.getTangentAt(b,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let b=Math.acos(rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,b))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let b=1;b<=e;b++)r[b].applyMatrix4(c.makeRotationAxis(s[b],d*b)),a[b].crossVectors(s[b],r[b])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qr=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oc=class extends qr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uu(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Yd=new D,Jd=new D,Yh=new Uu,Jh=new Uu,Zh=new Uu,Qs=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Jd.subVectors(s[0],s[1]).add(s[0]),l=Jd);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,b=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),b<1e-4&&(b=x),m<1e-4&&(m=x),Yh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,b,x,m),Jh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,b,x,m),Zh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,b,x,m)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Jh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Zh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Yh.calc(c),Jh.calc(c),Zh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function N0(i,e){let t=1-i;return t*t*e}function U0(i,e){return 2*(1-i)*i*e}function O0(i,e){return i*i*e}function Na(i,e,t,n){return N0(i,e)+U0(i,t)+O0(i,n)}function k0(i,e){let t=1-i;return t*t*t*e}function B0(i,e){let t=1-i;return 3*t*t*i*e}function z0(i,e){return 3*(1-i)*i*i*e}function V0(i,e){return i*i*i*e}function Ua(i,e,t,n,s){return k0(i,e)+B0(i,t)+z0(i,n)+V0(i,s)}var Ja=class extends kn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ua(e,s.x,r.x,a.x,o.x),Ua(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends kn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ua(e,s.x,r.x,a.x,o.x),Ua(e,s.y,r.y,a.y,o.y),Ua(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends kn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends kn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends kn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Na(e,s.x,r.x,a.x),Na(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends kn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Na(e,s.x,r.x,a.x),Na(e,s.y,r.y,a.y),Na(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Zd(o,c.x,l.x,h.x,u.x),Zd(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},zc=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:Qs,CubicBezierCurve:Ja,CubicBezierCurve3:kc,EllipseCurve:qr,LineCurve:Za,LineCurve3:Bc,QuadraticBezierCurve:$a,QuadraticBezierCurve3:Qa,SplineCurve:eo}),Vc=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new zc[s.type]().fromJSON(s))}return this}},to=class extends Vc{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Za(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $a(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ja(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new eo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new qr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ei=class extends to{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new to().fromJSON(s))}return this}};function G0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=j0(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let f=t;f<s;f+=t){let d=i[f],b=i[f+1];d<o&&(o=d),b<c&&(c=b),d>h&&(h=d),b>u&&(u=b)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return no(r,a,t,o,c,l,0),a}function Xp(i,e,t,n,s){let r;if(s===sb(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=$d(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=$d(a/n|0,i[a],i[a+1],r);return r&&Xr(r,r.next)&&(so(r),r=r.next),r}function er(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xr(t,t.next)||kt(t.prev,t,t.next)===0)){if(so(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function no(i,e,t,n,s,r,a){if(!i)return;!a&&r&&$0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?W0(i,n,s,r):H0(i)){e.push(c.i,i.i,l.i),so(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=q0(er(i),e),no(i,e,t,n,s,r,2)):a===2&&X0(i,e,t,n,s,r):no(er(i),e,t,n,s,r,1);break}}}function H0(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),b=n.next;for(;b!==e;){if(b.x>=h&&b.x<=f&&b.y>=u&&b.y<=d&&La(s,o,r,c,a,l,b.x,b.y)&&kt(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function W0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(kt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),b=Math.min(h,u,f),x=Math.max(o,c,l),m=Math.max(h,u,f),p=ou(d,b,e,t,n),v=ou(x,m,e,t,n),y=i.prevZ,g=i.nextZ;for(;y&&y.z>=p&&g&&g.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=b&&y.y<=m&&y!==s&&y!==a&&La(o,h,c,u,l,f,y.x,y.y)&&kt(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=d&&g.x<=x&&g.y>=b&&g.y<=m&&g!==s&&g!==a&&La(o,h,c,u,l,f,g.x,g.y)&&kt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=b&&y.y<=m&&y!==s&&y!==a&&La(o,h,c,u,l,f,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=v;){if(g.x>=d&&g.x<=x&&g.y>=b&&g.y<=m&&g!==s&&g!==a&&La(o,h,c,u,l,f,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function q0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xr(n,s)&&Kp(n,t,t.next,s)&&io(n,s)&&io(s,n)&&(e.push(n.i,t.i,s.i),so(t),so(t.next),t=i=s),t=t.next}while(t!==i);return er(t)}function X0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tb(a,o)){let c=Yp(a,o);a=er(a,a.next),c=er(c,c.next),no(a,e,t,n,s,r,0),no(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function j0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Xp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(eb(l))}s.sort(K0);for(let r=0;r<s.length;r++)t=Y0(s[r],t);return t}function K0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Y0(i,e){let t=J0(i,e);if(!t)return e;let n=Yp(t,i);return er(n,n.next),er(t,t.next)}function J0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Xr(i,t))return t;do{if(Xr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&jp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);io(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Z0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Z0(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function $0(i,e,t,n){let s=i;do s.z===0&&(s.z=ou(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Q0(s)}function Q0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ou(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function eb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function jp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function La(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&jp(i,e,t,n,s,r,a,o)}function tb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!nb(i,e)&&(io(i,e)&&io(e,i)&&ib(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||Xr(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xr(i,e){return i.x===e.x&&i.y===e.y}function Kp(i,e,t,n){let s=gc(kt(i,e,t)),r=gc(kt(i,e,n)),a=gc(kt(t,n,i)),o=gc(kt(t,n,e));return!!(s!==r&&a!==o||s===0&&mc(i,t,e)||r===0&&mc(i,n,e)||a===0&&mc(t,i,n)||o===0&&mc(t,e,n))}function mc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function gc(i){return i>0?1:i<0?-1:0}function nb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Kp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function io(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function ib(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Yp(i,e){let t=cu(i.i,i.x,i.y),n=cu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $d(i,e,t,n){let s=cu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function so(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sb(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var lu=class{static triangulate(e,t,n=2){return G0(e,t,n)}},yi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qd(e),ep(n,e);let a=e.length;t.forEach(Qd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,ep(n,t[c]);let o=lu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Qd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ep(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var jr=class i extends ut{constructor(e=new Ei([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,b=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:rb,y,g=!1,M,S,A,_;if(p){y=p.getSpacedPoints(h),g=!0,f=!1;let H=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(h,H),S=new D,A=new D,_=new D}f||(m=0,d=0,b=0,x=0);let E=o.extractPoints(l),R=E.shape,P=E.holes;if(!yi.isClockWise(R)){R=R.reverse();for(let H=0,K=P.length;H<K;H++){let J=P[H];yi.isClockWise(J)&&(P[H]=J.reverse())}}function k(H){let J=10000000000000001e-36,ce=H[0];for(let re=1;re<=H.length;re++){let xe=re%H.length,Me=H[xe],Re=Me.x-ce.x,De=Me.y-ce.y,N=Re*Re+De*De,st=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(ce.x),Math.abs(ce.y)),Qe=J*st*st;if(N<=Qe){H.splice(xe,1),re--;continue}ce=Me}}k(R),P.forEach(k);let z=P.length,L=R;for(let H=0;H<z;H++){let K=P[H];R=R.concat(K)}function O(H,K,J){return K||Je("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(K,J)}let U=R.length;function V(H,K,J){let ce,re,xe,Me=H.x-K.x,Re=H.y-K.y,De=J.x-H.x,N=J.y-H.y,st=Me*Me+Re*Re,Qe=Me*N-Re*De;if(Math.abs(Qe)>Number.EPSILON){let I=Math.sqrt(st),T=Math.sqrt(De*De+N*N),X=K.x-Re/I,Z=K.y+Me/I,se=J.x-N/T,pe=J.y+De/T,ve=((se-X)*N-(pe-Z)*De)/(Me*N-Re*De);ce=X+Me*ve-H.x,re=Z+Re*ve-H.y;let B=ce*ce+re*re;if(B<=2)return new de(ce,re);xe=Math.sqrt(B/2)}else{let I=!1;Me>Number.EPSILON?De>Number.EPSILON&&(I=!0):Me<-Number.EPSILON?De<-Number.EPSILON&&(I=!0):Math.sign(Re)===Math.sign(N)&&(I=!0),I?(ce=-Re,re=Me,xe=Math.sqrt(st)):(ce=Me,re=Re,xe=Math.sqrt(st/2))}return new de(ce/xe,re/xe)}let F=[];for(let H=0,K=L.length,J=K-1,ce=H+1;H<K;H++,J++,ce++)J===K&&(J=0),ce===K&&(ce=0),F[H]=V(L[H],L[J],L[ce]);let Y=[],W,ne=F.concat();for(let H=0,K=z;H<K;H++){let J=P[H];W=[];for(let ce=0,re=J.length,xe=re-1,Me=ce+1;ce<re;ce++,xe++,Me++)xe===re&&(xe=0),Me===re&&(Me=0),W[ce]=V(J[ce],J[xe],J[Me]);Y.push(W),ne=ne.concat(W)}let he;if(m===0)he=yi.triangulateShape(L,P);else{let H=[],K=[];for(let J=0;J<m;J++){let ce=J/m,re=d*Math.cos(ce*Math.PI/2),xe=b*Math.sin(ce*Math.PI/2)+x;for(let Me=0,Re=L.length;Me<Re;Me++){let De=O(L[Me],F[Me],xe);Ae(De.x,De.y,-re),ce===0&&H.push(De)}for(let Me=0,Re=z;Me<Re;Me++){let De=P[Me];W=Y[Me];let N=[];for(let st=0,Qe=De.length;st<Qe;st++){let I=O(De[st],W[st],xe);Ae(I.x,I.y,-re),ce===0&&N.push(I)}ce===0&&K.push(N)}}he=yi.triangulateShape(H,K)}let _e=he.length,Te=b+x;for(let H=0;H<U;H++){let K=f?O(R[H],ne[H],Te):R[H];g?(A.copy(M.normals[0]).multiplyScalar(K.x),S.copy(M.binormals[0]).multiplyScalar(K.y),_.copy(y[0]).add(A).add(S),Ae(_.x,_.y,_.z)):Ae(K.x,K.y,0)}for(let H=1;H<=h;H++)for(let K=0;K<U;K++){let J=f?O(R[K],ne[K],Te):R[K];g?(A.copy(M.normals[H]).multiplyScalar(J.x),S.copy(M.binormals[H]).multiplyScalar(J.y),_.copy(y[H]).add(A).add(S),Ae(_.x,_.y,_.z)):Ae(J.x,J.y,u/h*H)}for(let H=m-1;H>=0;H--){let K=H/m,J=d*Math.cos(K*Math.PI/2),ce=b*Math.sin(K*Math.PI/2)+x;for(let re=0,xe=L.length;re<xe;re++){let Me=O(L[re],F[re],ce);Ae(Me.x,Me.y,u+J)}for(let re=0,xe=P.length;re<xe;re++){let Me=P[re];W=Y[re];for(let Re=0,De=Me.length;Re<De;Re++){let N=O(Me[Re],W[Re],ce);g?Ae(N.x,N.y+y[h-1].y,y[h-1].x+J):Ae(N.x,N.y,u+J)}}}j(),le();function j(){let H=s.length/3;if(f){let K=0,J=U*K;for(let ce=0;ce<_e;ce++){let re=he[ce];Ge(re[2]+J,re[1]+J,re[0]+J)}K=h+m*2,J=U*K;for(let ce=0;ce<_e;ce++){let re=he[ce];Ge(re[0]+J,re[1]+J,re[2]+J)}}else{for(let K=0;K<_e;K++){let J=he[K];Ge(J[2],J[1],J[0])}for(let K=0;K<_e;K++){let J=he[K];Ge(J[0]+U*h,J[1]+U*h,J[2]+U*h)}}n.addGroup(H,s.length/3-H,0)}function le(){let H=s.length/3,K=0;ae(L,K),K+=L.length;for(let J=0,ce=P.length;J<ce;J++){let re=P[J];ae(re,K),K+=re.length}n.addGroup(H,s.length/3-H,1)}function ae(H,K){let J=H.length;for(;--J>=0;){let ce=J,re=J-1;re<0&&(re=H.length-1);for(let xe=0,Me=h+m*2;xe<Me;xe++){let Re=U*xe,De=U*(xe+1),N=K+ce+Re,st=K+re+Re,Qe=K+re+De,I=K+ce+De;Ue(N,st,Qe,I)}}}function Ae(H,K,J){c.push(H),c.push(K),c.push(J)}function Ge(H,K,J){tt(H),tt(K),tt(J);let ce=s.length/3,re=v.generateTopUV(n,s,ce-3,ce-2,ce-1);Le(re[0]),Le(re[1]),Le(re[2])}function Ue(H,K,J,ce){tt(H),tt(K),tt(ce),tt(K),tt(J),tt(ce);let re=s.length/3,xe=v.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);Le(xe[0]),Le(xe[1]),Le(xe[3]),Le(xe[1]),Le(xe[2]),Le(xe[3])}function tt(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function Le(H){r.push(H.x),r.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ab(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zc[s.type]().fromJSON(s)),new i(n,e.options)}},rb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,c),new de(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],b=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new de(a,1-c),new de(l,1-u),new de(f,1-b),new de(x,1-p)]:[new de(o,1-c),new de(h,1-u),new de(d,1-b),new de(m,1-p)]}};function ab(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ro=class i extends Ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Kr=class i extends ut{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new D,f=new de,d=new D,b=new D,x=new D,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,b.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(b)}for(let v=0;v<=t;v++){let y=n+v*h*s,g=Math.sin(y),M=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*g,u.y=e[S].y,u.z=e[S].x*M,a.push(u.x,u.y,u.z),f.x=v/t,f.y=S/(e.length-1),o.push(f.x,f.y);let A=c[3*S+0]*g,_=c[3*S+1],E=c[3*S+0]*M;l.push(A,_,E)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let g=y+v*e.length,M=g,S=g+e.length,A=g+e.length+1,_=g+1;r.push(M,S,_),r.push(A,_,S)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},tr=class i extends Ya{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},rn=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],b=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-a;for(let y=0;y<l;y++){let g=y*u-r;b.push(g,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let y=v+l*p,g=v+l*(p+1),M=v+1+l*(p+1),S=v+1+l*p;d.push(y,g,S),d.push(g,M,S)}this.setIndex(d),this.setAttribute("position",new Xe(b,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ao=class i extends ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new D,b=new de;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),b.x=(d.x/t+1)/2,b.y=(d.y/t+1)/2,h.push(b.x,b.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,y=v,g=v+n+1,M=v+n+2,S=v+1;o.push(y,g,S),o.push(g,M,S)}}this.setIndex(o),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},oo=class i extends ut{constructor(e=new Ei([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,b=f.holes;yi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=b.length;m<p;m++){let v=b[m];yi.isClockWise(v)===!0&&(b[m]=v.reverse())}let x=yi.triangulateShape(d,b);for(let m=0,p=b.length;m<p;m++){let v=b[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],y=v[0]+u,g=v[1]+u,M=v[2]+u;n.push(y,g,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ob(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function ob(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var En=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new D,f=new D,d=[],b=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,g=a+y*o,M=e*Math.cos(g),S=Math.sqrt(e*e-M*M),A=0;p===0&&a===0?A=.5/t:p===n&&c===Math.PI&&(A=-.5/t);for(let _=0;_<=t;_++){let E=_/t,R=s+E*r;u.x=-S*Math.cos(R),u.y=M,u.z=S*Math.sin(R),b.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+A,1-y),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],g=h[p][v],M=h[p+1][v],S=h[p+1][v+1];(p!==0||a>0)&&d.push(y,g,S),(p!==n-1||c<Math.PI)&&d.push(g,M,S)}this.setIndex(d),this.setAttribute("position",new Xe(b,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $n=class i extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new D,d=new D,b=new D;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),b.subVectors(d,f).normalize(),h.push(b.x,b.y,b.z),u.push(p/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,y=(s+1)*(x-1)+m,g=(s+1)*x+m;c.push(p,v,g),c.push(v,y,g)}this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yr=class i extends ut{constructor(e=new Qa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,c=new D,l=new de,h=new D,u=[],f=[],d=[],b=[];x(),this.setIndex(b),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),p()}function m(y){h=e.getPointAt(y/t,h);let g=a.normals[y],M=a.binormals[y];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,_=Math.sin(A),E=-Math.cos(A);c.x=E*g.x+_*M.x,c.y=E*g.y+_*M.y,c.z=E*g.z+_*M.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let g=1;g<=s;g++){let M=(s+1)*(y-1)+(g-1),S=(s+1)*y+(g-1),A=(s+1)*y+g,_=(s+1)*(y-1)+g;b.push(M,S,_),b.push(S,A,_)}}function v(){for(let y=0;y<=t;y++)for(let g=0;g<=s;g++)l.x=y/t,l.y=g/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new zc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(tp(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(tp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let s in n)e[s]=n[s]}return e}function tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ou(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Jp={clone:cr,merge:vn},lb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lb,this.fragmentShader=hb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=cb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gc=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bt=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends Bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var co=class extends yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hc=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wc=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ub(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function np(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function fb(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qc=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case iu:r=e,o=2*t-n;break;case su:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case iu:a=e,c=2*n-t;break;case su:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,b=(n-t)/(s-t),x=b*b,m=x*b,p=-f*m+2*f*x-f*b,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*b+1,y=(-1-d)*m+(1.5+d)*x+.5*b,g=d*m-d*x;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+v*a[l+M]+y*a[c+M]+g*a[u+M];return r}},Xc=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},jc=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kc=class extends Ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let b=(n-t)/(s-t),x=1-b;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*b;return r}let f=o*2,d=e-1;for(let b=0;b!==o;++b){let x=a[l+b],m=a[c+b],p=d*f+b*2,v=u[p],y=u[p+1],g=e*f+b*2,M=h[g],S=h[g+1],A=(n-t)/(s-t),_,E,R,P,w;for(let k=0;k<8;k++){_=A*A,E=_*A,R=1-A,P=R*R,w=P*R;let L=w*t+3*P*A*v+3*R*_*M+E*s-n;if(Math.abs(L)<1e-10)break;let O=3*P*(v-t)+6*R*A*(M-v)+3*_*(s-M);if(Math.abs(O)<1e-10)break;A=A-L/O,A=Math.max(0,Math.min(1,A))}r[b]=w*x+3*P*A*y+3*R*_*S+E*m}return r}},Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bc(t,this.TimeBufferType),this.values=bc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bc(e.times,Array),values:bc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Hs:t=this.InterpolantFactoryMethodLinear;break;case _c:t=this.InterpolantFactoryMethodSmooth;break;case tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Hs;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Zg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_c,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let b=0;b!==n;++b){let x=t[u+b];if(x!==t[f+b]||x!==t[d+b]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Hs;var Ki=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Gs;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};lo.prototype.ValueTypeName="color";var Yi=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Yi.prototype.ValueTypeName="number";var Yc=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)xt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ci=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Gs;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Zi.prototype.ValueTypeName="vector";var Jr=class{constructor(e="",t=-1,n=[],s=Lp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(pb(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=ub(c);c=np(c,1,h),l=np(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Yi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function db(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yi;case"vector":case"vector2":case"vector3":case"vector4":return Zi;case"color":return lo;case"quaternion":return Ci;case"bool":case"boolean":return Ki;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function pb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=db(i.type);if(i.times===void 0){let t=[],n=[];fb(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ip(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ip(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ip(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Jc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],b=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zp=new Jc,Pi=class{constructor(e){this.manager=e!==void 0?e:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},hu=class extends Error{constructor(e,t){super(e),this.response=t}},Zr=class extends Pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:n,onError:s});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Wi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,b=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:g})=>{if(y)p.close();else{x+=g.byteLength;let M=new ProgressEvent("progress",{lengthComputable:b,loaded:x,total:d});for(let S=0,A=h.length;S<A;S++){let _=h[S];_.onProgress&&_.onProgress(M)}p.enqueue(g),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new hu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(b=>d.decode(b))}}}).then(l=>{Mi.add(`file:${e}`,l);let h=Wi[e];delete Wi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Wi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Wi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=new WeakMap,Zc=class extends Pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Mi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Dr.get(a);u===void 0&&(u=[],Dr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=kr("img");function c(){h(),t&&t(this);let u=Dr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Dr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Mi.remove(`image:${e}`);let f=Dr.get(this)||[];for(let d=0;d<f.length;d++){let b=f[d];b.onError&&b.onError(u)}Dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var nr=class extends Pi{constructor(e){super(e)}load(e,t,n,s){let r=new Qt,a=new Zc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ir=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sr=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$h=new qe,sp=new D,rp=new D,ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(sp),rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rp),t.updateMatrixWorld(),$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Or||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xc=new D,vc=new xt,vi=new D,uo=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xc,vc,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,vc,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xc,vc,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,vc,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new D,ap=new de,op=new de,Zt=class extends uo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,ap,op),t.subVectors(op,ap)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Da*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uu=class extends ho{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ws*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fo=class extends ir{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fu=class extends ho{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},po=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ii=class extends uo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},du=class extends ho{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qn=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new du}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Qh=new WeakMap,mo=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Mi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Qh.has(a)===!0?(s&&s(Qh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){Mi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e)}).catch(function(l){s&&s(l),Qh.set(c,l),Mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=-90,Nr=1,$c=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Fr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Fr,Nr,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Fr,Nr,e,t);a.layers=this.layers,this.add(a);let o=new Zt(Fr,Nr,e,t);o.layers=this.layers,this.add(o);let c=new Zt(Fr,Nr,e,t);c.layers=this.layers,this.add(c);let l=new Zt(Fr,Nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},Qc=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ku="\\[\\]\\.:\\/",mb=new RegExp("["+ku+"]","g"),Bu="[^"+ku+"]",gb="[^"+ku.replace("\\.","")+"]",bb=/((?:WC+[\/:])*)/.source.replace("WC",Bu),xb=/(WCOD+)?/.source.replace("WCOD",gb),vb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),_b=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),yb=new RegExp("^"+bb+xb+vb+_b+"$"),Mb=["material","materials","bones","map"],pu=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mb,"")}static parseTrackName(e){let t=yb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=pu;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AM=new Float32Array(1);var qu=class qu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};qu.prototype.isMatrix2=!0;var mu=qu;function zu(i,e,t,n){let s=Sb(n);switch(t){case Pu:return i*e;case ol:return i*e/s.components*s.byteLength;case cl:return i*e/s.components*s.byteLength;case ys:return i*e*2/s.components*s.byteLength;case ll:return i*e*2/s.components*s.byteLength;case Iu:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case hl:return i*e*4/s.components*s.byteLength;case xo:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _o:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:case pl:return Math.max(i,16)*Math.max(e,8)/4;case ul:case dl:return Math.max(i,8)*Math.max(e,8)/2;case ml:case gl:case xl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bl:case Mo:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Ul:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case So:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sb(i){switch(i){case Pn:case Au:return{byteLength:1,components:1};case ta:case Eu:case ei:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case fi:case sl:case Vn:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function _m(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Eb(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,b)=>d.start-b.start);let f=0;for(let d=1;d<u.length;d++){let b=u[f],x=u[d];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,b=u.length;d<b;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Rb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ib=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Db=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ub=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ob=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Vb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$b=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,_x=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ax=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ex=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Px=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Uv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ov=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Yv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$v=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Qv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,i_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,s_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:Rb,alphahash_pars_fragment:Cb,alphamap_fragment:Pb,alphamap_pars_fragment:Ib,alphatest_fragment:Lb,alphatest_pars_fragment:Db,aomap_fragment:Fb,aomap_pars_fragment:Nb,batching_pars_vertex:Ub,batching_vertex:Ob,begin_vertex:kb,beginnormal_vertex:Bb,bsdfs:zb,iridescence_fragment:Vb,bumpmap_pars_fragment:Gb,clipping_planes_fragment:Hb,clipping_planes_pars_fragment:Wb,clipping_planes_pars_vertex:qb,clipping_planes_vertex:Xb,color_fragment:jb,color_pars_fragment:Kb,color_pars_vertex:Yb,color_vertex:Jb,common:Zb,cube_uv_reflection_fragment:$b,defaultnormal_vertex:Qb,displacementmap_pars_vertex:ex,displacementmap_vertex:tx,emissivemap_fragment:nx,emissivemap_pars_fragment:ix,colorspace_fragment:sx,colorspace_pars_fragment:rx,envmap_fragment:ax,envmap_common_pars_fragment:ox,envmap_pars_fragment:cx,envmap_pars_vertex:lx,envmap_physical_pars_fragment:_x,envmap_vertex:hx,fog_vertex:ux,fog_pars_vertex:fx,fog_fragment:dx,fog_pars_fragment:px,gradientmap_pars_fragment:mx,lightmap_pars_fragment:gx,lights_lambert_fragment:bx,lights_lambert_pars_fragment:xx,lights_pars_begin:vx,lights_toon_fragment:yx,lights_toon_pars_fragment:Mx,lights_phong_fragment:Sx,lights_phong_pars_fragment:wx,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Ex,lights_fragment_maps:Rx,lights_fragment_end:Cx,lightprobes_pars_fragment:Px,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:Fx,map_fragment:Nx,map_pars_fragment:Ux,map_particle_fragment:Ox,map_particle_pars_fragment:kx,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:zx,morphinstance_vertex:Vx,morphcolor_vertex:Gx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Wx,morphtarget_vertex:qx,normal_fragment_begin:Xx,normal_fragment_maps:jx,normal_pars_fragment:Kx,normal_pars_vertex:Yx,normal_vertex:Jx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:$x,clearcoat_normal_fragment_maps:Qx,clearcoat_pars_fragment:ev,iridescence_pars_fragment:tv,opaque_fragment:nv,packing:iv,premultiplied_alpha_fragment:sv,project_vertex:rv,dithering_fragment:av,dithering_pars_fragment:ov,roughnessmap_fragment:cv,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:hv,shadowmap_pars_vertex:uv,shadowmap_vertex:fv,shadowmask_pars_fragment:dv,skinbase_vertex:pv,skinning_pars_vertex:mv,skinning_vertex:gv,skinnormal_vertex:bv,specularmap_fragment:xv,specularmap_pars_fragment:vv,tonemapping_fragment:_v,tonemapping_pars_fragment:yv,transmission_fragment:Mv,transmission_pars_fragment:Sv,uv_pars_fragment:wv,uv_pars_vertex:Tv,uv_vertex:Av,worldpos_vertex:Ev,background_vert:Rv,background_frag:Cv,backgroundCube_vert:Pv,backgroundCube_frag:Iv,cube_vert:Lv,cube_frag:Dv,depth_vert:Fv,depth_frag:Nv,distance_vert:Uv,distance_frag:Ov,equirect_vert:kv,equirect_frag:Bv,linedashed_vert:zv,linedashed_frag:Vv,meshbasic_vert:Gv,meshbasic_frag:Hv,meshlambert_vert:Wv,meshlambert_frag:qv,meshmatcap_vert:Xv,meshmatcap_frag:jv,meshnormal_vert:Kv,meshnormal_frag:Yv,meshphong_vert:Jv,meshphong_frag:Zv,meshphysical_vert:$v,meshphysical_frag:Qv,meshtoon_vert:e_,meshtoon_frag:t_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:a_,sprite_frag:o_},Ee={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Fi={basic:{uniforms:vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:vn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:vn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:vn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:vn([Ee.points,Ee.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:vn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:vn([Ee.common,Ee.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:vn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:vn([Ee.sprite,Ee.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:vn([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:vn([Ee.lights,Ee.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Fi.physical={uniforms:vn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Wl={r:0,b:0,g:0},c_=new qe,ym=new et;ym.set(-1,0,0,0,1,0,0,0,1);function l_(i,e,t,n,s,r){let a=new we(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let g=v.backgroundBlurriness>0;y=e.get(y,g)}return y}function b(v){let y=!1,g=d(v);g===null?m(a,o):g&&g.isColor&&(m(g,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let g=d(y);g&&(g.isCubeTexture||g.mapping===bo)?(l===void 0&&(l=new $e(new Ai(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:cr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ym),l.material.toneMapped=ot.getTransfer(g.colorSpace)!==bt,(h!==g||u!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new $e(new rn(2,2),new hn({name:"BackgroundMaterial",uniforms:cr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ot.getTransfer(g.colorSpace)!==bt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,y){v.getRGB(Wl,Ou(i)),t.buffers.color.setClear(Wl.r,Wl.g,Wl.b,y,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:b,addToRenderList:x,dispose:p}}function h_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,w,k,z,L){let O=!1,U=u(P,z,k,w);r!==U&&(r=U,l(r.object)),O=d(P,z,k,L),O&&b(P,z,k,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,g(P,w,k,z),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,w,k,z){let L=z.wireframe===!0,O=n[w.id];O===void 0&&(O={},n[w.id]=O);let U=P.isInstancedMesh===!0?P.id:0,V=O[U];V===void 0&&(V={},O[U]=V);let F=V[k.id];F===void 0&&(F={},V[k.id]=F);let Y=F[L];return Y===void 0&&(Y=f(c()),F[L]=Y),Y}function f(P){let w=[],k=[],z=[];for(let L=0;L<t;L++)w[L]=0,k[L]=0,z[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:k,attributeDivisors:z,object:P,attributes:{},index:null}}function d(P,w,k,z){let L=r.attributes,O=w.attributes,U=0,V=k.getAttributes();for(let F in V)if(V[F].location>=0){let W=L[F],ne=O[F];if(ne===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),W===void 0||W.attribute!==ne||ne&&W.data!==ne.data)return!0;U++}return r.attributesNum!==U||r.index!==z}function b(P,w,k,z){let L={},O=w.attributes,U=0,V=k.getAttributes();for(let F in V)if(V[F].location>=0){let W=O[F];W===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let ne={};ne.attribute=W,W&&W.data&&(ne.data=W.data),L[F]=ne,U++}r.attributes=L,r.attributesNum=U,r.index=z}function x(){let P=r.newAttributes;for(let w=0,k=P.length;w<k;w++)P[w]=0}function m(P){p(P,0)}function p(P,w){let k=r.newAttributes,z=r.enabledAttributes,L=r.attributeDivisors;k[P]=1,z[P]===0&&(i.enableVertexAttribArray(P),z[P]=1),L[P]!==w&&(i.vertexAttribDivisor(P,w),L[P]=w)}function v(){let P=r.newAttributes,w=r.enabledAttributes;for(let k=0,z=w.length;k<z;k++)w[k]!==P[k]&&(i.disableVertexAttribArray(k),w[k]=0)}function y(P,w,k,z,L,O,U){U===!0?i.vertexAttribIPointer(P,w,k,L,O):i.vertexAttribPointer(P,w,k,z,L,O)}function g(P,w,k,z){x();let L=z.attributes,O=k.getAttributes(),U=w.defaultAttributeValues;for(let V in O){let F=O[V];if(F.location>=0){let Y=L[V];if(Y===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let W=Y.normalized,ne=Y.itemSize,he=e.get(Y);if(he===void 0)continue;let _e=he.buffer,Te=he.type,j=he.bytesPerElement,le=Te===i.INT||Te===i.UNSIGNED_INT||Y.gpuType===sl;if(Y.isInterleavedBufferAttribute){let ae=Y.data,Ae=ae.stride,Ge=Y.offset;if(ae.isInstancedInterleavedBuffer){for(let Ue=0;Ue<F.locationSize;Ue++)p(F.location+Ue,ae.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ue=0;Ue<F.locationSize;Ue++)m(F.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Ue=0;Ue<F.locationSize;Ue++)y(F.location+Ue,ne/F.locationSize,Te,W,Ae*j,(Ge+ne/F.locationSize*Ue)*j,le)}else{if(Y.isInstancedBufferAttribute){for(let ae=0;ae<F.locationSize;ae++)p(F.location+ae,Y.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ae=0;ae<F.locationSize;ae++)m(F.location+ae);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let ae=0;ae<F.locationSize;ae++)y(F.location+ae,ne/F.locationSize,Te,W,ne*j,ne/F.locationSize*ae*j,le)}}else if(U!==void 0){let W=U[V];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(F.location,W);break;case 3:i.vertexAttrib3fv(F.location,W);break;case 4:i.vertexAttrib4fv(F.location,W);break;default:i.vertexAttrib1fv(F.location,W)}}}}v()}function M(){E();for(let P in n){let w=n[P];for(let k in w){let z=w[k];for(let L in z){let O=z[L];for(let U in O)h(O[U].object),delete O[U];delete z[L]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let w=n[P.id];for(let k in w){let z=w[k];for(let L in z){let O=z[L];for(let U in O)h(O[U].object),delete O[U];delete z[L]}}delete n[P.id]}function A(P){for(let w in n){let k=n[w];for(let z in k){let L=k[z];if(L[P.id]===void 0)continue;let O=L[P.id];for(let U in O)h(O[U].object),delete O[U];delete L[P.id]}}}function _(P){for(let w in n){let k=n[w],z=P.isInstancedMesh===!0?P.id:0,L=k[z];if(L!==void 0){for(let O in L){let U=L[O];for(let V in U)h(U[V].object),delete U[V];delete L[O]}delete k[z],Object.keys(k).length===0&&delete n[w]}}}function E(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function u_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function f_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let _=A===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Vn&&!_)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Be("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:b,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:g,maxSamples:M,samples:S}}function d_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new _i,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let b=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||b===null||b.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,g=p.clippingState||null;c.value=g,g=h(b,f,y,d);for(let M=0;M!==y;++M)g[M]=t[M];p.clippingState=g,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,b){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,b!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,g=d;y!==x;++y,g+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,g),m[g+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Ms=4,$p=[.125,.215,.35,.446,.526,.582],lr=20,p_=256,Ao=new Ii,Qp=new we,Xu=null,ju=0,Ku=0,Yu=!1,m_=new D,Xl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=m_}=r;Xu=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Xu,ju,Ku),this._renderer.xr.enabled=Yu,e.scissorTest=!1,sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xu=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:ei,format:Gn,colorSpace:un,depthBuffer:!1},s=em(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=em(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=g_(r)),this._blurMaterial=x_(r,e,t),this._ggxMaterial=b_(r,e,t)}return s}_compileMaterial(e){let t=new $e(new ut,e);this._renderer.compile(t,Ao)}_sceneToCubeUV(e,t,n,s,r){let c=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Qp),u.toneMapping=zn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new Ai,new Lt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,p=!0):(m.color.copy(Qp),p=!0);for(let y=0;y<6;y++){let g=y%3;g===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):g===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;sa(s,g*M,y>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(x,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===vs||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;sa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ao)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=0+l*1.25,d=u*f,{_lodMax:b}=this,x=this._sizeLods[n],m=3*x*(n>b-Ms?n-b+Ms:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=b-t,sa(r,m,p,3*x,2*x),s.setRenderTarget(r),s.render(o,Ao),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=b-n,sa(e,m,p,3*x,2*x),s.setRenderTarget(e),s.render(o,Ao)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Je("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=l;let f=l.uniforms,d=this._sizeLods[n]-1,b=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*lr-1),x=r/b,m=isFinite(r)?1+Math.floor(h*x):lr;m>lr&&Be(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);let p=[],v=0;for(let A=0;A<lr;++A){let _=A/x,E=Math.exp(-_*_/2);p.push(E),A===0?v+=E:A<m&&(v+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=b,f.mipInt.value=y-n;let g=this._sizeLods[s],M=3*g*(s>y-Ms?s-y+Ms:0),S=4*(this._cubeSize-g);sa(t,M,S,3*g,2*g),c.setRenderTarget(t),c.render(u,Ao)}};function g_(i){let e=[],t=[],n=[],s=i,r=i-Ms+1+$p.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ms?c=$p[a-i+Ms-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,b=6,x=3,m=2,p=1,v=new Float32Array(x*b*d),y=new Float32Array(m*b*d),g=new Float32Array(p*b*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,_=S>2?0:-1,E=[A,_,0,A+2/3,_,0,A+2/3,_+1,0,A,_,0,A+2/3,_+1,0,A,_+1,0];v.set(E,x*b*S),y.set(f,m*b*S);let R=[S,S,S,S,S,S];g.set(R,p*b*S)}let M=new ut;M.setAttribute("position",new wt(v,x)),M.setAttribute("uv",new wt(y,m)),M.setAttribute("faceIndex",new wt(g,p)),n.push(new $e(M,null)),s>Ms&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function em(i,e,t){let n=new xn(i,e,t);return n.texture.mapping=bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function b_(i,e,t){return new hn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:p_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function x_(i,e,t){let n=new Float32Array(lr),s=new D(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function tm(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function nm(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Yl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var jl=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ai(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Li});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=Ct),new $c(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function v_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Qr||d===nl)if(e.has(f)){let b=e.get(f).texture;return o(b,f.mapping)}else{let b=f.image;if(b&&b.height>0){let x=new jl(b.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,b=d===Qr||d===nl,x=d===vs||d===ar;if(b||x){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Xl(i)),m=b?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return b&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new Xl(i)),m=b?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Qr?f.mapping=vs:d===nl&&(f.mapping=ar),f}function c(f){let d=0,b=6;for(let x=0;x<b;x++)f[x]!==void 0&&d++;return d===b}function l(f){let d=f.target;d.removeEventListener("dispose",l);let b=e.get(d);b!==void 0&&(e.delete(d),b.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let b=t.get(d);b!==void 0&&(t.delete(d),b.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function __(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bs("WebGLRenderer: "+n+" extension not supported."),s}}}function y_(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let b in f.attributes)e.remove(f.attributes[b]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,b=u.attributes.position,x=0;if(b===void 0)return;if(d!==null){let v=d.array;x=d.version;for(let y=0,g=v.length;y<g;y+=3){let M=v[y+0],S=v[y+1],A=v[y+2];f.push(M,S,S,A,A,M)}}else{let v=b.array;x=b.version;for(let y=0,g=v.length/3-1;y<g;y+=3){let M=y+0,S=y+1,A=y+2;f.push(M,S,S,A,A,M)}}let m=new(b.count>=65535?Ga:Va)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function M_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function S_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function w_(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let E=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;d===!0&&(y=1),b===!0&&(y=2),x===!0&&(y=3);let g=o.attributes.position.count*y,M=1;g>e.maxTextureSize&&(M=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let S=new Float32Array(g*M*4*u),A=new Ba(S,g,M,u);A.type=Vn,A.needsUpdate=!0;let _=y*4;for(let R=0;R<u;R++){let P=m[R],w=p[R],k=v[R],z=g*M*4*R;for(let L=0;L<P.count;L++){let O=L*_;d===!0&&(s.fromBufferAttribute(P,L),S[z+O+0]=s.x,S[z+O+1]=s.y,S[z+O+2]=s.z,S[z+O+3]=0),b===!0&&(s.fromBufferAttribute(w,L),S[z+O+4]=s.x,S[z+O+5]=s.y,S[z+O+6]=s.z,S[z+O+7]=0),x===!0&&(s.fromBufferAttribute(k,L),S[z+O+8]=s.x,S[z+O+9]=s.y,S[z+O+10]=s.z,S[z+O+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new de(g,M)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let b=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function T_(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var A_={[vu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[Mu]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};function E_(i,e,t,n,s,r){let a=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new ji(e,t):void 0}),o=new xn(e,t,{type:ei,depthBuffer:!1,stencilBuffer:!1}),c=new ut;c.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let l=new Gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new $e(c,l),u=new Ii(-1,1,1,-1,0,1),f=null,d=null,b=!1,x,m=null,p=[],v=!1;this.setSize=function(y,g){a.setSize(y,g),o.setSize(y,g);for(let M=0;M<p.length;M++){let S=p[M];S.setSize&&S.setSize(y,g)}},this.setEffects=function(y){p=y,v=p.length>0&&p[0].isRenderPass===!0;let g=a.width,M=a.height;for(let S=0;S<p.length;S++){let A=p[S];A.setSize&&A.setSize(g,M)}},this.begin=function(y,g){if(b||y.toneMapping===zn&&p.length===0)return!1;if(m=g,g!==null){let M=g.width,S=g.height;(a.width!==M||a.height!==S)&&this.setSize(M,S)}return v===!1&&y.setRenderTarget(a),x=y.toneMapping,y.toneMapping=zn,!0},this.hasRenderPass=function(){return v},this.end=function(y,g){y.toneMapping=x,b=!0;let M=a,S=o;for(let A=0;A<p.length;A++){let _=p[A];if(_.enabled!==!1&&(_.render(y,S,M,g),_.needsSwap!==!1)){let E=M;M=S,S=E}}if(f!==y.outputColorSpace||d!==y.toneMapping){f=y.outputColorSpace,d=y.toneMapping,l.defines={},ot.getTransfer(f)===bt&&(l.defines.SRGB_TRANSFER="");let A=A_[d];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(m),y.render(h,u),m=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),c.dispose(),l.dispose()}}var Mm=new Qt,$u=new ji(1,1),Sm=new Ba,wm=new Dc,Tm=new Xa,im=[],sm=[],rm=new Float32Array(16),am=new Float32Array(9),om=new Float32Array(4);function aa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=im[s];if(r===void 0&&(r=new Float32Array(s),im[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jl(i,e){let t=sm[e];t===void 0&&(t=new Int32Array(e),sm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function L_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;om.set(n),i.uniformMatrix2fv(this.addr,!1,om),cn(t,n)}}function D_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;am.set(n),i.uniformMatrix3fv(this.addr,!1,am),cn(t,n)}}function F_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;rm.set(n),i.uniformMatrix4fv(this.addr,!1,rm),cn(t,n)}}function N_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function B_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function H_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($u.compareFunction=t.isReversedDepthBuffer()?Gl:Vl,r=$u):r=Mm,t.setTexture2D(e||r,s)}function W_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wm,s)}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Tm,s)}function X_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sm,s)}function j_(i){switch(i){case 5126:return R_;case 35664:return C_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return D_;case 35676:return F_;case 5124:case 35670:return N_;case 35667:case 35671:return U_;case 35668:case 35672:return O_;case 35669:case 35673:return k_;case 5125:return B_;case 36294:return z_;case 36295:return V_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return X_}}function K_(i,e){i.uniform1fv(this.addr,e)}function Y_(i,e){let t=aa(e,this.size,2);i.uniform2fv(this.addr,t)}function J_(i,e){let t=aa(e,this.size,3);i.uniform3fv(this.addr,t)}function Z_(i,e){let t=aa(e,this.size,4);i.uniform4fv(this.addr,t)}function $_(i,e){let t=aa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q_(i,e){let t=aa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ey(i,e){let t=aa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ty(i,e){i.uniform1iv(this.addr,e)}function ny(i,e){i.uniform2iv(this.addr,e)}function iy(i,e){i.uniform3iv(this.addr,e)}function sy(i,e){i.uniform4iv(this.addr,e)}function ry(i,e){i.uniform1uiv(this.addr,e)}function ay(i,e){i.uniform2uiv(this.addr,e)}function oy(i,e){i.uniform3uiv(this.addr,e)}function cy(i,e){i.uniform4uiv(this.addr,e)}function ly(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$u:a=Mm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function hy(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wm,r[a])}function uy(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Tm,r[a])}function fy(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sm,r[a])}function dy(i){switch(i){case 5126:return K_;case 35664:return Y_;case 35665:return J_;case 35666:return Z_;case 35674:return $_;case 35675:return Q_;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}var Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j_(t.type)}},ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}},tf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ju=/(\w+)(\])?(\[|\.)?/g;function cm(i,e){i.seq.push(e),i.map[e.id]=e}function py(i,e,t){let n=i.name,s=n.length;for(Ju.lastIndex=0;;){let r=Ju.exec(n),a=Ju.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){cm(t,l===void 0?new Qu(o,i,e):new ef(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new tf(o),cm(t,u)),t=u}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);py(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function lm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var my=37297,gy=0;function by(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var hm=new et;function xy(i){ot._getMatrix(hm,ot.workingColorSpace,i);let e=`mat3( ${hm.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Oa:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function um(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+by(i.getShaderSource(e),o)}else return r}function vy(i,e){let t=xy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var _y={[vu]:"Linear",[_u]:"Reinhard",[yu]:"Cineon",[Mu]:"ACESFilmic",[Su]:"AgX",[wu]:"Neutral",[go]:"Custom"};function yy(i,e){let t=_y[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ql=new D;function My(){ot.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function wy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ty(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ro(i){return i!==""}function fm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(i){return i.replace(Ay,Ry)}var Ey=new Map;function Ry(i,e){let t=it[e];if(t===void 0){let n=Ey.get(e);if(n!==void 0)t=it[n],Be('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return nf(t)}var Cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pm(i){return i.replace(Cy,Py)}function Py(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Iy={[rr]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function Ly(i){return Iy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dy={[vs]:"ENVMAP_TYPE_CUBE",[ar]:"ENVMAP_TYPE_CUBE",[bo]:"ENVMAP_TYPE_CUBE_UV"};function Fy(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Dy[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ny={[ar]:"ENVMAP_MODE_REFRACTION"};function Uy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ny[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Oy={[tl]:"ENVMAP_BLENDING_MULTIPLY",[Cp]:"ENVMAP_BLENDING_MIX",[Pp]:"ENVMAP_BLENDING_ADD"};function ky(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Oy[i.combine]||"ENVMAP_BLENDING_NONE"}function By(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ly(t),l=Fy(t),h=Uy(t),u=ky(t),f=By(t),d=Sy(t),b=wy(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Ro).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Ro).join(`
`),p.length>0&&(p+=`
`)):(m=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),p=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?it.tonemapping_pars_fragment:"",t.toneMapping!==zn?yy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,vy("linearToOutputTexel",t.outputColorSpace),My(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ro).join(`
`)),a=nf(a),a=fm(a,t),a=dm(a,t),o=nf(o),o=fm(o,t),o=dm(o,t),a=pm(a),o=pm(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+a,g=v+p+o,M=lm(s,s.VERTEX_SHADER,y),S=lm(s,s.FRAGMENT_SHADER,g);s.attachShader(x,M),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let w=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(S)||"",L=w.trim(),O=k.trim(),U=z.trim(),V=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,S);else{let Y=um(s,M,"vertex"),W=um(s,S,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+Y+`
`+W)}else L!==""?Be("WebGLProgram: Program Info Log:",L):(O===""||U==="")&&(F=!1);F&&(P.diagnostics={runnable:V,programLog:L,vertexShader:{log:O,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(M),s.deleteShader(S),_=new ra(s,x),E=Ty(s,x)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,my)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var Vy=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rf(e),t.set(e,n)),n}},rf=class{constructor(e){this.id=Vy++,this.code=e,this.usedTimes=0}};function Gy(i){return i===ys||i===Mo||i===So}function Hy(i,e,t,n,s,r){let a=new za,o=new sf,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,E,R,P,w,k){let z=P.fog,L=w.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||O,U),F=V&&V.mapping===bo?V.image.height:null,Y=d[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&Be("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ne=W!==void 0?W.length:0,he=0;L.morphAttributes.position!==void 0&&(he=1),L.morphAttributes.normal!==void 0&&(he=2),L.morphAttributes.color!==void 0&&(he=3);let _e,Te,j,le;if(Y){let Oe=Fi[Y];_e=Oe.vertexShader,Te=Oe.fragmentShader}else{_e=_.vertexShader,Te=_.fragmentShader;let Oe=o.getVertexShaderStage(_),zt=o.getFragmentShaderStage(_);o.update(_,Oe,zt),j=Oe.id,le=zt.id}let ae=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Ge=w.isInstancedMesh===!0,Ue=w.isBatchedMesh===!0,tt=!!_.map,Le=!!_.matcap,H=!!V,K=!!_.aoMap,J=!!_.lightMap,ce=!!_.bumpMap&&_.wireframe===!1,re=!!_.normalMap,xe=!!_.displacementMap,Me=!!_.emissiveMap,Re=!!_.metalnessMap,De=!!_.roughnessMap,N=_.anisotropy>0,st=_.clearcoat>0,Qe=_.dispersion>0,I=_.iridescence>0,T=_.sheen>0,X=_.transmission>0,Z=N&&!!_.anisotropyMap,se=st&&!!_.clearcoatMap,pe=st&&!!_.clearcoatNormalMap,ve=st&&!!_.clearcoatRoughnessMap,B=I&&!!_.iridescenceMap,te=I&&!!_.iridescenceThicknessMap,fe=T&&!!_.sheenColorMap,ge=T&&!!_.sheenRoughnessMap,me=!!_.specularMap,be=!!_.specularColorMap,ze=!!_.specularIntensityMap,Ke=X&&!!_.transmissionMap,Ye=X&&!!_.thicknessMap,G=!!_.gradientMap,ye=!!_.alphaMap,oe=_.alphaTest>0,Se=!!_.alphaHash,Ie=!!_.extensions,ue=zn;_.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ve={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:_e,fragmentShader:Te,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Ue,batchingColor:Ue&&w._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&w.instanceColor!==null,instancingMorph:Ge&&w.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:tt,matcap:Le,envMap:H,envMapMode:H&&V.mapping,envMapCubeUVHeight:F,aoMap:K,lightMap:J,bumpMap:ce,normalMap:re,displacementMap:xe,emissiveMap:Me,normalMapObjectSpace:re&&_.normalMapType===Fp,normalMapTangentSpace:re&&_.normalMapType===To,packedNormalMap:re&&_.normalMapType===To&&Gy(_.normalMap.format),metalnessMap:Re,roughnessMap:De,anisotropy:N,anisotropyMap:Z,clearcoat:st,clearcoatMap:se,clearcoatNormalMap:pe,clearcoatRoughnessMap:ve,dispersion:Qe,iridescence:I,iridescenceMap:B,iridescenceThicknessMap:te,sheen:T,sheenColorMap:fe,sheenRoughnessMap:ge,specularMap:me,specularColorMap:be,specularIntensityMap:ze,transmission:X,transmissionMap:Ke,thicknessMap:Ye,gradientMap:G,opaque:_.transparent===!1&&_.blending===zs&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:oe,alphaHash:Se,combine:_.combine,mapUv:tt&&b(_.map.channel),aoMapUv:K&&b(_.aoMap.channel),lightMapUv:J&&b(_.lightMap.channel),bumpMapUv:ce&&b(_.bumpMap.channel),normalMapUv:re&&b(_.normalMap.channel),displacementMapUv:xe&&b(_.displacementMap.channel),emissiveMapUv:Me&&b(_.emissiveMap.channel),metalnessMapUv:Re&&b(_.metalnessMap.channel),roughnessMapUv:De&&b(_.roughnessMap.channel),anisotropyMapUv:Z&&b(_.anisotropyMap.channel),clearcoatMapUv:se&&b(_.clearcoatMap.channel),clearcoatNormalMapUv:pe&&b(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&b(_.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&b(_.iridescenceMap.channel),iridescenceThicknessMapUv:te&&b(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&b(_.sheenColorMap.channel),sheenRoughnessMapUv:ge&&b(_.sheenRoughnessMap.channel),specularMapUv:me&&b(_.specularMap.channel),specularColorMapUv:be&&b(_.specularColorMap.channel),specularIntensityMapUv:ze&&b(_.specularIntensityMap.channel),transmissionMapUv:Ke&&b(_.transmissionMap.channel),thicknessMapUv:Ye&&b(_.thicknessMap.channel),alphaMapUv:ye&&b(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(re||N),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!L.attributes.uv&&(tt||ye),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:he,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:tt&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===bt,decodeVideoTextureEmissive:Me&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dt,flipSided:_.side===an,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ie&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&_.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function m(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)E.push(R),E.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(p(E,_),v(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function p(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function v(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let E=d[_.type],R;if(E){let P=Fi[E];R=Jp.clone(P.uniforms)}else R=_.uniforms;return R}function g(_,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new zy(i,E,_,s),l.push(R),h.set(E,R)),R}function M(_){if(--_.usedTimes===0){let E=l.indexOf(_);l[E]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:g,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:A}}function Wy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,b,x,m,p){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:b,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=b,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=p),e++,v}function c(f,d,b,x,m,p){let v=o(f,d,b,x,m,p);b.transmission>0?n.push(v):b.transparent===!0?s.push(v):t.push(v)}function l(f,d,b,x,m,p){let v=o(f,d,b,x,m,p);b.transmission>0?n.unshift(v):b.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d,b){t.length>1&&t.sort(f||qy),n.length>1&&n.sort(d||gm),s.length>1&&s.sort(d||gm),b&&(t.reverse(),n.reverse(),s.reverse())}function u(){for(let f=e,d=i.length;f<d;f++){let b=i[f];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Xy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new bm,i.set(n,[a])):s>=r.length?(a=new bm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new we};break;case"SpotLight":t={position:new D,direction:new D,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Ky(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Yy=0;function Jy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zy(i){let e=new jy,t=Ky(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new qe,a=new qe;function o(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,b=0,x=0,m=0,p=0,v=0,y=0,g=0,M=0,S=0,A=0;l.sort(Jy);for(let E=0,R=l.length;E<R;E++){let P=l[E],w=P.color,k=P.intensity,z=P.distance,L=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ys?L=P.shadow.map.texture:L=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=w.r*k,u+=w.g*k,f+=w.b*k;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],k);A++}else if(P.isDirectionalLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let U=P.shadow,V=t.get(P);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=O,d++}else if(P.isSpotLight){let O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(w).multiplyScalar(k),O.distance=z,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[x]=O;let U=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,U.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[x]=U.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=L,g++}x++}else if(P.isRectAreaLight){let O=e.get(P);O.color.copy(w).multiplyScalar(k),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=O,m++}else if(P.isPointLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let U=P.shadow,V=t.get(P);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,V.shadowCameraNear=U.camera.near,V.shadowCameraFar=U.camera.far,n.pointShadow[b]=V,n.pointShadowMap[b]=L,n.pointShadowMatrix[b]=P.shadow.matrix,y++}n.point[b]=O,b++}else if(P.isHemisphereLight){let O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(k),O.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let _=n.hash;(_.directionalLength!==d||_.pointLength!==b||_.spotLength!==x||_.rectAreaLength!==m||_.hemiLength!==p||_.numDirectionalShadows!==v||_.numPointShadows!==y||_.numSpotShadows!==g||_.numSpotMaps!==M||_.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=b,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=g+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,_.directionalLength=d,_.pointLength=b,_.spotLength=x,_.rectAreaLength=m,_.hemiLength=p,_.numDirectionalShadows=v,_.numPointShadows=y,_.numSpotShadows=g,_.numSpotMaps=M,_.numLightProbes=A,n.version=Yy++)}function c(l,h){let u=0,f=0,d=0,b=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let g=n.directional[u];g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),u++}else if(y.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let g=n.rectArea[b];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let g=n.point[f];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let g=n.hemi[x];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function xm(i){let e=new Zy(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){t.push(f)}function o(f){n.push(f)}function c(f){s.push(f)}function l(){e.setup(t)}function h(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function $y(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new xm(i),e.set(s,[o])):r>=a.length?(o=new xm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],n1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],vm=new qe,Eo=new D,Zu=new D;function i1(i,e,t){let n=new Gr,s=new de,r=new de,a=new pt,o=new Hc,c=new Wc,l={},h=t.maxTextureSize,u={[li]:an,[an]:li,[Dt]:Dt},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Qy,fragmentShader:e1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let b=new ut;b.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(b,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let p=this.type;this.render=function(S,A,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===hp&&(Be("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=rr);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),w=i.state;w.setBlending(Li),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let k=p!==this.type;k&&A.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(L=>L.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,L=S.length;z<L;z++){let O=S[z],U=O.shadow;if(U===void 0){Be("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let V=U.getFrameExtents();s.multiply(V),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,U.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=F,U.map===null||k===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===$r){if(O.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new xn(s.x,s.y,{format:ys,type:ei,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new ji(s.x,s.y,Vn),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=Si,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=$t,U.map.depthTexture.magFilter=$t}else O.isPointLight?(U.map=new jl(s.x),U.map.depthTexture=new Uc(s.x,fi)):(U.map=new xn(s.x,s.y),U.map.depthTexture=new ji(s.x,s.y,fi)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=Si,this.type===rr?(U.map.depthTexture.compareFunction=F?Gl:Vl,U.map.depthTexture.minFilter=Ct,U.map.depthTexture.magFilter=Ct):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=$t,U.map.depthTexture.magFilter=$t);U.camera.updateProjectionMatrix()}let Y=U.map.isWebGLCubeRenderTarget?6:1;for(let W=0;W<Y;W++){if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,W),i.clear();else{W===0&&(i.setRenderTarget(U.map),i.clear());let ne=U.getViewport(W);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),w.viewport(a)}if(O.isPointLight){let ne=U.camera,he=U.matrix,_e=O.distance||ne.far;_e!==ne.far&&(ne.far=_e,ne.updateProjectionMatrix()),Eo.setFromMatrixPosition(O.matrixWorld),ne.position.copy(Eo),Zu.copy(ne.position),Zu.add(t1[W]),ne.up.copy(n1[W]),ne.lookAt(Zu),ne.updateMatrixWorld(),he.makeTranslation(-Eo.x,-Eo.y,-Eo.z),vm.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),U._frustum.setFromProjectionMatrix(vm,ne.coordinateSystem,ne.reversedDepth)}else U.updateMatrices(O);n=U.getFrustum(),g(A,_,U.camera,O,this.type)}U.isPointLightShadow!==!0&&this.type===$r&&v(U,_),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,R,P)};function v(S,A){let _=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new xn(s.x,s.y,{format:ys,type:ei})),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,_,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,_,d,x,null)}function y(S,A,_,E){let R=null,P=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=_.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let w=R.uuid,k=A.uuid,z=l[w];z===void 0&&(z={},l[w]=z);let L=z[k];L===void 0&&(L=R.clone(),z[k]=L,A.addEventListener("dispose",M)),R=L}if(R.visible=A.visible,R.wireframe=A.wireframe,E===$r?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:u[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let w=i.properties.get(R);w.light=_}return R}function g(S,A,_,E,R){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===$r)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let k=e.update(S),z=S.material;if(Array.isArray(z)){let L=k.groups;for(let O=0,U=L.length;O<U;O++){let V=L[O],F=z[V.materialIndex];if(F&&F.visible){let Y=y(S,F,E,R);S.onBeforeShadow(i,S,A,_,k,Y,V),i.renderBufferDirect(_,null,k,Y,S,V),S.onAfterShadow(i,S,A,_,k,Y,V)}}}else if(z.visible){let L=y(S,z,E,R);S.onBeforeShadow(i,S,A,_,k,L,null),i.renderBufferDirect(_,null,k,L,S,null),S.onAfterShadow(i,S,A,_,k,L,null)}}let w=S.children;for(let k=0,z=w.length;k<z;k++)g(w[k],A,_,E,R)}function M(S){S.target.removeEventListener("dispose",M);for(let _ in l){let E=l[_],R=S.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function s1(i,e){function t(){let G=!1,ye=new pt,oe=null,Se=new pt(0,0,0,0);return{setMask:function(Ie){oe!==Ie&&!G&&(i.colorMask(Ie,Ie,Ie,Ie),oe=Ie)},setLocked:function(Ie){G=Ie},setClear:function(Ie,ue,Ve,Oe,zt){zt===!0&&(Ie*=Oe,ue*=Oe,Ve*=Oe),ye.set(Ie,ue,Ve,Oe),Se.equals(ye)===!1&&(i.clearColor(Ie,ue,Ve,Oe),Se.copy(ye))},reset:function(){G=!1,oe=null,Se.set(-1,0,0,0)}}}function n(){let G=!1,ye=!1,oe=null,Se=null,Ie=null;return{setReversed:function(ue){if(ye!==ue){let Ve=e.get("EXT_clip_control");ue?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ye=ue;let Oe=Ie;Ie=null,this.setClear(Oe)}},getReversed:function(){return ye},setTest:function(ue){ue?ae(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(ue){oe!==ue&&!G&&(i.depthMask(ue),oe=ue)},setFunc:function(ue){if(ye&&(ue=Wp[ue]),Se!==ue){switch(ue){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ue}},setLocked:function(ue){G=ue},setClear:function(ue){Ie!==ue&&(Ie=ue,ye&&(ue=1-ue),i.clearDepth(ue))},reset:function(){G=!1,oe=null,Se=null,Ie=null,ye=!1}}}function s(){let G=!1,ye=null,oe=null,Se=null,Ie=null,ue=null,Ve=null,Oe=null,zt=null;return{setTest:function(At){G||(At?ae(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(At){ye!==At&&!G&&(i.stencilMask(At),ye=At)},setFunc:function(At,gi,bi){(oe!==At||Se!==gi||Ie!==bi)&&(i.stencilFunc(At,gi,bi),oe=At,Se=gi,Ie=bi)},setOp:function(At,gi,bi){(ue!==At||Ve!==gi||Oe!==bi)&&(i.stencilOp(At,gi,bi),ue=At,Ve=gi,Oe=bi)},setLocked:function(At){G=At},setClear:function(At){zt!==At&&(i.clearStencil(At),zt=At)},reset:function(){G=!1,ye=null,oe=null,Se=null,Ie=null,ue=null,Ve=null,Oe=null,zt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f={},d=new WeakMap,b=[],x=null,m=!1,p=null,v=null,y=null,g=null,M=null,S=null,A=null,_=new we(0,0,0),E=0,R=!1,P=null,w=null,k=null,z=null,L=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=V>=2);let Y=null,W={},ne=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),_e=new pt().fromArray(ne),Te=new pt().fromArray(he);function j(G,ye,oe,Se){let Ie=new Uint8Array(4),ue=i.createTexture();i.bindTexture(G,ue),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<oe;Ve++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(ye+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return ue}let le={};le[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Vs),ce(!1),re(gu),ae(i.CULL_FACE),K(Li);function ae(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function Ae(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Ge(G,ye){return f[G]!==ye?(i.bindFramebuffer(G,ye),f[G]=ye,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ye),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ue(G,ye){let oe=b,Se=!1;if(G){oe=d.get(ye),oe===void 0&&(oe=[],d.set(ye,oe));let Ie=G.textures;if(oe.length!==Ie.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Ve=Ie.length;ue<Ve;ue++)oe[ue]=i.COLOR_ATTACHMENT0+ue;oe.length=Ie.length,Se=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Se=!0);Se&&i.drawBuffers(oe)}function tt(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let Le={[ps]:i.FUNC_ADD,[fp]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};Le[pp]=i.MIN,Le[mp]=i.MAX;let H={[gp]:i.ZERO,[bp]:i.ONE,[xp]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[wp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[_p]:i.DST_ALPHA,[vp]:i.ONE_MINUS_SRC_COLOR,[Mc]:i.ONE_MINUS_SRC_ALPHA,[Sp]:i.ONE_MINUS_DST_COLOR,[yp]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[Ap]:i.ONE_MINUS_CONSTANT_COLOR,[Ep]:i.CONSTANT_ALPHA,[Rp]:i.ONE_MINUS_CONSTANT_ALPHA};function K(G,ye,oe,Se,Ie,ue,Ve,Oe,zt,At){if(G===Li){m===!0&&(Ae(i.BLEND),m=!1);return}if(m===!1&&(ae(i.BLEND),m=!0),G!==up){if(G!==p||At!==R){if((v!==ps||M!==ps)&&(i.blendEquation(i.FUNC_ADD),v=ps,M=ps),At)switch(G){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFunc(i.ONE,i.ONE);break;case bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",G);break}else switch(G){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",G);break}y=null,g=null,S=null,A=null,_.set(0,0,0),E=0,p=G,R=At}return}Ie=Ie||ye,ue=ue||oe,Ve=Ve||Se,(ye!==v||Ie!==M)&&(i.blendEquationSeparate(Le[ye],Le[Ie]),v=ye,M=Ie),(oe!==y||Se!==g||ue!==S||Ve!==A)&&(i.blendFuncSeparate(H[oe],H[Se],H[ue],H[Ve]),y=oe,g=Se,S=ue,A=Ve),(Oe.equals(_)===!1||zt!==E)&&(i.blendColor(Oe.r,Oe.g,Oe.b,zt),_.copy(Oe),E=zt),p=G,R=!1}function J(G,ye){G.side===Dt?Ae(i.CULL_FACE):ae(i.CULL_FACE);let oe=G.side===an;ye&&(oe=!oe),ce(oe),G.blending===zs&&G.transparent===!1?K(Li):K(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Se=G.stencilWrite;o.setTest(Se),Se&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Me(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(G){P!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),P=G)}function re(G){G!==cp?(ae(i.CULL_FACE),G!==w&&(G===gu?i.cullFace(i.BACK):G===lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),w=G}function xe(G){G!==k&&(U&&i.lineWidth(G),k=G)}function Me(G,ye,oe){G?(ae(i.POLYGON_OFFSET_FILL),(z!==ye||L!==oe)&&(z=ye,L=oe,a.getReversed()&&(ye=-ye),i.polygonOffset(ye,oe))):Ae(i.POLYGON_OFFSET_FILL)}function Re(G){G?ae(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function De(G){G===void 0&&(G=i.TEXTURE0+O-1),Y!==G&&(i.activeTexture(G),Y=G)}function N(G,ye,oe){oe===void 0&&(Y===null?oe=i.TEXTURE0+O-1:oe=Y);let Se=W[oe];Se===void 0&&(Se={type:void 0,texture:void 0},W[oe]=Se),(Se.type!==G||Se.texture!==ye)&&(Y!==oe&&(i.activeTexture(oe),Y=oe),i.bindTexture(G,ye||le[G]),Se.type=G,Se.texture=ye)}function st(){let G=W[Y];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function T(){try{i.texSubImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function X(){try{i.texSubImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function pe(){try{i.texStorage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function ve(){try{i.texStorage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function B(){try{i.texImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function te(){try{i.texImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function fe(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function ge(G,ye){u[G]!==ye&&(i.pixelStorei(G,ye),u[G]=ye)}function me(G){_e.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),_e.copy(G))}function be(G){Te.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Te.copy(G))}function ze(G,ye){let oe=l.get(ye);oe===void 0&&(oe=new WeakMap,l.set(ye,oe));let Se=oe.get(G);Se===void 0&&(Se=i.getUniformBlockIndex(ye,G.name),oe.set(G,Se))}function Ke(G,ye){let Se=l.get(ye).get(G);c.get(ye)!==Se&&(i.uniformBlockBinding(ye,Se,G.__bindingPointIndex),c.set(ye,Se))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,W={},f={},d=new WeakMap,b=[],x=null,m=!1,p=null,v=null,y=null,g=null,M=null,S=null,A=null,_=new we(0,0,0),E=0,R=!1,P=null,w=null,k=null,z=null,L=null,_e.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Ae,bindFramebuffer:Ge,drawBuffers:Ue,useProgram:tt,setBlending:K,setMaterial:J,setFlipSided:ce,setCullFace:re,setLineWidth:xe,setPolygonOffset:Me,setScissorTest:Re,activeTexture:De,bindTexture:N,unbindTexture:st,compressedTexImage2D:Qe,compressedTexImage3D:I,texImage2D:B,texImage3D:te,pixelStorei:ge,getParameter:fe,updateUBOMapping:ze,uniformBlockBinding:Ke,texStorage2D:pe,texStorage3D:ve,texSubImage2D:T,texSubImage3D:X,compressedTexSubImage2D:Z,compressedTexSubImage3D:se,scissor:me,viewport:be,reset:Ye}}function r1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,u=new Set,f,d=new WeakMap,b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return b?new OffscreenCanvas(I,T):kr("canvas")}function m(I,T,X){let Z=1,se=Qe(I);if((se.width>X||se.height>X)&&(Z=X/Math.max(se.width,se.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pe=Math.floor(Z*se.width),ve=Math.floor(Z*se.height);f===void 0&&(f=x(pe,ve));let B=T?x(pe,ve):f;return B.width=pe,B.height=ve,B.getContext("2d").drawImage(I,0,0,pe,ve),Be("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+pe+"x"+ve+")."),B}else return"data"in I&&Be("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function p(I){return I.generateMipmaps}function v(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(I,T,X,Z,se,pe=!1){if(I!==null){if(i[I]!==void 0)return i[I];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ve;Z&&(ve=e.get("EXT_texture_norm16"),ve||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=T;if(T===i.RED&&(X===i.FLOAT&&(B=i.R32F),X===i.HALF_FLOAT&&(B=i.R16F),X===i.UNSIGNED_BYTE&&(B=i.R8),X===i.UNSIGNED_SHORT&&ve&&(B=ve.R16_EXT),X===i.SHORT&&ve&&(B=ve.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(B=i.R8UI),X===i.UNSIGNED_SHORT&&(B=i.R16UI),X===i.UNSIGNED_INT&&(B=i.R32UI),X===i.BYTE&&(B=i.R8I),X===i.SHORT&&(B=i.R16I),X===i.INT&&(B=i.R32I)),T===i.RG&&(X===i.FLOAT&&(B=i.RG32F),X===i.HALF_FLOAT&&(B=i.RG16F),X===i.UNSIGNED_BYTE&&(B=i.RG8),X===i.UNSIGNED_SHORT&&ve&&(B=ve.RG16_EXT),X===i.SHORT&&ve&&(B=ve.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(B=i.RG8UI),X===i.UNSIGNED_SHORT&&(B=i.RG16UI),X===i.UNSIGNED_INT&&(B=i.RG32UI),X===i.BYTE&&(B=i.RG8I),X===i.SHORT&&(B=i.RG16I),X===i.INT&&(B=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(B=i.RGB8UI),X===i.UNSIGNED_SHORT&&(B=i.RGB16UI),X===i.UNSIGNED_INT&&(B=i.RGB32UI),X===i.BYTE&&(B=i.RGB8I),X===i.SHORT&&(B=i.RGB16I),X===i.INT&&(B=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),X===i.UNSIGNED_INT&&(B=i.RGBA32UI),X===i.BYTE&&(B=i.RGBA8I),X===i.SHORT&&(B=i.RGBA16I),X===i.INT&&(B=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&ve&&(B=ve.RGB16_EXT),X===i.SHORT&&ve&&(B=ve.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(B=i.R11F_G11F_B10F)),T===i.RGBA){let te=pe?Oa:ot.getTransfer(se);X===i.FLOAT&&(B=i.RGBA32F),X===i.HALF_FLOAT&&(B=i.RGBA16F),X===i.UNSIGNED_BYTE&&(B=te===bt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ve&&(B=ve.RGBA16_EXT),X===i.SHORT&&ve&&(B=ve.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function M(I,T){let X;return I?T===null||T===fi||T===na?X=i.DEPTH24_STENCIL8:T===Vn?X=i.DEPTH32F_STENCIL8:T===ta&&(X=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fi||T===na?X=i.DEPTH_COMPONENT24:T===Vn?X=i.DEPTH_COMPONENT32F:T===ta&&(X=i.DEPTH_COMPONENT16),X}function S(I,T){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==$t&&I.minFilter!==Ct?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function A(I){let T=I.target;T.removeEventListener("dispose",A),E(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function _(I){let T=I.target;T.removeEventListener("dispose",_),P(T)}function E(I){let T=n.get(I);if(T.__webglInit===void 0)return;let X=I.source,Z=d.get(X);if(Z){let se=Z[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&R(I),Object.keys(Z).length===0&&d.delete(X)}n.remove(I)}function R(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let X=I.source,Z=d.get(X);delete Z[T.__cacheKey],a.memory.textures--}function P(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let se=0;se<T.__webglFramebuffer[Z].length;se++)i.deleteFramebuffer(T.__webglFramebuffer[Z][se]);else i.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[Z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=I.textures;for(let Z=0,se=X.length;Z<se;Z++){let pe=n.get(X[Z]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(X[Z])}n.remove(I)}let w=0;function k(){w=0}function z(){return w}function L(I){w=I}function O(){let I=w;return I>=s.maxTextures&&Be("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),w+=1,I}function U(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function V(I,T){let X=n.get(I);if(I.isVideoTexture&&N(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let Z=I.image;if(Z===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(X,I,T);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function F(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Ae(X,I,T);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function Y(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Ae(X,I,T);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function W(I,T){let X=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&X.__version!==I.version){Ge(X,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let ne={[hi]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[ms]:i.MIRRORED_REPEAT},he={[$t]:i.NEAREST,[il]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},_e={[Np]:i.NEVER,[zp]:i.ALWAYS,[Up]:i.LESS,[Vl]:i.LEQUAL,[Op]:i.EQUAL,[Gl]:i.GEQUAL,[kp]:i.GREATER,[Bp]:i.NOTEQUAL};function Te(I,T){if(T.type===Vn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ct||T.magFilter===ea||T.magFilter===or||T.magFilter===ui||T.minFilter===Ct||T.minFilter===ea||T.minFilter===or||T.minFilter===ui)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ne[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ne[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ne[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,he[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,_e[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==or&&T.minFilter!==ui||T.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function j(I,T){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",A));let Z=T.source,se=d.get(Z);se===void 0&&(se={},d.set(Z,se));let pe=U(T);if(pe!==I.__cacheKey){se[pe]===void 0&&(se[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),se[pe].usedTimes++;let ve=se[I.__cacheKey];ve!==void 0&&(se[I.__cacheKey].usedTimes--,ve.usedTimes===0&&R(T)),I.__cacheKey=pe,I.__webglTexture=se[pe].texture}return X}function le(I,T,X){return Math.floor(Math.floor(I/X)/T)}function ae(I,T,X,Z){let pe=I.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,Z,T.data);else{pe.sort((ge,me)=>ge.start-me.start);let ve=0;for(let ge=1;ge<pe.length;ge++){let me=pe[ve],be=pe[ge],ze=me.start+me.count,Ke=le(be.start,T.width,4),Ye=le(me.start,T.width,4);be.start<=ze+1&&Ke===Ye&&le(be.start+be.count-1,T.width,4)===Ke?me.count=Math.max(me.count,be.start+be.count-me.start):(++ve,pe[ve]=be)}pe.length=ve+1;let B=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ge=0,me=pe.length;ge<me;ge++){let be=pe[ge],ze=Math.floor(be.start/4),Ke=Math.ceil(be.count/4),Ye=ze%T.width,G=Math.floor(ze/T.width),ye=Ke,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Ye,G,ye,oe,X,Z,T.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,B),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function Ae(I,T,X){let Z=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=i.TEXTURE_3D);let se=j(I,T),pe=T.source;t.bindTexture(Z,I.__webglTexture,i.TEXTURE0+X);let ve=n.get(pe);if(pe.version!==ve.__version||se===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let oe=ot.getPrimaries(ot.workingColorSpace),Se=T.colorSpace===Qi?null:ot.getPrimaries(T.colorSpace),Ie=T.colorSpace===Qi||oe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let te=m(T.image,!1,s.maxTextureSize);te=st(T,te);let fe=r.convert(T.format,T.colorSpace),ge=r.convert(T.type),me=g(T.internalFormat,fe,ge,T.normalized,T.colorSpace,T.isVideoTexture);Te(Z,T);let be,ze=T.mipmaps,Ke=T.isVideoTexture!==!0,Ye=ve.__version===void 0||se===!0,G=pe.dataReady,ye=S(T,te);if(T.isDepthTexture)me=M(T.format===_s,T.type),Ye&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,me,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,me,te.width,te.height,0,fe,ge,null));else if(T.isDataTexture)if(ze.length>0){Ke&&Ye&&t.texStorage2D(i.TEXTURE_2D,ye,me,ze[0].width,ze[0].height);for(let oe=0,Se=ze.length;oe<Se;oe++)be=ze[oe],Ke?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,be.width,be.height,fe,ge,be.data):t.texImage2D(i.TEXTURE_2D,oe,me,be.width,be.height,0,fe,ge,be.data);T.generateMipmaps=!1}else Ke?(Ye&&t.texStorage2D(i.TEXTURE_2D,ye,me,te.width,te.height),G&&ae(T,te,fe,ge)):t.texImage2D(i.TEXTURE_2D,0,me,te.width,te.height,0,fe,ge,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ke&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,me,ze[0].width,ze[0].height,te.depth);for(let oe=0,Se=ze.length;oe<Se;oe++)if(be=ze[oe],T.format!==Gn)if(fe!==null)if(Ke){if(G)if(T.layerUpdates.size>0){let Ie=zu(be.width,be.height,T.format,T.type);for(let ue of T.layerUpdates){let Ve=be.data.subarray(ue*Ie/be.data.BYTES_PER_ELEMENT,(ue+1)*Ie/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ue,be.width,be.height,1,fe,Ve)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,te.depth,fe,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,me,be.width,be.height,te.depth,0,be.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,te.depth,fe,ge,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,me,be.width,be.height,te.depth,0,fe,ge,be.data)}else{Ke&&Ye&&t.texStorage2D(i.TEXTURE_2D,ye,me,ze[0].width,ze[0].height);for(let oe=0,Se=ze.length;oe<Se;oe++)be=ze[oe],T.format!==Gn?fe!==null?Ke?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,be.width,be.height,fe,be.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,me,be.width,be.height,0,be.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,be.width,be.height,fe,ge,be.data):t.texImage2D(i.TEXTURE_2D,oe,me,be.width,be.height,0,fe,ge,be.data)}else if(T.isDataArrayTexture)if(Ke){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,me,te.width,te.height,te.depth),G)if(T.layerUpdates.size>0){let oe=zu(te.width,te.height,T.format,T.type);for(let Se of T.layerUpdates){let Ie=te.data.subarray(Se*oe/te.data.BYTES_PER_ELEMENT,(Se+1)*oe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,te.width,te.height,1,fe,ge,Ie)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,ge,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,te.width,te.height,te.depth,0,fe,ge,te.data);else if(T.isData3DTexture)Ke?(Ye&&t.texStorage3D(i.TEXTURE_3D,ye,me,te.width,te.height,te.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,ge,te.data)):t.texImage3D(i.TEXTURE_3D,0,me,te.width,te.height,te.depth,0,fe,ge,te.data);else if(T.isFramebufferTexture){if(Ye)if(Ke)t.texStorage2D(i.TEXTURE_2D,ye,me,te.width,te.height);else{let oe=te.width,Se=te.height;for(let Ie=0;Ie<ye;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,me,oe,Se,0,fe,ge,null),oe>>=1,Se>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),te.parentNode!==oe){oe.appendChild(te),u.add(T),oe.onpaint=Se=>{let Ie=Se.changedElements;for(let ue of u)Ie.includes(ue.image)&&(ue.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let Ie=i.RGBA,ue=i.RGBA,Ve=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ie,ue,Ve,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ze.length>0){if(Ke&&Ye){let oe=Qe(ze[0]);t.texStorage2D(i.TEXTURE_2D,ye,me,oe.width,oe.height)}for(let oe=0,Se=ze.length;oe<Se;oe++)be=ze[oe],Ke?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,fe,ge,be):t.texImage2D(i.TEXTURE_2D,oe,me,fe,ge,be);T.generateMipmaps=!1}else if(Ke){if(Ye){let oe=Qe(te);t.texStorage2D(i.TEXTURE_2D,ye,me,oe.width,oe.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,ge,te)}else t.texImage2D(i.TEXTURE_2D,0,me,fe,ge,te);p(T)&&v(Z),ve.__version=pe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ge(I,T,X){if(T.image.length!==6)return;let Z=j(I,T),se=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let pe=n.get(se);if(se.version!==pe.__version||Z===!0){t.activeTexture(i.TEXTURE0+X);let ve=ot.getPrimaries(ot.workingColorSpace),B=T.colorSpace===Qi?null:ot.getPrimaries(T.colorSpace),te=T.colorSpace===Qi||ve===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let fe=T.isCompressedTexture||T.image[0].isCompressedTexture,ge=T.image[0]&&T.image[0].isDataTexture,me=[];for(let ue=0;ue<6;ue++)!fe&&!ge?me[ue]=m(T.image[ue],!0,s.maxCubemapSize):me[ue]=ge?T.image[ue].image:T.image[ue],me[ue]=st(T,me[ue]);let be=me[0],ze=r.convert(T.format,T.colorSpace),Ke=r.convert(T.type),Ye=g(T.internalFormat,ze,Ke,T.normalized,T.colorSpace),G=T.isVideoTexture!==!0,ye=pe.__version===void 0||Z===!0,oe=se.dataReady,Se=S(T,be);Te(i.TEXTURE_CUBE_MAP,T);let Ie;if(fe){G&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ye,be.width,be.height);for(let ue=0;ue<6;ue++){Ie=me[ue].mipmaps;for(let Ve=0;Ve<Ie.length;Ve++){let Oe=Ie[Ve];T.format!==Gn?ze!==null?G?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,0,0,Oe.width,Oe.height,ze,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,Ye,Oe.width,Oe.height,0,Oe.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,0,0,Oe.width,Oe.height,ze,Ke,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,Ye,Oe.width,Oe.height,0,ze,Ke,Oe.data)}}}else{if(Ie=T.mipmaps,G&&ye){Ie.length>0&&Se++;let ue=Qe(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ye,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ge){G?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,me[ue].width,me[ue].height,ze,Ke,me[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ye,me[ue].width,me[ue].height,0,ze,Ke,me[ue].data);for(let Ve=0;Ve<Ie.length;Ve++){let zt=Ie[Ve].image[ue].image;G?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,0,0,zt.width,zt.height,ze,Ke,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,Ye,zt.width,zt.height,0,ze,Ke,zt.data)}}else{G?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ze,Ke,me[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ye,ze,Ke,me[ue]);for(let Ve=0;Ve<Ie.length;Ve++){let Oe=Ie[Ve];G?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,0,0,ze,Ke,Oe.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,Ye,ze,Ke,Oe.image[ue])}}}p(T)&&v(i.TEXTURE_CUBE_MAP),pe.__version=se.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ue(I,T,X,Z,se,pe){let ve=r.convert(X.format,X.colorSpace),B=r.convert(X.type),te=g(X.internalFormat,ve,B,X.normalized,X.colorSpace),fe=n.get(T),ge=n.get(X);if(ge.__renderTarget=T,!fe.__hasExternalTextures){let me=Math.max(1,T.width>>pe),be=Math.max(1,T.height>>pe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,pe,te,me,be,T.depth,0,ve,B,null):t.texImage2D(se,pe,te,me,be,0,ve,B,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),De(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,se,ge.__webglTexture,0,Re(T)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,se,ge.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(I,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let Z=T.depthTexture,se=Z&&Z.isDepthTexture?Z.type:null,pe=M(T.stencilBuffer,se),ve=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;De(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(T),pe,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,I)}else{let Z=T.textures;for(let se=0;se<Z.length;se++){let pe=Z[se],ve=r.convert(pe.format,pe.colorSpace),B=r.convert(pe.type),te=g(pe.internalFormat,ve,B,pe.normalized,pe.colorSpace);De(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(T),te,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(T),te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,te,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(I,T,X){let Z=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(T.depthTexture);if(se.__renderTarget=T,(!se.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z){if(se.__webglInit===void 0&&(se.__webglInit=!0,T.depthTexture.addEventListener("dispose",A)),se.__webglTexture===void 0){se.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Te(i.TEXTURE_CUBE_MAP,T.depthTexture);let fe=r.convert(T.depthTexture.format),ge=r.convert(T.depthTexture.type),me;T.depthTexture.format===Si?me=i.DEPTH_COMPONENT24:T.depthTexture.format===_s&&(me=i.DEPTH24_STENCIL8);for(let be=0;be<6;be++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,T.width,T.height,0,fe,ge,null)}}else V(T.depthTexture,0);let pe=se.__webglTexture,ve=Re(T),B=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,te=T.depthTexture.format===_s?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Si)De(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,B,pe,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,te,B,pe,0);else if(T.depthTexture.format===_s)De(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,B,pe,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,te,B,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function H(I){let T=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",se)};Z.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=Z}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let Z=0;Z<6;Z++)Le(T.__webglFramebuffer[Z],I,Z);else{let Z=I.texture.mipmaps;Z&&Z.length>0?Le(T.__webglFramebuffer[0],I,0):Le(T.__webglFramebuffer,I,0)}else if(X){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=i.createRenderbuffer(),tt(T.__webglDepthbuffer[Z],I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,pe)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),tt(T.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,pe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(I,T,X){let Z=n.get(I);T!==void 0&&Ue(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&H(I)}function J(I){let T=I.texture,X=n.get(I),Z=n.get(T);I.addEventListener("dispose",_);let se=I.textures,pe=I.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(ve||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=T.version,a.memory.textures++),pe){X.__webglFramebuffer=[];for(let B=0;B<6;B++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[B]=[];for(let te=0;te<T.mipmaps.length;te++)X.__webglFramebuffer[B][te]=i.createFramebuffer()}else X.__webglFramebuffer[B]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let B=0;B<T.mipmaps.length;B++)X.__webglFramebuffer[B]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ve)for(let B=0,te=se.length;B<te;B++){let fe=n.get(se[B]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&De(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let B=0;B<se.length;B++){let te=se[B];X.__webglColorRenderbuffer[B]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[B]);let fe=r.convert(te.format,te.colorSpace),ge=r.convert(te.type),me=g(te.internalFormat,fe,ge,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),be=Re(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,me,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,X.__webglColorRenderbuffer[B])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Te(i.TEXTURE_CUBE_MAP,T);for(let B=0;B<6;B++)if(T.mipmaps&&T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Ue(X.__webglFramebuffer[B][te],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+B,te);else Ue(X.__webglFramebuffer[B],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);p(T)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let B=0,te=se.length;B<te;B++){let fe=se[B],ge=n.get(fe),me=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ge.__webglTexture),Te(me,fe),Ue(X.__webglFramebuffer,I,fe,i.COLOR_ATTACHMENT0+B,me,0),p(fe)&&v(me)}t.unbindTexture()}else{let B=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(B=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,Z.__webglTexture),Te(B,T),T.mipmaps&&T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Ue(X.__webglFramebuffer[te],I,T,i.COLOR_ATTACHMENT0,B,te);else Ue(X.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,B,0);p(T)&&v(B),t.unbindTexture()}I.depthBuffer&&H(I)}function ce(I){let T=I.textures;for(let X=0,Z=T.length;X<Z;X++){let se=T[X];if(p(se)){let pe=y(I),ve=n.get(se).__webglTexture;t.bindTexture(pe,ve),v(pe),t.unbindTexture()}}}let re=[],xe=[];function Me(I){if(I.samples>0){if(De(I)===!1){let T=I.textures,X=I.width,Z=I.height,se=i.COLOR_BUFFER_BIT,pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(I),B=T.length>1;if(B)for(let fe=0;fe<T.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let te=I.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let fe=0;fe<T.length;fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),B){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let ge=n.get(T[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,X,Z,0,0,X,Z,se,i.NEAREST),c===!0&&(re.length=0,xe.length=0,re.push(i.COLOR_ATTACHMENT0+fe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(re.push(pe),xe.push(pe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),B)for(let fe=0;fe<T.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let ge=n.get(T[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Re(I){return Math.min(s.maxSamples,I.samples)}function De(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function N(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function st(I,T){let X=I.colorSpace,Z=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==un&&X!==Qi&&(ot.getTransfer(X)===bt?(Z!==Gn||se!==Pn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",X)),T}function Qe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.getTextureUnits=z,this.setTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=F,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=K,this.setupRenderTarget=J,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=De,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function a1(i,e){function t(n,s=Qi){let r,a=ot.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Eu)return i.SHORT;if(n===ta)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Iu)return i.RGB;if(n===Gn)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===xo||n===vo||n===_o||n===yo)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===bl||n===xl||n===vl||n===Mo||n===_l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mo)return r.COMPRESSED_RG11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yl||n===Ml||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Ul||n===Ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Bl||n===So||n===zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===na?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:o1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},of=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,b=null,x=typeof XRWebGLBinding<"u",m=new af,p={},v=t.getContextAttributes(),y=null,g=null,M=[],S=[],A=new de,_=null,E=new Zt;E.viewport=new pt;let R=new Zt;R.viewport=new pt;let P=[E,R],w=new Qc,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let le=M[j];return le===void 0&&(le=new Vr,M[j]=le),le.getTargetRaySpace()},this.getControllerGrip=function(j){let le=M[j];return le===void 0&&(le=new Vr,M[j]=le),le.getGripSpace()},this.getHand=function(j){let le=M[j];return le===void 0&&(le=new Vr,M[j]=le),le.getHandSpace()};function L(j){let le=S.indexOf(j.inputSource);if(le===-1)return;let ae=M[le];ae!==void 0&&(ae.update(j.inputSource,j.frame,l||a),ae.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",U);for(let j=0;j<M.length;j++){let le=S[j];le!==null&&(S[j]=null,M[j].disconnect(le))}k=null,z=null,m.reset();for(let j in p)delete p[j];e.setRenderTarget(y),d=null,f=null,u=null,s=null,g=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",O),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ae=null,Ge=null;v.depth&&(Ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?_s:Si,Ae=v.stencil?na:fi);let Ue={colorFormat:t.RGBA8,depthFormat:Ge,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),g=new xn(f.textureWidth,f.textureHeight,{format:Gn,type:Pn,depthTexture:new ji(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new xn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(j){for(let le=0;le<j.removed.length;le++){let ae=j.removed[le],Ae=S.indexOf(ae);Ae>=0&&(S[Ae]=null,M[Ae].disconnect(ae))}for(let le=0;le<j.added.length;le++){let ae=j.added[le],Ae=S.indexOf(ae);if(Ae===-1){for(let Ue=0;Ue<M.length;Ue++)if(Ue>=S.length){S.push(ae),Ae=Ue;break}else if(S[Ue]===null){S[Ue]=ae,Ae=Ue;break}if(Ae===-1)break}let Ge=M[Ae];Ge&&Ge.connect(ae)}}let V=new D,F=new D;function Y(j,le,ae){V.setFromMatrixPosition(le.matrixWorld),F.setFromMatrixPosition(ae.matrixWorld);let Ae=V.distanceTo(F),Ge=le.projectionMatrix.elements,Ue=ae.projectionMatrix.elements,tt=Ge[14]/(Ge[10]-1),Le=Ge[14]/(Ge[10]+1),H=(Ge[9]+1)/Ge[5],K=(Ge[9]-1)/Ge[5],J=(Ge[8]-1)/Ge[0],ce=(Ue[8]+1)/Ue[0],re=tt*J,xe=tt*ce,Me=Ae/(-J+ce),Re=Me*-J;if(le.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Re),j.translateZ(Me),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ge[10]===-1)j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let De=tt+Me,N=Le+Me,st=re-Re,Qe=xe+(Ae-Re),I=H*Le/N*De,T=K*Le/N*De;j.projectionMatrix.makePerspective(st,Qe,I,T,De,N),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function W(j,le){le===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(le.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let le=j.near,ae=j.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),w.near=R.near=E.near=le,w.far=R.far=E.far=ae,(k!==w.near||z!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),k=w.near,z=w.far),w.layers.mask=j.layers.mask|6,E.layers.mask=w.layers.mask&-5,R.layers.mask=w.layers.mask&-3;let Ae=j.parent,Ge=w.cameras;W(w,Ae);for(let Ue=0;Ue<Ge.length;Ue++)W(Ge[Ue],Ae);Ge.length===2?Y(w,E,R):w.projectionMatrix.copy(E.projectionMatrix),ne(j,w,Ae)};function ne(j,le,ae){ae===null?j.matrix.copy(le.matrixWorld):(j.matrix.copy(ae.matrixWorld),j.matrix.invert(),j.matrix.multiply(le.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ws*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)},this.getCameraTexture=function(j){return p[j]};let he=null;function _e(j,le){if(h=le.getViewerPose(l||a),b=le,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let Ae=!1;ae.length!==w.cameras.length&&(w.cameras.length=0,Ae=!0);for(let Le=0;Le<ae.length;Le++){let H=ae[Le],K=null;if(d!==null)K=d.getViewport(H);else{let ce=u.getViewSubImage(f,H);K=ce.viewport,Le===0&&(e.setRenderTargetTextures(g,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(g))}let J=P[Le];J===void 0&&(J=new Zt,J.layers.enable(Le),J.viewport=new pt,P[Le]=J),J.matrix.fromArray(H.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(H.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(K.x,K.y,K.width,K.height),Le===0&&(w.matrix.copy(J.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ae===!0&&w.cameras.push(J)}let Ge=s.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Le=u.getDepthInformation(ae[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(Ge&&Ge.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Le=0;Le<ae.length;Le++){let H=ae[Le].camera;if(H){let K=p[H];K||(K=new Ka,p[H]=K);let J=u.getCameraImage(H);K.sourceTexture=J}}}}for(let ae=0;ae<M.length;ae++){let Ae=S[ae],Ge=M[ae];Ae!==null&&Ge!==void 0&&Ge.update(Ae,le,l||a)}he&&he(j,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),b=null}let Te=new _m;Te.setAnimationLoop(_e),this.setAnimationLoop=function(j){he=j},this.dispose=function(){}}},l1=new qe,Am=new et;Am.set(-1,0,0,0,1,0,0,0,1);function h1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ou(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,g){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),b(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,g=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(l1.makeRotationFromEuler(g)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Am),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(g,M){let S=M.program;n.uniformBlockBinding(g,S)}function l(g,M){let S=s[g.id];S===void 0&&(m(g),S=h(g),s[g.id]=S,g.addEventListener("dispose",v));let A=M.program;n.updateUBOMapping(g,A);let _=e.render.frame;r[g.id]!==_&&(f(g),r[g.id]=_)}function h(g){let M=u();g.__bindingPointIndex=M;let S=i.createBuffer(),A=g.__size,_=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function u(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(g){let M=s[g.id],S=g.uniforms,A=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let _=0,E=S.length;_<E;_++){let R=S[_];if(Array.isArray(R))for(let P=0,w=R.length;P<w;P++)d(R[P],_,P,A);else d(R,_,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(g,M,S,A){if(x(g,M,S,A)===!0){let _=g.__offset,E=g.value;if(Array.isArray(E)){let R=0;for(let P=0;P<E.length;P++){let w=E[P],k=p(w);b(w,g.__data,R),typeof w!="number"&&typeof w!="boolean"&&!w.isMatrix3&&!ArrayBuffer.isView(w)&&(R+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else b(E,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,g.__data)}}function b(g,M,S){typeof g=="number"||typeof g=="boolean"?M[0]=g:g.isMatrix3?(M[0]=g.elements[0],M[1]=g.elements[1],M[2]=g.elements[2],M[3]=0,M[4]=g.elements[3],M[5]=g.elements[4],M[6]=g.elements[5],M[7]=0,M[8]=g.elements[6],M[9]=g.elements[7],M[10]=g.elements[8],M[11]=0):ArrayBuffer.isView(g)?M.set(new g.constructor(g.buffer,g.byteOffset,M.length)):g.toArray(M,S)}function x(g,M,S,A){let _=g.value,E=M+"_"+S;if(A[E]===void 0)return typeof _=="number"||typeof _=="boolean"?A[E]=_:ArrayBuffer.isView(_)?A[E]=_.slice():A[E]=_.clone(),!0;{let R=A[E];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return A[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(g){let M=g.uniforms,S=0,A=16;for(let E=0,R=M.length;E<R;E++){let P=Array.isArray(M[E])?M[E]:[M[E]];for(let w=0,k=P.length;w<k;w++){let z=P[w],L=Array.isArray(z.value)?z.value:[z.value];for(let O=0,U=L.length;O<U;O++){let V=L[O],F=p(V),Y=S%A,W=Y%F.boundary,ne=Y+W;S+=W,ne!==0&&A-ne<F.storage&&(S+=A-ne),z.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=F.storage}}}let _=S%A;return _>0&&(S+=A-_),g.__size=S,g.__cache={},this}function p(g){let M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=48,M.storage=48):g.isMatrix4?(M.boundary=64,M.storage=64):g.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",g),M}function v(g){let M=g.target;M.removeEventListener("dispose",v);let S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function y(){for(let g in s)i.deleteBuffer(s[g]);a=[],s={},r={}}return{bind:c,update:l,dispose:y}}var f1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function d1(){return Di===null&&(Di=new Ti(f1,16,16,ys,ei),Di.name="DFG_LUT",Di.minFilter=Ct,Di.magFilter=Ct,Di.wrapS=Jn,Di.wrapT=Jn,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Kl=class{constructor(e={}){let{canvas:t=Vp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Pn}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let x=d,m=new Set([hl,ll,cl]),p=new Set([Pn,fi,ta,na,rl,al]),v=new Uint32Array(4),y=new Int32Array(4),g=new D,M=null,S=null,A=[],_=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,w=null,k=null,z=null,L=null;this._outputColorSpace=Rt;let O=0,U=0,V=null,F=-1,Y=null,W=new pt,ne=new pt,he=null,_e=new we(0),Te=0,j=t.width,le=t.height,ae=1,Ae=null,Ge=null,Ue=new pt(0,0,j,le),tt=new pt(0,0,j,le),Le=!1,H=new Gr,K=!1,J=!1,ce=new qe,re=new D,xe=new pt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function De(){return V===null?ae:1}let N=n;function st(C,q){return t.getContext(C,q)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",zt,!1),t.addEventListener("webglcontextrestored",At,!1),t.addEventListener("webglcontextcreationerror",gi,!1),N===null){let q="webgl2";if(N=st(q,C),N===null)throw st(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(C){throw Je("WebGLRenderer: "+C.message),C}let Qe,I,T,X,Z,se,pe,ve,B,te,fe,ge,me,be,ze,Ke,Ye,G,ye,oe,Se,Ie,ue;function Ve(){Qe=new __(N),Qe.init(),Se=new a1(N,Qe),I=new f_(N,Qe,e,Se),T=new s1(N,Qe),I.reversedDepthBuffer&&f&&T.buffers.depth.setReversed(!0),k=N.createFramebuffer(),z=N.createFramebuffer(),L=N.createFramebuffer(),X=new S_(N),Z=new Wy,se=new r1(N,Qe,T,Z,I,Se,X),pe=new v_(R),ve=new Eb(N),Ie=new h_(N,ve),B=new y_(N,ve,X,Ie),te=new T_(N,B,ve,Ie,X),G=new w_(N,I,se),ze=new d_(Z),fe=new Hy(R,pe,Qe,I,Ie,ze),ge=new h1(R,Z),me=new Xy,be=new $y(Qe),Ye=new l_(R,pe,T,te,b,c),Ke=new i1(R,te,I),ue=new u1(N,X,I,T),ye=new u_(N,Qe,X),oe=new M_(N,Qe,X),X.programs=fe.programs,R.capabilities=I,R.extensions=Qe,R.properties=Z,R.renderLists=me,R.shadowMap=Ke,R.state=T,R.info=X}Ve(),x!==Pn&&(E=new E_(x,t.width,t.height,o,s,r));let Oe=new of(R,N);this.xr=Oe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=Qe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Qe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(C){C!==void 0&&(ae=C,this.setSize(j,le,!1))},this.getSize=function(C){return C.set(j,le)},this.setSize=function(C,q,ie=!0){if(Oe.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,le=q,t.width=Math.floor(C*ae),t.height=Math.floor(q*ae),ie===!0&&(t.style.width=C+"px",t.style.height=q+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(j*ae,le*ae).floor()},this.setDrawingBufferSize=function(C,q,ie){j=C,le=q,ae=ie,t.width=Math.floor(C*ie),t.height=Math.floor(q*ie),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(x===Pn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(Ue)},this.setViewport=function(C,q,ie,$){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,q,ie,$),T.viewport(W.copy(Ue).multiplyScalar(ae).round())},this.getScissor=function(C){return C.copy(tt)},this.setScissor=function(C,q,ie,$){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,q,ie,$),T.scissor(ne.copy(tt).multiplyScalar(ae).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(C){T.setScissorTest(Le=C)},this.setOpaqueSort=function(C){Ae=C},this.setTransparentSort=function(C){Ge=C},this.getClearColor=function(C){return C.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,ie=!0){let $=0;if(C){let ee=!1;if(V!==null){let Pe=V.texture.format;ee=m.has(Pe)}if(ee){let Pe=V.texture.type,Ne=p.has(Pe),Ce=Ye.getClearColor(),ke=Ye.getClearAlpha(),He=Ce.r,nt=Ce.g,at=Ce.b;Ne?(v[0]=He,v[1]=nt,v[2]=at,v[3]=ke,N.clearBufferuiv(N.COLOR,0,v)):(y[0]=He,y[1]=nt,y[2]=at,y[3]=ke,N.clearBufferiv(N.COLOR,0,y))}else $|=N.COLOR_BUFFER_BIT}q&&($|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),w=C},this.dispose=function(){t.removeEventListener("webglcontextlost",zt,!1),t.removeEventListener("webglcontextrestored",At,!1),t.removeEventListener("webglcontextcreationerror",gi,!1),Ye.dispose(),me.dispose(),be.dispose(),Z.dispose(),pe.dispose(),te.dispose(),Ie.dispose(),ue.dispose(),fe.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",sd),Oe.removeEventListener("sessionend",rd),Ps.stop()};function zt(C){C.preventDefault(),ka("WebGLRenderer: Context Lost."),P=!0}function At(){ka("WebGLRenderer: Context Restored."),P=!1;let C=X.autoReset,q=Ke.enabled,ie=Ke.autoUpdate,$=Ke.needsUpdate,ee=Ke.type;Ve(),X.autoReset=C,Ke.enabled=q,Ke.autoUpdate=ie,Ke.needsUpdate=$,Ke.type=ee}function gi(C){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function bi(C){let q=C.target;q.removeEventListener("dispose",bi),Fg(q)}function Fg(C){Ng(C),Z.remove(C)}function Ng(C){let q=Z.get(C).programs;q!==void 0&&(q.forEach(function(ie){fe.releaseProgram(ie)}),C.isShaderMaterial&&fe.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,ie,$,ee,Pe){q===null&&(q=Me);let Ne=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ce=kg(C,q,ie,$,ee);T.setMaterial($,Ne);let ke=ie.index,He=1;if($.wireframe===!0){if(ke=B.getWireframeAttribute(ie),ke===void 0)return;He=2}let nt=ie.drawRange,at=ie.attributes.position,We=nt.start*He,_t=(nt.start+nt.count)*He;Pe!==null&&(We=Math.max(We,Pe.start*He),_t=Math.min(_t,(Pe.start+Pe.count)*He)),ke!==null?(We=Math.max(We,0),_t=Math.min(_t,ke.count)):at!=null&&(We=Math.max(We,0),_t=Math.min(_t,at.count));let Kt=_t-We;if(Kt<0||Kt===1/0)return;Ie.setup(ee,$,Ce,ie,ke);let Vt,yt=ye;if(ke!==null&&(Vt=ve.get(ke),yt=oe,yt.setIndex(Vt)),ee.isMesh)$.wireframe===!0?(T.setLineWidth($.wireframeLinewidth*De()),yt.setMode(N.LINES)):yt.setMode(N.TRIANGLES);else if(ee.isLine){let mn=$.linewidth;mn===void 0&&(mn=1),T.setLineWidth(mn*De()),ee.isLineSegments?yt.setMode(N.LINES):ee.isLineLoop?yt.setMode(N.LINE_LOOP):yt.setMode(N.LINE_STRIP)}else ee.isPoints?yt.setMode(N.POINTS):ee.isSprite&&yt.setMode(N.TRIANGLES);if(ee.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))yt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let mn=ee._multiDrawStarts,Fe=ee._multiDrawCounts,Fn=ee._multiDrawCount,dt=ke?ve.get(ke).bytesPerElement:1,Xn=Z.get($).currentProgram.getUniforms();for(let xi=0;xi<Fn;xi++)Xn.setValue(N,"_gl_DrawID",xi),yt.render(mn[xi]/dt,Fe[xi])}else if(ee.isInstancedMesh)yt.renderInstances(We,Kt,ee.count);else if(ie.isInstancedBufferGeometry){let mn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Fe=Math.min(ie.instanceCount,mn);yt.renderInstances(We,Kt,Fe)}else yt.render(We,Kt)};function id(C,q,ie){C.transparent===!0&&C.side===Dt&&C.forceSinglePass===!1?(C.side=an,C.needsUpdate=!0,Bo(C,q,ie),C.side=li,C.needsUpdate=!0,Bo(C,q,ie),C.side=Dt):Bo(C,q,ie)}this.compile=function(C,q,ie=null){ie===null&&(ie=C),S=be.get(ie),S.init(q),_.push(S),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),C!==ie&&C.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),S.setupLights();let $=new Set;return C.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Pe=ee.material;if(Pe)if(Array.isArray(Pe))for(let Ne=0;Ne<Pe.length;Ne++){let Ce=Pe[Ne];id(Ce,ie,ee),$.add(Ce)}else id(Pe,ie,ee),$.add(Pe)}),S=_.pop(),$},this.compileAsync=function(C,q,ie=null){let $=this.compile(C,q,ie);return new Promise(ee=>{function Pe(){if($.forEach(function(Ne){Z.get(Ne).currentProgram.isReady()&&$.delete(Ne)}),$.size===0){ee(C);return}setTimeout(Pe,10)}Qe.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let mh=null;function Ug(C){mh&&mh(C)}function sd(){Ps.stop()}function rd(){Ps.start()}let Ps=new _m;Ps.setAnimationLoop(Ug),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(C){mh=C,Oe.setAnimationLoop(C),C===null?Ps.stop():Ps.start()},Oe.addEventListener("sessionstart",sd),Oe.addEventListener("sessionend",rd),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;w!==null&&w.renderStart(C,q);let ie=Oe.enabled===!0&&Oe.isPresenting===!0,$=E!==null&&(V===null||ie)&&E.begin(R,V);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(q),q=Oe.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,q,V),S=be.get(C,_.length),S.init(q),S.state.textureUnits=se.getTextureUnits(),_.push(S),ce.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H.setFromProjectionMatrix(ce,ci,q.reversedDepth),J=this.localClippingEnabled,K=ze.init(this.clippingPlanes,J),M=me.get(C,A.length),M.init(),A.push(M),Oe.enabled===!0&&Oe.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&gh(Ne,q,-1/0,R.sortObjects)}gh(C,q,0,R.sortObjects),M.finish(),R.sortObjects===!0&&M.sort(Ae,Ge,q.reversedDepth),Re=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,Re&&Ye.addToRenderList(M,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),K===!0&&ze.beginShadows();let ee=S.state.shadowsArray;if(Ke.render(ee,C,q),K===!0&&ze.endShadows(),($&&E.hasRenderPass())===!1){let Ne=M.opaque,Ce=M.transmissive;if(S.setupLights(),q.isArrayCamera){let ke=q.cameras;if(Ce.length>0)for(let He=0,nt=ke.length;He<nt;He++){let at=ke[He];od(Ne,Ce,C,at)}Re&&Ye.render(C);for(let He=0,nt=ke.length;He<nt;He++){let at=ke[He];ad(M,C,at,at.viewport)}}else Ce.length>0&&od(Ne,Ce,C,q),Re&&Ye.render(C),ad(M,C,q)}V!==null&&U===0&&(se.updateMultisampleRenderTarget(V),se.updateRenderTargetMipmap(V)),$&&E.end(R),C.isScene===!0&&C.onAfterRender(R,C,q),Ie.resetDefaultState(),F=-1,Y=null,_.pop(),_.length>0?(S=_[_.length-1],se.setTextureUnits(S.state.textureUnits),K===!0&&ze.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?M=A[A.length-1]:M=null,w!==null&&w.renderEnd()};function gh(C,q,ie,$){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLightProbeGrid)S.pushLightProbeGrid(C);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||H.intersectsSprite(C)){$&&xe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ce);let Ne=te.update(C),Ce=C.material;Ce.visible&&M.push(C,Ne,Ce,ie,xe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||H.intersectsObject(C))){let Ne=te.update(C),Ce=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xe.copy(C.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),xe.copy(Ne.boundingSphere.center)),xe.applyMatrix4(C.matrixWorld).applyMatrix4(ce)),Array.isArray(Ce)){let ke=Ne.groups;for(let He=0,nt=ke.length;He<nt;He++){let at=ke[He],We=Ce[at.materialIndex];We&&We.visible&&M.push(C,Ne,We,ie,xe.z,at)}}else Ce.visible&&M.push(C,Ne,Ce,ie,xe.z,null)}}let Pe=C.children;for(let Ne=0,Ce=Pe.length;Ne<Ce;Ne++)gh(Pe[Ne],q,ie,$)}function ad(C,q,ie,$){let{opaque:ee,transmissive:Pe,transparent:Ne}=C;S.setupLightsView(ie),K===!0&&ze.setGlobalState(R.clippingPlanes,ie),$&&T.viewport(W.copy($)),ee.length>0&&ko(ee,q,ie),Pe.length>0&&ko(Pe,q,ie),Ne.length>0&&ko(Ne,q,ie),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function od(C,q,ie,$){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let We=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new xn(1,1,{generateMipmaps:!0,type:We?ei:Pn,minFilter:ui,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Pe=S.state.transmissionRenderTarget[$.id],Ne=$.viewport||W;Pe.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let Ce=R.getRenderTarget(),ke=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Pe),R.getClearColor(_e),Te=R.getClearAlpha(),Te<1&&R.setClearColor(16777215,.5),R.clear(),Re&&Ye.render(ie);let nt=R.toneMapping;R.toneMapping=zn;let at=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),K===!0&&ze.setGlobalState(R.clippingPlanes,$),ko(C,ie,$),se.updateMultisampleRenderTarget(Pe),se.updateRenderTargetMipmap(Pe),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let _t=0,Kt=q.length;_t<Kt;_t++){let Vt=q[_t],{object:yt,geometry:mn,material:Fe,group:Fn}=Vt;if(Fe.side===Dt&&yt.layers.test($.layers)){let dt=Fe.side;Fe.side=an,Fe.needsUpdate=!0,cd(yt,ie,$,mn,Fe,Fn),Fe.side=dt,Fe.needsUpdate=!0,We=!0}}We===!0&&(se.updateMultisampleRenderTarget(Pe),se.updateRenderTargetMipmap(Pe))}R.setRenderTarget(Ce,ke,He),R.setClearColor(_e,Te),at!==void 0&&($.viewport=at),R.toneMapping=nt}function ko(C,q,ie){let $=q.isScene===!0?q.overrideMaterial:null;for(let ee=0,Pe=C.length;ee<Pe;ee++){let Ne=C[ee],{object:Ce,geometry:ke,group:He}=Ne,nt=Ne.material;nt.allowOverride===!0&&$!==null&&(nt=$),Ce.layers.test(ie.layers)&&cd(Ce,q,ie,ke,nt,He)}}function cd(C,q,ie,$,ee,Pe){C.onBeforeRender(R,q,ie,$,ee,Pe),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ee.onBeforeRender(R,q,ie,$,C,Pe),ee.transparent===!0&&ee.side===Dt&&ee.forceSinglePass===!1?(ee.side=an,ee.needsUpdate=!0,R.renderBufferDirect(ie,q,$,ee,C,Pe),ee.side=li,ee.needsUpdate=!0,R.renderBufferDirect(ie,q,$,ee,C,Pe),ee.side=Dt):R.renderBufferDirect(ie,q,$,ee,C,Pe),C.onAfterRender(R,q,ie,$,ee,Pe)}function Bo(C,q,ie){q.isScene!==!0&&(q=Me);let $=Z.get(C),ee=S.state.lights,Pe=S.state.shadowsArray,Ne=ee.state.version,Ce=fe.getParameters(C,ee.state,Pe,q,ie,S.state.lightProbeGridArray),ke=fe.getProgramCacheKey(Ce),He=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,$.fog=q.fog;let nt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=pe.get(C.envMap||$.environment,nt),$.envMapRotation=$.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",bi),He=new Map,$.programs=He);let at=He.get(ke);if(at!==void 0){if($.currentProgram===at&&$.lightsStateVersion===Ne)return hd(C,Ce),at}else Ce.uniforms=fe.getUniforms(C),w!==null&&C.isNodeMaterial&&w.build(C,ie,Ce),C.onBeforeCompile(Ce,R),at=fe.acquireProgram(Ce,ke),He.set(ke,at),$.uniforms=Ce.uniforms;let We=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(We.clippingPlanes=ze.uniform),hd(C,Ce),$.needsLights=zg(C),$.lightsStateVersion=Ne,$.needsLights&&(We.ambientLightColor.value=ee.state.ambient,We.lightProbe.value=ee.state.probe,We.directionalLights.value=ee.state.directional,We.directionalLightShadows.value=ee.state.directionalShadow,We.spotLights.value=ee.state.spot,We.spotLightShadows.value=ee.state.spotShadow,We.rectAreaLights.value=ee.state.rectArea,We.ltc_1.value=ee.state.rectAreaLTC1,We.ltc_2.value=ee.state.rectAreaLTC2,We.pointLights.value=ee.state.point,We.pointLightShadows.value=ee.state.pointShadow,We.hemisphereLights.value=ee.state.hemi,We.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,We.spotLightMatrix.value=ee.state.spotLightMatrix,We.spotLightMap.value=ee.state.spotLightMap,We.pointShadowMatrix.value=ee.state.pointShadowMatrix),$.lightProbeGrid=S.state.lightProbeGridArray.length>0,$.currentProgram=at,$.uniformsList=null,at}function ld(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=ra.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function hd(C,q){let ie=Z.get(C);ie.outputColorSpace=q.outputColorSpace,ie.batching=q.batching,ie.batchingColor=q.batchingColor,ie.instancing=q.instancing,ie.instancingColor=q.instancingColor,ie.instancingMorph=q.instancingMorph,ie.skinning=q.skinning,ie.morphTargets=q.morphTargets,ie.morphNormals=q.morphNormals,ie.morphColors=q.morphColors,ie.morphTargetsCount=q.morphTargetsCount,ie.numClippingPlanes=q.numClippingPlanes,ie.numIntersection=q.numClipIntersection,ie.vertexAlphas=q.vertexAlphas,ie.vertexTangents=q.vertexTangents,ie.toneMapping=q.toneMapping}function Og(C,q){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;g.setFromMatrixPosition(q.matrixWorld);for(let ie=0,$=C.length;ie<$;ie++){let ee=C[ie];if(ee.texture!==null&&ee.boundingBox.containsPoint(g))return ee}return null}function kg(C,q,ie,$,ee){q.isScene!==!0&&(q=Me),se.resetTextureUnits();let Pe=q.fog,Ne=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?q.environment:null,Ce=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ot.workingColorSpace,ke=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,He=pe.get($.envMap||Ne,ke),nt=$.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,at=!!ie.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),We=!!ie.morphAttributes.position,_t=!!ie.morphAttributes.normal,Kt=!!ie.morphAttributes.color,Vt=zn;$.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Vt=R.toneMapping);let yt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,mn=yt!==void 0?yt.length:0,Fe=Z.get($),Fn=S.state.lights;if(K===!0&&(J===!0||C!==Y)){let Et=C===Y&&$.id===F;ze.setState($,C,Et)}let dt=!1;$.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Fn.state.version||Fe.outputColorSpace!==Ce||ee.isBatchedMesh&&Fe.batching===!1||!ee.isBatchedMesh&&Fe.batching===!0||ee.isBatchedMesh&&Fe.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Fe.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Fe.instancing===!1||!ee.isInstancedMesh&&Fe.instancing===!0||ee.isSkinnedMesh&&Fe.skinning===!1||!ee.isSkinnedMesh&&Fe.skinning===!0||ee.isInstancedMesh&&Fe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Fe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Fe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Fe.instancingMorph===!1&&ee.morphTexture!==null||Fe.envMap!==He||$.fog===!0&&Fe.fog!==Pe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ze.numPlanes||Fe.numIntersection!==ze.numIntersection)||Fe.vertexAlphas!==nt||Fe.vertexTangents!==at||Fe.morphTargets!==We||Fe.morphNormals!==_t||Fe.morphColors!==Kt||Fe.toneMapping!==Vt||Fe.morphTargetsCount!==mn||!!Fe.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(dt=!0):(dt=!0,Fe.__version=$.version);let Xn=Fe.currentProgram;dt===!0&&(Xn=Bo($,q,ee),w&&$.isNodeMaterial&&w.onUpdateProgram($,Xn,Fe));let xi=!1,is=!1,vr=!1,Mt=Xn.getUniforms(),Yt=Fe.uniforms;if(T.useProgram(Xn.program)&&(xi=!0,is=!0,vr=!0),$.id!==F&&(F=$.id,is=!0),Fe.needsLights){let Et=Og(S.state.lightProbeGridArray,ee);Fe.lightProbeGrid!==Et&&(Fe.lightProbeGrid=Et,is=!0)}if(xi||Y!==C){T.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Mt.setValue(N,"projectionMatrix",C.projectionMatrix),Mt.setValue(N,"viewMatrix",C.matrixWorldInverse);let rs=Mt.map.cameraPosition;rs!==void 0&&rs.setValue(N,re.setFromMatrixPosition(C.matrixWorld)),I.logarithmicDepthBuffer&&Mt.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Mt.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),Y!==C&&(Y=C,is=!0,vr=!0)}if(Fe.needsLights&&(Fn.state.directionalShadowMap.length>0&&Mt.setValue(N,"directionalShadowMap",Fn.state.directionalShadowMap,se),Fn.state.spotShadowMap.length>0&&Mt.setValue(N,"spotShadowMap",Fn.state.spotShadowMap,se),Fn.state.pointShadowMap.length>0&&Mt.setValue(N,"pointShadowMap",Fn.state.pointShadowMap,se)),ee.isSkinnedMesh){Mt.setOptional(N,ee,"bindMatrix"),Mt.setOptional(N,ee,"bindMatrixInverse");let Et=ee.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),Mt.setValue(N,"boneTexture",Et.boneTexture,se))}ee.isBatchedMesh&&(Mt.setOptional(N,ee,"batchingTexture"),Mt.setValue(N,"batchingTexture",ee._matricesTexture,se),Mt.setOptional(N,ee,"batchingIdTexture"),Mt.setValue(N,"batchingIdTexture",ee._indirectTexture,se),Mt.setOptional(N,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Mt.setValue(N,"batchingColorTexture",ee._colorsTexture,se));let ss=ie.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&G.update(ee,ie,Xn),(is||Fe.receiveShadow!==ee.receiveShadow)&&(Fe.receiveShadow=ee.receiveShadow,Mt.setValue(N,"receiveShadow",ee.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&q.environment!==null&&(Yt.envMapIntensity.value=q.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=d1()),is){if(Mt.setValue(N,"toneMappingExposure",R.toneMappingExposure),Fe.needsLights&&Bg(Yt,vr),Pe&&$.fog===!0&&ge.refreshFogUniforms(Yt,Pe),ge.refreshMaterialUniforms(Yt,$,ae,le,S.state.transmissionRenderTarget[C.id]),Fe.needsLights&&Fe.lightProbeGrid){let Et=Fe.lightProbeGrid;Yt.probesSH.value=Et.texture,Yt.probesMin.value.copy(Et.boundingBox.min),Yt.probesMax.value.copy(Et.boundingBox.max),Yt.probesResolution.value.copy(Et.resolution)}ra.upload(N,ld(Fe),Yt,se)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ra.upload(N,ld(Fe),Yt,se),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Mt.setValue(N,"center",ee.center),Mt.setValue(N,"modelViewMatrix",ee.modelViewMatrix),Mt.setValue(N,"normalMatrix",ee.normalMatrix),Mt.setValue(N,"modelMatrix",ee.matrixWorld),$.uniformsGroups!==void 0){let Et=$.uniformsGroups;for(let rs=0,_r=Et.length;rs<_r;rs++){let ud=Et[rs];ue.update(ud,Xn),ue.bind(ud,Xn)}}return Xn}function Bg(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function zg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,q,ie){let $=Z.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Z.get(C.texture).__webglTexture=q,Z.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ie,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let ie=Z.get(C);ie.__webglFramebuffer=q,ie.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,ie=0){V=C,O=q,U=ie;let $=null,ee=!1,Pe=!1;if(C){let Ce=Z.get(C);if(Ce.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(N.FRAMEBUFFER,Ce.__webglFramebuffer),W.copy(C.viewport),ne.copy(C.scissor),he=C.scissorTest,T.viewport(W),T.scissor(ne),T.setScissorTest(he),F=-1;return}else if(Ce.__webglFramebuffer===void 0)se.setupRenderTarget(C);else if(Ce.__hasExternalTextures)se.rebindTextures(C,Z.get(C.texture).__webglTexture,Z.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let nt=C.depthTexture;if(Ce.__boundDepthTexture!==nt){if(nt!==null&&Z.has(nt)&&(C.width!==nt.image.width||C.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(C)}}let ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Pe=!0);let He=Z.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(He[q])?$=He[q][ie]:$=He[q],ee=!0):C.samples>0&&se.useMultisampledRTT(C)===!1?$=Z.get(C).__webglMultisampledFramebuffer:Array.isArray(He)?$=He[ie]:$=He,W.copy(C.viewport),ne.copy(C.scissor),he=C.scissorTest}else W.copy(Ue).multiplyScalar(ae).floor(),ne.copy(tt).multiplyScalar(ae).floor(),he=Le;if(ie!==0&&($=k),T.bindFramebuffer(N.FRAMEBUFFER,$)&&T.drawBuffers(C,$),T.viewport(W),T.scissor(ne),T.setScissorTest(he),ee){let Ce=Z.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ce.__webglTexture,ie)}else if(Pe){let Ce=q;for(let ke=0;ke<C.textures.length;ke++){let He=Z.get(C.textures[ke]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ke,He.__webglTexture,ie,Ce)}}else if(C!==null&&ie!==0){let Ce=Z.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,ie)}F=-1},this.readRenderTargetPixels=function(C,q,ie,$,ee,Pe,Ne,Ce=0){if(!(C&&C.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Z.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke){T.bindFramebuffer(N.FRAMEBUFFER,ke);try{let He=C.textures[Ce],nt=He.format,at=He.type;if(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ce),!I.textureFormatReadable(nt)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!I.textureTypeReadable(at)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-$&&ie>=0&&ie<=C.height-ee&&N.readPixels(q,ie,$,ee,Se.convert(nt),Se.convert(at),Pe)}finally{let He=V!==null?Z.get(V).__webglFramebuffer:null;T.bindFramebuffer(N.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,q,ie,$,ee,Pe,Ne,Ce=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Z.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke)if(q>=0&&q<=C.width-$&&ie>=0&&ie<=C.height-ee){T.bindFramebuffer(N.FRAMEBUFFER,ke);let He=C.textures[Ce],nt=He.format,at=He.type;if(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ce),!I.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.bufferData(N.PIXEL_PACK_BUFFER,Pe.byteLength,N.STREAM_READ),N.readPixels(q,ie,$,ee,Se.convert(nt),Se.convert(at),0);let _t=V!==null?Z.get(V).__webglFramebuffer:null;T.bindFramebuffer(N.FRAMEBUFFER,_t);let Kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Hp(N,Kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Pe),N.deleteBuffer(We),N.deleteSync(Kt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,ie=0){let $=Math.pow(2,-ie),ee=Math.floor(C.image.width*$),Pe=Math.floor(C.image.height*$),Ne=q!==null?q.x:0,Ce=q!==null?q.y:0;se.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,ie,0,0,Ne,Ce,ee,Pe),T.unbindTexture()},this.copyTextureToTexture=function(C,q,ie=null,$=null,ee=0,Pe=0){let Ne,Ce,ke,He,nt,at,We,_t,Kt,Vt=C.isCompressedTexture?C.mipmaps[Pe]:C.image;if(ie!==null)Ne=ie.max.x-ie.min.x,Ce=ie.max.y-ie.min.y,ke=ie.isBox3?ie.max.z-ie.min.z:1,He=ie.min.x,nt=ie.min.y,at=ie.isBox3?ie.min.z:0;else{let Yt=Math.pow(2,-ee);Ne=Math.floor(Vt.width*Yt),Ce=Math.floor(Vt.height*Yt),C.isDataArrayTexture?ke=Vt.depth:C.isData3DTexture?ke=Math.floor(Vt.depth*Yt):ke=1,He=0,nt=0,at=0}$!==null?(We=$.x,_t=$.y,Kt=$.z):(We=0,_t=0,Kt=0);let yt=Se.convert(q.format),mn=Se.convert(q.type),Fe;q.isData3DTexture?(se.setTexture3D(q,0),Fe=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(se.setTexture2DArray(q,0),Fe=N.TEXTURE_2D_ARRAY):(se.setTexture2D(q,0),Fe=N.TEXTURE_2D),T.activeTexture(N.TEXTURE0),T.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),T.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),T.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);let Fn=T.getParameter(N.UNPACK_ROW_LENGTH),dt=T.getParameter(N.UNPACK_IMAGE_HEIGHT),Xn=T.getParameter(N.UNPACK_SKIP_PIXELS),xi=T.getParameter(N.UNPACK_SKIP_ROWS),is=T.getParameter(N.UNPACK_SKIP_IMAGES);T.pixelStorei(N.UNPACK_ROW_LENGTH,Vt.width),T.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Vt.height),T.pixelStorei(N.UNPACK_SKIP_PIXELS,He),T.pixelStorei(N.UNPACK_SKIP_ROWS,nt),T.pixelStorei(N.UNPACK_SKIP_IMAGES,at);let vr=C.isDataArrayTexture||C.isData3DTexture,Mt=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let Yt=Z.get(C),ss=Z.get(q),Et=Z.get(Yt.__renderTarget),rs=Z.get(ss.__renderTarget);T.bindFramebuffer(N.READ_FRAMEBUFFER,Et.__webglFramebuffer),T.bindFramebuffer(N.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let _r=0;_r<ke;_r++)vr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Z.get(C).__webglTexture,ee,at+_r),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Z.get(q).__webglTexture,Pe,Kt+_r)),N.blitFramebuffer(He,nt,Ne,Ce,We,_t,Ne,Ce,N.DEPTH_BUFFER_BIT,N.NEAREST);T.bindFramebuffer(N.READ_FRAMEBUFFER,null),T.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ee!==0||C.isRenderTargetTexture||Z.has(C)){let Yt=Z.get(C),ss=Z.get(q);T.bindFramebuffer(N.READ_FRAMEBUFFER,z),T.bindFramebuffer(N.DRAW_FRAMEBUFFER,L);for(let Et=0;Et<ke;Et++)vr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Yt.__webglTexture,ee,at+Et):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Yt.__webglTexture,ee),Mt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ss.__webglTexture,Pe,Kt+Et):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ss.__webglTexture,Pe),ee!==0?N.blitFramebuffer(He,nt,Ne,Ce,We,_t,Ne,Ce,N.COLOR_BUFFER_BIT,N.NEAREST):Mt?N.copyTexSubImage3D(Fe,Pe,We,_t,Kt+Et,He,nt,Ne,Ce):N.copyTexSubImage2D(Fe,Pe,We,_t,He,nt,Ne,Ce);T.bindFramebuffer(N.READ_FRAMEBUFFER,null),T.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Mt?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Fe,Pe,We,_t,Kt,Ne,Ce,ke,yt,mn,Vt.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(Fe,Pe,We,_t,Kt,Ne,Ce,ke,yt,Vt.data):N.texSubImage3D(Fe,Pe,We,_t,Kt,Ne,Ce,ke,yt,mn,Vt):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Pe,We,_t,Ne,Ce,yt,mn,Vt.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Pe,We,_t,Vt.width,Vt.height,yt,Vt.data):N.texSubImage2D(N.TEXTURE_2D,Pe,We,_t,Ne,Ce,yt,mn,Vt);T.pixelStorei(N.UNPACK_ROW_LENGTH,Fn),T.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt),T.pixelStorei(N.UNPACK_SKIP_PIXELS,Xn),T.pixelStorei(N.UNPACK_SKIP_ROWS,xi),T.pixelStorei(N.UNPACK_SKIP_IMAGES,is),Pe===0&&q.generateMipmaps&&N.generateMipmap(Fe),T.unbindTexture()},this.initRenderTarget=function(C){Z.get(C).__webglFramebuffer===void 0&&se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?se.setTextureCube(C,0):C.isData3DTexture?se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?se.setTexture2DArray(C,0):se.setTexture2D(C,0),T.unbindTexture()},this.resetState=function(){O=0,U=0,V=null,T.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Sn=[{dpr:2,ms:2,sh:1,bl:5,tris:220},{dpr:1.6,ms:2,sh:1,bl:5,tris:190},{dpr:1.4,ms:0,sh:2,bl:5,tris:160},{dpr:1.2,ms:0,sh:2,bl:4,tris:130},{dpr:1.05,ms:0,sh:3,bl:3,tris:100},{dpr:.85,ms:0,sh:0,bl:0,tris:75}],p1="vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; float p = max( color.r, max( color.g, color.b ) ); color = mix( color, vec3( p ), smoothstep( 1.1, 9., p ) * .6 ) * .74; color = clamp( ( color * ( 2.51 * color + .03 ) ) / ( color * ( 2.43 * color + .59 ) + .14 ), 0., 1. ); return mix( color, color * color * ( 3. - 2. * color ), .12 ); }",m1=new rn(2,2),g1="varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",cf=(i,e,t={})=>new $e(m1,new hn({vertexShader:g1,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,...t})),b1="vec3 lensApply(sampler2D s, sampler2D l, vec2 u){ return texture2D(s, u).rgb; }";function Em(i,e,{rung:t=0,safe:n=!1}={}){let s=new Kl({canvas:i,antialias:n,powerPreference:"high-performance",stencil:!1}),r=s.getContext(),a=r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float")?ei:0;if(a||(n=!0),n){let F=it;F.tonemapping_pars_fragment=F.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\( vec3 color \) \{[^}]*\}/,p1),hn.prototype.onBeforeCompile=Y=>{/colorspace_fragment|tonemapping_fragment/.test(Y.fragmentShader)||(Y.fragmentShader=Y.fragmentShader.replace(/\}\s*$/,`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`))}}s.outputColorSpace=n?Rt:un,s.toneMapping=n?go:zn,s.shadowMap.enabled=!n,s.shadowMap.autoUpdate=!1,s.shadowMap.type=rr,s.info.autoReset=!1;let o=new qs;o.background=new we("#223a46");let c=new Zt(56,2,.12,900);c.rotation.order="YXZ";let l=new qs,h=new Zt(56,2,.03,12);h.layers.enable(3);let u={R:s,scene:o,cam:c,handScene:l,handCam:h,hands:!1,W:844,H:390,dpr:1,rung:Math.min(Sn.length-1,t),safe:n,rot:!1,time:0,frame:0,sun:null,lens:null,grade:{exposure:1,vignette:.22,bloom:.24,warm:0,sat:1.05,fade:0,fadeCol:new we("#05090c"),contrast:.12,mist:0}};u.half=n?null:a;let f=0;if(!n)try{f=Math.max(0,...r.getInternalformatParameter(r.RENDERBUFFER,r.RGBA16F,r.SAMPLES))}catch{}let d={type:a,minFilter:Ct,magFilter:Ct,depthBuffer:!1},b=null,x=[],m=new Ii(-1,1,1,-1,0,1),p=new qs,v=cf(`uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 u;
    vec3 s(vec2 o){ vec3 c = min(texture2D(t, u + o * px).rgb, vec3(24.)); if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1.1, 2.8, l); c /= 1. + l * .12; } return c; }
    void main(){ vec3 c = s(vec2(0.)) * .25 + (s(vec2(-1.,-1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,1.)) + s(vec2(1.,1.))) * .125 + (s(vec2(-2.,0.)) + s(vec2(2.,0.)) + s(vec2(0.,-2.)) + s(vec2(0.,2.))) * .0625; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},px:{value:new de},first:{value:0}}),y=cf(`uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u;
    void main(){ vec3 c = texture2D(t, u).rgb * .25 + (texture2D(t, u + px * vec2(1.,0.)).rgb + texture2D(t, u - px * vec2(1.,0.)).rgb + texture2D(t, u + px * vec2(0.,1.)).rgb + texture2D(t, u - px * vec2(0.,1.)).rgb) * .125
      + (texture2D(t, u + px).rgb + texture2D(t, u - px).rgb + texture2D(t, u + px * vec2(1.,-1.)).rgb + texture2D(t, u + px * vec2(-1.,1.)).rgb) * .0625; gl_FragColor = vec4(c * k, 1.); }`,{t:{value:null},px:{value:new de},k:{value:1}},{blending:Bn,transparent:!0}),g=F=>`uniform sampler2D t, b, L; uniform float ex, vig, bl, warm, sat, fade, time, lensOn, ct, mist; uniform vec3 fc; uniform vec2 px; varying vec2 u;
    ${F}
    vec3 film(vec3 x){ float p = max(x.r, max(x.g, x.b)); x = mix(x, vec3(p), smoothstep(1.1, 9., p) * .6); x *= .74; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); }
    void main(){
      vec3 c = lensOn > .5 ? lensApply(t, L, u) : texture2D(t, u).rgb, g = texture2D(b, u).rgb;
      c += g * bl; c = mix(c, vec3(.62, .74, .78), mist * .5); vec2 q = u - .5; float v = dot(q * vec2(.9, 1.), q * vec2(.9, 1.)); c *= 1. - vig * smoothstep(.06, .5, v) * 1.4;
      c *= ex; c *= mix(vec3(1.), vec3(1.07, 1., .88), warm);
      c = film(c); float l = dot(c, vec3(.2126, .7152, .0722)); c = max(vec3(0.), mix(vec3(l), c, sat)); c = mix(c, c * c * (3. - 2. * c), ct);
      c = mix(c, fc, fade);
      gl_FragColor = vec4(mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c)) + (h(u * 731. + time) - .5) * .010, 1.);
    }`,M=new Ti(new Uint8Array([128,128,0,0]),1,1);M.needsUpdate=!0;let S=cf(g(b1),{t:{value:null},b:{value:null},L:{value:M},lensOn:{value:0},ex:{value:1},vig:{value:.3},bl:{value:.6},warm:{value:0},sat:{value:1},fade:{value:0},ct:{value:.1},mist:{value:0},fc:{value:null},time:{value:0},px:{value:new de}});u.setLens=F=>{u.lens=F,F&&F.glsl&&(S.material.fragmentShader=g(F.glsl),Object.assign(S.material.uniforms,F.uniforms||{}),S.material.needsUpdate=!0)};let A=(F,Y)=>{p.children.length=0,p.children.push(F),s.setRenderTarget(Y),s.render(p,m)};function _(){if(n)return;let F=Sn[u.rung],Y=Math.max(2,Math.round(u.W*u.dpr)),W=Math.max(2,Math.round(u.H*u.dpr));b&&b.dispose(),x.forEach(_e=>_e.dispose()),x.length=0,b=new xn(Y,W,{...d,depthBuffer:!0,samples:Math.min(f,F.ms*(u.touch?1:2))});let ne=Y>>1,he=W>>1;for(let _e=0;_e<Math.max(1,F.bl)&&he>6;_e++)x.push(new xn(ne,he,d)),ne>>=1,he>>=1}u.touch=as.touch;let E=-1;u.resize=F=>{fd(e);let Y=E!==as.n,W=as.W,ne=as.H,he=Math.sqrt(19e5/(W*ne)),_e=Math.min(devicePixelRatio||1,2,Sn[u.rung].dpr,Math.max(1,he));return!F&&!Y&&_e===u.dpr?!1:(E=as.n,u.W=W,u.H=ne,u.dpr=_e,u.rot=as.rot,s.setPixelRatio(_e),s.setSize(W,ne,!1),i.style.width=W+"px",i.style.height=ne+"px",c.aspect=h.aspect=W/ne,u.fov=2*Math.atan(Math.max(Math.tan(28*Math.PI/180),Math.tan(43.6*Math.PI/180)/(W/ne)))*180/Math.PI,c.fov=u.fov,h.fov=Math.min(56,u.fov),c.updateProjectionMatrix(),h.updateProjectionMatrix(),_(),u.onResize&&u.onResize(W,ne),!0)},u.px=F=>u.rot?F.clientY:F.clientX,u.py=F=>u.rot?as.iw-F.clientX:F.clientY;let R=null,P=-1;u.render=F=>{u.time+=F;let Y=u.grade,W=Sn[u.rung].sh;if(!n&&W&&u.frame++%W===0&&(s.shadowMap.needsUpdate=!0),n&&(s.toneMappingExposure=Y.exposure),s.setRenderTarget(n?null:b),s.render(o,c),u.hands){s.autoClear=!1,s.clearDepth();let j=s.shadowMap.enabled;s.shadowMap.enabled=!1,l.environment=o.environment,s.render(l,h),s.shadowMap.enabled=j,s.autoClear=!0}if(n){R||(R=document.createElement("div"),R.style.cssText="position:absolute;inset:0;pointer-events:none;background:#05090c;opacity:0",i.after(R));let j=Math.round(Y.fade*50)/50;j!==P&&(P=j,R.style.opacity=j);return}let ne=b;if(Sn[u.rung].bl&&x.forEach((j,le)=>{v.material.uniforms.t.value=ne.texture,v.material.uniforms.first.value=le?0:1,v.material.uniforms.px.value.set(1/ne.width,1/ne.height),A(v,j),ne=j}),Sn[u.rung].bl){s.autoClear=!1;for(let j=x.length-1;j>0;j--)y.material.uniforms.t.value=x[j].texture,y.material.uniforms.px.value.set(1/x[j].width,1/x[j].height),y.material.uniforms.k.value=.85,A(y,x[j-1]);s.autoClear=!0}let he=S.material.uniforms,_e=u.lens,Te=_e&&_e.active&&_e.texture;he.t.value=b.texture,he.b.value=x[0].texture,he.lensOn.value=Te?1:0,he.L.value=Te?_e.texture:M,he.ex.value=Y.exposure,he.vig.value=Y.vignette,he.bl.value=Sn[u.rung].bl?Y.bloom:0,he.warm.value=Y.warm,he.sat.value=Y.sat,he.fade.value=Y.fade,he.fc.value=Y.fadeCol,he.ct.value=Y.contrast,he.mist.value=Y.mist,he.time.value=u.time%10,A(S,null)};let w=u.eye={x:0,y:1.66,z:6,yaw:0,pitch:-.3,bob:0,v:0,shake:0,kick:0,kv:0,zoom:0,roll:0,pit:0,sway:0,sv:0},k=new xt,z=new xt,L=new fn(0,0,0,"YXZ"),O=new fn(0,0,0,"XYZ"),U={pos:new D,quat:new xt,fov:56},V=new D;return u.shake=F=>{w.shake=Math.min(1.6,Math.max(w.shake,F))},u.kick=F=>{w.kv-=F},u.playPose=(F,Y,W,ne)=>{w.x=Y.x,w.z=Y.z,w.yaw=Y.yaw,w.pitch=Y.pitch,w.v+=(Y.v-w.v)*Math.min(1,F*8),w.bob=Y.walked*2.3,w.shake*=Math.exp(-F*5.5),w.kv+=(-w.kick*190-w.kv*20)*F,w.kick+=w.kv*F,w.roll+=(W.roll-w.roll)*Math.min(1,F*6),w.pit+=(W.pitch-w.pit)*Math.min(1,F*6),w.sv+=((-W.roll*.55-w.sway)*26-w.sv*6.5)*F,w.sway+=w.sv*F;let he=Math.min(1,w.v/3),_e=w.shake*w.shake,Te=u.time*27,j=le=>Math.sin(Te*1.31+le)*.6+Math.sin(Te*2.17+le*2.3)*.4;return U.pos.set(w.x+w.sway*.16+j(1)*_e*.05,w.y-Math.abs(Math.sin(w.bob))*.042*he+.02*he+j(2)*_e*.06,w.z),k.setFromEuler(O.set(-w.pit*ne,0,w.roll*ne)),z.setFromEuler(L.set(w.pitch+w.kick+j(3)*_e*.022,w.yaw+j(4)*_e*.016,Math.cos(w.bob)*.004*he+j(5)*_e*.02+w.sway*.04)),U.quat.copy(k).multiply(z),u.recoil&&(U.pos.add(V.copy(u.recoil.pos).applyQuaternion(U.quat)),u.recoil.lean&&U.pos.add(u.recoil.lean),U.quat.multiply(k.setFromEuler(L.set(u.recoil.rot.x,u.recoil.rot.y,u.recoil.rot.z)))),U.fov=u.fov-w.zoom*6,U},u.apply=F=>{c.position.copy(F.pos),c.quaternion.copy(F.quat),Math.abs(c.fov-F.fov)>.01&&(c.fov=F.fov,c.updateProjectionMatrix()),c.updateMatrixWorld()},u.setRung=F=>{u.rung=Math.max(0,Math.min(Sn.length-1,F)),u.sun&&(u.sun.shadow.intensity=Sn[u.rung].sh?1:0),u.resize(!0)},u.resize(!0),u}var Tt={frames:30,span:1.6,keep:90,slow:21,fast:17.9,logic:.55,minor:.2,spare:9.5,heavier:1.7,settle:.8,gain:.06,idle:.62,block:[120,1800],wait:[10,300],again:2,watch:4,force:[5,11],smooth:{rung:3,load:1}},lf=i=>{let e=Float64Array.from(i).sort();return e.length?e[e.length>>1]:0};function Rm({saved:i,mem:e,cores:t,phone:n,bench:s=1}={},{rungs:r,loads:a}){if(i&&i.rung<r&&i.load<a)return{rung:i.rung,load:i.load,why:"saved"};let o=0;e&&(o=e<=2?3:e<=3?2:e<=4?1:0),n==="android"&&t&&t<=4&&(o=Math.max(o,2));let c=s<2?0:s<3.4?1:2;return c===2&&(o=Math.max(o,1)),{rung:Math.min(o,r-1),load:Math.min(c,a-1),why:"mem "+(e||"?")+", cores "+(t||"?")+", cpu x"+s.toFixed(1)}}function Cm({rungs:i,loads:e,rung:t=0,load:n=0,mode:s="auto"}){let r={rung:t,load:n,mode:s,ms:0,cpu:0,gpu:0,capped:!1,wait:Tt.wait[0],tries:0},a=[],o=[],c=[],l={rung:i-1,load:e-1},h={rung:0,load:0},u={rung:Tt.block[0],load:Tt.block[0]},f=[],d=0,b=0,x=0,m=0,p=null,v=null,y=null,g=[],M=()=>{g=[];for(let R=0;R<r.rung;R++)g.push("rung");for(let R=0;R<r.load;R++)g.push("load")},S=()=>{a.length=o.length=c.length=0,d=0},A=(R,P)=>{if(r[R]+=P,P>0)g.push(R);else{let w=g.lastIndexOf(R);w>=0&&g.splice(w,1)}},_=(R,P)=>(r.tries++,b=P+Tt.settle,x=m=0,S(),{rung:r.rung,load:r.load,why:R});M();function E({t:R,gap:P,cpu:w,gpu:k=0,live:z,heavy:L=!0,free:O=!0}){if(!z||P>250)return d&&S(),x=0,null;if(R<b||(a.push(P),o.push(w),k>0&&c.push(k),c.length>12&&c.shift(),d+=P/1e3,a.length>Tt.keep&&(a.shift(),o.shift()),a.length<Tt.frames||d<Tt.span))return null;let U=r.ms=lf(a),V=r.cpu=lf(o),F=r.gpu=c.length>2?lf(c):0;r.capped=U>Tt.slow&&F>0&&Math.max(F,V)<U*Tt.idle;let Y=U>Tt.slow&&!r.capped;if(L&&y&&(y.load===r.load-1&&(f[y.load]=Math.min(3,Math.max(1.05,y.c/V))),y=null),r.mode==="rich")return null;if(v){if(Y){let Te=v.k;return v=null,r.wait=Math.min(Tt.wait[1],r.wait*Tt.again),A(Te,1),_("too early: "+Te+" back, wait "+r.wait+" s",R)}R>v.till&&(v=null,r.wait=Tt.wait[0])}if(Y){if(m=0,p){if(1-U/p.ms>=Tt.gain)p=null;else if(r[p.k]>=l[p.k]){let{k:ae,from:Ae}=p;for(p=null,h[ae]=R+u[ae],u[ae]=Math.min(Tt.block[1],u[ae]*5);r[ae]>Ae;)A(ae,-1);return _("no gain: "+ae+" as it was",R)}}let Te=ae=>r[ae]<l[ae]&&R>=h[ae],j=V>U*Tt.logic?Te("load")?"load":"rung":Te("rung")?"rung":V>U*Tt.minor?"load":null;if(!j||!Te(j))return null;x||(x=R);let le=R-x;return!O&&le<Tt.force[1]&&!(O!==null&&le>=Tt.force[0]&&O==="hand")?null:(p=p&&p.k===j?p:{k:j,from:r[j],ms:U},y=j==="load"&&L?{load:r.load,c:V}:null,A(j,1),_("slow "+U.toFixed(1)+" ms, cpu "+V.toFixed(1),R))}x=0,p=null;let W=U<=Tt.fast||r.capped;if(r.mode!=="auto"||!W||!L||!g.length)return(!W||!L)&&(m=0),null;if(m||(m=R),R-m<r.wait||O!==!0)return null;let ne=Te=>V*(f[Te]??Tt.heavier)<=Tt.spare,he=g.at(-1);if(he==="load"&&!ne(r.load-1)&&(he=g.includes("rung")?"rung":null),!he)return m=R,null;A(he,-1);let _e=_("spare: "+he+" up",R);return v={k:he,till:R+Tt.settle+Tt.watch},_e}return{frame:E,get rung(){return r.rung},get load(){return r.load},state:r,reset(){S(),b=x=m=0,p=null},fall(R,P=0){let w=Math.min(l.rung,r.rung+R);for(;r.rung<w;)A("rung",1);return v=p=null,_("gl lost",P)},mode(R){return r.mode=R,R==="rich"?r.rung=r.load=0:R==="smooth"&&(r.rung=Math.max(r.rung,Math.min(l.rung,Tt.smooth.rung)),r.load=Math.max(r.load,Math.min(l.load,Tt.smooth.load))),M(),v=p=null,h.rung=h.load=0,r.wait=Tt.wait[0],S(),{rung:r.rung,load:r.load,why:"player: "+R}},keep(){return v?null:{rung:r.rung,load:r.load}}}}var hf=`
 varying vec3 P;
 varying vec2 U;
 void main(){
   U=uv;
   P=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`;function di(i,e,t=hf,n={}){return new hn({uniforms:i,fragmentShader:e,vertexShader:t,...n})}var Zl=`
 uniform float seconds, flare;
 uniform vec3 day, sunTint;
 varying vec3 P;
 varying vec2 U;
 float sq(float x){return x*x;}
 float sat(float x){return clamp(x,0.,1.);}
`;function $l(i,e){return di({...i,tint:{value:new we},power:{value:0},...e},Zl+`
    varying vec4 tile;
    uniform sampler2D trim,banner,paving;
    uniform vec3 tint;
    uniform float power;
    void main(){
      vec3 n=normalize(cross(dFdx(P),dFdy(P)));
      vec3 v=normalize(cameraPosition-P);
      float mat=floor(tile.z+.5);
      float atlas=mat<3.5?mat:(mat>6.5?0.:2.);
      vec2 uv=vec2(tile.x,1.-.25*(atlas+.024+.952*tile.y));
      vec3 base=texture2D(trim,uv).rgb;
      float metal=mat==2.?1.:sat(base.r*1.7-base.b);
      if(mat==7.)base=texture2D(banner,tile.xy).rgb;
      if(mat==8.){
        vec2 st=vec2(P.x+P.z*.78,P.y);
        base=texture2D(paving,st*vec2(.21,.105)).rgb*.81+base*.29;
      }
      if(mat==5.)base=(tint*.76+vec3(.025))*(.34+.68*base.r);
      float up=.56+.44*n.y;
      float side=abs(P.x);
      float sky=sat(.5-dot(n,normalize(vec3(P.x,2.,P.z+9.)))*.5);
      float gate=1.-smoothstep(2.8,6.6,side);
      float spill=(.24+up*.58+sky*.4)*mix(.53,1.,gate);
      float ao=.4+.6*smoothstep(-.48,.61,P.y);
      ao*=1.-.47*smoothstep(4.5,9.,P.y);
      vec3 light=day*spill*ao;
      
      vec3 lamp=vec3(3.43,1.63,6.8);
      float d=distance(abs(P-vec3(0.,0.,.58)),lamp);
      float f=.97+.056*sin(7.*seconds+P.z)+.037*sin(11.*seconds+P.x);
      float lava=smoothstep(3.85,4.87,side)*(1.-smoothstep(5.8,8.5,side));
      float red=f*(1.9/(.23+d*d*3.)+lava*(.045+1.6*max(.14,.55-.55*n.y)/(.52+sq(P.y+.22)*2.)));
      light+=vec3(1.,.254,.049)*red;
      light+=vec3(.06,.046,.048);
      light+=sunTint*pow(sky,5.)*sat((1.-P.z)*.18)*.96;
      vec3 reflectDir=reflect(-v,n);
      float roof=smoothstep(.15,.55,reflectDir.y);
      float gold=smoothstep(.87,.98,-reflectDir.z);
      float gloss=pow(1.-sat(dot(v,n)),3.);
      vec3 glint=(.032+.37*metal)*(.1+roof*.35+gold*1.8+gloss)*mix(day,sunTint,.53);
      vec3 c=base*light*(1.-metal*.36)+glint*(base+.11);
      c*=tile.w;
      if(mat==4.)c=vec3(4.,1.19,.12)*f;
      if(mat==6.)c=.017*base+tint*power*(.85+.22*base.r);
      if(mat==5.)c+=tint*power*.18;
      if(mat==1.)c+=.061*power*base*tint;
      float air=sat((length(P-cameraPosition)-3.)*.075);
      c+=vec3(.021,.052,.09)*day*air*(.48+gate*.6);
      gl_FragColor=vec4(c,1.);
    }`,hf.replace("void main(){","attribute vec4 stone; varying vec4 tile; void main(){tile=stone;"),{side:Dt})}function Pm(i,e){let t=new co;return t.onBeforeCompile=n=>{Object.assign(n.uniforms,i,{energy:{value:e}}),n.vertexShader=`varying vec3 P;
`+n.vertexShader.replace("#include <project_vertex>",`
      P=(modelMatrix*vec4(transformed,1.)).xyz;
      #include <project_vertex>`),n.fragmentShader=Zl+`
      uniform sampler2D paving,trim;
      uniform float energy[6];
      vec3 pool(vec2 p,vec3 color,float strength){
        float r=dot(p,p);
        float core=sat(1.-r*1.05);
        return (core*core+.12/(.16+r*r))*color*strength;
      }
    `+n.fragmentShader.replace("#include <opaque_fragment>",`
      float shd=1.;
      #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
        DirectionalLightShadow ds=directionalLightShadows[0];
        shd=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,vDirectionalShadowCoord[0]):1.;
      #endif
      vec2 p=P.xz;
      vec2 uvStone=p/6.4+.447;
      vec3 albedo=texture2D(paving,uvStone).rgb;
      float rough=albedo.g;
      vec2 q=p+vec2(0.,.5);
      float r=length(q);
      
      float a=atan(q.y,q.x);
      float sector=abs(fract(a*3.81972+.5)-.5);
      float ring=max(1.-smoothstep(.043,.061,abs(r-3.)),1.-smoothstep(.009,.025,abs(r-3.19)));
      ring=max(ring,1.-smoothstep(.09,.11,abs(r-3.1)+sector*.52));
      ring=max(ring,1.-smoothstep(.018,.034,abs(r-1.39)));
      float border=abs(abs(p.x)-3.83);
      ring=max(ring,1.-smoothstep(.018,.034,border));
      albedo=mix(albedo,vec3(.43,.198,.043)*(.22+6.*rough)*(.84+.19*sin(r*152.+.3)),ring*.89);
      
      vec2 s=vec2(p.x-.32*(p.y+7.),p.y);
      float sun=(1.-smoothstep(2.7,3.54,abs(s.x)))*(1.-smoothstep(-2.8,-1.3,s.y+s.x*s.x*.125));
      float window=1.-smoothstep(1.7,5.1,length(q*vec2(1.,.78)));
      float edge=smoothstep(2.96,4.37,abs(p.x));
      vec3 floorLight=day*(.63+.58*window+.29*sun)+sunTint*(.83*sun+.12*window);
      vec3 c=albedo*floorLight*(.39+.61*shd);
      vec3 v=normalize(cameraPosition-P);
      float refl=sq(1.-v.y)*smoothstep(.38,1.,v.z);
      float arch=1.-smoothstep(2.6,5.2,abs(p.x-v.x*(p.y+7.)));
      c+=day*refl*(.12+arch*.38)*(.18+rough*3.)*(.08+shd*.92);
      vec3 ember=vec3(.91,.17,.025)*edge*edge*(.09+rough);
      `+Nt.map(({x:s,z:r},a)=>{let o=new we(It[a].color);return"ember+=pool(p-vec2("+s*.79+","+r+"),vec3("+o.toArray().map(c=>c.toFixed(5)).join(",")+"),energy["+a+"])*(.047+rough);"}).join(`
`)+`
      c+=ember;
      c*=1.-.48*smoothstep(6.7,8.51,p.y);
      outgoingLight=c;
      #include <opaque_fragment>`)},t}function Im(i,e){return di({...i,energy:{value:e}},Zl+`
    uniform float energy[6];
    uniform sampler2D magma;
    void main(){
      vec2 uv=vec2(P.x,P.z-seconds*.3)/3.;
      vec3 lava=texture2D(magma,uv+vec2(.02*sin(P.z*4.-seconds*1.3),.015*sin(P.x*5.+seconds))).rgb;
      float row=clamp(floor((P.z+6.05)/3.8),0.,2.);
      float intensity=energy[int(row)*2+int(P.x>0.)];
      float wave=1.-smoothstep(.76,1.79,abs(P.z+4.15-row*3.8));
      float pulse=.84+.1*sin(seconds*2.7+P.x+P.z)+flare*.65+.46*wave*max(0.,intensity-1.);
      vec3 c=mix(lava,lava*lava,.39)*vec3(1.97,1.25,1.35)+vec3(.24,.019,.004);
      gl_FragColor=vec4(c*pulse,1.);
    }`)}function Lm(i){return di(i,Zl+`
    uniform sampler2D horizon;
    uniform vec3 sky, sunlight;
    uniform float weather;
    void main(){
      vec3 dir=normalize(P-cameraPosition);
      vec2 uv=vec2(.79+atan(dir.x,-dir.z)*.76,.443+dir.y*1.65);
      vec3 c=texture2D(horizon,uv).rgb;
      vec2 east=vec2(uv.x-.964,uv.y*.94);
      c=mix(c,texture2D(horizon,east).rgb,smoothstep(.957,1.022,uv.x));
      c=mix(c,vec3(.39,.73,.92),1.-smoothstep(-.024,.12,uv.y));
      float alt=smoothstep(.22,.46,dir.y);
      c=mix(c,vec3(.007,.11,.38),alt);
      if(weather==2.)c=mix(c,vec3(dot(c,vec3(.25,.62,.13))),.63);
      c*=sky;
      c+=sunlight*pow(max(0.,1.-abs(dir.y)*2.85),6.)*.45;
      vec2 samplePt=dir.xy-vec2(-.142,.119);
      float d=length(samplePt);
      float k=step(dir.z,0.);
      c+=k*(4.7*(1.-smoothstep(.033,.035,d))+.096/(.034+55.*d*d))*sunTint;
      if(weather==3.)c*=.81+.12*sin(seconds*.41);
      if(weather>3.5){
        float x=dir.x+seconds*.036;
        float band=.11+.06*sin(6.*x)+.09*sin(2.4*x);
        float curtain=smoothstep(.0,.017,dir.y-band)*(1.-smoothstep(.017,.218,dir.y-band));
        c+=vec3(.037,.5,.34)*curtain*(.6+.12*sin(40.*x)+.24*sin(19.*x)+.064*cos(170.*x));
        vec2 st=dir.xy*92.;
        float n=fract(sin(dot(floor(st),vec2(123.4,1.93)))*24131.18);
        c+=step(.953,n)*smoothstep(.07,.22,dir.y)*(1.-smoothstep(.03,.24,length(fract(st)-.5)));
      }
      c+=flare*vec3(.77,.49,.21);
      gl_FragColor=vec4(c,1.);
    }`,hf,{side:an,depthWrite:!1})}function x1(i){let e=[],t=[],n=jn(14943);for(let o=0;o<15;o++){let c=.79+n()*.64,l=(h,u,f)=>{e.push(...h,...u,...f);for(let d=0;d<3;d++)t.push(o,c)};for(let h of[-1,1]){let u=[0,0,-.17],f=[h*.39,.156,-.24],d=[h*.91,.15,.074];l(u,f,[0,0,.21]),l(f,d,[h*.44,.054,.16]),l([h*.44,.054,.16],[h*.27,-.052,.25],f),l([h*.27,-.052,.25],[0,0,.21],f),l([0,0,-.39],[h*.102,.079,-.066],[0,-.116,.51])}}let s=new ut;s.setAttribute("position",new Xe(e,3)),s.setAttribute("stamp",new Xe(t,2));let r=di(i,`
    varying float air;
    uniform vec3 sky;
    void main(){gl_FragColor=vec4((vec3(.029,.095,.15)+air*vec3(.25,.36,.41))*sky,1.);}
  `,`
    attribute vec2 stamp;
    varying float air;
    uniform float seconds;
    void main(){
      float i=stamp.x, group=step(7.,i);
      float t=mod(seconds+group*8.+1.,16.);
      float s=group*2.-1.;
      float phase=t*(5.68+stamp.y*.86)+i*4.2;
      vec3 p=position*stamp.y;
      float joint=abs(position.x);
      float wave=sin(phase-joint*.97)*(.45+.28*sin(t*1.6+i*.73));
      p.y+=wave*joint;
      p.x*=1.-abs(wave)*.36;
      float a=s*(.72-.11*t);
      p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;
      float j=i-group*7.;
      p+=vec3(s*(-11.6+2.71*t+sin(j*3.6)*(.62+j*.72)),
        2.64+.175*t+.83*cos(j*3.9)+.36*sin(t*1.52+j*.75),
        -13.-t*2.15+.41*j);
      air=clamp(.009*(-p.z-12.),0.,1.);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,{side:Dt}),a=new $e(s,r);return a.frustumCulled=!1,a}function v1(i,e){let t=[],n=[],s=[],r=[],a=jn(311857);function o(d,b,x,m,p){let v=t.length/3,y=a(),g=a(),M=a();for(let S=0;S<4;S++)t.push(d,b,x),n.push(m,y,g,M),s.push(p.r,p.g,p.b);r.push(v,v+1,v+2,v+2,v+1,v+3)}for(let[d,{x:b,z:x}]of Nt.entries()){let m=new we(It[d].color);for(let p=0;p<20;p++)o(b+(a()-.5)*1.12,1.08,x+(a()-.5)*1.12,d,m)}let c=new we(2.4,.51,.032),l=new we(1,.73,.4),h=new we(.75,.89,1);for(let d=0;d<256;d++)o((a()*1.34+4.41)*(d%2?1:-1),-.19,a()*14-6.8,6,c);for(let d=0;d<95;d++)o((a()-.5)*8,0,a()*12-7,7,l);for(let d=0;d<580;d++)o((a()-.5)*20,8,-9.6-a()*7,8,h);let u=new ut;u.setIndex(r),u.setAttribute("position",new Xe(t,3)),u.setAttribute("seed",new Xe(n,4)),u.setAttribute("spark",new Xe(s,3));let f=new $e(u,di({...i,energy:{value:e}},`
    varying vec2 uv0;
    varying vec3 color0;
    void main(){
      float light=max(0.,1.-dot(uv0,uv0));
      gl_FragColor=vec4(color0,light*light);
    }`,`
    uniform float seconds,weather,flare;
    uniform float energy[6];
    attribute vec4 seed;
    attribute vec3 spark;
    varying vec2 uv0;
    varying vec3 color0;
    void main(){
      vec3 center=position;
      float t=seconds, id=seed.x, a=seed.y, b=seed.z, c=seed.w;
      float f=fract(a+t*(.49+b*.37));
      vec2 size=vec2(.021+.025*c);
      float k=1.,lean=0.;
      if(id<5.5){
        k=energy[int(id)];
        center.y+=f*(.74+.78*c);
        center.x+=.125*sin(5.*t+a*75.)*f;
        center.z+=.11*cos(4.*t+a*21.)*f;
        size*=vec2(.68,1.18);
      }else if(id<6.5){
        center.y+=f*(.75+2.4*c);
        center.x+=.36*sin(4.*t+a*41.)*f;
        center.z+=.23*cos(2.*t+b*31.)*f;
        size*=vec2(.58,1.);
        k=.5+flare;
      }else if(id<7.5){
        f=fract(a+t*(.06+b*.07));
        center.y=f*6.;
        center.x+=.44*sin(1.2*t+a*75.);
        size*=.6;k=.21+.16*cos(t*3.1+a*68.);
      }else{
        float rain=1.-step(3.5,weather);
        f=fract(a+t*mix(.14,1.7,rain)*(.74+.32*b));
        center.y-=f*11.;
        center.x+=f*2.2+sin(t*.72+b*16.)*(1.-rain);
        size*=mix(vec2(1.86),vec2(.66,6.),rain);
        k=step(2.5,weather)*mix(.79,.34,rain);
        lean=.19*rain;
      }
      vec4 v=viewMatrix*vec4(center,1.);
      uv0=vec2(float(gl_VertexID%2),float((gl_VertexID/2)%2))*2.-1.;
      color0=spark*k*(4.*f*(1.-f))*smoothstep(.26,1.43,-v.z);
      v.xy+=uv0*size;
      v.x-=lean*size.y*uv0.y;
      gl_Position=k<.001?vec4(2.,2.,2.,1.):projectionMatrix*v;
    }`,{blending:Bn,transparent:!0,depthWrite:!1}));return f.frustumCulled=!1,f}function _1(i){let e=di(i,`
    varying vec3 P;
    varying vec2 U;
    uniform vec3 sunTint;
    uniform float seconds,flare;
    void main(){
      float a=U.x+.12*U.y+.008*sin(seconds*.6);
      float t=smoothstep(.03,.44,U.y)*(1.-smoothstep(.5,.99,U.y));
      float side=smoothstep(.06,.29,U.x)*(1.-smoothstep(.68,.94,U.x));
      float w=.56+.21*sin(a*22.)+.15*sin(a*38.)+.08*sin(a*118.);
      float k=smoothstep(1.,6.,cameraPosition.z-P.z);
      gl_FragColor=vec4(sunTint,k*side*t*w*(.122+.085*flare));
    }`,void 0,{blending:Bn,transparent:!0,depthWrite:!1}),t=new $e(new rn(10.2,8.7),e);return t.position.set(.35,2.14,-5.7),t.rotation.x=-.57,t}function Dm(i,e,t){i.add(x1(e),v1(e,t),_1(e))}var nh=Math.PI*2,{cos:Ss,sin:ur}=Math,th=[-1,1],Gt=0,fr=1,mt=2,hr=3,Fm=4,Ql=5,eh=6,Nm=7,Co=class{points=[];paint=[];indices=[];quad(e,t,n,s,r,a=1,o=0,c=0,l=1,h=1){let u=this.points.length/3;this.points.push(...e,...t,...n,...s),r===Gt&&Math.abs(n[1]-e[1])>3.1&&(r=8),this.paint.push(o,c,r,a,l,c,r,a,l,h,r,a,o,h,r,a),this.indices.push(u,u+1,u+2,u,u+2,u+3)}finish(){let e=new ut;return e.setAttribute("position",new Xe(this.points,3)),e.setAttribute("stone",new Xe(this.paint,4)),e.setIndex(this.indices),e}turn(e,t,n,s,r,a=1,o=Math.PI/s,c=1){let l=(h,u)=>{let[f,d,,,b=0,x=0]=r[h],m=o+u*nh/s;return[e+b+f*ur(m),t+d,n+x+f*Ss(m)]};for(let h=0;h<r.length-1;h++){let[,,u=Gt,f=1]=r[h];for(let d=0;d<s;d++)this.quad(l(h,d),l(h,d+1),l(h+1,d+1),l(h+1,d),u,a*f,c*d/s,0,c*(d+1)/s,1)}}block(e,t,n,s,r,a,o=Gt,c=1){let l=(h,u,f)=>[e+s*h*.5,t+r*u*.5,n+a*f*.5];for(let h of th)this.quad(l(-1,-1,h),l(1,-1,h),l(1,1,h),l(-1,1,h),o,c,0,0,Math.max(1,Math.round(s/(4*r)))),this.quad(l(h,-1,-1),l(h,-1,1),l(h,1,1),l(h,1,-1),o,c,0,0,Math.max(1,Math.round(a/(4*r)))),this.quad(l(-1,h,-1),l(1,h,-1),l(1,h,1),l(-1,h,1),o,c)}arch(e,t,n,s,r,a){let c=-Math.sign(e);for(let l=0;l<32;l++){let h=(b,x,m)=>{let p=Math.PI*(l+b)/32;return[(t+x)*Ss(p),s+(n+x)*ur(p),e+m*c]},u=l===15||l===16,f=r+(u?.15:0),d=[[0,-r,Gt,.53],[0,f-.12,mt,1],[.08,f,mt,1],[.13,f,Gt,.8],[.16,f-.05,Gt,.57],[.21,f,Gt,.8],[.27,f+.06,u?mt:fr,.87],[.64,f+.06,Gt,.82],[.71,f,mt,.86],[.77,f-.04,Gt,.6],[.81,-r,Gt,.3],[0,-r]];for(let b=0;b<d.length-1;b++){let[x,m,p,v]=d[b],[y,g]=d[b+1],M=b>=5&&b<8?.026:0;if(this.quad(h(M,x,m),h(1-M,x,m),h(1-M,y,g),h(M,y,g),p,v*a,0,0,.37),M||u||l===14||l===17)for(let S of[M,1-M])this.quad(h(S,x,m),h(S,y,g),h(S,y,-r),h(S,x,-r),Gt,a*.4)}}}column(e,t,n,s,r){let a=[[1,-.7],[1,.22],[.94,.34,mt],[.9,.38],[.9,.47,hr],[.9,.89],[.82,1,mt],[.82,1.08],[.72,1.17],[.69,1.3,Gt,.6],[.68,1.36,mt],[.7,1.42],[.67,1.5,fr,.86],[.64,2.4],[.64,2.48,mt,.76],[.65,2.53],[.63,2.6],[.59,s-.88,mt,.65],[.63,s-.82],[.7,s-.69,fr],[.81,s-.35,mt],[.87,s-.31],[.92,s-.15],[1,s],[1,11]];this.turn(e,0,t,10,a.map(([o,...c])=>[n*o,...c]),r,Math.PI/10,2)}fang(e,t,n,s,r,a,o,c){let l=(h,u,f,d,b)=>[a*h,r*u,d,b,f*r*ur(s),f*r*Ss(s)];this.turn(e,t,n,7,[l(.8,0,0,o,.63),l(1,.17,.095,o,1),l(.82,.43,.21,o,.82),l(.5,.71,.29,mt,.75),l(.4,.8,.29,mt,1.1),l(.001,1,.26,mt,1)],c)}sconce(e,t,n,s,r){this.turn(e,n,t,10,[[s*.4,-.78],[s*.48,-.55,mt],[s*.52,-.5],[s,-.27,hr],[s,-.11,mt],[s*1.03,-.05],[s*.9,.02,Fm],[s*.62,.18,Fm],[s*.07,.43]],r);for(let a=0;a<6;a++){let o=nh*a/6;this.fang(e+ur(o)*s*.73,n-.16,t+Ss(o)*s*.73,o,a%2?.38:.59,.092,mt,r)}}};function Um(){let i=new Co,e=new Co;i.turn(0,0,0,16,[[.79,-.67],[.8,.06],[.72,.15,mt],[.7,.19],[.68,.22,eh],[.63,.37],[.63,.43,mt],[.57,.47],[.5,.51],[0,.51]],.95);for(let t=0;t<12;t++){let n=nh*t/12;i.turn(.64*ur(n),.21,.64*Ss(n),5,[[.101,0],[.083,.18],[0,.195]],.85,n)}e.turn(0,0,0,32,[[.39,.38,Gt,.4],[.49,.47,mt,.7],[.59,.52,fr],[.84,.77],[.855,.81,mt],[.862,.844,Ql],[.87,.88,eh],[.882,.933,Ql],[.89,.969,mt],[.915,1.004],[.918,1.072,mt],[.878,1.12,mt,1.22],[.765,1.12],[.72,1.072,Ql,.55],[.61,.91,eh],[.48,.88,eh],[0,.88]],1,0,2);for(let t=0;t<8;t++){let n=nh*t/8;e.fang(.665*ur(n),.58,.665*Ss(n),n,.61,.112,mt,.99),e.turn(.89*ur(n),.896,.89*Ss(n),5,[[0,-.093,mt],[.107,-.01,Ql],[.097,.044,mt],[0,.114]],1,n)}return[i.finish(),e.finish()]}function Om(){let i=new Co,e=jn(74891),t=[],n=(s,r,a,o,c)=>{i.sconce(s,r,a,o,c),t.push([s,a+.29,r])};for(let s of th){let r=s===1?8.82:-7.65;i.arch(r,3.55,3.77,1.96,.47,.86),i.column(3.96,r,.85,5.25,.84),i.column(-3.96,r,.85,5.25,.84),i.block(0,6.18,r+s*.85,8.5,.84,.63,Gt,.42),i.block(0,8.7,r,16,4.52,1,Gt,.43),i.block(0,6.7,r,15,.39,1.13,hr,.48);for(let a of th){for(let o=0;o<13;o++){let c=a*(4.18+o*.33),l=e();i.turn(c,0,r+(e()-.5)*1.12,6,[[.68,-2],[.59,6+l*3],[.045,9.3+l*2]],.38+l*.26)}for(let o=0;o<6;o++){let c=a*(2.8+o*.27),l=5.1-o*.25;i.turn(c,0,r+s*.48,6,[[.41,l],[.5,9]],.5)}n(a*3.46,r-s*.85,1.42,.37,.87);for(let o=0;o<3;o++)i.fang(a*(3.92+.32*o),1.01,r-s*.64,a*Math.PI/2,1.86-o*.37,.24,Gt,.85)}i.block(4.21*s,-.37,.5,.38,.72,15.3,Gt,.85),i.block(4.13*s,.006,.5,.05,.024,15.22,mt,.8),i.block(6.5*s,-.25,.5,.8,1,16,Gt,.66),i.block(6.5*s,.29,.5,.9,.09,16,mt,.65);for(let a of[-6.05,-2.25,1.55,5.35])i.column(s*6.37,a,.79,5.1,.69),i.block(s*5.69,-.21,a,2.9,.55,.69,Gt,.82),i.block(s*5.79,.084,a,2.97,.055,.52,fr,.69),i.turn(s*5.5,0,a,8,[[.48,0],[.41,.4,mt],[.38,.46],[.28,.6],[.06,1.33]],.67),i.fang(s*5.51,.34,a,-s*1.57,1.04,.24,Gt,.84);for(let a=0;a<33;a++){let o=a*.53-7.5,c=.63+e()*.52,l=1+e()*.6;i.turn(s*(7.95+e()),0,o,6,[[c,-2],[c*.92,l],[c*.67,l+.37],[.01,l+.54]],.48),i.turn(s*(8.1+e()),0,o,6,[[.02,3.9+e()*1.8],[c*.76,5.6+e()],[c,11]],.43),i.turn(s*(10+e()*1.7),0,o,6,[[c,-2],[c*.93,8+e()*3]],.38)}for(let a of[-4.15,-.35,3.45]){i.block(s*6.57,5.39,a,.92,1.45,3.8,Gt,.61),i.block(s*6.57,4.69,a,1.06,.24,3.8,hr,.67);for(let o=0;o<18;o++){let c=(l,h)=>{let u=l/9-1;return[s*(6.61-.044*Ss(u*10)-.09*h),1.18+Math.abs(u)*.46+h*(3.5300000000000002-Math.abs(u)*.46),a+u]};for(let[l,h,u]of[[0,.026,mt],[.026,.061,Nm],[.061,.12,hr],[.12,1,Nm]])i.quad(c(o,l),c(o+1,l),c(o+1,h),c(o,h),u,.66,o/18,0,(o+1)/18)}}n(s*5.51,6.27,1.37,.43,.84),i.column(s*5.76,6.68,.88,6.1,.72),i.block(s*5.63,-.23,7.19,3.06,.52,3.35)}i.block(0,-.49,-7.15,9,1,1.15),i.block(0,.067,-7.5,8,.13,.4,hr,.82),i.block(0,-.48,8.17,10,1,1.66),i.block(0,3.4,9.51,9,7,.62,fr,.5);for(let s of th)i.block(s*2.7,2.55,9.07,.42,5.1,.28,mt,.58),i.block(s*2.48,2.55,9.03,.12,5.1,.4,Gt,.8);return i.block(0,11.38,.3,24,1,22,fr,.4),i.turn(0,10.82,0,36,[[3.48,.26],[3.6,-.41,mt],[3.7,-.54,hr],[4.3,-.54],[4.39,-.34],[4.5,.28]],.59,0,5),{geometry:i.finish(),lamps:t}}var km=Math.PI*2,Bm=new rn(1,1),y1=new we(1,1,1);function M1(i){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=t.createRadialGradient(94,71,3,111,85,157);n.addColorStop(0,"#fff"),n.addColorStop(.31,It[i].color),n.addColorStop(1,"#291328"),t.beginPath(),t.moveTo(128,12),t.bezierCurveTo(58,12,0,241,128,241),t.bezierCurveTo(256,241,198,12,128,12),t.strokeStyle="#fff7bd",t.lineWidth=7,t.stroke(),t.fillStyle=n,t.fill(),t.fillStyle="#ffde84",t.translate(128,164),t.rotate(i*.41),t.beginPath();for(let s=0;s<2*(i+3);s++){let r=km*.5*s/(i+3),a=s%2?17:43;t.lineTo(a*Math.sin(r),a*Math.cos(r))}return t.fill(),e}function S1(i,e,t){let n=new Qt(i?.width?i:M1(e));n.colorSpace=Rt,n.needsUpdate=!0;let s=di({...t,portrait:{value:n}},`
    varying vec2 p;
    uniform sampler2D portrait;
    uniform vec3 tint;
    uniform float aim, seconds, progress, impact;
    float inside(float x,float edge,float aa){return 1.-smoothstep(edge-aa,edge+aa,x);}
    void main(){
      float r=length(p);
      float aa=max(fwidth(r)*.65,.002);
      float a=atan(p.x,p.y);

      float y=.6+.4*p.y;
      
      vec2 feather=vec2(abs(p.x),p.y);
      float plumage=0.;
      for(int j=0;j<3;j++){
        float f=float(j);
        float dx=feather.x-.922;
        float len=.536-f*.102;
        float offset=feather.y-.164+.181*f-.342*dx;
        float contour=max(max(-dx,dx-len),abs(offset)-.12+.114*dx/len);
        plumage=max(plumage,1.-smoothstep(-aa,aa,contour));
      }
      float shine=pow(max(0.,cos(a*3.+1.2)),8.);
      float spark=pow(max(0.,cos(a*3.-seconds*2.)),28.)*aim;
      vec3 gold=mix(vec3(.39,.118,.016),vec3(1.43,.83,.225),y)+shine*.42;
      vec3 ink=vec3(.014,.019,.042);
      vec3 c=ink+aim*vec3(1.7,1.43,.87);
      c=mix(c,gold*(.95+spark),inside(r,.979,aa));
      c=mix(c,ink,inside(r,.932,aa));
      float done=step(1.,progress);
      float part=fract(a*.15915494+1.);
      float lit=1.-smoothstep(progress-aa*.23,progress+aa*.23,part);
      vec3 track=.055*tint+.008;
      track=mix(track,mix(tint*1.6+.59,vec3(1.92,1.3,.28),done),max(done,lit));
      c=mix(c,track+spark+impact*.64,inside(r,.91,aa));
      c=mix(c,ink,inside(r,.777,aa));
      c=mix(c,tint*(.16+.22*(1.-y))+.035,inside(r,.746,aa));
      vec2 uv=p*.65+.5;
      vec4 pic=texture2D(portrait,clamp(uv,.001,.999));
      c=mix(c,pic.rgb*(1.24+impact*.29),pic.a);
      
      vec2 b=p+vec2(0.,.824);
      float jewel=length(b);
      c=mix(c,vec3(.105,.047,.015),done*inside(jewel,.185,aa));
      float tick=abs(b.y-abs(b.x+.023)+.06);
      c=mix(c,vec3(2.,1.41,.4),done*inside(tick,.032,aa)*inside(jewel,.138,aa));
      float mask=inside(r,.997,aa);
      vec3 wing=gold*1.34+.31+tint*.43;
      gl_FragColor=vec4(mix(wing,c,mask),max(mask,plumage*aim));
    }`,`
    varying vec2 p;
    uniform float aim,seconds,impact;
    void main(){
      p=position.xy*vec2(2.+1.06*aim,2.1);
      vec3 center=modelMatrix[3].xyz;
      vec4 v=viewMatrix*vec4(center,1.);
      float size=min(.786,.189*max(1.,-v.z))*(1.+aim*(.053+.021*sin(seconds*6.))+impact*.112);
      v.xy+=size*p;
      gl_Position=projectionMatrix*v;
    }`,{transparent:!0,depthWrite:!1}),r=new $e(Bm,s);return r.renderOrder=2,r.frustumCulled=!1,r}function w1(){let i=[],e=[];for(let a=0;a<14;a++){let o=a*2.4,c=a===0?0:a<5?.243:.47,l=a===0?.296:a<5?.205:.146;for(let h=0;h<=10;h++)for(let u=0;u<10;u++){let f=i.length/7,d=u*km/10;if(i.push(Math.cos(d),h/10,Math.sin(d),Math.cos(o)*c,Math.sin(o)*c,l,a),h===10)continue;let b=u===9?f+1-10:f+1;e.push(f,f+10,b,b,f+10,b+10)}}let s=new ut,r=new gs(new Float32Array(i),7);return s.setAttribute("position",new Xi(r,3,0)),s.setAttribute("lobe",new Xi(r,4,3)),s.setIndex(e),s}function uf(i,e){return new $e(i,di(e,`
    uniform vec3 tint;
    uniform float impact;
    varying float heat;
    varying vec3 normalW,eye;
    void main(){
      float fres=1.-abs(dot(normalize(normalW),normalize(eye)));
      float v=clamp(heat+.19*fres,0.,1.);
      vec3 c=tint*(.98+1.02*v)+pow(v,4.)*mix(tint,vec3(1.),.52)*1.61+impact*.56;
      gl_FragColor=vec4(c,1.);
    }`,`
    attribute vec4 lobe;
    varying vec3 normalW,eye;
    varying float heat;
    uniform float seconds,phase,impact,aim,style;
    void main(){
      float t=seconds*(4.4+.22*style)+phase;
      float i=lobe.w, h=position.y;
      float wobble=sin(i*7.6+t)*.109+cos(t*1.67+i*5.)*.096;
      float w=lobe.z*(1.-smoothstep(.064,.999,h))*(1.+.21*sin(h*9.-t+i));
      float k=.18+lobe.z*1.51+wobble;
      
      if(style==1.){
        w*=1.-.34*h;
        k+=.034*cos(i*2.83);
      }
      if(style==5.)k*=.89+.19*sin(i*1.83+t);
      vec2 curl=vec2(sin(h*6.-t+i),cos(h*4.-t+i))*.108;
      vec2 wind=vec2(.068*cos(t*.64),.084*sin(t*.4));
      float twist=h*(style==2. ? .67 : (style==4. ? -.57 : .12));
      vec2 swirl=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*lobe.xy;
      vec2 axis=swirl*(1.-h*h*.19)+h*(wind+curl);
      if(style==3.)axis+=.29*h*lobe.xy;
      float altitude=h*k*(1.+impact*1.44+aim*.19);
      vec3 p=vec3(axis.x+w*position.x,altitude,axis.y+w*position.z);
      normalW=mat3(modelMatrix)*vec3(position.x,h,position.z);
      vec4 wp=modelMatrix*vec4(p,1.);
      heat=1.-h*.96+.06*cos(i+t);
      eye=cameraPosition-wp.xyz;
      gl_Position=projectionMatrix*viewMatrix*wp;
    }`,{side:Dt}))}function ff(i){return new $e(Bm,di(i,`
    uniform vec3 tint;
    uniform float power;
    varying vec2 p;
    void main(){
      float q=max(0.,1.-dot(p,p));
      gl_FragColor=vec4(tint,power*q*q*q*.147);
    }`,`
    varying vec2 p;
    void main(){
      p=position.xy*2.;
      vec4 v=modelViewMatrix[3];v.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
      gl_Position=projectionMatrix*v;
    }`,{blending:Bn,transparent:!0,depthWrite:!1}))}function zm(i,e,t,n,s){let[r,a]=Um(),o=new Zs(.712,32);return Nt.map(({x:c,y:l,z:h,side:u},f)=>{let d=new gt;i.add(d),d.position.set(c,0,h);let b=new D(c,l,h),x=new D(5.54*u,2.26,h-(f===2||f===3?.43:0)),m=new we(It[f].color),p={seconds:t.seconds,tint:{value:m.clone()},aim:{value:0},power:{value:0},impact:{value:0},progress:{value:0},style:{value:f},phase:{value:f*11}},v=$l(t,p),y=new $e(r,v),g=new gt,M=new $e(a,v);g.position.y=.43,M.position.y=-.43;let S=uf(s,p),A=ff(p);S.position.y=.944,A.position.y=1.36,A.scale.set(2.74,2.1,1);let _=new $e(o,new Lt({map:t.medallion.value,color:10265785}));_.rotation.x=-Math.PI*.5,_.position.y=1.076;let E=S1(e[f],f,p);E.position.copy(x).sub(d.position),M.add(S,_),g.add(M),d.add(g,y,E,A);let R=-100,P=0,w=!1,k=0,z=!1,L=0;function O({count:W,total:ne,aim:he}){w=ne>0,k=w?Math.min(1,W/ne):0,z=w&&!!he}function U(W=1,ne=L){R=ne,P=Math.max(0,Math.min(1,W))}function V(){E.visible=S.visible=_.visible=A.visible=!0}function F(W){L=W;let ne=Math.max(0,W-R),he=Math.exp(-5.4*ne)*P,_e=he*(1+.25*Math.sin(29*ne)),Te=k>=1,j=1+.1*Math.sin(W*(5+f*.38)+f*4.4);p.progress.value=k,p.aim.value=z?1:0,p.impact.value=_e,p.tint.value.copy(m),Te&&p.tint.value.lerp(y1,.16),w||p.tint.value.setRGB(.052,.073,.12),p.power.value=w?(1.05+Number(z)*.87+_e*2.6)*j:0,n[f]=p.power.value,E.visible=S.visible=A.visible=w,_.visible=!w,S.scale.y=Te?.58:1,g.rotation.z=u*he*.142*Math.sin(ne*24),g.rotation.x=he*.038*Math.sin(ne*34),g.position.y=.43+he*.086*Math.sin(ne*22)}function Y(W){R=-100,P=0,O({count:0,total:f<Math.min(W+3,6)?1:0,aim:!1}),F(0)}return{root:d,mouth:b,sign:x,set:O,hit:U,animate:F,reset:Y,warm:V}})}var Vm=w1;var Gm=[{day:[.64,.82,1.14],sky:[1.14,1.42,1.51],sun:[1,.8,.55],light:3.85,haze:[.97,.61,.27]},{day:[.94,.62,.74],sky:[2.47,.56,.27],sun:[1,.53,.27],light:4.15,haze:[2.09,.61,.21]},{day:[.42,.62,.98],sky:[.53,.61,1.15],sun:[.54,.81,1],light:3.3,haze:[.62,.75,1.14]},{day:[.53,.48,.95],sky:[.18,.15,.57],sun:[.7,.58,1],light:3.6,haze:[.26,.74,.85]}],Hn=i=>({value:i});async function T1(i){let e={};return await Promise.all(["horizon","banner","trim","paving","magma","medallion"].map(async t=>{let n=await new nr().loadAsync("assets/world/"+t+".webp");n.colorSpace=Rt,t==="horizon"&&(n.wrapS=ms),(t==="paving"||t==="magma")&&(n.wrapS=n.wrapT=hi),t==="trim"&&(n.wrapS=hi),n.anisotropy=Math.min(t==="paving"?8:2,i.capabilities.getMaxAnisotropy()),e[t]=Hn(n)})),{...e,weather:Hn(1),seconds:Hn(0),flare:Hn(0),day:Hn(new we),sky:Hn(new we),sunTint:Hn(new we),sunlight:Hn(new we)}}function A1(i){let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,256);for(let[r,a]of[[0,"#8599bb"],[.24,"#586781"],[.45,"#162134"],[.55,"#623a2b"],[.7,"#3f3334"],[1,"#59545c"]])n.addColorStop(r,a);t.fillStyle=n,t.fillRect(0,0,512,256),t.fillStyle="#ffdbab",t.fillRect(65,49,21,59),t.fillRect(285,27,73,28),t.fillStyle="#b9eeff",t.fillRect(346,64,78,67),t.fillRect(199,36,22,82),t.fillStyle="#ff993f";for(let r=0;r<8;r++)t.fillRect(24+64*r,145,33,10);let s=new ja(e);s.colorSpace=Rt,s.mapping=Qr,i.environment=s,i.environmentIntensity=.68}async function Hm({scene:i,renderer:e,icons:t=[]}){let n=await T1(e),s=new gt;i.add(s),s.name="Hatchfire";let r=new Qn(16772292,3.8);r.position.set(-4,9,-11),r.castShadow=!0;let a=r.shadow;Object.assign(a.camera,{left:-7,right:7,bottom:-7,top:7,near:.8,far:28}),a.camera.updateProjectionMatrix(),a.mapSize.set(1024,1024),a.bias=-43e-5,a.normalBias=.021,a.radius=1.38;let o=new sr(13821439,16755332,1.88),c=new Qn(16767916,1.43);c.position.set(6,5,4),s.add(o,r,r.target,c,c.target),A1(i);let{geometry:l,lamps:h}=Om(),u=new $e(l,$l(n)),f=new $e(new En(77,42,24),Lm(n));f.renderOrder=5,s.add(u,f);let d=new $e(new Zs(2.24,64),new Lt({map:n.medallion.value,color:12240858}));d.rotation.y=Math.PI,d.position.set(0,2.52,8.94),s.add(d);let b=new Float32Array(6),x=new $e(new rn(8.56,14.18),Pm(n,b));x.rotation.x=-Math.PI*.5,x.position.z=.42,x.receiveShadow=!0;let m=new $e(new rn(18,18),Im(n,b));m.rotation.x=-Math.PI*.5,m.position.set(0,-.32,.41),s.add(x,m);let p=Vm(),v=zm(s,t,n,b,p);for(let[A,_,E]of h){let R={seconds:n.seconds,tint:Hn(new we(1,.234,.019)),phase:Hn(A+E),impact:n.flare,aim:Hn(0),power:Hn(1.63),style:Hn(1)},P=uf(p,R),w=ff(R);P.scale.set(.6,1.16,.6),P.position.set(A,_-.27,E),w.scale.set(2.1,2.68,1),w.position.set(A,_+.08,E),s.add(P,w)}Dm(s,n,b);let y;function g(A=1){n.weather.value=A,y=Gm[A-1]||Gm[0];for(let _ of v)_.reset(A);M(0,{time:0})}function M(A,{time:_=0,progress:E=0,beat:R=0,finale:P=0}={}){let w=R*.61+P*.78;n.seconds.value=_,n.flare.value=w,n.day.value.fromArray(y.day).multiplyScalar(1+.11*E+.19*w),n.sky.value.fromArray(y.sky).multiplyScalar(1+.18*E),n.sunlight.value.fromArray(y.haze),n.sunTint.value.fromArray(y.sun),r.color.copy(n.sunTint.value),r.intensity=y.light+w*1.6,o.intensity=1.88+w*.34;for(let k of v)k.animate(_)}function S(){for(let A of v)A.warm()}return g(1),{root:s,sun:r,bins:v,reset:g,update:M,warm:S}}function ws(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ut,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return null;for(let d in u.attributes){if(!n.has(d))return null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size||o!==u.morphTargetsRelative)return null;for(let d in u.morphAttributes){if(!s.has(d))return null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let b=0;b<d.count;++b)u.push(d.getX(b)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Wm(r[h]);if(!u)return null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let b=Wm(d);if(!b)return null;c.morphAttributes[h].push(b)}}}return c}function Wm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor||(t===void 0&&(t=h.itemSize),t!==h.itemSize)||(n===void 0&&(n=h.normalized),n!==h.normalized)||(s===-1&&(s=h.gpuType),s!==h.gpuType))return null;r+=h.count*t}let a=new e(r),o=new wt(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let b=0;b<t;b++){let x=h.getComponent(f,b);o.setComponent(f+u,b,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function df(i,e){if(e===Lu)return i;if(e===ia||e===wo){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return i}let n=t.count-2,s=[];if(e===ia)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3;let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return i}function qm(i){let e=new Map,t=new Map,n=i.clone();return Xm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Xm(i.children[n],e.children[n],t)}var ca=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _f(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new ih(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ih(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Df(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=$i.extractUrlBase(e);a=$i.resolveURL(l,this.path)}else a=$i.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s&&s(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Zr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Zm){try{a[ct.KHR_BINARY_GLTF]=new Ff(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Vf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name,o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:a[u]=new xf;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[u]=new Nf(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[u]=new Uf;break;case ct.KHR_MESH_QUANTIZATION:a[u]=new Of;break;default:f.indexOf(u)>=0&&o[u]}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function E1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function en(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},bf=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new we(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],un);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Qn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new po(h),l.distance=u;break;case"spot":l=new fo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ni(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},xf=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,n){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],un),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}},vf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},_f=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(r,r)}return Promise.all(s)}},yf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Mf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Rt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Tf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(r[0],r[1],r[2],un),Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(r[0],r[1],r[2],un),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Rt)),Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},If=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Lf=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ih=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Df=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ti.TRIANGLES&&l.mode!==ti.TRIANGLE_STRIP&&l.mode!==ti.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let b of u){let x=new qe,m=new D,p=new xt,v=new D(1,1,1),y=new Ys(b.geometry,b.material,f);for(let g=0;g<f;g++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,g),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,g),c.SCALE&&v.fromBufferAttribute(c.SCALE,g),y.setMatrixAt(g,x.compose(m,p,v));for(let g in c)if(g==="_COLOR_0"){let M=c[g];y.instanceColor=new xs(M.array,M.itemSize,M.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&b.geometry.setAttribute(g,c[g]);Ut.prototype.copy.call(y,b),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Zm="glTF",Po=12,jm={JSON:1313821514,BIN:5130562},Ff=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Po),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Po,r=new DataView(e,Po),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===jm.JSON){let l=new Uint8Array(e,Po+a,o);this.content=n.decode(l)}else if(c===jm.BIN){let l=Po+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Bf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Bf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=oa[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let b in d.attributes){let x=d.attributes[b],m=c[b];m!==void 0&&(x.normalized=m)}u(d)},o,l,un,f)})})}},Uf=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Of=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},sh=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,b=e*l,x=b-l,m=-2*d+3*f,p=d-f,v=1-m,y=p-f+u;for(let g=0;g!==o;g++){let M=a[x+g+o],S=a[x+g+c]*h,A=a[b+g+o],_=a[b+g]*h;r[g]=v*M+y*S+m*A+p*_}return r}},R1=new xt,kf=class extends sh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return R1.fromArray(r).normalize().toArray(r),r}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Km={9728:$t,9729:Ct,9984:il,9985:ea,9986:or,9987:ui},Ym={33071:Jn,33648:ms,10497:hi},pf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},C1={CUBICSPLINE:void 0,LINEAR:Hs,STEP:Gs},mf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function P1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:li})),i.DefaultMaterial}function dr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(i,e){e.extras!==void 0&&typeof e.extras=="object"&&Object.assign(i.userData,e.extras)}function I1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function L1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}}}function D1(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gf(t.attributes):e=i.indices+":"+gf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gf(i.targets[n]);return e}function gf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function zf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function F1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var N1=new qe,Vf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new E1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new nr(this.options.manager):this.textureLoader=new mo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return dr(r,o,s),Ni(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load($i.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=pf[s.type],o=oa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new wt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=pf[s.type],l=oa[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,b=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(v);y||(x=new l(o,p*d,s.count*d/h),y=new gs(x,d/h),t.cache.add(v,y)),m=new Xi(y,c,f%d/h,b)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),m=new wt(x,c,b);if(s.sparse!==void 0){let p=pf.SCALAR,v=oa[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,M=new v(a[1],y,s.sparse.count*p),S=new l(a[2],g,s.sparse.count*c);o!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,_=M.length;A<_;A++){let E=M[A];if(m.setX(E,S[A*c]),c>=2&&m.setY(E,S[A*c+1]),c>=3&&m.setZ(E,S[A*c+2]),c>=4&&m.setW(E,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=b}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Km[f.magFilter]||Ct,h.minFilter=Km[f.minFilter]||ui,h.wrapS=Ym[f.wrapS]||hi,h.wrapT=Ym[f.wrapT]||hi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==Ct,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let b=f;t.isImageBitmapLoader===!0&&(b=function(x){let m=new Qt(x);m.needsUpdate=!0,f(m)}),t.load($i.resolveURL(u,r.path),b,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Ni(u,a),u.userData.mimeType=a.mimeType||F1(a.uri),u}).catch(function(u){throw u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Wr,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Hr,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Bt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let u=s[ct.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],un),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Rt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Dt);let h=r.alphaMode||mf.OPAQUE;if(h===mf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===mf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Lt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Lt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Lt){let u=r.emissiveFactor;o.emissive=new we().setRGB(u[0],u[1],u[2],un)}return r.emissiveTexture!==void 0&&a!==Lt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ni(u,r),t.associations.set(u,{materials:e}),r.extensions&&dr(s,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Jm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=D1(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Jm(new ut,l,t),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?P1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,b=h.length;d<b;d++){let x=h[d],m=a[d],p,v=l[d];if(m.mode===ti.TRIANGLES||m.mode===ti.TRIANGLE_STRIP||m.mode===ti.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new js(x,v):new $e(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ti.TRIANGLE_STRIP?p.geometry=df(p.geometry,wo):m.mode===ti.TRIANGLE_FAN&&(p.geometry=df(p.geometry,ia));else if(m.mode===ti.LINES)p=new Ha(x,v);else if(m.mode===ti.LINE_STRIP)p=new Js(x,v);else if(m.mode===ti.LINE_LOOP)p=new Wa(x,v);else if(m.mode===ti.POINTS)p=new qa(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&L1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ni(p,r),m.extensions&&dr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,b=u.length;d<b;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&dr(s,u[0],r),u[0];let f=new gt;r.extensions&&dr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,b=u.length;d<b;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(s)return n.type==="perspective"?t=new Zt(Nu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ii(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new qe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}}return new Ks(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],b=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[b.input]:b.input,v=s.parameters!==void 0?s.parameters[b.output]:b.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(b),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],b=u[2],x=u[3],m=u[4],p=[];for(let y=0,g=f.length;y<g;y++){let M=f[y],S=d[y],A=b[y],_=x[y],E=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=n._createAnimationTracks(M,S,A,_,E);if(R)for(let P=0;P<R.length;P++)p.push(R[P])}let v=new Jr(r,void 0,p);return Ni(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,N1)});for(let d=0,b=u.length;d<b;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,b=u[0];h.pivot=new D().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],b.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new bs:l.length>1?h=new gt:l.length===1?h=l[0]:h=new Ut,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ni(h,r),r.extensions&&dr(n,h,r),r.matrix!==void 0){let u=new qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new gt;n.name&&(r.name=s.createUniqueName(n.name)),Ni(r,n),n.extensions&&dr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(qm(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof yn||f instanceof Qt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Ts[r.path]===Ts.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Ts[r.path]){case Ts.weights:h=Yi;break;case Ts.rotation:h=Ci;break;case Ts.translation:case Ts.scale:h=Zi;break;default:n.itemSize===1?h=Yi:h=Zi;break}let u=s.interpolation!==void 0?C1[s.interpolation]:Hs,f=this._getArrayFromAccessor(n);for(let d=0,b=c.length;d<b;d++){let x=new h(c[d]+"."+Ts[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ci?kf:sh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function U1(i,e,t){let n=e.attributes,s=new On;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){let h=zf(oa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else return}else return;let r=e.targets;if(r!==void 0){let o=new D,c=new D;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,b=f.max;if(d!==void 0&&b!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(b[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(b[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(b[2]))),f.normalized){let x=zf(oa[f.componentType]);c.multiplyScalar(x)}o.max(c)}}}s.expandByVector(o)}i.boundingBox=s;let a=new An;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Jm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Bf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==un&&"COLOR_0"in n,Ni(i,e),U1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?I1(i,e.targets,t):i})}var $m=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),y=0;y<p.length;++y){var g=p.charCodeAt(y);v[y]=g>96?g-97:g>64?g-39:g+4}for(var M=0,y=0;y<p.length;++y)v[M++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,M)}function c(p,v,y,g,M,S,A){var _=p.exports.sbrk,E=g+3&-4,R=_(E*M),P=_(S.length),w=new Uint8Array(p.exports.memory.buffer);w.set(S,P);var k=v(R,g,M,P,S.length);if(k==0&&A&&A(R,E,M),y.set(w.subarray(R,R+g*M)),_(R-_(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(y){var g=y.data;v.pending-=g.count,v.requests[g.id][g.action](g.value),delete v.requests[g.id]},v}function b(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([v],{type:"text/javascript"}),g=URL.createObjectURL(y),M=u.length;M<p;++M)u[M]=d(g);for(var M=p;M<u.length;++M)u[M].object.postMessage({});u.length=p,URL.revokeObjectURL(g)}function x(p,v,y,g,M){for(var S=u[0],A=1;A<u.length;++A)u[A].pending<S.pending&&(S=u[A]);return new Promise(function(_,E){var R=new Uint8Array(y),P=++f;S.pending+=p,S.requests[P]={resolve:_,reject:E},S.object.postMessage({id:P,count:p,size:v,source:R,mode:g,filter:M},[R.buffer])})}function m(p){var v=p.data;self.ready.then(function(y){if(!v.id)return self.close();try{var g=new Uint8Array(v.count*v.size);c(y,y.exports[v.mode],g,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:g},[g.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){b(p)},decodeVertexBuffer:function(p,v,y,g,M){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,y,g,r.exports[l[M]])},decodeIndexBuffer:function(p,v,y,g){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,y,g)},decodeIndexSequence:function(p,v,y,g){c(r,r.exports.meshopt_decodeIndexSequence,p,v,y,g)},decodeGltfBuffer:function(p,v,y,g,M,S){c(r,r.exports[h[M]],p,v,y,g,r.exports[l[S]])},decodeGltfBufferAsync:function(p,v,y,g,M){return u.length>0?x(p,v,y,h[g],l[M]):a.then(function(){var S=new Uint8Array(p*v);return c(r,r.exports[h[g]],S,p,v,y,r.exports[l[M]]),S})}}})();var Ft=Math.PI,In=2*Ft,je=Math.sin,Ht=Math.cos,la=Math.abs,dn=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),As=(i,e,t)=>i+(e-i)*t,Es=(i,e,t)=>dn((i-e)/(t-e)),Ze=(i,e=0,t=1)=>{let n=Es(i,e,t);return n*n*(3-2*n)};var Wt=(i,e,t,n)=>Ze(i,e,t)*(1-Ze(i,t,n)),ft=(i=0,e=0,t=0)=>new D(i,e,t),Pt=()=>new xt,qt=i=>new we(i),ni=new fn(0,0,0,"YXZ"),PT=ft(),IT=Pt(),O1=ft(),Qm=qt("#ffffff"),k1=new qe;function Xt(i,e,t,n=t,s=t){return k1.compose(i,e,O1.set(t,n,s))}var sn=class extends Ys{constructor(e,t,n,s=256,r=!1,a=!0){super(t,n,s),this.frustumCulled=!1,this.castShadow=this.receiveShadow=r,this.instanceMatrix.setUsage(Hl),a&&(this.setColorAt(0,Qm),this.instanceColor.setUsage(Hl)),this.count=0,e.add(this)}begin(){this.count=0}put(e,t=Qm){if(this.count>=this.instanceMatrix.count)return;let n=this.count++;this.setMatrixAt(n,e),this.instanceColor&&this.setColorAt(n,t)}end(){this.visible=this.count>0,this.visible&&(this.instanceMatrix.clearUpdateRanges(),this.instanceMatrix.addUpdateRange(0,this.count*16),this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.clearUpdateRanges(),this.instanceColor.addUpdateRange(0,this.count*3),this.instanceColor.needsUpdate=!0))}},pr;function rh(){if(pr)return pr;let i=64,e=new Uint8Array(i*i*4);for(let t=0;t<i;t++)for(let n=0;n<i;n++){let s=((t+.5-i/2)**2+(n+.5-i/2)**2)/(i*i*.25);e.set([255,255,255,Math.round(255*dn(1-s)**2.7)],(t*i+n)*4)}return pr=new Ti(e,i,i),pr.needsUpdate=!0,pr.magFilter=pr.minFilter=Ct,pr}function ah(i,e,t=.72){let n=new rn(1,1).rotateX(-Ft*.5),s=new Lt({map:rh(),color:1313313,depthWrite:!1,transparent:!0,opacity:t,polygonOffset:!0,polygonOffsetUnits:-2,polygonOffsetFactor:-1}),r=new sn(i,n,s,e,!1,!1);return r.renderOrder=-5,r}async function eg(i){let e=await fetch("assets/ui/"+i+".webp");if(!e.ok)throw Error("Missing portrait "+i);let t=await e.blob(),n=new FileReader,s=new Image;return s.src=await new Promise((r,a)=>{n.onload=()=>r(n.result),n.onerror=()=>a(n.error),n.readAsDataURL(t)}),await s.decode(),s}var B1=new ca().setMeshoptDecoder($m),tg=Q.heavy?["crown","drake"]:["bear"],Ui=It.map(i=>qt(i.color)),z1=`
  
  float fringe = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
  outgoingLight += (0.32*diffuseColor.rgb+vec3(.11,.087,.07))*fringe;
  outgoingLight += diffuseColor.rgb*.085;
`,V1=`
  float edge = 1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
  outgoingLight += (diffuseColor.rgb*0.36+vec3(.054,.074,.08))*edge*edge;
`;function Gf(i,e){let t=Q.heavy&&e!=="drake",n=!Q.heavy,s=new Bt({map:i,roughness:t?.37:n?.94:.6,metalness:e==="crown"?.27:t?.085:0,envMapIntensity:t?.57:.32});s.name=e,s.customProgramCacheKey=()=>e;let r=s.userData.rig={value:new pt};return s.onBeforeCompile=a=>{a.uniforms.uRig=r;let o="",c=n?z1:V1;if(e==="hand"&&(n?o=`
        float ear = weights.r*weights.r;
        float chest = max(0.,1.-abs(position.y+.09)*3.95);
        transformed.x *= 1.-.145*uRig.y*chest;
        transformed.y += uRig.y*.040*(position.y+.22)+ear*(.067*uRig.x-.037*uRig.y);
        transformed.z -= ear*.22*uRig.x + uRig.y*.045*chest;
        transformed.x += uRig.x*(ear*.063+weights.g*.032);
      `:c+=`
        float edgeLight=0.11+0.07*sin(8.*uRig.z);
        outgoingLight+=edgeLight*(edge+max(0.,diffuseColor.r-.4))*diffuseColor.rgb;
      `),e==="bear"&&(o=`
        float a = weights.r;
        transformed.x += sign(position.x)*a*(.166*uRig.x-.068*uRig.y);
        transformed.z += a*(.11*uRig.x+.169*uRig.y);
        transformed.y += a*(.08*uRig.x+.10*uRig.y+sign(position.x)*uRig.w*.087);
        transformed.x += smoothstep(.05,.4,position.y)*.038*uRig.z;
    `),e==="drake"&&(o=`
        float weight=weights.r;
        float angle=uRig.x*(.72+weight*.38);
        float span=abs(position.x)-.111;
        transformed.x=mix(position.x,sign(position.x)*(.111+span*cos(angle)),weight);
        transformed.y+=weight*span*sin(angle);
        transformed.z-=weight*span*.31*uRig.x;
        transformed.x+=.12*uRig.y*smoothstep(.15,.55,-position.z);
      `,o+=`
        float baby=uRig.w*smoothstep(.02,.24,position.y)*(1.-weight)*smoothstep(-.16,.045,position.z);
        transformed.xyz+=(position-vec3(0.,.21,.18))*.192*baby;
      `,a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        if (uRig.z>.5) {
          vec3 b=diffuseColor.rgb;
          float red=smoothstep(.02,.14,b.r-b.b)*(1.-smoothstep(.24,.62,b.g/max(.001,b.r)));
          vec3 dye=uRig.z<1.5?vec3(.014,.42,1.):
            uRig.z<2.5?vec3(.031,.66,.058):
            uRig.z<3.5?vec3(1.,.62,.012):
            uRig.z<4.5?vec3(.42,.033,.88):vec3(.73,.88,1.);
          diffuseColor.rgb=mix(b,dye*b.r+vec3(.55,.35,.29)*b.g+b.b*.46,red);
        }
      `)),e==="crown"&&(c+=`
        float gold=smoothstep(.0,.32,diffuseColor.r-diffuseColor.b);
        outgoingLight+=vec3(2.9,.92,.07)*gold*uRig.z;
      `),e==="cargo"){a.vertexShader=`varying vec3 vBody; varying float vPaper;
`+a.vertexShader.replace("#include <color_vertex>",`
          #include <color_vertex>
          vBody=position;
          vPaper=0.;
          #ifdef USE_INSTANCING_COLOR
            vPaper=step(1.7,instanceColor.b);
            vColor.b-=vPaper*2.;
          #endif
        `);let l=n?`
          float wrap=max(1.-smoothstep(.043,.047,abs(vBody.y+.095)),(1.-smoothstep(.031,.035,abs(vBody.x+.12)))*(1.-smoothstep(.007,.03,vBody.y)));
          float piping=1.-smoothstep(.002,.005,abs(abs(vBody.y+.095)-.031));
          diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.81,.021,.051),vec3(1.,.51,.08),piping),wrap*vPaper);
        `:`
          float lavaLine=-.114+.047*cos(32.*vBody.x)*cos(32.*vBody.z);
          float seam=1.-smoothstep(.0,.017,abs(vBody.y-lavaLine));
          float field=sin(vBody.x*18.)*cos(vBody.z*16.)*.5+.5;
          vec3 rock=mix(vec3(.046,.025,.038),vec3(.143,.082,.084),field);
          diffuseColor.rgb=mix(diffuseColor.rgb,rock,vPaper*(1.-smoothstep(lavaLine,lavaLine+.015,vBody.y)));
          diffuseColor.rgb+=seam*vec3(1.6,.47,.12)*vPaper;
        `;a.fragmentShader=`varying vec3 vBody; varying float vPaper;
`+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+l)}a.vertexShader=`uniform vec4 uRig;
attribute vec4 weights;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+o),a.fragmentShader=`uniform vec4 uRig;
`+a.fragmentShader.replace("#include <opaque_fragment>",c+`
#include <opaque_fragment>`)},s}async function ng(i=()=>{}){let e=[...It.map(r=>r.id),...tg],t=await Promise.all(e.map(async r=>{let{scene:a}=await B1.loadAsync("assets/models/"+r+".glb"),o=a.children,c=o[0].material.map;c.anisotropy=2;let l=o.map(f=>{let d=f.geometry;return d.setAttribute("weights",d.attributes.color),d.deleteAttribute("color"),d.computeBoundingSphere(),d}),h=Gf(c,tg.includes(r)?r:"cargo"),u=Gf(c,"hand");return i(r),{id:r,main:h,tex:c,hand:u,geo:l,tri:l.map(f=>f.index.count/3)}}));function n(r){let a=t[r],o=new $e(a.geo[0],a.hand);return o.name="held-"+a.id,o.frustumCulled=!1,o.onBeforeRender=()=>{a.hand.userData.rig.value.set(o.userData.flex||0,o.userData.squeeze||0,o.userData.clock||0,0)},o}function s(r,a=0){let o=t.find(l=>l.id===r),c=new $e(o.geo[a],Gf(o.tex,r));return c.name=r,c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.rig=c.material.userData.rig.value,r==="drake"&&(c.rig.z=-1),c}return{models:t,makeItem:n,actor:s}}var wn=ft(),Hf=Pt(),qT=Pt(),XT=ft(),jT=new qe,Wf=Pt(),G1=qt(),mr=Q.heavy,H1=1e3,W1=new Bt({roughness:mr?.89:.39,metalness:mr?.14:.23,color:mr?6373445:16725345}),q1=new Bt({color:16763472,roughness:.36,metalness:.37,emissive:10175233,emissiveIntensity:.23});function X1(){let i=(n,s,r=15)=>new $n(n,s,5,r),e=mr?[i(.326,.023,10).scale(1,1,1.19).rotateX(1.71).translate(0,-.091,0),i(.341,.021,10).rotateZ(.33).rotateX(1.39).translate(0,-.119,0)]:[new En(.043,8,6).translate(.046,-.091,.348),...[-1,1].map(n=>i(.063,.023,9).scale(1.46,.75,1).rotateZ(.42*n).translate(.046+.075*n,-.073,.345)),...[-1,1].map(n=>new Ai(.046,.121,.022).rotateZ(.35*n).translate(.046+.037*n,-.156,.335))],t=mr?[...[-1,1].map(n=>i(.373,.014,14).rotateX(Ft/2+.24*n)),new En(.044,6,4).translate(0,0,.402)]:[new $s(.026,.022,.17,6).translate(0,.5,0),...[-1,1].map(n=>i(.061,.019,8).translate(.06*n,.604,0))];return[ws(e),ws(t)]}function qf(i,e,t=-1){let s=(t<0?0:1-Ze(t,1.04+e.i*.0015,2.52+e.seed*.77))*(2.45*je(e.seed*66+t*2.7)+1.4),r=e.alive?dn(.05*(e.vx+e.vz),-.3,.3):0;return i.setFromEuler(ni.set(e.rx+s+r,e.ry+e.tumble*.11+s*.76,e.rz+s*.38+je(e.tumble)*.33,"YXZ"))}function ig(i,e){let t=new gt;i.scene.add(t);let n=e.models.slice(0,6).map((g,M)=>g.geo.map((S,A)=>{let _=new sn(t,S,g.main,202,!1);return _.name=It[M].id+"-"+A,_.receiveShadow=!0,_.castShadow=!1,_})),s=ah(t,1120,mr?.84:.88),r=X1(),a=new sn(t,r[0],W1,155,!1,!1),o=new sn(t,r[1],q1,190,!1,!1),c=new $e(e.models[0].geo[0],new Lt({side:an,color:qt(16772500).multiplyScalar(2.45)}));c.name="selection",c.frustumCulled=!1,t.add(c);let l=[],h=Array.from({length:1100},()=>({x:0,y:0,d:0,r:0})),u=(g,M)=>g.priority-M.priority,f=new sn(t,new ro(1,0),new Lt({colorWrite:!1,depthWrite:!1}),1120,!0,!1);f.frustumCulled=!1,f.receiveShadow=!1;let d=[...n.flat(),a,o,s,f],b=[0,0,0],x={visible:l,screen:h,count:b,group:t,draw:p,warm:y,cast:v,point:m};function m(g){wn.set(g.x,g.y,g.z).applyMatrix4(i.cam.matrixWorldInverse);let M=i.cam.projectionMatrix.elements[5]*i.H*.5/Math.max(1e-5,-wn.z);return{x:i.W*.5+wn.x*M,y:i.H*.5-wn.y*M,d:-wn.z,f:M}}function p(g,{spill:M=-1,focus:S=-1,time:A=g.time}={}){let _=i.W,E=i.H;l.length=0,b.fill(0);let R=i.cam,P=R.matrixWorldInverse,w=R.projectionMatrix.elements[5]*E*.5,k=g.move?.type==="take"?g.move.i:g.goal?.type==="take"?g.goal.i:S,z=M>=0&&M<Jt.clipTime;for(let V of d)V.begin();c.visible=!1;for(let V of g.items){if(V.st!==tn)continue;!i.safe&&Sn[i.rung].sh&&f.put(Xt(wn.set(V.x,V.y,V.z),Wf,V.r*1.04,V.h*.539,V.r*1.04)),wn.set(V.x,V.y,V.z).applyMatrix4(P);let F=-wn.z;if(F<.05)continue;let Y=w/F,W=V.h*.74*Y,ne=_*.5+wn.x*Y,he=E*.5-wn.y*Y;if(ne<-W||he<-W||ne>_+W||he>E+W)continue;let _e=h[V.i];_e.x=ne,_e.y=he,_e.r=V.r*Y,_e.d=F,_e.priority=k===V.i?-100:F/V.h*(V.open||z?1:1.55)*(1+.47*la(ne/_-.5)),_e.a=V,l.push(_e)}l.sort(u);let L=0;for(let V of l)L+=e.models[V.a.k].tri[2];let O=Sn[i.rung].tris*H1-L,U=O*.34;for(let V of l){let F=V.a,Y=e.models[F.k],W=Y.tri,ne=2;V.priority<0||V.priority<7.5&&U>=W[0]-W[2]?(ne=0,U-=W[0]-W[2]):O>=W[1]-W[2]&&V.priority<20&&(ne=1),O-=W[ne]-W[2],b[ne]++;let he=F.h,_e=z?Wt(M,.6+F.seed,1.21+F.seed,1.66+F.seed)*.44:Math.max(F.squish,0),Te=mr?0:_e*.24,j=z?1-(1-F.shade)*Ze(M,1.7,4):F.shade,le=dn(j*(.91+F.seed*.14),.52,1.08);wn.set(F.x,F.y,F.z),qf(Hf,F,M);let ae=Xt(wn,Hf,he*(1+Te*.42),he*(1-Te),he*(1+Te*.39));if(n[F.k][ne].put(ae,G1.setRGB(le,le,le+(F.wrap?2:0))),F.wrap&&a.put(ae),F.rare&&o.put(ae),F.i===k&&V.r>=5&&M<0&&(c.visible=!0,c.geometry=Y.geo[0],c.position.copy(wn),c.quaternion.copy(Hf),c.scale.setScalar(he*(1+dn(2.75/V.r,.052,.23)+.011*je(A*6)))),F.y<.85){let Ae=F.r*(4.28-dn((F.y-F.floor)*2.8));s.put(Xt(wn.set(F.x,.012,F.z),Wf,Ae))}}for(let V of d)V.end()}function v(g,M,S=9){let A=-1,_=1e5;for(let E of l){let R=g-E.x,P=M-E.y,w=E.r*1.04,k=R*R+P*P;if(k>(w+S)**2)continue;let z=Math.sqrt(k),L=z<=w?E.d-Math.sqrt(Math.max(0,1-k/(w*w)))*E.a.r+.18*z/w:100+z-w+.07*E.d;L<_&&(_=L,A=E.a.i)}return A}function y(){for(let g of d)g.begin(),g.put(Xt(wn.set(0,1,0),Wf,.43)),g.end();c.visible=!0}return x}var lt=(i=0,e=0,t=0)=>new D(i,e,t),Wn=(i,e,t)=>i<e?e:i>t?t:i,ns=(i,e,t)=>i+(e-i)*t,fg=i=>(i=Wn(i,0,1),i*i*(3-2*i)),sg=Math.PI*2,j1=[.33,-.5,.1],pi={fingers:[{n:"thumb",at:[-.03,-.01,-.028],dir:[-.68,-.2,-.7],len:[.046,.038,.033],r:[.0205,.0178,.016],bind:[.05,.12,.12],bs:0},{n:"index",at:[-.0425,.003,-.1],dir:[-.07,0,-1],len:[.046,.031,.028],r:[.0162,.0154,.0144],bind:[.16,.22,.16],bs:.1},{n:"middle",at:[-.014,.006,-.106],dir:[-.015,0,-1],len:[.05,.034,.029],r:[.0164,.0156,.0146],bind:[.16,.22,.16],bs:.025},{n:"ring",at:[.0145,.004,-.101],dir:[.045,0,-1],len:[.046,.032,.028],r:[.016,.0152,.0142],bind:[.18,.24,.18],bs:-.04},{n:"pinky",at:[.0415,-.002,-.09],dir:[.12,0,-1],len:[.037,.026,.025],r:[.015,.0142,.0134],bind:[.2,.26,.2],bs:-.12}],arm:[0,.1,.2,.32,.46]},Yf=["hand"];for(let i of pi.fingers)for(let e=1;e<=3;e++)Yf.push(i.n+e);for(let i=0;i<5;i++)Yf.push("arm"+i);var ga={relax:[.1,.25,.2,.25,.34,.42,.28,.05,.42,.5,.32,0,.5,.56,.36,-.03,.58,.6,.38,-.06],open:[-.25,0,0,.05,-.12,.1,.08,.14,-.1,.1,.08,.03,-.08,.1,.08,-.08,-.02,.12,.1,-.2],claw:[-.15,.15,.15,.35,.05,.45,.35,.12,.05,.48,.38,.02,.08,.48,.38,-.08,.12,.5,.38,-.18]},da=lt(1,0,0),K1=lt(0,1,0),ba=lt(0,0,1),dg=new qe,Rs=new xt,br=new xt,pg=lt(),mg=lt(),Y1=lt(),J1=lt(),es=lt(),pa=lt(),Io=lt();function No(i,e,t=new xt){return Io.copy(i).normalize().negate(),es.copy(e).addScaledVector(Io,-e.dot(Io)).normalize().negate(),pa.crossVectors(Io,es),t.setFromRotationMatrix(dg.makeBasis(es,pa,Io))}var rg=pi.fingers.map((i,e)=>{let t=lt(...i.dir).normalize(),n=e?lt(0,-1,0):lt(.7,-.72,0);n.addScaledVector(t,-n.dot(t)).normalize();let s=t.clone().negate(),r=n.clone().negate(),a=lt().crossVectors(r,s);return new xt().setFromRotationMatrix(new qe().makeBasis(a,r,s))});function gg(i,e,t,n,s){return e?s.setFromAxisAngle(da,-t):i?s.copy(rg[i]).multiply(br.setFromAxisAngle(K1,n)).multiply(br.setFromAxisAngle(da,-t)):s.setFromAxisAngle(da,-.65*n).multiply(br.setFromAxisAngle(ba,n)).multiply(rg[0]).multiply(br.setFromAxisAngle(ba,Math.max(0,n)*1.45)).multiply(br.setFromAxisAngle(da,-t))}var Xf=new xt,Z1=new xt;function $1(i,e,t,n){let s=pi.fingers[i];n[0].fromArray(s.at),Xf.identity();for(let r=0;r<3;r++)Xf.multiply(gg(i,r,e[t+r],e[t+3],Z1)),n[r+1].copy(pg.set(0,0,-s.len[r]).applyQuaternion(Xf)).add(n[r]);return n}function Q1(i,e,t){let n=i.clone();return n.onBeforeCompile=s=>{s.uniforms.handContact=t,s.fragmentShader=`uniform vec4 handContact;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float gap = length(-vViewPosition - handContact.xyz) - handContact.w;
      float shade = 1.0 - smoothstep(-.008,.036,gap);
      outgoingLight *= 1.0 - .41*shade;
      ${jt?"outgoingLight += vec3(.11,.028,.002)*(1.0-smoothstep(.0,.088,gap))*(1.0-.65*shade);":""}
      #include <opaque_fragment>`),s.uniforms.uCrease=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      uniform float uCrease;
      vec2 fold(vec3 p) { float a = atan(p.x, p.y), k = smoothstep(.095, .15, p.z) * uCrease, f = p.z * 165. + 1.5 * sin(a + 1.) + 1.1 * sin(a * 2. + p.z * 30.); return vec2(sin(f), cos(f) * 165.) * k * .0048 * (.65 + .35 * sin(a * 3. + p.z * 21.)); }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vec2 fd = fold(position); objectNormal = normalize(objectNormal - vec3(0., 0., fd.y * .8));`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normal * fd.x;`)},n.customProgramCacheKey=()=>"sleeve",n}var ag=lt(),eM=lt(),tM=lt(),Lo=lt(),Oi=lt(),Do=new Float64Array(17),hh=class{constructor(e,t){this.k=e,this.sx=e?-1:1,this.root=new gt,this.root.scale.x=this.sx,this.bones=Yf.map(s=>{let r=new bs;return r.name=s,r}),this.root.add(this.bones[0]),pi.fingers.forEach((s,r)=>{for(let a=0;a<3;a++){let o=this.bones[1+r*3+a];(a?this.bones[r*3+a]:this.bones[0]).add(o),a?o.position.set(0,0,-s.len[a-1]):o.position.fromArray(s.at)}});for(let s=0;s<5;s++)this.root.add(this.bones[16+s]);this.f=new Float32Array(20),pi.fingers.forEach((s,r)=>{s.bind.forEach((a,o)=>{this.f[r*4+o]=a}),this.f[r*4+3]=s.bs}),this.applyFingers(),pi.arm.forEach((s,r)=>this.bones[16+r].position.set(0,0,s)),this.bones[0].updateWorldMatrix(!0,!0);let n=this.bones.map(s=>(s.updateWorldMatrix(!0,!1),s.matrixWorld.clone().premultiply(new qe().makeScale(this.sx,1,1)).invert()));this.uCrease={value:0},this.mesh=new js(t.geo,Q1(t.mat,this.uCrease,t.contact)),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.mesh.bind(new Ks(this.bones,n),new qe),this.op=lt(.27,-.3,-.4),this.oq=new xt;for(let[s,r]of t.decor)this.bones[s].add(r.clone())}applyFingers(){for(let e=0;e<5;e++)for(let t=0;t<3;t++)gg(e,t,this.f[e*4+t],this.f[e*4+3],this.bones[1+e*3+t].quaternion)}applyArm(){let e=this.op,t=this.oq,n=this.bones;n[0].position.copy(e),n[0].quaternion.copy(t);let s=J1.fromArray(j1);s.x-=this.inward;let r=pg.set(0,0,1).applyQuaternion(t),a=mg.copy(s).sub(e),o=Math.min(.92,a.length());a.normalize(),s.copy(e).addScaledVector(a,o);let c=Wn(r.dot(a),-1,1),l=Math.acos(c),h=.62,u=l>h?nM(a,r,1-h/l*.55,ag):ag.copy(r).lerp(a,.45).normalize(),f=eM.copy(e).addScaledVector(u,Math.min(.26,o*.4)),d=tM.copy(s).addScaledVector(a,-o*.22).add(Y1.set(.1-this.inward*.42,-.13,0)),b=(y,g)=>{let M=1-y;return g.set(0,0,0).addScaledVector(e,M*M*M).addScaledVector(f,3*M*M*y).addScaledVector(d,3*M*y*y).addScaledVector(s,y*y*y)},x=0,m=16;Lo.copy(e);for(let y=1;y<=m;y++)b(y/m,Oi),x+=Oi.distanceTo(Lo),Do[y]=x,Lo.copy(Oi);let p=y=>{let g=1;for(;g<m&&Do[g]<y;)g++;return(g-1+(y-Do[g-1])/(Do[g]-Do[g-1]))/m},v=x/pi.arm[4];for(let y=0;y<5;y++){let g=y===1?pi.arm[1]*Wn(v,.8,1.25):y?ns(pi.arm[1]*Wn(v,.8,1.25),x,(pi.arm[y]-.1)/.36):0,M=p(Math.min(g,x)),S=n[16+y];b(M,S.position),b(Math.min(1,M+.03),Oi),b(Math.max(0,M-.03),Lo),Oi.sub(Lo).normalize(),y||Oi.lerp(r,.5).normalize(),es.set(0,1,0).applyQuaternion(t),pa.set(-.25,.95,.1);let A=y/4;es.lerp(pa,fg(A*.9)),es.addScaledVector(Oi,-es.dot(Oi)).normalize(),pa.crossVectors(es,Oi),S.quaternion.setFromRotationMatrix(dg.makeBasis(pa,es,Oi));let _=ns(1,Wn(1.12/Math.sqrt(Math.max(.6,v)),.74,1.04),y?1:.35);S.scale.set(_,_,1)}this.uCrease.value=Wn(1.35-v*.75+l*.35,0,1)}};function nM(i,e,t,n){return br.setFromUnitVectors(i,e),n.copy(i).applyQuaternion(Rs.identity().slerp(br,t))}var jt=Q.heavy,Jf=jt?[.068,-.055,-.735]:[.093,-.035,-.72],Fo=jt?.228:.205,oh=jt?.232:.214,ha=.34,ch=.46,Ln=(i,e,t)=>fg((t-i)/(e-i)),ua=(i,e,t,n)=>Ln(i,e,n)*Ln(t,e,n);function iM(){let i=jn(244),e=[],t=[],n=(r,a)=>{let o=new we(a),c=new wt(new Float32Array(r.attributes.position.count*3),3);for(let l=0;l<c.count;l++)c.setXYZ(l,o.r,o.g,o.b);r.setAttribute("color",c),e.push(r.index?r.toNonIndexed():r)};function s(r){let a=new Bt({vertexColors:!0,metalness:jt?.51:0,roughness:jt?.32:.93}),o=new $e(ws(e),a);t.push([r,o]),e.length=0}if(jt){let c=function(l,h,u,f,d,b=.004){let x=new Ei;x.moveTo(0,h),x.lineTo(l,h*.44),x.lineTo(l,-h*.5),x.lineTo(0,-h),x.lineTo(-l,-h*.5),x.lineTo(-l,h*.44),x.closePath();let m=new jr(x,{depth:b,bevelSize:.0016,bevelThickness:.0016,bevelSegments:2});m.rotateX(-Math.PI/2).translate(0,u,f),n(m,d)},r="#e89b3c",a="#ffd477",o="#834120";c(.042,.044,.017,-.057,o,.009),c(.039,.039,.026,-.058,r),c(.029,.032,.03,-.058,o,.001),c(.026,.029,.031,-.058,a,.001),c(.022,.025,.032,-.058,"#632e1c",.001),c(.01,.019,.034,-.058,"#ff630d");for(let l of[-.034,.034])for(let h of[-.047,-.069])n(new En(.0045,8,6).translate(l,.03,h),a);s(0);for(let[l,h,u,f]of[[.031,.043,.005,a],[.053,.048,.012,o],[.061,.057,.006,r]])n(new $n(h,u,7,24).scale(1,.93,1).translate(0,-.003,l),f);for(let l=0;l<12;l++){let h=l*sg/12;n(new En(.005,8,5).translate(.058*Math.cos(h),.054*Math.sin(h)-.003,.048),a)}s(16)}else{for(let l=0;l<66;l++){let h=l*2.39996,u=l<26?.047:.06,f=l<26?.023:.007+i()*.007,d=new En(1,7,5).scale(f,f,f*(1+i()*.35));d.translate(Math.cos(h)*u,Math.sin(h)*u*.9-.003,.047+(i()-.5)*(l<26?.021:.045)),n(d,new we("#fff3dd").multiplyScalar(.73+.34*i()))}let r=[],a=[],o=[];for(let l=0;l<1350;l++){let h=i()*sg,u=(i()-.5)*3.3,f=Math.cos(h),d=Math.sin(h),b=lt(f*Math.cos(u),d*Math.cos(u),Math.sin(u)),x=lt(.048*f,.043*d-.003,.046).addScaledVector(b,.018),m=x.clone().addScaledVector(b,.005+i()*.01);m.z+=.003;for(let p of[-.002,.002,0]){let v=p===0?m:x.clone().addScaledVector(lt(-d,f,0),p);r.push(v.x,v.y,v.z),a.push(b.x,b.y,b.z);let y=p===0?1:.64+i()*.28;o.push(y,.89*y,.77*y)}}let c=new ut;for(let[l,h]of[["position",r],["normal",a],["color",o]])c.setAttribute(l,new Xe(h,3));c.setAttribute("uv",new wt(new Float32Array(r.length/3*2),2)),e.push(c),s(16)}return t}var jf=lt(),lh=[lt(),lt(),lt(),lt()];function sM(i){let e=ga.claw.slice();jf.set(0,-i-.018,-.102);for(let t=0;t<5;t++){let n=t*4;e[n+3]=t?[0,.025,0,-.01,-.025][t]:jt?1.095:1.02;for(let s=0;s<3;s++){let r=t?-.18:-.42,a=s===2?.86:1.32;for(let o=0;o<9;o++)e[n+s]=(r+a)*.5,$1(t,e,n,lh),Math.min(lh[s+1].distanceTo(jf),mg.copy(lh[s]).lerp(lh[s+1],.58).distanceTo(jf))<i+pi.fingers[t].r[s]-.003?a=e[n+s]:r=e[n+s]}}return e}var og=Array.from({length:27},(i,e)=>sM(.03+e*.004)),ts=lt(),ma=lt(),fa=lt(),gr=lt(),cg=lt(),Cs=new xt;function Kf(i,e,t,n,s){i.op.lerp(e,s),i.oq.slerp(t,s);for(let r=0;r<20;r++)i.f[r]=ns(i.f[r],n[r],s)}function lg(i,e,t,n,s,r){if(!n)return;gr.set(.105-.59*r,.048-.08*r,-.88).normalize(),fa.set(-.83,.97-.32*r,-.43),fa.addScaledVector(gr,-gr.dot(fa)).normalize();let a=-.42*(1-r);fa.applyAxisAngle(ba,a),gr.applyAxisAngle(ba,a),No(gr,ts.crossVectors(gr,fa),Cs),cg.set(e.x*i.sx,e.y,e.z).addScaledVector(fa,-t-.018-(1-s)*.047).addScaledVector(gr,-.102);let o=Wn((t-.03)/.004,0,25.999),c=Math.floor(o);for(let l=0;l<20;l++)i.f[l]=ns(i.f[l],ns(ga.open[l],ns(og[c][l],og[c+1][l],o-c),s),n);i.op.lerp(cg,n),i.oq.slerp(Cs,n)}function hg(i,e,t,n,s){i.inward=0;let r=i.sx*Math.sin(t)*n,a=Math.sin(e*2.7+.5*i.sx);i.op.set(.413*s+.07*Math.max(0,1-s)+.01*r,-.262+.006*a+.012*r,-.484-.017*r),No(ts.set(-.25+.04*r,.34+.04*a,-.82),ma.set(-.78,.53,.26),i.oq);for(let o=0;o<20;o++)i.f[o]=ga.relax[o]+.031*Math.sin(e*2.7+o*.37)}function ug(i,e,t){let n=i.k?e:e-.038,s=Ln(0,t?.19:.25,n)*Ln(.95,t?.62:.68,n),r=Math.sin(n*43)*Math.exp(-4*Math.abs(n-.3));if(t)No(ts.set(-.56,.81,-.32),ma.set(-.68,-.52,.05),Cs),Kf(i,ma.set(.212+.017*r,i.k?-.148:-.123,(i.k?-.399:-.453)+.017*r),Cs,ga.open,s);else{let a=Math.sin(n*14.5+.25);No(ts.set(-.28+.46*a,.9,-.35),ma.set(-.95,.1,.32),Cs),Kf(i,ma.set(.265+.05*a,.04-.055*Math.cos(n*14.5),-.45),Cs,ga.open,s)}}async function bg({scene:i,camera:e,makeItem:t}){let s=(await new ca().loadAsync("assets/hands/hand.glb")).scene.getObjectByName("hand"),r={value:new pt(0,0,0,-1)},a={contact:r,geo:s.geometry,mat:s.material,decor:iM()};a.mat.map.anisotropy=4;let o=new gt,c=new hh(0,a),l=new hh(1,a);o.name="First person",o.matrixAutoUpdate=!1,i.add(o),o.add(c.root,l.root);let h=It.map((O,U)=>{let V=t(U);return o.add(V),V}),u=new sr("#fff5ec",jt?"#e59271":"#afa6cb",1.22),f=new Qn("#ffdfb4",2.24);f.position.set(-2,3,1.4);let d=new Qn(jt?"#ff8b38":"#93ceff",3.3);d.position.set(1,1,-2);let b=new Qn("#a9dcff",1.15);b.position.set(-2,.4,-1),o.add(u,f,d,b,f.target,d.target,b.target);let x=lt(),m=lt(),p=lt(),v=lt(),y=lt(...Jf),g=new xt,M=g.clone(),S=g.clone(),A=new fn,_,E=!1,R=0,P=!1;function w(O,U,V,F,Y,W){let ne=h[O];ne&&(ne.visible=!0,r.value.set(U.x,U.y,U.z,F*(jt?.38:.34)),ne.position.copy(U),ne.quaternion.copy(V),ne.scale.set(1-.078*Y,1+.046*Y,1+.036*Y).multiplyScalar(F),ne.userData.flex=Wn(W,-1,1),ne.userData.squeeze=Wn(Y,0,1))}function k(O,U){let{held:V=-1,kind:F=V,move:Y="idle",u:W=0,time:ne=0,speed:he=0,bob:_e=0,target:Te,rotation:j,size:le=.51}=U;e.updateWorldMatrix(!0,!1),o.matrix.copy(e.matrixWorld),o.matrixWorldNeedsUpdate=!0;for(let J of h)J.visible=!1,J.userData.clock=ne;r.value.w=-1;let ae=Wn(he/4.5,0,1),Ae=Math.sin(_e-.33)*ae,Ge=Math.cos(_e*2-.55)*ae,Ue=Wn(e.aspect/2.16,.76,1.13);hg(c,ne,_e,ae,Ue),hg(l,ne,_e,ae,Ue),x.set(.299*Ue+.008*Ae,-.096+.004*Math.sin(ne*2.45)+.009*Ge,-.644+.009*Ae),g.setFromEuler(A.set(-.15+.04*Ge,-.44-.06*Ae,.11+.045*Math.sin(ne*2)+.052*Ae,"YXZ"));let tt=jt?0:.14*Ge+.045*Math.sin(ne*3),Le=jt?0:1;function H(J,ce,re,xe,Me,Re=1,De=1,N=0,st=0){let Qe=It[J]?.id==="bun";p.set(0,-xe*(Qe?.244:jt?.15:.198),0).applyQuaternion(re).add(ce);let I=xe*(Qe?.303:jt?.355:.322)*(1-Me*.07);lg(c,p,I,Re,De,N),c.inward=ns(c.inward,(.085+.15*Math.max(0,1-Ue))*(1-N),Re),lg(l,p,I,st,De,N)}function K(J,ce){J<0||(m.copy(x).addScaledVector(ts.set(.03,-.33,.059),ce),M.copy(g).multiply(Rs.setFromAxisAngle(ba,-.47*ce)),w(J,m,M,oh,.14*Le,tt+.54*Le*ce),H(J,m,M,oh,.14*Le))}if((Y!=="take"||W<R)&&(E=P=!1),R=W,Y==="guard"||Y==="cheer")ug(l,W,Y==="guard"),ug(c,W,Y==="guard");else if(Y==="take"){if(!E&&(Te||!P)){P=!!Te,Te?v.copy(Te):v.set(0,-.28,-1.7);let J=Math.min(.715/Math.max(.1,v.length()),.255/le);v.multiplyScalar(J),_=le*J,j?S.copy(j):S.identity()}if(E=W>=ha,W<ha){let J=V>=0;J&&K(V,Ln(0,.122,W));let ce=Ln(J?.105:0,ha,W);H(F,v,S,_,0,ce,Ln(.22,.34,W),.83,Ln(.05,ha,W)),c.op.x+=.053*Math.sin(Math.PI*ce)}else{let J=Ln(ha,jt?.859:.813,W),ce=Ln(.365,.885,W),re=ua(.375,.714,1,W),xe=ua(.72,.878,1,W),Me=ua(ha,.455,.655,W),Re=Le*(.9*Me+.14*J);m.copy(v).lerp(x,J),m.y+=(jt?.054:.083)*re-(jt?.041:.019)*xe-.012*Me,m.z+=.049*re,M.copy(S).slerp(g,ce).multiply(Rs.setFromAxisAngle(ba,-.23*re+.1*xe));let De=ns(_,oh,J),N=Le*(tt*J-.84*ua(.37,.54,.73,W)+.65*ua(.6,.765,.922,W)-.19*xe);w(F,m,M,De,Re,N),H(F,m,M,De,Re,1,Ln(.22,.34,W),.83*(1-ce),Ln(jt?.795:.7,.47,W))}}else if(Y==="throw"){let J=ua(0,.223,ch,W),ce=Wn((W-.176)/(ch-.176),0,1),re=ce*ce*(1.56-.56*ce),xe=Le*(.14*(1-re)+.52*J);if(W<ch){m.copy(x).lerp(y,re),m.x+=J*(jt?.04:.065),m.y-=J*(jt?.065:.046),m.z+=J*.073,M.copy(g).slerp(Rs.identity(),re).multiply(Rs.setFromAxisAngle(da,.39*J));let Me=ns(oh,Fo,re);w(F,m,M,Me,xe,Le*(tt*(1-re)-.6*J+re)),H(F,m,M,Me,xe,1,1-.23*re,re);let Re=J*(jt?1:.73);No(ts.set(-.36,.41,-.86),ma.set(-.48,.88,.25),Cs),Kf(l,ts.set(.216,-.151,-.565),Cs,ga.claw,Re)}else{let Me=V>=0;h[F]&&V!==F&&(h[F].position.copy(y),h[F].quaternion.identity(),h[F].scale.setScalar(Fo));let Re=1-Math.pow(1-Wn((W-ch)/.153,0,1),2),De=Ln(.565,Me?.795:1,W);Me&&K(V,Ln(1,.795,W)),H(F,y,Rs.identity(),Fo,0,1-De,.77*(1-Re),1),c.op.addScaledVector(ts.set(-.076,.071,-.06),Re*(1-De)),c.oq.multiply(Rs.setFromAxisAngle(da,.32*Re*(1-De)))}}else K(V,0);c.applyFingers(),l.applyFingers(),c.applyArm(),l.applyArm()}function z(){E=!1,k(0,{})}function L(){z();for(let O=0;O<h.length;O++)w(O,ts.set((O%3-1)*.25,O<3?.13:-.13,-.7),Rs.identity(),.22,0,0)}return z(),{reset:z,update:k,warm:L}}var Zf=ft(),$f=Pt(),rA=ft(0,0,1),aA=ft(0,1,0),oA=qt(16760405),cA=qt(16772749),rM=qt(7667691);function ii(i,e,t,n=0,s=0,r=0){let a=new $e(e,t);return i.add(a),a.position.set(n,s,r),a.receiveShadow=!0,a}function va(i,e=.38,t=.6){return new Bt({color:i,roughness:e,metalness:t,side:Dt})}function Qf(i,e,t=48){return new $n(i,e,7,t).rotateX(Ft/2)}var lA=new Bt({color:16768909,metalness:.37,roughness:.36,emissive:16750381,emissiveIntensity:.23}),xa=va(16759383),hA=va(6500395,.48,.41),uA=va(6829609,.57,.06);async function xg(i,e){let t=new gt;i.scene.add(t),t.position.z=Q.centerZ+.22;let n=va(3357004,.5,.5),s=va(2697534,.61,.23),r=va(11887409,.39,.45),a=new Bt({color:16751143,emissive:16741646,emissiveIntensity:1.04}),o=new Bt({color:10479098,metalness:.32,roughness:.21,emissive:3988223,emissiveIntensity:.58}),c=new gt;t.add(c);let l=[],h=8,u=[[.04,3.45],[.36,3.49],[.47,3.423],[1.12,3.563],[1.61,3.76],[1.89,3.97],[2.16,4.27],[2.29,4.64],[2.34,4.83],[2.41,4.96],[2.23,5.07],[2.05,4.53],[1.77,4.14],[.04,3.76],[.04,3.45]],f=In/h,d=new Kr(u.map(([R,P])=>new de(R,P)),12,-f*.494,f*.988).translate(0,-4.88,-2.36),b=u.slice(0,10).map(([R,P])=>ft(Math.sin(f*.486)*R,P-4.88,Math.cos(f*.486)*R-2.36)),x=new Yr(new Qs(b),21,.046,6),m=new Yr(new Qs(u.slice(1,10).map(([R,P])=>ft(0,P-4.91,R-2.32))),20,.074,6),p=new tr(.175).scale(1,1.44,.68).rotateX(.76);for(let R=0;R<h;R++){let P=new gt,w=new gt;P.rotation.y=R*f,c.add(P),P.add(w),w.position.set(0,4.88,2.36),l.push(w),ii(w,d,s),ii(w,x,a),ii(w,m,r),ii(w,p,o,0,-.91,-.365)}let v=new Kr([[2.25,4.87],[2.45,4.95],[2.49,5.31],[2.39,5.41],[2.23,5.35],[2.22,5.04],[2.25,4.87]].map(([R,P])=>new de(R,P)),64);ii(c,v,n),ii(c,Qf(2.43,.091,64),xa,0,5.36),ii(c,Qf(2.44,.076,64),xa,0,4.98);let y=[],g=[];for(let R=0;R<40;R++){let P=R*In/40,w=R%2?new tr(.119).scale(1.54,1,.97):new En(.074,6,4);(R%2?y:g).push(w.translate(0,5.17,2.47).rotateY(P))}ii(c,ws(y),a),ii(c,ws(g),xa);let M=new gt;c.add(M),ii(M,new $s(.63,.49,.25,12),r),ii(M,Qf(.54,.075,24),xa,0,-.1),ii(M,new tr(.301).scale(1,1.56,1),o,0,-.18);let S=new sn(c,new $n(.183,.049,7,17).scale(.76,1.21,.88),r,82,!1,!1),A=new sn(c,new $n(.36,.091,7,24),xa,6,!1,!1),_=new sn(t,new $n(.168,.05,6,14,Ft*1.63),xa,24,!1,!1);function E(R){let P=R-Q.spill;if(t.visible=P<2.78,!t.visible)return;let w=Wt(P,-3.12,-.33,.16),k=Ze(P,-.31,.45),z=Ze(P,.16,2.79);c.position.y=4.42*z-.21*w+.036*Ht(R*3.1),c.rotation.set(.024*je(2*R)+.035*w,.076*je(R*1.6)+.16*k,.037*je(2.7*R)+.021*je(35*R)*w+.27*z,"YXZ"),a.emissiveIntensity=1.17+2.68*w,o.emissiveIntensity=.87+4.37*w,M.position.set(3.45*k,3.42-2.67*k,-1.92*k),M.rotation.x=6.9*k,M.rotation.z=-3.48*k,M.visible=P<.61;for(let L=0;L<h;L++)l[L].rotation.x=-1.613*Ze(P,-.33+.045*je(L*6.79),.39+.083*Ht(L))-.09*w*je(R*17+L*.53);S.begin(),A.begin(),_.begin();for(let L=0;L<4;L++){let O=(L+.5)*Ft*.5,U=je(O),V=Ht(O);A.put(Xt(Zf.set(2.41*U,5.56,2.41*V),$f.setFromEuler(ni.set(0,O,0)),1));for(let F=0;F<18;F++){let Y=2.41+.065*F+k*.36*je(R*5+.72*F)+.034*je(R*24+F*.06)*w,W=5.81+F*.311;S.put(Xt(Zf.set(U*Y,W,V*Y),$f.setFromEuler(ni.set(.16,O+(F%2?1.39:0),.09*Ht(R*8+F))),1))}}if(P>-.19&&P<1.17){let L=P+.19;for(let O=0;O<14;O++){let U=In*O/14,V=.31+L*(2.47+2.9*la(je(O*.94)));_.put(Xt(Zf.set(je(U)*V,3.49+je(O)*L*2.6-4.85*L*L,Ht(U)*V),$f.setFromEuler(ni.set(L*14+O,U+L*10,L*6)),1-.51*L))}}S.end(),A.end(),_.end(),e.glow(0,3.04-c.position.y,Q.centerZ+.48,.63+w*.94,rM,.46+w)}return E(0),{root:t,update:E,warm:()=>E(Q.spill+.13)}}var pn=ft(),_a=Pt(),uh=qt(),vg=qt("#fff5cc"),_g=qt("#ffb839"),aM=qt("#ff6535"),Uo=Q.heavy,oM=()=>new Lt({map:rh(),transparent:!0,depthWrite:!1,blending:Bn});function cM(){let i=new Ei,e=Uo?8:10;for(let t=0;t<e;t++){let n=Ft*.5+In*t/e,s=t%2?Uo?.153:.236:.52;i[t?"lineTo":"moveTo"](Ht(n)*s,je(n)*s)}return i.closePath(),new oo(i)}function yg(i){let e=new gt;i.scene.add(e);let t=new sn(e,new rn,oM(),512),n=new sn(e,new rn,new Lt({map:rh(),depthWrite:!1,transparent:!0,opacity:.48}),215),s=new sn(e,cM(),new Lt({side:Dt}),395),r=new sn(e,new Ai(1,.17,.48),new Bt({roughness:.5}),320),a=new sn(e,new ao(.467,.5,40).rotateX(-Ft*.5),new Lt({transparent:!0,depthWrite:!1,side:Dt,blending:Bn}),48);t.renderOrder=8,n.renderOrder=6,a.renderOrder=7;let o=[t,n,s,r,a],c=[],l=jn(1728),h=0;function u(v=0){l=jn(v+24012),c.length=0,d(0)}function f(v,y,g,M,S=-1,A=1,_=h){let E=v==="huge",R=v==="pop",P=v==="land",w=v==="hatch",k=v==="cheer",z=v==="breath",L=v==="open",O=v==="smoke",U=v==="grab",V=E?148:k?115:R?38:z?10:O?21:P?12:U?6:L?14:w?17:9;for(let F=0;F<V;F++){let Y=l()*In,W=l(),ne=l(),he=l(),_e=F%3===0,Te=A*((E?2.45:k?1.54:R?1.05:z?.12:O?.48:U?.26:.47)+W*(E?4.13:k?3.6:R?1.65:O?1.25:U?.68:z?.18:1.04)),j=(E?4.61:k?2.63:U?.21:O?.49:z?.47:.84)+ne*(E?4.2:O?1.55:z?.51:k?2.4:U?1.03:1.86),le=E?1.33+W*.92:k?1.58+W*1.72:O?1.5+W*.81:z?1.04+W*.82:U?.23+W*.18:.42+W*.52,ae=_e?vg:k||E?Ui[F%6]:S<0?Uo?aM:_g:Ui[S],Ae=O||z?0:_e||U||w?1:k||L||E||R?2:Uo?3:1,Ge=(Ae===0?z?.27:.81:Ae===1?E?.219:U?.062:Uo?.098:.131:Ae===3?.052:E?.19:L?.16:.125)*(.57+.82*l())*Math.sqrt(A);c.push({type:Ae,x:y,y:g,z:M,at:_+(O||k?.65:z?.81:.066)*l(),life:le,vx:Ht(Y)*Te,vy:j*A,vz:je(Y)*Te,g:O||z?0:k?3.86:E?9.8:w?3.9:8.1,s:he,size:Ge,color:ae})}!O&&!U&&!z&&!k&&c.push({type:4,x:y,y:g,z:M,at:_,life:E?1.21:.46,size:(E?12:R?3.8:2.28)*A,color:S<0?_g:Ui[S]}),c.length>1050&&c.splice(0,c.length-1050)}function d(v){h=v;for(let y of o)y.begin()}function b(v,y,g,M,S,A=1){M<=0||A<.01||t.put(Xt(pn.set(v,y,g),i.cam.quaternion,M),uh.copy(S).multiplyScalar(A))}function x(){let v=0;for(let y=0;y<c.length;y++){let g=c[y],M=h-g.at;if(M>g.life||(c[v++]=g,M<0))continue;let S=M/g.life,A=g.size*(1-Ze(S,.53,1)),_=g.s*6+M*9;if(g.type===4){pn.set(g.x,g.y,g.z),a.put(Xt(pn,_a.identity(),g.size*(1-(1-S)**2)),uh.copy(g.color).multiplyScalar((1-S)*1.76));continue}let E=g.type===0?.81:.49,R=M/(1+E*M);if(pn.set(g.x+g.vx*R,g.y+g.vy*M-.5*g.g*M*M,g.z+g.vz*R),!(pn.y<.03&&g.type!==2)){if(g.type===0){n.put(Xt(pn,i.cam.quaternion,A*(.42+S*1.43)),uh.copy(vg).multiplyScalar(.62+.43*g.s));continue}if(g.type===1){_a.copy(i.cam.quaternion).multiply(m.setFromEuler(ni.set(.16*Ht(_),0,_*.43)));let P=A*(.87+.22*je(_*1.76));s.put(Xt(pn,_a,P),uh.copy(g.color).multiplyScalar(2.61)),g.s<.76&&b(pn.x,pn.y,pn.z,P*3.1,g.color,.68*(1-S))}else g.type===2?(pn.y<.036&&(pn.y=.036),_a.setFromEuler(ni.set(_,_*.55,_*1.73)),r.put(Xt(pn,_a,A),g.color)):b(pn.x,pn.y,pn.z,A*2.7,g.color,4.2*(1-S))}}c.length=v;for(let y of o)y.end()}let m=Pt();function p(){for(let v of o)v.begin(),v.put(Xt(pn.set(0,1.2,0),_a.identity(),.15)),v.end()}return{reset:u,begin:d,burst:f,glow:b,render:x,warm:p}}var ed=new WeakMap;function lM(i){if(ed.has(i))return ed.get(i);let e=i.index?i.toNonIndexed():i.clone(),t=e.attributes.position,n=t.count,s=new Float32Array(n*4),r=new Float32Array(n*4);for(let a=0;a<n;a+=3){let o=0,c=0,l=0;for(let g=0;g<3;g++)o+=t.getX(a+g),c+=t.getY(a+g),l+=t.getZ(a+g);o/=3,c/=3,l/=3;let h=Math.atan2(l,o)+Ft,u=c+.045*Math.cos(h*11)+.023*Math.cos(h*23),f=u>.19?1:u>-.108?0:-1,d=f===1?6:f===0?9:7,b=Math.floor(d*(h+.08*Math.sin(29*c)+.24*f)/In),x=(b+.5)*In/d-Ft-.24*f,m=Math.cos(x),p=Math.sin(x),v=.5+.5*Math.sin(664*b+3817*f+3.1),y=f===1?.203:f===0?.345:.303;for(let g=0;g<3;g++)s.set([m*y,f*.29+.031,p*y,v],4*(a+g)),r.set([.64*m+.39*p,.3+.44*v,-.8*p+.38*m,f],4*(a+g))}return e.setAttribute("shard",new wt(s,4)),e.setAttribute("spin",new wt(r,4)),ed.set(i,e),e}function fh(i,e=!1){let t=lM(i.geo[e?0:1]),n=new Bt({map:i.tex,roughness:.36,metalness:e?.25:.12,envMapIntensity:.63,side:Dt}),s={value:0},r={value:0};n.customProgramCacheKey=()=>"hatching",n.onBeforeCompile=o=>{o.uniforms.heat=s,o.uniforms.torn=r,o.vertexShader=`
      attribute vec4 shard,spin;
      varying vec3 localShell;
      uniform float torn;
    `+o.vertexShader.replace("#include <begin_vertex>",`
      localShell=position;
      float t=torn;
      float angle=t*(3.3+shard.w*7.8);
      vec3 a=normalize(spin.xyz);
      vec3 w=position-shard.xyz;
      vec3 rotated=w*cos(angle)+cross(a,w)*sin(angle)+a*dot(a,w)*(1.-cos(angle));
      vec3 vel=vec3(shard.x*(4.4+3.9*shard.w),1.41+1.63*shard.w+.56*spin.w,shard.z*(4.6+3.9*shard.w));
      vec3 transformed=shard.xyz+vel*t+vec3(0.,-4.1*t*t,0.)+rotated*(1.-smoothstep(.42,.99,t));
    `),o.fragmentShader=`
      varying vec3 localShell;
      uniform float heat,torn;
    `+o.fragmentShader.replace("#include <opaque_fragment>",`
      float theta=atan(localShell.z,localShell.x)+3.141593;
      float seam=localShell.y+.045*cos(11.*theta)+.023*cos(23.*theta);
      float row=seam>.19?1.:seam>-.108?0.:-1.;
      float arc=(theta+.08*sin(29.*localShell.y)+.24*row)/(6.283186)*(row>0.?6.:row<0.?7.:9.);
      float border=min(min(abs(seam-.19),abs(seam+.108)),abs(fract(arc+.5)-.5)*.24);
      float vein=1.-smoothstep(.002,.006+.009*heat,border);
      float gold=smoothstep(.04,.40,diffuseColor.r-diffuseColor.b);
      if(!gl_FrontFacing)outgoingLight=vec3(.92,.44,.17);
      outgoingLight+=heat*(vein*vec3(5.3,1.71,.29)+gold*vec3(1.,.52,.092));
      #include <opaque_fragment>
    `)};let a=new $e(t,n);return a.frustumCulled=!1,a.castShadow=e,a.receiveShadow=!0,a.name="shell-"+i.id,a.set=(o,c)=>{r.value=o,s.value=c,a.castShadow=e&&o<.035},a}var Mg=ft(),Sg=Pt(),hM=qt("#ff9a20");function wg(i,e,t){let n=fh(e.models.find(h=>h.id==="crown"),!0),s=e.actor("drake"),r=new gt;i.scene.add(r),r.add(n,s);let a=Array.from({length:8},(h,u)=>{let f=e.actor("drake",1);return f.castShadow=!1,r.add(f),f.rig.z=u%6,f.rig.w=1,f}),o=ah(r,1,.74);function c({s:h,phase:u,t:f,now:d}){let b=u==="outro"||u==="win",x=u==="intro",m=b?u==="win"?Q.outro+f:f:-20,p=b||x?-100:h.beat,v=je(d*2.35),y=Wt(p,.12,1.58,4.48),g=Wt(m,1.17,3.8,4.73),M=y**3+g**4,S=Ze(m,1.31,3.43),A=Ze(p,.18,1.51)*(1-Ze(p,1.7,3.72)),_=.042+.044*v+.76*y+g,E=Es(m,3.763,4.82);n.visible=m<4.82,n.set(E,_),n.scale.setScalar(2.183+.437*S+.016*v+.093*y+.18*g),n.rotation.set(-.86*(1-S)-.13*A+.06*M*Ht(d*17),.042*v,.11*(1-S)+.087*M*je(d*21),"YXZ"),n.position.set(.085*M*je(d*15),.51+.88*S+.58*A+.064*M*la(je(d*19)),Q.centerZ-.02);let R=Wt(m,3.21,3.82,4.95);t.glow(0,1.62,-.51,2.38+2*R,hM,2.25*R+.31*y);let P=je(9.8*m-.3),w=Ze(m,3.77,4.96),k=Ze(m,3.81,4.58),z=Wt(m,5.25,5.97,6.69),L=Wt(m,6.63,7.67,9.82),O=Ze(m,6.49,8.48),U=Ze(m,7.08,11.62);s.visible=m>=3.73&&m<11.73,s.rig.x=(.48+O*.47)*P-.59*(1-w),s.rig.y=Ht(4.7*m+.8),s.position.set(-1.36*je(Ft*O)+.37*je(7*m)*U,1.11+.95*w-.28*z+.85*L+.75*O+.103*P,Q.centerZ+.84*z+.3*L-16.5*U**1.56),s.rotation.set(.19*z-.11+.16*U,-O*Ft+.17*je(2.45*m)*(1-O),.16*P*O+.095*je(m*3.1)*(1-O),"YXZ"),s.scale.setScalar(k*(2.43+.19*L)*(1-Ze(m,10.3,11.73)));for(let V=0;V<a.length;V++){let F=a[V],Y=V>>1,W=V%2?1:-1,ne=m-5.73-.32*Y,he=Ze(ne,0,1.23),_e=Ze(ne,1.26,5.6),Te=je(16*ne+2.54*V);if(F.visible=b&&ne>=0,m>11.4){let j=Ze(m,11.4,13.43),le=d*.95+V*2.4;F.position.set(Ht(le)*2.46,2.89+.44*je(le*2),-7.44+2.56*je(le)),F.rotation.set(-.13,-le,.27*Ht(le),"YXZ"),F.scale.setScalar(.51*j)}else F.position.set(W*(4.41-2.67*he+.58*je(.72*Y+3.4*ne)),1.54+he*(.39+Y*.54)+.121*Te,-1.62+je(Y)*1.76-12*_e),F.rotation.set(-.13,W*(-1.72-.93*_e),.18*Te,"YXZ"),F.scale.setScalar(.514*he*(1-Ze(m,10.93,11.4)));F.rig.x=Te*.97,F.rig.y=Ht(3*ne)}return o.begin(),m<9.48&&o.put(Xt(Mg.set(m<4?0:s.position.x,.019,m<4?Q.centerZ:s.position.z),Sg.identity(),3.4,1,4.41)),o.end(),{beat:y,finale:Ze(m,3,9)}}function l(){n.visible=s.visible=!0,n.set(0,.37);for(let h of a)h.visible=!0;o.begin(),o.put(Xt(Mg.set(0,.02,0),Sg.identity(),2.46)),o.end()}return{update:c,warm:l,group:r,egg:n,drake:s}}var xr=ft(),BA=Pt(),dh=Pt(),td=Pt(),uM=qt("#fff4c4"),ya=Q.heavy;function Tg(i,e,t,n){let s=[],r=[],a=It.map((x,m)=>{let p=e.models[m],v=new sn(i.scene,p.geo[0],p.main,6,!0);return v.name="throw-"+x.id,v}),o=fM(i,e,t,n);function c(x){s.length=r.length=0;for(let m of a)m.begin(),m.end();o.reset(x)}function l(x,m){let p=ft(...Jf).applyMatrix4(i.cam.matrixWorld),v=o.destination(x.k,x.seat),y=v.clone().sub(p),g=y.length(),M=dn((ya?.21:.255)*g+.065,.19,ya?.56:.71),S=ft(-y.z,0,y.x).normalize().multiplyScalar((x.i*13%5-2)*.034),A=Pt().copy(i.cam.quaternion),_=o.goalPose(x.k,x.seat);s.push({...x,from:p,to:v,side:S,arc:M,a:A,b:_,at:m,span:x.end-x.start,size:o.height(x.k)})}function h(x,m){let p=s.findIndex(y=>y.i===x.i);p>=0&&s.splice(p,1);let v=o.destination(x.k,x.seat);t.bins[x.k].hit(.82+.18*(x.series%2),m),o.land(x,m),n.burst("land",v.x,v.y,v.z,x.k,ya?1:.76,m),r.push({dest:v,at:m,k:x.k})}function u(x,m){o.depart(x.k,m)}function f(x,m){let p=4*m*(1-m);return xr.lerpVectors(x.from,x.to,m).addScaledVector(x.side,p),xr.y+=x.arc*p,xr}function d(x,m){for(let v of a)v.begin();for(let v of s){let y=dn((x-v.at)/v.span),g=As(Fo,v.size,Ze(y,0,.92)),M=je(y*Ft);dh.copy(v.a).slerp(v.b,Ze(y,.07,.86)),ya?td.setFromEuler(ni.set(-.56*M,.45*M,.35*je(y*In))):td.setFromEuler(ni.set(-.49*M+.18*je(y*In),.33*M,.64*M*(v.series%2?-1:1))),dh.multiply(td);let S=ya?0:.052*je(y*In);if(a[v.k].put(Xt(f(v,y),dh,g*(1+S),g*(1-S),g)),y>.08&&y<.98)for(let A=1;A<=6;A++)f(v,Math.max(0,y-.027*A)),n.glow(xr.x,xr.y-.016*A,xr.z,g*(.71-.074*A),A%3===0?uM:Ui[v.k],(ya?.65:.34)*(1-A*.12))}for(let v of a)v.end();let p=0;for(let v of r){let y=x-v.at;if(y<.4){let g=v.dest;n.glow(g.x,g.y,g.z,.55+1.1*y,Ui[v.k],(1-Ze(y,0,.4))*.79),r[p++]=v}}r.length=p,o.update(x,m)}function b(){for(let x of a)x.begin(),x.put(Xt(xr.set(0,1.3,1),dh.identity(),.39)),x.end();o.warm()}return{reset:c,warm:b,launch:l,land:h,depart:u,update:d,targets:o}}function fM(i,e,t,n){let s=It.map((g,M)=>Array.from({length:3},()=>{let S=fh(e.models[M]);return i.scene.add(S),S.visible=!1,S})),r=e.models.find(g=>g.id==="drake"),a=[],o=Array.from({length:21},(g,M)=>{let S=e.actor("drake",M<12?1:2);return S.visible=!1,S.castShadow=M<5,i.scene.add(S),{a:S,at:-100}});function c(g){return[.58,.59,.56,.58,.54,.526][g]}function l(g){let M=t.bins[g].mouth.clone();return M.y+=.19,M}let h=g=>-Nt[g].side*1.42;function u(g,M){return Pt().setFromAxisAngle(f,h(g)+(M%3-1)*.075)}let f=ft(0,1,0),d=qt("#ffae28");function b(){a.length=0;for(let g of s.flat())g.visible=!1;for(let g of o)g.a.visible=!1,g.at=-100}function x(g,M,S,A,_,E=0,R=!1){let P=o.reduce((O,U)=>O.at<U.at?O:U),w=Nt[g].side,k=i.cam.position.x-S,z=i.cam.position.z-A,L=Math.hypot(k,z)||1;Object.assign(P,{k:g,at:M,x:S,z:A,index:E,side:_,d:w,baby:R,duration:R?3.49:4.12,turn:(g+E)*1.79,ux:k/L,uz:z/L,lane:_||(E%2?1:-1),face:Math.atan2(k,z)}),P.a.rig.set(0,0,g,1),P.a.visible=!1}function m(g,M){let S=g.k,A=s[S][g.seat%3],_=l(S);A.position.copy(_),A.quaternion.copy(u(S,g.seat)),A.scale.setScalar(c(S)),a.push({egg:A,d:_,k:S,at:M,rare:g.rare}),n.burst("hatch",_.x,_.y,_.z,S,.89,M+.25),x(S,M+.235,_.x,_.z,g.rare?1:0,g.seat),g.rare&&x(S,M+.342,_.x,_.z,-1,g.seat+8)}function p(g,M){let S=l(g);n.burst("pop",S.x,S.y+.32,S.z,g,.91,M+.27);for(let A=0;A<4;A++)x(g,M+.46+A*.084,S.x,S.z,A%2?1:-1,A+5,!0)}function v(g){let M=0;for(let S of a){let A=g-S.at,_=S.egg;if(_.visible=A<.91,!_.visible)continue;a[M++]=S;let E=Es(A,.253,.903),R=Ze(A,.032,.24)*(1-Ze(A,.32,.61));_.set(E,R),_.position.y=S.d.y-.098*Wt(A,0,.094,.237),_.rotation.z=.074*je(42*A)*(1-Ze(A,.19,.4)),_.scale.setScalar(c(S.k)*(1+.072*R)),n.glow(S.d.x,S.d.y,S.d.z,1.5,S.rare?d:Ui[S.k],R*.93)}a.length=M;for(let S of o){let A=g-S.at,_=S.a;if(_.visible=A>=0&&A<S.duration,!_.visible)continue;_.geometry=r.geo[A>1.5||S.baby?2:1];let E=je(A*17.6+S.turn),R=Ze(A,.95,2.14),P=Ze(A,.8,S.duration),w=Ze(A,0,.39),k=je(P*Ft),z=.27*w+.39*P,L=S.lane*(Ze(A,.08,.56)*(.57+.14*Ht(S.turn))+.43*R),O=As(S.x+z*S.ux+L*S.uz,Ht(S.turn)*1.85,P)-k*S.d*1.11,U=1.27+.66*w+.1*E*w+k*.84+P*.88+.61*R+(S.baby?.43:0),V=As(S.z+z*S.uz-L*S.ux,-13.21,P**1.58)+je(S.turn)*k*.56;if(_.position.set(O,U,V),_.rotation.set(-.077*w+.13*R,S.face*(1-R)-S.d*Ft*R-S.lane*.24*(1-R),.17*E-.24*S.d*k,"YXZ"),_.scale.setScalar((S.baby?.305:S.side?.426:.57)*Ze(A,0,.236)*(1-Ze(A,S.duration-.82,S.duration))),_.rig.x=E*1.06,_.rig.y=Ht(A*6.8+S.turn),A<1.6){n.glow(O,U,V,.74,Ui[S.k],.46*(1-Ze(A,.22,1.6)));for(let F=0;F<4;F++)n.glow(O+S.d*.036*F,U-.26-.071*F,V+.068*F,.089-.011*F,Ui[S.k],1.61-F*.29)}}}function y(){for(let g of s.flat())g.visible=!0,g.position.set(0,1.58,0),g.scale.setScalar(.52),g.set(.22,.62);for(let g of o)g.a.position.set(0,1.2,0),g.a.scale.setScalar(.29),g.a.visible=!0}return{reset:b,warm:y,land:m,depart:p,update:v,destination:l,goalPose:u,height:c,flock:o}}var Ag=[Q.intro,Q.home[0],Q.eye,Q.home[1],0,Q.eye+7*Math.tan(Q.home[2]),Q.home[1]-7,56,0],dM=Q.heavy?[[0,-2.16,1.53,-3.38,-.88,2.77,-9.6,42,.038],[1.32,-1.49,2.04,-.96,1.42,3.55,-8.34,52,-.028],[2.78,1.36,2.66,2.14,.11,1.14,-1.12,47,-.044],[3.95,.32,1.25,2.75,0,.91,-1.09,36,0],[4.72,-.44,1.34,3.58,0,1.39,-1.13,42,-.017],[5.82,-1.37,2.4,4.69,.06,5.08,-.81,54,.034],[6.79,-.67,2.14,2.56,.04,3.29,-.88,41,.038],[7.77,.16,2.12,2.08,.04,3.22,-.8,36,-.022],[8.14,.27,2.02,2.21,.06,3.31,-.8,39,-.04],[8.87,.13,1.57,5.68,0,2.66,-.46,63,.02],[9.56,-.11,1.64,6.42,.09,1.64,-.52,61,-.028],[10.47,-.38,2.58,6.61,.12,1.08,-.13,56,.017],[11.77,-.16,2.18,6.56,0,.37,-.31,55,.006],Ag]:[[0,2.86,1.52,-4.43,1.75,2.55,-8.27,43,.038],[1.32,1.56,2.24,-3.41,-.81,2.15,-7.76,52,-.033],[2.17,-2.21,2.43,-2.72,-.69,1.65,-4.11,58,-.028],[3.08,-2.74,2.77,.11,-.19,1.04,-1.22,54,-.055],[4.19,-.93,2.96,1.21,.06,1.06,-1.54,39,-.017],[5.15,.42,2.06,2.77,.12,1.28,-1.36,46,.014],[6.28,1.34,1.52,5.19,.02,4.96,-.84,56,.035],[7.25,.78,1.48,3.39,.14,3.45,-.66,46,-.019],[8.17,.08,1.83,1.93,0,3.19,-.84,31,-.024],[8.48,-.08,1.88,2.21,0,3.24,-.8,38,-.038],[9.21,-.19,1.77,5.71,.12,2.85,-.54,63,.03],[10.16,.11,1.74,6.47,0,1.48,-.69,60,-.038],[11.25,.32,2.68,6.58,-.04,.89,-.06,57,.034],[12.42,.11,2.15,6.52,.04,.22,-.34,56,.009],Ag],pM=Q.heavy?[[0,-1.18,3.52,4.64,.07,1.07,-1.06,56,0],[1.78,-1.21,2.62,3.38,.04,1.27,-.94,48,-.024],[2.97,-.24,1.37,2.69,.06,1.22,-1.02,43,-.021],[3.72,.24,1.57,2.56,0,1.45,-.86,43,.02],[4.29,.21,1.24,4.68,0,1.86,-1.04,55,-.024],[5.24,.32,1.33,4.41,0,2.09,-1.08,51,.014],[6.01,.07,1.83,3.56,-.06,2.38,-.86,48,.024],[6.91,-.06,1.62,4.49,-.42,2.29,-1.02,56,0],[7.78,.74,2.16,4.82,-.73,3.01,-1.41,53,-.043],[8.86,1.19,2.28,2.11,-.18,2.77,-3.24,52,-.016],[10.17,.48,1.74,-.63,.02,2.91,-6.61,52,.012],[11.4,.08,1.77,-1.96,0,2.87,-7.71,56,0]]:[[0,.54,3.71,4.88,.04,1.07,-1,56,0],[1.19,.67,3.44,3.27,0,1.01,-1.17,51,-.034],[2.11,.61,2.83,2.51,0,1.1,-1.16,43,-.022],[3.47,.07,1.71,3.41,0,1.36,-1.04,48,.007],[4.23,-.24,1.42,3.27,0,1.38,-1.07,46,.026],[5.19,.01,1.42,2.22,0,1.56,.12,59,-.063],[5.58,.08,1.42,2.27,0,1.51,.06,60,.041],[6.54,.72,1.84,3.55,.02,1.34,-1.16,53,-.013],[7.53,2.96,2.47,.34,-1.37,2.49,-4.56,58,-.029],[8.61,-.46,2.06,-3.93,-1.74,2.31,-7.36,41,.015],[9.18,-.21,2.09,-3.89,-1.23,2.38,-7.27,41,0],[10.23,.71,2.09,-2.97,1.01,2.37,-7.34,50,-.024],[11.9,1.84,2.31,-1.21,2.35,2.66,-8.41,58,0]];function mM(i,e,t){let n=0;for(;n<i.length-2&&e>i[n+1][0];)n++;let s=i[n],r=i[n+1],a=i[n-1]||s,o=i[n+2]||r,c=r[0]-s[0],l=dn((e-s[0])/c),h=l*l,u=(r[t]-a[t])/(r[0]-a[0])*c,f=o===r?0:(o[t]-s[t])/(o[0]-s[0])*c;return As(s[t],r[t],h*(3-2*l))+u*(h*l-2*h+l)+f*(h*l-h)}function Eg(i){let e=ft(),t=Pt(),n=ft(),s=ft(0,1,0),r=new qe,a=Pt(),o=ft(),c=Pt(),l=ft(),h=Pt(),u={pos:e,quat:t,fov:56},f={move:"idle",u:0,on:!1,bars:0},d=!1;function b(){d=!1,Object.assign(i.eye,{shake:0,kick:0,kv:0,bob:0,v:0,zoom:0})}function x(){l.copy(i.cam.position),h.copy(i.cam.quaternion),d=!0}function m(v,{s:y,phase:g,t:M,now:S}){let A=g==="intro",_=g==="play",E=g==="win";i.eye.y=y.me.y;let R=i.playPose(Math.min(.05,v),y.me,{roll:0,pitch:0},0),P=M-Q.spill,w=i.grade;if(w.fade=0,w.exposure=1,w.bloom=Q.heavy?.26:.21,w.warm=Q.heavy?.08:.036,w.vignette=.25,w.sat=Q.heavy?1.026:1.003,f.move="idle",f.u=0,f.on=_,f.bars=0,_){i.apply(R);let W=Wt(y.beat,1.48,1.59,2.12);return w.exposure+=W*(Q.heavy?.28:.12),w.bloom+=W*.12,f}let k=A?dM:pM,z=E?Q.outro:M,L=W=>mM(k,z,W);e.set(L(1),L(2),L(3)),n.set(L(4),L(5),L(6));let O=L(8),U=A?Ze(M,Q.intro-1.42,Q.intro):0,V=A?Wt(P,-1.22,-.27,.12):0,Y=.035*(A?.58*Wt(P,-.08,.07,.63)+Wt(P,.41,.69,1.62):Q.heavy?Wt(M,3.42,3.86,4.63):.36*Wt(M,4.89,5.29,5.99))+.007*V;if(e.x+=Y*je(M*59.12),e.y+=Y*Ht(43.6*M),O+=Y*.47*je(M*46.81),E&&(e.y+=.051*je(M*1.14),e.x+=.12*je(M*.61)),r.lookAt(e,n,s),t.setFromRotationMatrix(r).multiply(a.setFromAxisAngle(p,O)),u.fov=L(7)+(i.fov-56),A)w.fade=1-Ze(M,.032,.58),w.exposure+=.21*Wt(P,-.012,.076,.57),U>0&&(e.lerp(R.pos,U),t.slerp(R.quat,U),u.fov=As(u.fov,R.fov,U)),f.on=P>.13,f.move=P<=1.85?"guard":"idle",f.u=Es(P,.21,1.81),f.bars=(1-Ze(M,Q.intro-1.93,Q.intro-.07))*.055;else{d||x();let W=Ze(M,0,1.44);!E&&W<1&&(o.copy(l),c.copy(h),e.lerpVectors(o,e,W),e.y+=1.67*je(W*Ft),t.slerpQuaternions(c,t,W),u.fov=As(i.fov,u.fov,W)),f.bars=E?0:Ze(M,0,.57)*(1-Ze(M,Q.outro-1.31,Q.outro))*.061;let ne=Q.heavy?4.12:3.98,he=Q.heavy?7.54:6.83;f.on=!E&&M>=ne&&M<=he,f.move="cheer",f.u=Es(M,ne,he),w.exposure+=Q.heavy?.84*Wt(M,3.66,3.87,4.53):.21*Wt(M,4.75,5.15,5.72)}return i.apply(u),f}let p=ft(0,0,1);return{apply:m,reset:b,capture:x}}var ht=i=>document.querySelector(i),qn=Q.heavy,Dn=(i,e)=>{i.textContent!==String(e)&&(i.textContent=String(e))},Oo=i=>{i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop")},gM=i=>ht(i);function Rg(i){let e=H=>(i.icons[H]||i.icons[It.length]).src,{S:t,world:n,settings:s}=i,r=ht("#pauseLayer"),a=ht("#hud"),o=ht("#cover"),c=ht("#cinema"),l=ht("#win"),h=ht("#action"),u=ht("#verb"),f=ht("#icon"),d=ht("#chapter"),b=ht("#aim"),x=ht("#message"),m=ht("#pad"),p=ht("#pad b"),v=ht("#belt"),y=ht("#guide"),g=ht("#guide img"),M=ht("#scoreN"),S=ht("#scoreD"),A=ht("#fill i"),_=ht("#next"),E=[],R=[],P=ft(),w=null,k="",z="",L="",O=-1,U=-1,V=-1,F=-1,Y=-1,W=-2;for(let H=0;H<Q.startSlots+Q.slots.length;H++){let K=document.createElement("div"),J=new Image;J.alt="",J.hidden=!0,K.className="slot",K.append(J),v.append(K),E.push({slot:K,image:J,k:-1})}function ne(){ht("#soundTitle use").setAttribute("href",s.muted?"#silent":"#speaker"),ht("#soundTitle").setAttribute("aria-label",s.muted?"Sound off":"Sound on"),Dn(ht("#soundPause"),s.muted?"Sound off":"Sound on"),Dn(ht("#haptic"),s.vibrate?"Vibration on":"Vibration off")}function he(){let{phase:H,s:K}=i,J=K?.level??1;if(o.hidden=H!=="cover",a.hidden=H!=="play",l.hidden=H!=="win",c.hidden=H!=="intro"&&H!=="outro",ht("#skip").hidden=H!=="intro",Y=-1,k="",L="",z="",U=-1,y.hidden=!0,W=-2,ne(),H!=="cover"){if(H==="win"){let ce=J===ki.length;Dn(ht("#won h1"),qn?ce?"The sky is yours!":"First flight!":ce?"Home at last!":"All aboard!"),Dn(ht("#won p"),K.n+(qn?" eggs hatched":" passengers seated")),Dn(ht("#next span"),ce?"Play again":"Next"),Oo(_)}Dn(d,K.spec.name),Dn(ht("#tag"),(qn?"Nest ":"Trip ")+J+" · "+K.spec.name),Dn(S,K.n)}}function _e(){r.hidden=!i.paused,ne(),Dn(ht("#restart"),"Restart level")}function Te(H){let K=H.getBoundingClientRect();return t.rot?{x:K.top+K.height*.5,y:t.H-K.left-K.width*.5,w:K.height,h:K.width}:{x:K.left+K.width*.5,y:K.top+K.height*.5,w:K.width,h:K.height}}function j(H,K){if(!w||a.hidden||i.paused)return null;let J=w;if(Math.hypot(H-J.x,K-J.y)<=J.w*.59)return"action";if(U>=0&&!y.hidden&&Math.hypot(H-V,K-F)<t.H*.082)return{bin:U};for(let ce=0;ce<R.length;ce++){let re=R[ce];if(Math.abs(K-re.y)<re.h*.77&&Math.abs(H-re.x)<re.w*.57&&i.s.hand.length>ce)return{slot:ce}}return null}function le(H){let K=Y!==H.sorted,J=Y<0;K&&(Y=H.sorted,Dn(M,Y),A.style.width=100*H.progress+"%",J||Oo(ht(".seal")));for(let re=0;re<E.length;re++){let xe=E[re],Me=H.hand[re],Re=H.items[Me]?.k??-1,De=re>=H.slots;xe.slot.hidden!==De&&(xe.slot.hidden=De,!De&&!J&&Oo(xe.slot)),!De&&(xe.k!==Re&&(xe.k=Re,xe.image.hidden=Re<0,xe.slot.classList.toggle("filled",Re>=0),Re>=0&&(xe.image.src=e(Re),xe.image.alt=It[Re].name,J||Oo(xe.slot))),(J||W!==H.selected||xe.chosen!==H.selected)&&xe.slot.classList.toggle("chosen",H.selected===Me),xe.chosen=H.selected)}W=H.selected;let ce=t.W+" "+t.H+" "+H.slots+" "+t.rot;if(k!==ce){k=ce,w=Te(h),R.length=0;for(let re=0;re<H.slots;re++)R.push(Te(E[re].slot))}}function ae(H){let K=H.held;if(K<0||H.goal?.type==="bin"||H.move?.type==="throw"||H.ready){y.hidden=!0,U=-1;return}let J=n.bins[K].sign;P.copy(J).applyMatrix4(t.cam.matrixWorldInverse);let ce=Math.atan2(P.x,-P.z),re=i.cargo.point(J);if(P.z<-.01&&re.x>t.H*.07&&re.x<t.W-t.H*.07&&re.y>t.H*.06&&re.y<t.H*.87){y.hidden=!0,U=-1;return}let xe=ce<0;U!==K&&(g.src=e(K),U=K),y.hidden=!1,y.classList.toggle("left",xe),V=xe?t.H*.127:t.W-t.H*.127,F=t.H*.428,y.style.left=V+"px",y.style.top=F+"px"}function Ae(H){if(i.notice&&i.notice.until>i.now)return i.notice.text;if(H.ready)return qn?"Tap to hatch the great egg":"Wake the conductor";if(H.beat>=-.22&&H.beat<4.4)return"";if(H.level===1&&H.sorted===0){if(!H.hand.length&&!H.move&&!H.goal)return qn?"Tap an egg or hold the button":"Tap a toy or hold the button";if(H.full&&!H.move&&!H.goal)return qn?"Tap the matching fire":"Tap the matching car";if(H.hand.length===1&&!H.move&&!H.goal)return qn?"Carry four or tap a fire":"Carry four or tap a car"}if(H.time<3.6&&!H.goal&&!H.move){if(H.level===2)return qn?"Golden bands mean twins":"Wind-up toys can hop";if(H.level===3)return qn?"Crack the stone shells":"Untie the ribbons";if(H.level===4)return qn?"One last flight":"One last train"}return H.time-i.lastInput>6&&!H.goal&&!H.move&&H.loose<8?"Hold to find the last few":""}function Ge(H){let{s:K,t:J,phase:ce}=i;if(ce==="intro"||ce==="outro"){c.style.setProperty("--bars",100*H.bars+"%");let st=ce==="intro"?Ze(J,.48,.96)*(1-Ze(J,2.4,2.84)):0;d.style.opacity=String(st);return}if(ce!=="play")return;let re=K.goal||i.choice,xe=re?.type==="take"?K.items[re.i]:null,Me=re?.type==="bin",Re=xe?.k??(Me?re.k:K.held),De;if(K.ready)De=qn?"Hatch":"Wake up",Re=-1;else if(Me){let st=Nt[re.k];De=st&&Math.hypot(st.x-K.me.x,st.z-K.me.z)<Q.dropRange+.16?"Toss":qn?"To fire":"To car"}else xe?.wrap?De=qn?"Crack":"Untie":re?.type==="walk"?De="Walk":De="Pick up";(Re!==O||!f.hasAttribute("src"))&&(O=Re,f.src=e(Re)),z!==De&&(z=De,Dn(u,De),h.setAttribute("aria-label",De),h.classList.toggle("send",K.ready||Me)),h.classList.toggle("down",i.down),b.hidden=!!K.move,le(K),ae(K);let N=Ae(K);(N!==L||!N&&!x.hidden)&&(L=N,x.hidden=!N,N&&(Dn(x,N),Oo(x)))}function Ue(H,K,J=0,ce=0){if(m.classList.toggle("live",H!==null),H===null){m.style.left=m.style.top="",p.style.transform="";return}let re=t.H*.1115;m.style.left=H-re+"px",m.style.top=K-re+"px",p.style.transform="translate("+J*re/78+"px,"+ce*re/78+"px)"}let tt=0,Le=(H,K)=>gM(H).addEventListener("click",J=>{J.preventDefault(),J.stopPropagation(),J.currentTarget.blur(),i.sound.unlock(),K()});return Le("#pause",()=>i.pause(!0)),Le("#resume",()=>i.pause(!1)),Le("#skip",()=>i.skip()),Le("#next",()=>i.next()),Le("#haptic",()=>{s.vibrate=!s.vibrate,i.buzz(18),i.persist(),ne()}),Le("#soundPause",()=>{i.mute(),ne()}),Le("#restart",()=>{if(performance.now()<tt){i.restart(),tt=0;return}tt=performance.now()+3200,Dn(ht("#restart"),"Restart this level?"),clearTimeout(i.confirmTimeout),i.confirmTimeout=setTimeout(()=>Dn(ht("#restart"),"Restart level"),3270)}),he(),{screen:he,popup:_e,hit:j,update:Ge,stickAt:Ue,toggleSound:ne,get actionBox(){return w}}}function Cg(i,e,t){let n=new Map,s={on:!0,keys:{},jx:0,jy:0,dragging:!1,vx:0,vy:0,last:0,mouse:null},r=null,a=null,o=e.px,c=e.py,l=46;i.addEventListener("pointerdown",f=>{t.any(f);let d=o(f),b=c(f);try{i.setPointerCapture(f.pointerId)}catch{}let x={id:f.pointerId,x0:d,y0:b,x:d,y:b,t:performance.now(),mode:null,hit:null};if(n.set(f.pointerId,x),!s.on){x.mode="off";return}if(x.hit=t.hit(d,b),x.hit==="action"&&a===null){a=f.pointerId,x.mode="act",t.action(!0);return}if(x.hit){x.mode="ui";return}let m=t.lefty()?e.W-d:d;x.stick=f.pointerType!=="mouse"&&r===null&&m<e.W*.4&&b>e.H*.34,s.vx=s.vy=0}),i.addEventListener("pointermove",f=>{let d=n.get(f.pointerId),b=o(f),x=c(f);if(f.pointerType==="mouse"&&(s.mouse=[b,x]),!d||d.mode==="off")return;let m=b-d.x,p=x-d.y,v=Math.hypot(b-d.x0,x-d.y0);if(!d.mode&&v>(d.stick?9:7)&&(d.mode=d.stick&&r===null?"move":"look",d.mode==="move"&&(r=f.pointerId)),d.mode==="ui"&&v>16&&(d.moved=!0),d.mode==="act"&&(d.look||v>10)&&(d.look=!0,h(m,p,f)),d.mode==="look"&&h(m,p,f),d.mode==="move"){let y=b-d.x0,g=x-d.y0,M=Math.hypot(y,g);if(M>l*1.5){let _=(M-l*1.5)/M;d.x0+=y*_,d.y0+=g*_,y=b-d.x0,g=x-d.y0}let S=Math.min(1,M/l),A=M?1/M:0;s.jx=y*A*S,s.jy=g*A*S,t.stickAt(d.x0,d.y0,y*A*S*l,g*A*S*l)}d.x=b,d.y=x});function h(f,d,b){let x=performance.now(),m=Math.max(4,x-s.last);s.last=x;let p=Math.hypot(f,d)/m,v=t.sens()*(1+Math.min(.7,p*.28))*t.friction(p);t.look(f*v,d*v),s.vx=s.vx*.5+f*v/m*.5,s.vy=s.vy*.5+d*v/m*.5,s.dragging=!0}function u(f){let d=n.get(f.pointerId);if(!d)return;n.delete(f.pointerId);let b=f.type==="pointercancel";a===f.pointerId&&(a=null,t.action(!1)),r===f.pointerId&&(r=null,s.jx=s.jy=0,t.stickAt(null)),(d.mode==="look"||d.look)&&(s.dragging=[...n.values()].some(x=>x.mode==="look"),performance.now()-s.last>60&&(s.vx=s.vy=0)),!(b||d.mode==="off")&&(d.mode==="ui"&&!d.moved?d.hit==="pause"?t.pause():d.hit&&d.hit.bin!==void 0?t.bin(d.hit.bin):d.hit&&d.hit.slot!==void 0&&t.slot(d.hit.slot):!d.mode&&performance.now()-d.t<450&&t.tap(d.x0,d.y0))}return i.addEventListener("pointerup",u),i.addEventListener("pointercancel",u),i.addEventListener("lostpointercapture",f=>{n.has(f.pointerId)&&u({pointerId:f.pointerId,type:"pointercancel"})}),i.addEventListener("contextmenu",f=>f.preventDefault()),i.addEventListener("wheel",f=>{s.on&&t.wheel(Math.sign(f.deltaY)),f.preventDefault()},{passive:!1}),addEventListener("keydown",f=>{if(!f.repeat){if(!s.on){(f.code==="Escape"||f.code==="KeyP")&&t.pause();return}s.keys[f.code]=1,t.any(f),f.code==="KeyE"||f.code==="Space"?(f.preventDefault(),t.action(!0)):f.code==="Escape"||f.code==="KeyP"?t.pause():/^Digit[1-9]$/.test(f.code)&&t.slot(+f.code[5]-1)}}),addEventListener("keyup",f=>{s.keys[f.code]=0,(f.code==="KeyE"||f.code==="Space")&&t.action(!1)}),addEventListener("blur",()=>{s.release()}),s.idle=()=>!n.size,s.release=()=>{s.keys={},s.dragging=!1,s.jx=s.jy=0,s.vx=s.vy=0,r=null,a=null,n.clear(),t.stickAt(null),t.action(!1)},s.move=()=>{let f=s.keys,d=s.jx+(f.KeyD||f.ArrowRight?1:0)-(f.KeyA||f.ArrowLeft?1:0),b=s.jy+(f.KeyS||f.ArrowDown?1:0)-(f.KeyW||f.ArrowUp?1:0),x=Math.hypot(d,b);return x>1?[d/x,b/x]:[d,b]},s.update=f=>{if(!s.dragging&&Math.abs(s.vx)+Math.abs(s.vy)>.01){t.look(s.vx*f*1e3,s.vy*f*1e3);let d=Math.exp(-f*13);s.vx*=d,s.vy*=d}},s}var mi=ft(),bM=ft();function Pg(i){let{S:e,ui:t,cargo:n,world:s}=i,r=()=>{i.lastInput=i.now},a=()=>{i.sound.unlock(),r()};function o(m,p){let v=i.s,y=v.held;if(v.ready)return{type:"wake"};let g=n.cast(m,p,Math.max(7,.021*e.H)),M=-1,S=2.6;for(let[E,R]of s.bins.entries()){if(!v.total[E])continue;let P=n.point(R.sign);if(P.d<=.07)continue;let w=(m-P.x)/Math.max(.06*e.H,P.f*(Q.heavy?.92:1.13)),k=(p-P.y)/Math.max(.06*e.H,P.f*(Q.heavy?.92:.89)),z=w*w+k*k;z<1.1&&z<S&&(S=z,M=E)}if(M>=0)return{type:"bin",k:M};if(g>=0&&!v.full)return{type:"take",i:g};let A=bM.set(m*2/e.W-1,1-p*2/e.H,.42).unproject(e.cam).sub(e.cam.position).normalize(),_=99;for(let E=0;E<v.spec.kinds;E++){let R=Nt[E],P=y===E;for(let k of Q.heavy?[.13,.58,1.04,1.41]:[.21,.66,1.02,1.48]){if(Math.abs(A.y)<1e-4)continue;let z=(k-e.cam.position.y)/A.y;if(z<0||z>=_)continue;mi.copy(e.cam.position).addScaledVector(A,z);let L=(mi.x-R.x)/(Q.heavy?1.11:1),O=(mi.z-R.z)/(Q.heavy?1.11:1.72);L*L+O*O<(P?1.48:1.12)&&(M=E,_=z)}let w=n.point(s.bins[E].mouth);w.d>0&&w.d<_&&Math.abs(m-w.x)<w.f*(Q.heavy?.94:1.31)&&Math.abs(p-w.y)<w.f*.85&&(M=E,_=w.d)}return M>=0?{type:"bin",k:M}:g>=0?{type:"take",i:g}:A.y<-.01&&(mi.copy(e.cam.position).addScaledVector(A,-e.cam.position.y/A.y),Math.abs(mi.x)<7.1&&mi.z>=-8&&mi.z<=8.4)?Math.hypot(mi.x,mi.z-Q.centerZ)<Q.baseRadius&&v.progress>.54?(i.tell(Q.heavy?"Hatch the little ones first":"Find seats for all the toys",1.9),null):{type:"walk",x:mi.x,z:mi.z}:null}function c(m,p=!1){!i.active()||!m||(i.trace("input",m.type,m.i??m.k??""),i.s.command(m,p))}function l(m,p){r(),c(o(m,p))}function h(m){c({type:"bin",k:m})}function u(m){let p=i.s;!i.active()||p.hand[m]===void 0||p.move||(p.selected===p.hand[m]?h(p.held):p.select(m))}function f(m){if(!m){i.down=!1;return}if(i.active()&&!i.down&&(i.pressed=i.now,i.down=!0,r(),!i.s.move&&(!i.s.goal||!i.s.goal.auto))){let p=i.choice||i.s.suggest();p&&!(i.s.beat>=-.26&&i.s.beat<Q.moment-.9)&&c(p,!0)}}function d(m,p){i.active()&&(r(),i.s.look(m,p))}function b(){x.release(),i.down=!1}let x=Cg(e.R.domElement,e,{any:a,tap:l,action:f,slot:u,bin:h,look:d,hit:t.hit,stickAt:t.stickAt,pause:()=>i.pause(!i.paused),sens:()=>1.59/Math.max(250,e.H),friction:()=>1,lefty:()=>!1,wheel:m=>{let p=i.s;!p.hand.length||p.move||p.select((p.hand.indexOf(p.selected)+m+p.hand.length)%p.hand.length)}});return{I:x,release:b,pointAt:o,command:c}}var Ot=Q.heavy,Ig=ft(),nd=Pt(),xM=Pt(),vE=ft();function Lg(i){let{S:e,fx:t,hero:n,rig:s,world:r,cam:a,cargo:o,travel:c,gloves:l,sound:h}=i,u=[[.24,"call"],[Ot?2.82:3.26,"sleep"],[Q.spill-2.01,"strain"],[Q.spill-.39,"snap"],[Q.spill,"fall"],[Q.spill+.56,"crash"],[Q.spill+1.12,"rustle"],[Q.spill+1.86,"rustle"]],f=Ot?[[.49,"sleep"],[1.41,"stir"],[2.53,"strain"],[3.56,"snap"],[3.77,"burst"],[4.32,"wake"],[7.06,"wave"]]:[[.23,"sleep"],[1.57,"wake"],[3.61,"rustle"],[4.85,"grab"],[6.66,"call"],[8.68,"wave"]];function d(p,v,y){for(let[g,M]of y==="intro"?u:f)p<g&&v>=g&&(i.sfx(M,M==="rustle"?{v:.65}:void 0),y==="intro"?(M==="snap"&&(t.burst("pop",0,3.54,Q.centerZ,-1,.91,i.now),i.buzz(22)),M==="fall"&&t.burst("pop",.09,3.79,Q.centerZ,-1,1.42,i.now),M==="crash"&&(t.burst("huge",0,1.36,Q.centerZ,-1,.73,i.now),i.buzz(51),i.trace("fx.start","spill"),i.later(Jt.clipTime-.56,()=>i.trace("fx.end","spill")))):M==="burst"||!Ot&&M==="grab"?(t.burst("huge",0,1.74,Q.centerZ,-1,Ot?1.05:.79,i.now),i.buzz(56),Ot||t.burst("cheer",0,1.99,.64,-1,.61,i.now)):!Ot&&M==="call"?(t.burst("smoke",-1.72,.92,-5.27,-1,1.58,i.now+.43),t.burst("pop",-1.88,2.22,-7.11,-1,.67,i.now+1.5)):M==="wave"&&(t.burst("cheer",-.55,2.4,Ot?-1.3:-5,-1,1.11,i.now),Ot||t.burst("smoke",1.96,3.44,-7.77,-1,1.39,i.now)))}function b(p){let{name:v,k:y=0,i:g}=p,M=i.s,S=M.items[g],A=i.now,_=(E,R=1,P=y)=>i.sfx(E,{v:R,kind:P,pan:dn((Nt[y]?.x||0)*.087,-.45,.45)});switch(v!=="step"&&i.trace("event",v,g??y),v){case"take":case"unwrap":case"throw":i.trace("fx.start",v,y),v==="take"?i.sfx("reach",{kind:y}):v==="unwrap"&&i.sfx("rustle",{kind:y});break;case"end":i.trace("fx.end",p.type,y);break;case"step":i.sfx("step",{v:.54});break;case"grab":{i.sfx("grab",{kind:y}),i.buzz(Ot?18:11),e.kick(Ot?.196:.126),t.burst("grab",S.x,S.y,S.z,y,1,A);break}case"open":i.sfx("snap",{kind:y,v:.63,pitch:2}),t.burst("open",S.x,S.y,S.z,y,.71,A),i.buzz(15);break;case"hop":i.sfx("rustle",{kind:S.k,v:.43}),t.burst("grab",S.x,S.y,S.z,S.k,.7,A);break;case"release":c.launch(p,A),e.kick(-.198),i.sfx("throw",{kind:y}),i.buzz(9),i.trace("fx.start","flight",y);break;case"land":{i.trace("fx.end","flight",y),c.land(p,A),_("land"),i.buzz(Ot?22:14),e.shake(Ot?.285:.211),i.trace("fx.start",Ot?"hatch":"seat",y),i.later(.27,()=>_("hatch",p.rare&&Ot?1.08:.96)),p.rare&&Ot&&i.later(.41,()=>_("hatch",.76,(y+2)%6)),i.later(Ot?.91:.71,()=>i.trace("fx.end",Ot?"hatch":"seat",y));break}case"depart":c.depart(p,A),_("depart",.82),i.trace("fx.start",v,y),i.later(Ot?3.5:1.7,()=>i.trace("fx.end",v,y));break;case"full":i.sfx("full",{v:.51});break;case"wrong":_("wrong",.64),i.tell(Ot?"Match the egg to its fire":"Match the toy to its car",1.41);break;case"slot":i.sfx("slot"),i.buzz(28),i.tell("Extra space!  "+p.slots+" slots",2.2);break;case"done":_("done"),i.tell(It[y].name+(Ot?" nest complete!":" car full!"),1.73);break;case"select":i.sfx("button");break;case"ready":i.tell(Ot?"The great egg is ready!":"The conductor is free!",1.88);break;case"moment":i.later(.8,()=>{i.sfx("stir"),i.trace("fx.start","reveal")}),i.later(.8+Q.moment,()=>i.trace("fx.end","reveal"));break;case"burst":e.shake(Ot?1.055:.94),i.sfx("burst"),i.buzz(57),t.burst("huge",0,1.56,Q.centerZ,-1,.88,A),Ot||t.burst("smoke",0,1.73,Q.centerZ,-1,1.35,A);break;case"gust":i.sfx("rustle",{v:.69}),e.shake(.29);break;case"outro":a.capture(),i.change("outro");break}}function x(p){let{s:v,t:y,now:g,phase:M}=i,S=M==="play",A=M==="intro",_=y-Q.spill;e.time=g;let E=a.apply(p,i);t.begin(g),s.root.visible=A,A&&s.update(y);let R=n.update(i),P={time:g,level:v.level,progress:v.progress,phase:M,...R};for(let L=0;L<6;L++)r.bins[L].set({count:v.count[L],total:v.total[L],aim:S&&v.held===L});r.update(p,P),c.update(g,v);let w=S||A&&_>=0;o.group.visible=w,w&&(A&&Ls(v.items,i.clips[v.level-1],_),o.draw(v,{spill:A?_:-1,focus:i.choice?.i??-1,time:g}));let k=v.move,z=v.items[k?.i];if(S){i.focus=o.cast(e.W*.5,e.H*.5,4),i.choice=v.suggest(i.focus);let L=v.goal?.type==="take"?v.items[v.goal.i]:v.items[i.choice?.i];if(L?.st===0&&L.rare){let O=.25+.18*je(g*5.2);t.glow(L.x,L.y+L.h*.4,L.z,L.h*.78,m,O)}}if(e.hands=E.on,e.hands){let L=E.move,O=E.u;S&&z&&(L=k.type==="unwrap"?"take":k.type,O=k.type==="unwrap"?.29*je(k.u*Ft):k.u,Ig.set(z.x,z.y,z.z).applyMatrix4(e.cam.matrixWorldInverse),qf(nd,z),nd.premultiply(xM.copy(e.cam.quaternion).invert())),e.handCam.fov!==e.cam.fov&&(e.handCam.fov=e.cam.fov,e.handCam.updateProjectionMatrix()),l.update(p,{phase:M,time:g,held:S?v.held:-1,move:L,kind:k?.k??-1,u:O,speed:S?v.me.v:0,bob:S?v.me.walked*2.3:0,target:Ig,rotation:nd,size:z?.h??.52})}M==="win"&&g>=i.nextCheer&&(i.nextCheer=g+3.1,t.burst("cheer",je(g)*2.12,2.16,Ot?-6.34:-6.01,-1,.91,g)),t.render(),i.ui.update(E),h.update(p,{...P,walk:S?dn(v.me.v/Q.walk):0}),e.R.info.reset(),e.render(0),i.debugFrame?.(i)}let m=qt(16764209);return{draw:x,dispatch:b,clip:d}}var vM=()=>new Promise(i=>requestAnimationFrame(i)),Dg={rungs:Sn.length,loads:1},ph=ki.length;async function _M(i){let e=await fetch("assets/fall/"+i+".bin");if(!e.ok)throw Error("Missing fall "+i);return new Int16Array(await e.arrayBuffer())}async function BE({settings:i,sound:e,persist:t,report:n,mute:s,dev:r,fail:a}){let o=ht("#world"),c=ht("#app"),l=Rm({mem:navigator.deviceMemory,cores:navigator.hardwareConcurrency,saved:i.quality,phone:/Android/i.test(navigator.userAgent)?"android":""},Dg),h=i.safe===!0||!1,u=Em(o,c,{rung:l.rung,safe:h}),f=Cm({...Dg,rung:u.rung}),d=B=>{n(.08+.76*B)},b=0,x=()=>d(++b/(Q.heavy?20:19)),m=Promise.all([...It.map(B=>B.id),Q.heavy?"crown":"bear"].map(B=>eg(B).then(te=>(x(),te)))),[p,v,y,g]=await Promise.all([ng(x),m.then(B=>Hm({scene:u.scene,renderer:u.R,icons:B})).then(B=>(x(),B)),Promise.all(ki.map((B,te)=>_M(te+1).then(fe=>(x(),fe)))),m]),M=ig(u,p),S=Eg(u),A=yg(u),_=wg(u,p,A),[E,R]=await Promise.all([bg({scene:u.handScene,camera:u.handCam,makeItem:p.makeItem}),xg(u,A)]),P=Tg(u,p,v,A);u.sun=v.sun,u.sun&&!Sn[u.rung].sh&&(u.sun.shadow.intensity=0);let w={settings:i,sound:e,persist:t,dev:r,mute:s,S:u,bank:p,cargo:M,cam:S,fx:A,hero:_,gloves:E,rig:R,world:v,travel:P,clips:y,icons:g,pace:f,s:null,phase:"cover",t:0,now:0,paused:!1,panel:!1,down:!1,pressed:0,focus:-1,choice:null,lastInput:0,auto:!1,frozen:!1,speed:1,stopped:!1,trace:le,sfx:ae,buzz:Ae,later:Ge,tell:Ue,active:tt,change:K,play:re,load:ce,skip:Me,next:Re,pause:N,restart:xe,drive:Z,paint:I,save:H,rebase:Le,resize:Qe,visibility:st,cover:De,live:[],gap:0,forceRung:-1},k=w.ui=Rg(w),z=w.control=Pg(w),L=z.I,{draw:O,dispatch:U,clip:V}=Lg(w),F=[],Y=performance.now(),W=0,ne=0,he=-1,_e=0,Te=0,j=!1;L.on=!1;function le(B,te,fe){}function ae(B,te){te?.kind,!i.muted&&w.speed<=2&&e.play(B,te)}function Ae(B){if(i.vibrate&&!w.auto&&navigator.userActivation?.hasBeenActive!==!1)try{navigator.vibrate?.(B)}catch{}}function Ge(B,te){F.push({at:w.now+B,fn:te})}function Ue(B,te=1.6){w.notice={text:B,until:w.now+te}}function tt(){return w.phase==="play"&&!w.paused&&!w.panel&&!j}function Le(){Y=performance.now(),W=0,_e=Y,f.reset()}function H(B=!1){if(!w.s||w.phase!=="play"&&w.phase!=="outro"||!B&&(w.s.revision===he||w.now<ne+.92))return;he=w.s.revision,ne=w.now,i.playing=w.s.save(),i.level=w.s.level;let te=f.keep();te&&w.forceRung<0&&(i.quality=te),t()}function K(B){w.phase=B,w.t=0,z.release(),L.on=tt(),w.notice=null,w.s?.level,k.screen(),B==="win"&&(w.nextCheer=w.now,w.auto=!1,i.playing=null,i.level=w.s.level%ph+1,i.highest=Math.min(ph,Math.max(i.highest,w.s.level+1)),t(),ae("win"),Ae(46)),B==="play"&&(w.lastInput=w.now,w.choice=w.s.suggest())}function J(){w.auto=w.paused=w.down=w.panel=!1,w.focus=-1,w.choice=null,w.now=0,w.nextCheer=0,F.length=0,he=-1,ne=0,u.time=0,S.reset(),E.reset(),w.live.length=0,k.popup(),e.pause(!1)}function ce(B,te="play"){J(),w.s=B,w.now=B.didRestore?B.time:0,v.reset(B.level),P.reset(B),A.reset(Q.seed+B.level),M.group.visible=!0,K(te),k.popup(),Le(),I(),B.didRestore,B.level}function re(B=1,te="intro",fe=null){let ge=Number.isInteger(B)&&B>=1&&B<=ph?B:1,me=new Sa(ge,y[ge-1],fe);ce(me,me.didRestore?"play":te)}function xe(){w.s&&(i.playing=null,i.level=w.s.level,t(),re(w.s.level,"intro"))}function Me(){w.phase==="intro"&&(ae("button"),F.length=0,Ls(w.s.items,y[w.s.level-1]),K("play"),S.reset(),u.shake(.26),Le(),I())}function Re(){w.phase==="win"&&(ae("button"),re(w.s.level%ph+1,"intro"))}function De(){H(!0),J(),K("cover"),w.onCover?.(),Le()}function N(B){w.phase!=="play"||w.panel||(w.paused=!!B,B&&H(!0),z.release(),L.on=tt(),k.popup(),e.pause(!!B),Le(),B||ae("button"))}function st(B){j=!!B,j&&(z.release(),H(!0)),Le(),L.on=tt(),e.pause(j||w.paused||w.panel)}function Qe(B=!1){let te=u.resize(B);Te=performance.now(),te&&I()}function I(B=0){w.phase!=="cover"&&!w.stopped&&O(B)}function T(B){let te=w.t;w.t+=B,w.now+=B;let fe=w.s;if(w.phase==="intro")V(te,w.t,w.phase),w.t>=Q.intro&&(Ls(fe.items,y[fe.level-1]),K("play"));else if(w.phase==="play"){L.update(B);let[ge,me]=L.move(),be=w.auto||w.down&&w.now-w.pressed>.26;(ge||me||be)&&(w.lastInput=w.now),fe.tick(B,{axisX:ge,axisY:me,hold:be,focus:w.focus});for(let ze of fe.events)U(ze);fe.events.length=0}else w.phase==="outro"&&(V(te,w.t,w.phase),w.t>=Q.outro&&K("win"));for(let ge=F.length-1;ge>=0;ge--){if(F[ge].at>w.now)continue;F.splice(ge,1)[0].fn()}}function X(B,te=!1){if(!(B>0)||w.phase==="cover"||w.paused||w.panel||w.stopped)return;let fe=B,ge=te?1/0:15;for(let me=0;fe>1e-7&&me<ge;me++){let be=me===ge-1?fe:Math.min(fe,te?.016666666666666666:.03333333333333333);T(be),fe-=be}H()}function Z(B){let te=dn(Number(B)||0,0,5e3);X(te,!0),I(Math.min(te,.033)),Le()}function se(B,te){if(w.stopped||j||w.paused||w.panel||w.phase==="cover"||w.frozen)return;let fe=B-_e;if(!(fe<(te?72:2)))try{let ge=(B-Y)*.001,me=ge-W;if(me<=0)return;W=ge,_e=B,w.gap=fe;let be=performance.now();B-Te>810&&(u.resize(),Te=B);let ze=me*w.speed;X(ze),I(Math.min(ze,.08));let Ke=performance.now()-be;if(r){let Ye=w.live;Ye.push([+w.now.toFixed(3),+fe.toFixed(2),+Ke.toFixed(2),u.rung,u.R.info.render.triangles,u.R.info.render.calls,u.R.info.programs.length]),Ye.length>960&&Ye.splice(0,256)}if(w.forceRung<0){let Ye=f.frame({t:B*.001,gap:fe,cpu:Ke,live:w.phase==="play"&&w.t>1&&w.speed===1,free:L.idle()&&!w.s.move&&!w.s.goal?!0:w.s.move?!1:"hand"});Ye&&Ye.rung!==u.rung&&(u.setRung(Ye.rung),void 0)}}catch(ge){w.stopped=!0,a(ge)}}function pe(){w.stopped||(requestAnimationFrame(pe),se(performance.now(),!1))}async function ve(){n(.88);let B=new Sa(1,y[0]);u.apply(u.playPose(.016,B.me,{pitch:0,roll:0},0)),u.hands=!0,v.warm(),A.begin(0),R.warm(),_.warm(),E.warm(),M.warm(),P.warm(),A.warm();let te=[];u.scene.traverse(ge=>{(ge.isMesh||ge.isSprite)&&ge.frustumCulled&&(ge.frustumCulled=!1,te.push(ge))});for(let ge=0;ge<2;ge++)u.R.shadowMap.needsUpdate=!u.safe,u.R.info.reset(),u.render(0);for(let ge of te)ge.frustumCulled=!0;n(.94),await vM(),v.reset(1),A.reset(Q.seed),P.reset(B),E.reset(),R.root.visible=!1,M.draw(B,{focus:0}),_.update({s:B,phase:"play",t:0,now:0}),A.render(),u.R.info.reset(),u.render(.017);let fe=u.R.getContext();fe.readPixels(0,0,1,1,fe.RGBA,fe.UNSIGNED_BYTE,new Uint8Array(4)),n(1),u.R.info.programs.length}return await ve(),addEventListener("resize",()=>Qe()),addEventListener("orientationchange",()=>setTimeout(()=>Qe(),145)),addEventListener("pagehide",()=>st(!0)),addEventListener("pageshow",()=>st(document.hidden)),document.addEventListener("visibilitychange",()=>st(document.hidden)),o.addEventListener("webglcontextlost",B=>{B.preventDefault(),H(!0),i.safe=!0,t(),w.stopped=!0,a(new Error("WebGL context lost"))}),setInterval(()=>{w.stopped||se(performance.now(),!0)},40),Le(),requestAnimationFrame(pe),w}export{BE as createGame};
