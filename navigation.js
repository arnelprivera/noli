function route(){
 const h=location.hash.slice(1)||"pambungad";
 const read=h.match(/^basa-(\d+)$/), who=h.match(/^tauhan-(\w+)$/);
 const view=read?"kabanata":who?"tauhan":["pambungad","tauhan","kabanata","laro"].includes(h)?h:"pambungad";
 document.querySelectorAll(".view").forEach(v=>{const on=v.id==="v-"+view;if(on&&v.hidden){v.hidden=false;v.classList.remove("enter");void v.offsetWidth;v.classList.add("enter");scrollTo(0,0)}else if(!on)v.hidden=true});
 document.querySelectorAll("#links a").forEach(a=>{const on=a.hash==="#"+view;a.classList.toggle("active",on);on?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});
 $("#links").classList.remove("open");$("#menuBtn").setAttribute("aria-expanded","false");
 if(who)selectCharacter(who[1]);
 if(read&&CHAPTERS[read[1]-1])Reader.open(+read[1]);else Reader.close();
 if(view==="laro"&&!$("#board").innerHTML)Games.menu();
 observeReveals();
}
function initNav(){
 addEventListener("hashchange",route);
 addEventListener("scroll",()=>$("#nav").classList.toggle("scrolled",scrollY>20),{passive:true});
 $("#menuBtn").onclick=()=>$("#menuBtn").setAttribute("aria-expanded",$("#links").classList.toggle("open"));
 const s=$("#soundBtn"),ui=()=>{s.textContent=Sfx.on?"🔊":"🔇";s.setAttribute("aria-pressed",Sfx.on);s.setAttribute("aria-label",Sfx.on?"Patayin ang tunog":"Buksan ang tunog")};ui();
 s.onclick=()=>{Sfx.on=!Sfx.on;store.set("sound",Sfx.on);ui();Sfx.click()};
 $("#closeReader").onclick=()=>location.hash="kabanata";
 document.addEventListener("click",e=>{if(e.target.closest(".btn,#links a,.feature"))Sfx.click()});
}
