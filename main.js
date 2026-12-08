let current="ibarra";
function selectCharacter(id){
 const c=CHARACTERS.find(x=>x.id===id);if(!c)return;current=id;
 const g=$("#gallery");g.style.setProperty("--mood",c.art.bg||"#c9b48d");
 const p=$("#portrait"),info=$("#info");
 p.innerHTML=Art.portrait(c.art);$("#plate").textContent=c.name;
 info.innerHTML=`<h3>${c.name}</h3><p class="tag">${c.tag}</p><p>${c.desc}</p><dl><dt>Personalidad at katangian</dt><dd>${c.traits}</dd><dt>Papel sa kuwento</dt><dd>${c.role}</dd><dt>Kahalagahan sa nobela</dt><dd>${c.why}</dd></dl>`;
 [p,info].forEach(el=>{el.classList.remove("swap");void el.offsetWidth;el.classList.add("swap")});
 document.querySelectorAll("#strip button").forEach(b=>{const on=b.dataset.id===id;b.setAttribute("aria-selected",on);if(on){const s=b.parentNode;s.scrollTo({left:b.offsetLeft-s.clientWidth/2+b.offsetWidth/2,behavior:"smooth"})}});
}
(function(){
 $("#heroArt").innerHTML=`<div class="hbook" aria-hidden="true"><div class="hb-pages"></div><div class="hb-cover"><span>NOLI<br>ME<br>TANGERE</span>${Art.icon("aklat")}<small>José Rizal · 1887</small></div></div>`;
 const cards=[["kasaysayan","Tuklasin ang Noli Me Tangere!","Kilalanin ang pinagmulan at halaga ng akda.","Mula Madrid hanggang Berlin: alamin kung bakit ito isinulat.","aklat"],
  ["#tauhan","Kilalanin ang mga Tauhan","Mga mukha at kuwento ng San Diego.","Labimpitong larawan sa isang lumang galeriya.","larawan"],
  ["#kabanata","Balikan ang mga Kabanata!","Buksan ang aklat at magbasa.","63 kabanata at wakas, may pagsasalaysay at talasalitaan.","bukas"],
  ["#laro","Subukin ang Talino sa Laro!","Tatlong hamon sa lumang tabla.","Hulaan, itugma, at unawain nang malalim.","tabla"]];
 $("#cards").innerHTML=cards.map((c,i)=>`<a class="feature f${i} reveal" href="${c[0][0]==="#"?c[0]:"#pambungad"}" data-to="${c[0]}"><span class="ic">${Art.icon(c[4])}</span><h3>${c[1]}</h3><p>${c[2]}</p><p class="more">${c[3]}</p></a>`).join("");
 const toHistory=e=>{e.preventDefault();$("#kasaysayan").scrollIntoView({behavior:reduced?"auto":"smooth"})};
 $("#start").onclick=toHistory;$('[data-to="kasaysayan"]').onclick=toHistory;
 document.querySelectorAll(".feature").forEach(a=>{
  a.onpointermove=e=>{if(reduced||e.pointerType!=="mouse")return;const r=a.getBoundingClientRect();a.style.setProperty("--rx",((e.clientY-r.top)/r.height-.5)*-6+"deg");a.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*6+"deg")};
  a.onpointerleave=()=>{a.style.removeProperty("--rx");a.style.removeProperty("--ry")}});
 $("#strip").innerHTML=CHARACTERS.map(c=>`<button role="tab" data-id="${c.id}" aria-label="${c.name}" title="${c.name}">${Art.portrait(c.art)}</button>`).join("");
 $("#strip").onclick=e=>{const b=e.target.closest("button");if(b){Sfx.click();selectCharacter(b.dataset.id)}};
 selectCharacter(current);buildShelf();showResume();
 Reader.bind();Audio_.bind();initSearch();initNav();runIntro();startDust();route();
 if(!reduced)addEventListener("scroll",()=>$("#heroArt").style.transform=`translateY(${Math.min(scrollY*.12,60)}px)`,{passive:true});
})();
