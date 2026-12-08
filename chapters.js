const $ = s=>document.querySelector(s);
const plain = s=>s.replace(/\[\[([^\]~]+)(~[^\]]+)?\]\]/g,"$1");
const rich = s=>s.replace(/\[\[([^\]~]+)(?:~([^\]]+))?\]\]/g,(m,w,k)=>`<b class="vw" tabindex="0" role="button" data-k="${k||w}">${w}</b>`);

function buildShelf(){
 const cols=["#5a2f24","#263D32","#70543A","#35251C","#4b4632","#172A23"];
 $("#shelf").innerHTML=CHAPTERS.map((c,i)=>`<button class="spine reveal" style="--c:${cols[i%6]};--h:${150+(i*37)%40}px" data-n="${c.n}" aria-label="Kabanata ${c.n}: ${c.title}" title="Kabanata ${c.n}: ${c.title}"><span class="num">${c.n}</span><span class="st">${c.title}</span></button>`).join("");
 const show=e=>{const b=e.target.closest(".spine");if(b)$("#chName").textContent=`Kabanata ${b.dataset.n} · ${CHAPTERS[b.dataset.n-1].title}`};
 $("#shelf").addEventListener("pointerover",show);$("#shelf").addEventListener("focusin",show);
 $("#shelf").addEventListener("click",e=>{const b=e.target.closest(".spine");if(!b)return;b.classList.add("picked");setTimeout(()=>{b.classList.remove("picked");location.hash="basa-"+b.dataset.n},reduced?0:350)});
}
function showResume(){const l=store.get("last");$("#resume").innerHTML=l&&CHAPTERS[l.n-1]?`<a href="#basa-${l.n}">Ituloy ang pagbabasa: Kabanata ${l.n}, pahina ${l.page+1}</a>`:""}

