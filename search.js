function initSearch(){
 const box=$("#search"),q=$("#q"),out=$("#results");
 const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
 const close=()=>{out.hidden=true;box.classList.remove("open");q.value=""};
 $("#searchBtn").onclick=()=>{box.classList.toggle("open");box.classList.contains("open")?q.focus():close()};
 q.onfocus=()=>box.classList.add("open");
 q.oninput=()=>{
  const t=norm(q.value.trim());if(!t){out.hidden=true;return}
  const num=t.match(/^(?:kabanata\s*)?(\d+)$/);
  const chars=CHARACTERS.filter(c=>norm([c.name,c.tag,c.desc,c.role].join(" ")).includes(t)).sort((a,b)=>norm(b.name).includes(t)-norm(a.name).includes(t));
  const chs=num?CHAPTERS.filter(c=>c.n===+num[1]):CHAPTERS.filter(c=>norm(`kabanata ${c.n} ${c.title} ${plain(c.p.join(" "))}`).includes(t)).sort((a,b)=>norm(b.title).includes(t)-norm(a.title).includes(t));
  const words=Object.entries(VOCAB).filter(([,v])=>norm(v[0]+" "+v[1]).includes(t)).sort((a,b)=>norm(b[1][0]).includes(t)-norm(a[1][0]).includes(t));
  const grp=(h,items)=>items.length?`<h4>${h}</h4>${items.join("")}`:"";
  out.innerHTML=grp("Mga Tauhan",chars.slice(0,5).map(c=>`<a href="#tauhan-${c.id}">${c.name}<small>${c.tag}</small></a>`))
   +grp("Mga Kabanata",chs.slice(0,8).map(c=>`<a href="#basa-${c.n}">Kabanata ${c.n}<small>${c.title}</small></a>`))
   +grp("Talasalitaan",words.slice(0,6).map(([k,v])=>`<button data-w="${k}">${v[0]}<small>${v[1]}</small></button>`))
   ||'<p class="none">Walang nahanap. Subukan ang ibang salita o numero ng kabanata.</p>';
  out.hidden=false;
 };
 out.onclick=e=>{
  const w=e.target.closest("[data-w]");
  if(w){e.stopPropagation();const v=VOCAB[w.dataset.w];const used=CHAPTERS.filter(c=>c.p.join(" ").match(new RegExp(`\\[\\[(${w.dataset.w}|[^\\]~]+~${w.dataset.w})\\]\\]`)));
   out.innerHTML=`<h4>${v[0]}</h4><p class="none">${v[1]}<br><em>${v[2]}</em></p>${used.slice(0,6).map(c=>`<a href="#basa-${c.n}">Basahin sa Kabanata ${c.n}<small>${c.title}</small></a>`).join("")}`}
  else if(e.target.closest("a"))close();
 };
 q.onkeydown=e=>{if(e.key==="Escape")close();if(e.key==="Enter")out.querySelector("a,button")?.click()};
 document.addEventListener("click",e=>{if(!box.contains(e.target))close()});
}
