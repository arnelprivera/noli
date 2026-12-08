/* [kabanata, tanong, [pagpipilian; una ang tama], paliwanag] */
const DEEP=[
[4,"Bakit mabilis na napagbintangan si Don Rafael matapos ang aksidente sa maniningil?",["May mga naipon na siyang kaaway na naghihintay ng pagkakataon","Matagal na siyang may balak manakit","Iniutos ito ng Kapitan Heneral","Umamin siyang pilibustero"],"Ang aksidente ay naging dahilan lamang. Ang yaman, katapatan, at pagtanggi niyang yumuko ang lumikha ng mga kaaway."],
[25,"Ano ang ibig ipahiwatig ni Tasyo sa payo niyang gayahin ang kawayan?",["Minsan ay kailangang yumuko upang hindi mabali at maituloy ang layunin","Dapat sumuko na sa paaralan","Dapat lumaban gamit ang dahas","Mas mahalaga ang yaman kaysa dangal"],"Estratehiya ang tinutukoy niya: makibagay sa may kapangyarihan upang mabuhay ang mabuting proyekto."],
[34,"Ano ang ipinakikita ng pagsabog ng galit ni Ibarra sa pananghalian?",["May hangganan ang pagtitimpi kapag niyurakan ang dangal ng minamahal","Matagal na niyang planong patayin ang pari","Wala siyang pakialam sa ama","Nais niyang mapansin ng Kapitan Heneral"],"Ilang ulit siyang nagtimpi. Ang paglapastangan sa yumaong ama ang nagtulak sa kaniya."],
[49,"Ano ang pangunahing pinagkaiba nina Ibarra at Elias sa kanilang pag-uusap sa bangka?",["Tiwala pa si Ibarra sa mga institusyon; si Elias ay naniniwalang kailangan ang malalim na pagbabago","Ayaw ni Elias ng anumang pagbabago","Nais ni Ibarra na mamundok","Pareho silang walang pakialam sa bayan"],"Magkaiba ang karanasan nila, kaya magkaiba ang tingin sa lunas."],
[54,"Bakit mabigat ang paraan ng pagkaalam ni Padre Salvi sa balak na pag-aalsa?",["Galing ito sa kumpisal na dapat sana ay lihim","Nabasa niya ito sa pahayagan","Sinabi ito ni Ibarra","Nakita niya ito sa panaginip"],"Ipinakikita nito ang paggamit ng sakramento para sa kapangyarihan."]
];
const SHORT=[
[21,"Sa iyong palagay, bakit nawala sa sariling bait si Sisa? Ipaliwanag sa 1–3 pangungusap.","Sunud-sunod ang dagok: nawala ang mga anak, pinagbintangan sila, dinakip at ipinahiya siya. Wala siyang malapitang tulong o katarungan."],
[63,"Ano ang kahulugan ng bukang-liwayway na hindi na makikita ni Elias?","Sagisag ito ng kalayaan at bagong pag-asa ng bayan. Hindi na niya ito aabutan, kaya ipinagkakatiwala niya sa mga maiiwan na huwag limutin ang mga nagsakripisyo."]
];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const Games={
 root:null,
 menu(){
  this.root=$("#board");
  const best=store.get("best")||{};
  const g=[["sino","Sino ang Tauhan?","Kilalanin ang tauhan mula sa pahiwatig.","larawan"],["tugma","Matching Type","Itugma ang salita sa kahulugan.","tabla"],["lalim","Unawain nang Malalim","Suriin ang mga pangyayari at dahilan.","bukas"]];
  this.root.innerHTML=`<div class="path">${g.map((x,i)=>`<button class="tile" data-g="${x[0]}">${Art.icon(x[3])}<b>${x[1]}</b><span>${x[2]}</span>${best[x[0]]!=null?`<em>Pinakamataas: ${best[x[0]]}%</em>`:""}</button>`).join("")}</div>`;
  this.root.querySelectorAll(".tile").forEach(b=>b.onclick=()=>{Sfx.click();this.start(b.dataset.g)});
 },
 start(id){
  this.id=id;this.n=0;this.score=0;
  if(id==="tugma")return this.match();
  this.qs=id==="sino"?shuffle(CHARACTERS).slice(0,8).map(c=>({q:`“${c.clue}” Sino ako?`,opts:[c.name,...shuffle(CHARACTERS.filter(o=>o!==c)).slice(0,3).map(o=>o.name)],why:`Si ${c.name}. ${c.role}`,art:c.art}))
   :[...DEEP.map(d=>({q:d[1],opts:d[2],why:d[3],ch:d[0]})),...SHORT.map(d=>({q:d[1],model:d[2],ch:d[0]}))];
  this.ask();
 },
 head(){return `<div class="g-head"><button class="btn ghost back">← Mga laro</button><span>Tanong ${this.n+1} ng ${this.qs.length}</span><span>Puntos: <b id="pts">${this.score}</b></span></div><div class="bar"><i style="width:${this.n/this.qs.length*100}%"></i></div>`},
 ask(){
  const q=this.qs[this.n];
  this.root.innerHTML=this.head()+`<div class="qwrap">${q.art?`<div class="reveal-pic hidden-face">${Art.portrait({...q.art,n:"hindi pa kilalang tauhan"})}</div>`:""}<div class="qtext">${q.ch?`<small>Mula sa Kabanata ${q.ch}</small>`:""}<h3>${q.q}</h3>
  ${q.model?`<textarea id="short" rows="4" aria-label="Iyong sagot" placeholder="Isulat ang sagot…"></textarea><button class="btn gold" id="check">Ihambing ang sagot</button>`:`<div class="opts">${shuffle(q.opts).map(o=>`<button class="token">${o}</button>`).join("")}</div>`}<div id="fb" aria-live="polite"></div></div></div>`;
  this.root.querySelector(".back").onclick=()=>this.menu();
  const next=()=>{this.n++;this.n<this.qs.length?this.ask():this.result(this.score,this.qs.length)};
  const addNext=html=>{const f=$("#fb");f.innerHTML=html+`<button class="btn gold" id="nx">${this.n+1<this.qs.length?"Susunod na tanong":"Tingnan ang resulta"}</button>`;$("#nx").onclick=next};
  const mark=ok=>{if(ok){this.score++;Sfx.good()}else Sfx.bad();const p=$("#pts");p.textContent=this.score;if(ok)p.classList.add("bump")};
  this.root.querySelectorAll(".token").forEach(b=>b.onclick=()=>{
   const ok=b.textContent===q.opts[0];mark(ok);
   this.root.querySelectorAll(".token").forEach(x=>{x.disabled=true;if(x.textContent===q.opts[0])x.classList.add("right")});
   if(!ok)b.classList.add("wrong");this.root.querySelector(".reveal-pic")?.classList.remove("hidden-face");
   addNext(`<p class="${ok?"ok":"no"}"><b>${ok?"Tama!":"Hindi pa tama."}</b> ${q.why}</p>`);
  });
  const c=$("#check");if(c)c.onclick=()=>{
   if($("#short").value.trim().length<10){$("#fb").innerHTML='<p class="no">Sumulat muna ng kahit isang buong pangungusap.</p>';return}
   c.hidden=true;$("#short").readOnly=true;
   $("#fb").innerHTML=`<p><b>Halimbawang sagot:</b> ${q.model}</p><p>Ikaw ang magtasa: nasaklaw ba ng sagot mo ang pangunahing ideya?</p><button class="token" data-v="1">Oo, tugma</button> <button class="token" data-v="0">Hindi pa</button>`;
   this.root.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{mark(b.dataset.v==="1");addNext("<p>Naitala ang iyong pagtatasa.</p>")});
  };
 },
 match(){
  const keys=shuffle(Object.keys(VOCAB)).slice(0,6);let done=0,wrong=new Set,sel=null,links=[];
  this.root.innerHTML=`<div class="g-head"><button class="btn ghost back">← Mga laro</button><span>I-click o hilahin ang salita patungo sa kahulugan</span><span>Puntos: <b id="pts">0</b></span></div><div class="match"><svg id="lines"></svg><div>${keys.map(k=>`<button class="token word" data-k="${k}">${VOCAB[k][0]}</button>`).join("")}</div><div>${shuffle(keys).map(k=>`<button class="token def" data-k="${k}">${VOCAB[k][1]}</button>`).join("")}</div></div><p id="fb" aria-live="polite"></p>`;
  this.root.querySelector(".back").onclick=()=>this.menu();
  const box=this.root.querySelector(".match"),svg=$("#lines");
  const pt=(el,right)=>{const a=el.getBoundingClientRect(),b=box.getBoundingClientRect();return[(right?a.right:a.left)-b.left,a.top+a.height/2-b.top]};
  const line=(a,b,cls)=>`<path class="${cls}" d="M${a} C${a[0]+40},${a[1]} ${b[0]-40},${b[1]} ${b}"/>`;
  const draw=(extra="")=>svg.innerHTML=links.map(([w,d])=>line(pt(w,1),pt(d),"ok")).join("")+extra;
  this.redraw=()=>svg.isConnected&&draw();
  const pick=w=>{box.querySelectorAll(".word").forEach(x=>x.classList.remove("sel"));sel=w;w?.classList.add("sel")};
  const attempt=(w,d)=>{
   if(!w||w.disabled||d.disabled)return;
   if(w.dataset.k===d.dataset.k){w.disabled=d.disabled=true;w.classList.add("right");d.classList.add("right");links.push([w,d]);done++;if(!wrong.has(w.dataset.k))this.score++;Sfx.good();$("#pts").textContent=this.score;$("#fb").textContent=`Tama! ${VOCAB[w.dataset.k][0]}`;pick(null);draw();
    if(done===keys.length)setTimeout(()=>svg.isConnected&&this.result(this.score,keys.length),900)}
   else{wrong.add(w.dataset.k);Sfx.bad();d.classList.add("wrong");setTimeout(()=>d.classList.remove("wrong"),500);$("#fb").textContent="Hindi tugma. Subukan muli; unang subok lang ang may puntos."}
  };
  let drag=null,moved=false;
  box.querySelectorAll(".word").forEach(w=>{
   w.onclick=()=>{if(!moved)pick(w)};
   w.onpointerdown=e=>{drag={w,x:e.clientX,y:e.clientY};moved=false;w.setPointerCapture(e.pointerId)};
   w.onpointermove=e=>{if(!drag)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8)moved=true;if(moved){const b=box.getBoundingClientRect();draw(line(pt(w,1),[e.clientX-b.left,e.clientY-b.top],"temp"))}};
   w.onpointerup=e=>{if(!drag)return;drag=null;if(moved){const d=document.elementFromPoint(e.clientX,e.clientY)?.closest(".def");draw();if(d)attempt(w,d)}};
   w.onpointercancel=()=>{drag=null;draw()};
  });
  box.querySelectorAll(".def").forEach(d=>d.onclick=()=>sel?attempt(sel,d):$("#fb").textContent="Pumili muna ng salita.");
 },
 result(s,t){
  const pc=Math.round(s/t*100),best=store.get("best")||{};best[this.id]=Math.max(pc,best[this.id]||0);store.set("best",best);Sfx.win();
  const [badge,msg,sum]=pc>=85?["Pantas ng San Diego","Napakahusay! Malalim ang pagkaunawa mo.","Halos lahat ay nasagot mo nang tama."]:pc>=60?["Masugid na Mambabasa","Magaling! Kaunting balik-basa na lang.","Nauunawaan mo ang karamihan ng nilalaman."]:["Bagong Manlalakbay","Huwag sumuko; bawat pagbasa ay may natutuklasan.","Balikan ang mga tauhan at kabanata, saka subukan muli."];
  this.root.innerHTML=`<div class="result"><div class="seal">${pc>=60?"★":"❦"}</div><h3>${badge}</h3><p class="big"><span id="count">0</span>%</p><p>Tama: <b>${s}</b> · Mali: <b>${t-s}</b> · Puntos: <b>${s}/${t}</b></p><p>${sum}</p><p><em>${msg}</em></p>${this.id==="tugma"?"<p><small>Sa matching, ang mali ay mga salitang hindi nakuha sa unang subok.</small></p>":""}<button class="btn gold" id="again">Maglaro Muli</button> <button class="btn ghost" id="menu">Ibang laro</button>${pc>=60&&!reduced?Array.from({length:24},(_,i)=>`<i class="confetti" style="left:${i*4.1}%;animation-delay:${(i%7)*.12}s"></i>`).join(""):""}</div>`;
  $("#again").onclick=()=>this.start(this.id);$("#menu").onclick=()=>this.menu();
  const t0=performance.now();const f=n=>{const u=Math.min(1,(n-t0)/900);const c=$("#count");if(c){c.textContent=Math.round(pc*u);if(u<1)requestAnimationFrame(f)}};requestAnimationFrame(f);
 }
};
addEventListener("resize",()=>Games.redraw?.());