const Reader = {
 ch:null,pages:[],i:0,turning:false,
 get single(){return innerWidth<800},
 open(n){
  const c=CHAPTERS[n-1];if(!c)return;this.finish?.();this.ch=c;
  $("#reader").hidden=false;document.body.classList.add("reading");
  $("#rTitle").textContent=`Kabanata ${c.n} · ${c.title}`;
  this.paginate();const l=store.get("last");this.i=l&&l.n===n?Math.min(l.page,this.pages.length-1):0;
  if(!this.single)this.i-=this.i%2;
  this.render();const b=$("#book");b.classList.remove("opening");void b.offsetWidth;b.classList.add("opening");Sfx.open();Audio_.load(c);$("#closeReader").focus();
 },
 close(){if($("#reader").hidden)return;this.finish?.();Audio_.stop();$("#reader").hidden=true;document.body.classList.remove("reading");hidePop();showResume()},
 paginate(){
  const c=this.ch,box=$("#pR");box.innerHTML='<div class="pbody"></div><div class="folio">0</div>';
  const body=box.firstChild, over=()=>body.scrollHeight>body.clientHeight+1;
  const head=`<div class="ch-head"><small>Kabanata ${c.n}</small><h3>${c.title}</h3><div class="orn"></div></div><figure>${Art.scene(c.scene)}</figure>`;
  const pages=[head];body.innerHTML="";
  const paras=c.p.slice();if(!c.full)paras.push("<i>Buod ito sa sariling salita, hindi ang orihinal na teksto.</i>");
  for(const p of paras){
   /* hatiin sa mga token na hindi pumuputol sa [[ ]] */
   let words=p.match(/(\[\[[^\]]+\]\]\S*|<i>.*<\/i>|\S+)/g),cont=false;
   while(words.length){
    const el=document.createElement("p");if(cont)el.className="cont";body.appendChild(el);let k=0;
    while(k<words.length){el.innerHTML=rich(words.slice(0,k+1).join(" "));if(over())break;k++}
    if(k===words.length){words=[];break}
    if(k===0&&body.children.length===1){k=1;el.innerHTML=rich(words[0])}
    if(k===0)el.remove();else{el.innerHTML=rich(words.slice(0,k).join(" "));words=words.slice(k);cont=true}
    pages.push(body.innerHTML);body.innerHTML="";
   }
  }
  if(body.innerHTML)pages.push(body.innerHTML);
  /* huling pahina: talasalitaan at mga tauhan ng kabanata */
  const keys=[...new Set([...c.p.join(" ").matchAll(/\[\[([^\]~]+)(?:~([^\]]+))?\]\]/g)].map(m=>m[2]||m[1]))];
  const text=plain(c.p.join(" "));
  const who=CHARACTERS.filter(x=>text.includes(x.id==="maria"?"Maria Clara":x.name.replace(/^(Crisostomo|Pilosopo|Alfonso) /,"").replace(/ de Espadaña$/,""))).map(x=>`<a href="#tauhan-${x.id}">${x.name}</a>`);
  const blocks=[`<div class="ch-head"><h3>Balik-tanaw</h3><div class="orn"></div></div>`,
   ...(who.length?[`<p class="cont">Mga tauhan sa kabanata: ${who.join(", ")}.</p>`]:[]),
   ...keys.map(k=>`<p class="cont"><b class="vw" tabindex="0" role="button" data-k="${k}">${VOCAB[k][0]}</b>: ${VOCAB[k][1]}</p>`),
   `<p class="cont"><i>Pag-isipan: Aling pangyayari sa kabanatang ito ang may kahawig sa lipunan ngayon? Bakit?</i></p>`];
  body.innerHTML="";
  for(const b of blocks){const before=body.innerHTML;body.insertAdjacentHTML("beforeend",b);if(over()&&before){pages.push(before);body.innerHTML=b}}
  pages.push(body.innerHTML);
  this.pages=pages;
 },
 html(i){return i<0||i>=this.pages.length?'<div class="pbody"><div class="endmark">❦</div></div>':`<div class="pbody">${this.pages[i]}</div><div class="folio">${i+1}</div>`},
 render(){
  const s=this.single,total=this.pages.length;
  $("#pL").innerHTML=s?"":this.html(this.i);$("#pR").innerHTML=this.html(s?this.i:this.i+1);
  const last=Math.min(total,this.i+(s?1:2));
  $("#rCount").textContent=(last>this.i+1?`Pahina ${this.i+1}–${last}`:`Pahina ${this.i+1}`)+` ng ${total}`;
  $("#rBar").style.width=last/total*100+"%";
  $("#ePrev").disabled=this.i<=0;$("#eNext").disabled=this.i+(s?1:2)>=total;
  store.set("last",{n:this.ch.n,page:this.i});
 },
 /* Malambot na pahina: hinati sa magkakabit na hibla na bawat isa ay bahagyang yumuyuko */
 makeLeaf(dir){
  const s=this.single,step=s?1:2,j=this.i+dir*step;
  if(this.turning||j<0||j>=this.pages.length)return null;
  this.turning=true;hidePop();
  const book=$("#book"),W=$("#pR").offsetWidth,H=$("#pR").offsetHeight,N=14,w=W/N;
  /* harap = kanang pahina bago lumipat; likod = kaliwang pahina pagkatapos */
  const front=s?(dir>0?this.i:j):(dir>0?this.i+1:j+1), back=s?-1:(dir>0?j:this.i);
  if(s){$("#pR").innerHTML=this.html(dir>0?j:this.i)}
  else if(dir>0){$("#pR").innerHTML=this.html(j+1)}else{$("#pL").innerHTML=this.html(j)}
  const leaf=document.createElement("div");leaf.className="leaf"+(s?" single":"");leaf.style.cssText=`width:${W}px;height:${H}px`;
  const strips=[];let parent=leaf;
  for(let k=0;k<N;k++){
   const st=document.createElement("div");st.className="strip3d";st.style.cssText=`width:${w+.8}px;height:${H}px;left:${k?w:0}px`;
   const face=(cls,idx,off)=>{const f=document.createElement("div");f.className="face "+cls;f.innerHTML=`<div class="page" style="width:${W}px;height:${H}px;left:${-off}px">${idx<0?"":this.html(idx)}</div><i></i>`;st.appendChild(f)};
   face("f",front,k*w);face("b",back,(N-1-k)*w);
   parent.appendChild(st);strips.push(st);parent=st;
  }
  book.appendChild(leaf);
  const pose=t=>{
   const bend=Math.sin(Math.PI*t)*70, base=-180*t+bend/2;let a=0;
   strips.forEach((st,k)=>{const d=k?-bend/(N-1)*(.4+1.2*k/(N-1)):base;a+=d;st.style.transform=`rotateY(${d}deg)`;
    const sh=Math.abs(Math.sin(a*Math.PI/180))*.34;st.querySelectorAll(":scope>.face>i").forEach(i=>i.style.opacity=sh)});
   leaf.style.setProperty("--lift",Math.sin(Math.PI*t));
  };
  let t=dir>0?0:1;pose(t);
  const api={
   set:v=>{t=v;pose(t)},get t(){return t},
   go:(end,commit)=>{
    const from=t,dur=reduced?0:Math.max(250,900*Math.abs(end-from)),t0=performance.now();
    const done=()=>{leaf.remove();this.turning=false;this.finish=null;if(commit)this.i=j;this.render()};
    this.finish=done;if(!dur)return done();
    const frame=now=>{if(!leaf.isConnected)return;const u=Math.min(1,(now-t0)/dur),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;t=from+(end-from)*e;pose(t);u<1?requestAnimationFrame(frame):done()};
    requestAnimationFrame(frame);
   }};
  return api;
 },
 turn(dir){const l=this.makeLeaf(dir);if(l){Sfx.page();l.go(dir>0?1:0,true)}},
 bind(){
  const book=$("#book");let d=null;
  book.addEventListener("pointerdown",e=>{if(e.target.closest(".vw")||this.turning)return;d={x:e.clientX,edge:e.target.closest(".edge"),leaf:null,dir:0};});
  addEventListener("pointermove",e=>{if(!d)return;const dx=e.clientX-d.x;
   if(!d.leaf&&Math.abs(dx)>10){d.dir=dx<0?1:-1;d.leaf=this.makeLeaf(d.dir);if(!d.leaf){d=null;return}}
   if(d.leaf){const p=Math.min(1,Math.abs(dx)/(book.offsetWidth*(this.single?.9:.6)));d.leaf.set(d.dir>0?p:1-p)}});
  const up=e=>{if(!d)return;const{leaf,dir,edge}=d;d=null;
   if(leaf){const p=dir>0?leaf.t:1-leaf.t,ok=p>.22&&e.type!=="pointercancel";if(ok)Sfx.page();leaf.go(ok===(dir>0)?1:0,ok)}
   else if(edge&&e.type==="pointerup")this.turn(edge.id==="eNext"?1:-1)};
  addEventListener("pointerup",up);addEventListener("pointercancel",up);
  [["#eNext",1],["#ePrev",-1]].forEach(([s,v])=>$(s).addEventListener("click",e=>{if(e.detail===0)this.turn(v)}));
  addEventListener("keydown",e=>{if($("#reader").hidden||/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==="ArrowRight")this.turn(1);if(e.key==="ArrowLeft")this.turn(-1);if(e.key==="Escape")$("#pop").hidden?$("#closeReader").click():hidePop()});
  let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{if(!$("#reader").hidden){this.finish?.();const r=this.i/this.pages.length;this.paginate();this.i=Math.floor(r*this.pages.length);if(!this.single)this.i-=this.i%2;this.render()}},200)});
 }
};

