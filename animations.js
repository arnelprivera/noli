const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {get(k){try{return JSON.parse(localStorage.getItem("noli-"+k))}catch{return null}},set(k,v){try{localStorage.setItem("noli-"+k,JSON.stringify(v))}catch{}}};
/* Tunog na gawa ng WebAudio; patay bilang default */
const Sfx = {on:store.get("sound")===true,ctx:null,
 init(){this.ctx=this.ctx||new (window.AudioContext||window.webkitAudioContext)();this.ctx.resume()},
 noise(dur,freq,vol){if(!this.on)return;this.init();const c=this.ctx,n=c.sampleRate*dur|0,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type="bandpass";f.frequency.value=freq;g.gain.value=vol;s.connect(f).connect(g).connect(c.destination);s.start()},
 tone(f,t=0,d=.18){if(!this.on)return;this.init();const c=this.ctx,o=c.createOscillator(),g=c.createGain(),at=c.currentTime+t;o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(.12,at);g.gain.exponentialRampToValueAtTime(.001,at+d);o.connect(g).connect(c.destination);o.start(at);o.stop(at+d)},
 page(){this.noise(.5,2600,.35)}, open(){this.noise(.7,700,.5)}, click(){this.tone(320,0,.06)}, good(){this.tone(660);this.tone(880,.1)}, bad(){this.tone(180,0,.3)}, win(){[523,659,784,1047].forEach((f,i)=>this.tone(f,i*.12,.35))}
};
const io = new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
function observeReveals(root=document){root.querySelectorAll(".reveal:not(.in)").forEach((el,i)=>{el.style.transitionDelay=(i%6)*80+"ms";io.observe(el)})}
function startDust(){
 const cv=document.getElementById("dust");if(!cv||reduced)return;const x=cv.getContext("2d");
 const P=Array.from({length:45},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.8+.4,v:Math.random()*.0006+.0002}));
 (function f(){if(cv.offsetParent){const w=cv.width=cv.clientWidth,h=cv.height=cv.clientHeight;x.fillStyle="rgba(222,190,120,.55)";P.forEach(p=>{p.y-=p.v;p.x+=Math.sin(p.y*20)*.0002;if(p.y<0)p.y=1;x.beginPath();x.arc(p.x*w,p.y*h,p.r,0,7);x.fill()})}requestAnimationFrame(f)})();
}
function runIntro(){
 const el=document.getElementById("intro");let seen=false;try{seen=sessionStorage.getItem("noli-intro")}catch{}
 const done=()=>{if(el.classList.contains("gone"))return;el.classList.add("gone");document.body.classList.add("ready");try{sessionStorage.setItem("noli-intro",1)}catch{}setTimeout(()=>el.remove(),900)};
 if(seen||reduced||location.hash.length>1){el.remove();document.body.classList.add("ready","instant");return}
 el.classList.add("play");setTimeout(done,4300);
}