/* Pagsasalaysay: audio file kung mayroon, kung wala ay boses ng browser */
const Audio_ = {
 el:null,parts:[],k:0,playing:false,token:0,synth:window.speechSynthesis,
 fmt:s=>`${s/60|0}:${String(s%60|0).padStart(2,"0")}`,
 len(k){return this.parts.slice(0,k).join(" ").length/(14*+$("#aRate").value)},
 load(c){
  this.stop();this.k=0;
  if(c.audio){this.el=new Audio(c.audio);this.el.ontimeupdate=()=>this.ui();this.el.onloadedmetadata=()=>this.ui();this.el.onended=()=>this.set(false);this.el.volume=+$("#aVol").value;$("#aNote").textContent=""}
  else{this.parts=[`Kabanata ${c.n}. ${c.title}.`,...c.p.flatMap(p=>plain(p).match(/[^.!?]+[.!?]*/g))];
   const has=this.synth&&this.synth.getVoices().some(v=>/^(fil|tl)/i.test(v.lang));
   $("#aNote").textContent=!this.synth?"Walang pagsasalaysay sa browser na ito.":has?"Boses ng browser (text-to-speech).":"Boses ng browser; maaaring walang boses na Filipino sa device mo.";
   $("#aPlay").disabled=!this.synth}
  this.ui();
 },
 ui(){const t=this.el?this.el.currentTime:this.len(this.k),d=this.el?this.el.duration||0:this.len(this.parts.length);$("#aTime").textContent=this.fmt(t);$("#aDur").textContent=(this.el?"":"~")+this.fmt(d);$("#aSeek").value=d?t/d*1000:0},
 set(v){this.playing=v;$("#aPlay").textContent=v?"❚❚":"▶";$("#aPlay").setAttribute("aria-label",v?"I-pause":"I-play")},
 speak(){
  const my=++this.token;this.synth.cancel();
  if(this.k>=this.parts.length){this.k=0;this.set(false);return this.ui()}
  const u=new SpeechSynthesisUtterance(this.parts[this.k]);u.lang="fil-PH";const v=this.synth.getVoices().find(v=>/^(fil|tl)/i.test(v.lang));if(v)u.voice=v;
  u.rate=+$("#aRate").value;u.volume=+$("#aVol").value;
  u.onend=()=>{if(my===this.token&&this.playing){this.k++;this.ui();this.speak()}};
  u.onerror=()=>{if(my===this.token){this.set(false);$("#aNote").textContent="Hindi ma-play ang boses sa device na ito."}};
  this.synth.speak(u);
 },
 toggle(){this.set(!this.playing);if(this.el){this.playing?this.el.play().catch(()=>this.set(false)):this.el.pause()}else if(this.playing)this.speak();else{this.token++;this.synth.cancel()}},
 stop(){this.token++;this.el?.pause();this.el=null;this.synth?.cancel();this.set(false)},
 bind(){
  $("#aPlay").onclick=()=>this.toggle();
  $("#aSeek").oninput=e=>{const r=e.target.value/1000;if(this.el){this.el.currentTime=r*this.el.duration}else{this.k=Math.min(this.parts.length-1,Math.floor(r*this.parts.length));if(this.playing)this.speak()}this.ui()};
  $("#aVol").onchange=e=>{if(this.el)this.el.volume=+e.target.value;else if(this.playing)this.speak()};
  $("#aRate").onchange=e=>{if(this.el)this.el.playbackRate=+e.target.value;else{if(this.playing)this.speak();this.ui()}};
 }
};

function showPop(el){
 const v=VOCAB[el.dataset.k];if(!v)return;const p=$("#pop");
 p.innerHTML=`<strong>${v[0]}</strong><p><span>Kahulugan:</span> ${v[1]}</p><p><span>Halimbawa:</span> <em>${v[2]}</em></p>`;
 p.hidden=false;p.classList.remove("show");
 const r=el.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
 p.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+"px";
 p.style.top=(r.bottom+h+10<innerHeight?r.bottom+8:Math.max(8,r.top-h-8))+"px";
 void p.offsetWidth;p.classList.add("show");
}
function hidePop(){const p=$("#pop");p.classList.remove("show");p.hidden=true}
document.addEventListener("click",e=>{const w=e.target.closest(".vw");if(w)showPop(w);else if(!e.target.closest("#pop"))hidePop()});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("vw")){e.preventDefault();showPop(e.target)}});
