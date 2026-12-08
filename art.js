/* Mga guhit na SVG: larawan ng tauhan at tanawin ng kabanata */
const Art = {
 portrait(o){
  const skin=o.skin||"#d9b99a", hair=o.hair||"#2b1d14", coat=o.coat||"#35251C", bg=o.bg||"#c9b48d";
  const hairs={
   short:`<path d="M62 92c-4-48 80-58 78 0-6-22-14-28-24-30-16 14-38 8-54 30z" fill="${hair}"/>`,
   long:`<path d="M56 100c-12-70 100-76 90 0 4 34 6 52 16 70-20 6-34-4-36-20V90c-18 6-38 2-52-8v70c-4 16-18 24-36 18 14-22 14-40 18-70z" fill="${hair}"/>`,
   bun:`<circle cx="100" cy="46" r="20" fill="${hair}"/><path d="M62 100c-8-66 84-66 76 0-8-30-24-34-38-34s-32 8-38 34z" fill="${hair}"/>`,
   bald:`<path d="M62 100c-4-14 0-26 6-30 0 14 0 24 2 36zM138 100c4-14 0-26-6-30 0 14 0 24-2 36z" fill="${hair}"/>`,
   messy:`<path d="M58 104l6-30-8 2 18-24-2 12 24-20-2 12 26-8-6 8 22 6-10 2 18 28-12-6 4 22c-14-50-62-48-70-4z" fill="${hair}"/>`};
  const hats={top:`<path d="M72 66V22h56v44zM54 64h92v9H54z" fill="#1c1510"/>`,
   salakot:`<path d="M40 78Q100 8 160 78Q100 62 40 78z" fill="#8a6a3c"/>`,
   veil:`<path d="M52 150C30 30 170 30 148 150L136 96c-6-48-66-48-72 0z" fill="#efe6d2" opacity=".85"/>`,
   feather:`<path d="M58 70q42-26 84 0l-6-18q-36-18-72 0zM120 46q22-40 44-22-24 2-30 30z" fill="#263D32"/>`,
   kepi:`<path d="M66 70l6-30h56l6 30zM60 70h80l-8 10H68z" fill="#263D32"/>`};
  const extra={glasses:`<g fill="none" stroke="#302B25" stroke-width="2"><circle cx="86" cy="100" r="10"/><circle cx="114" cy="100" r="10"/><path d="M96 100h8"/></g>`,
   mustache:`<path d="M84 124q16-10 32 0-16 4-32 0z" fill="${hair}"/>`,
   beard:`<path d="M72 112q4 52 28 52t28-52q-10 24-28 18-18 6-28-18z" fill="${hair}"/>`,
   collar:`<path d="M84 160l16 14 16-14 4 12-20 14-20-14z" fill="#F5EEDC"/>`,
   cross:`<path d="M97 180h6v10h8v6h-8v20h-6v-20h-8v-6h8z" fill="#B5965A"/>`,
   lace:`<path d="M62 176q38 36 76 0l8 10q-46 40-92 0z" fill="#F5EEDC"/><circle cx="100" cy="202" r="6" fill="#B5965A"/>`};
  return `<svg viewBox="0 0 200 250" role="img" aria-label="Guhit ni ${o.n||'tauhan'}"><rect width="200" height="250" fill="${bg}"/><ellipse cx="100" cy="118" rx="86" ry="108" fill="#F5EEDC" opacity=".45"/>
  <path d="M22 250c4-62 36-82 78-82s74 20 78 82z" fill="${coat}"/><path d="M86 136h28v38q-14 14-28 0z" fill="${skin}"/><ellipse cx="100" cy="104" rx="36" ry="45" fill="${skin}"/>
  <path d="M78 92q8-5 16 0M106 92q8-5 16 0M100 101l-4 18h7M89 132q11 6 22 0" stroke="#4a3122" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="86" cy="100" r="2.6"/><circle cx="114" cy="100" r="2.6"/>
  ${hairs[o.h||"short"]}${(o.x||[]).map(k=>extra[k]).join("")}${hats[o.hat]||""}</svg>`;
 },
 scene(kind){
  const I="#35251C",G="#263D32",A="#B5965A",C="#F5EEDC";
  const man=(x,y,s=1,c=I)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cy="-34" r="7"/><path d="M-10 0l3-26h14l3 26z"/></g>`;
  const S={
   salon:`<path d="M160 0v22" stroke="${I}"/><path d="M130 30q30 24 60 0" fill="none" stroke="${A}" stroke-width="4"/><circle cx="130" cy="28" r="4" fill="${A}"/><circle cx="160" cy="38" r="4" fill="${A}"/><circle cx="190" cy="28" r="4" fill="${A}"/><rect x="70" y="120" width="180" height="10" fill="${I}"/><path d="M85 130v40M235 130v40" stroke="${I}" stroke-width="6"/>${man(60,170,1.3)}${man(105,120)}${man(160,120,1,G)}${man(215,120)}${man(265,170,1.3,G)}`,
   bahay:`<path d="M60 90l100-55 100 55z" fill="${I}"/><rect x="75" y="90" width="170" height="80" fill="#70543A"/><g fill="${C}"><rect x="90" y="105" width="34" height="28"/><rect x="143" y="105" width="34" height="28"/><rect x="196" y="105" width="34" height="28"/></g>${man(160,170,.9)}`,
   asotea:`<circle cx="245" cy="42" r="20" fill="${A}"/><path d="M30 130h260M30 168h260" stroke="${I}" stroke-width="5"/><path d="M45 130v38M75 130v38M105 130v38M135 130v38M165 130v38M195 130v38M225 130v38M255 130v38" stroke="${I}" stroke-width="3"/>${man(125,150,1.5)}${man(180,150,1.4,G)}`,
   simbahan:`<path d="M90 170V80l55-36 55 36v90z" fill="#70543A"/><rect x="205" y="50" width="42" height="120" fill="${I}"/><path d="M205 50l21-30 21 30z" fill="${G}"/><path d="M145 14v30M134 24h22" stroke="${I}" stroke-width="4"/><path d="M128 170v-38q17-22 34 0v38z" fill="${I}"/><circle cx="226" cy="75" r="9" fill="${A}"/>`,
   libingan:`<circle cx="70" cy="40" r="18" fill="${C}"/><g fill="#70543A"><path d="M60 170v-40q18-24 36 0v40z"/><path d="M215 170v-52q22-28 44 0v52z"/></g><path d="M150 80v90M128 105h44" stroke="${I}" stroke-width="10"/>${man(110,170,1.1)}`,
   lawa:`<path d="M0 105l70-45 60 40 70-55 120 60z" fill="${G}" opacity=".7"/><rect y="105" width="320" height="75" fill="#6d8478"/><path d="M80 140q80 34 170 0z" fill="${I}"/>${man(130,142,.9)}${man(195,142,.9,G)}<path d="M20 165h60M110 172h90M230 162h60" stroke="${C}" stroke-width="2"/>`,
   gubat:`<g fill="${G}"><circle cx="50" cy="60" r="48"/><circle cx="270" cy="55" r="55"/><circle cx="110" cy="35" r="38"/><circle cx="215" cy="30" r="40"/></g><path d="M50 80v100M270 80v100M110 60v120M215 60v120" stroke="${I}" stroke-width="9"/>${man(150,168,1.1)}${man(180,168,1)}`,
   kubo:`<path d="M80 100l80-60 80 60z" fill="#8a6a3c"/><rect x="100" y="100" width="120" height="45" fill="#70543A"/><path d="M110 145v28M210 145v28M160 145v28" stroke="${I}" stroke-width="6"/><rect x="145" y="108" width="30" height="24" fill="${A}"/>${man(260,172,1.1)}`,
   pulong:`<rect x="105" y="105" width="110" height="14" fill="${I}"/><path d="M160 40v50" stroke="${A}" stroke-width="3"/>${man(160,105,1.2)}${[40,75,245,280].map(x=>man(x,170,1.4,x<100?G:I)).join("")}`,
   pista:`<path d="M0 30q80 40 160 0t160 0" fill="none" stroke="${I}"/>${[30,70,110,150,190,230,270].map((x,i)=>`<path d="M${x} ${i%2?42:48}l8 18 8-18z" fill="${i%2?G:A}"/>`).join("")}${[50,90,135,185,230,275].map((x,i)=>man(x,170,1+(i%3)*.15,i%2?G:I)).join("")}`,
   piitan:`<rect x="60" y="25" width="200" height="145" fill="${I}"/>${man(160,160,2,"#70543A")}<path d="M80 25v145M115 25v145M150 25v145M185 25v145M220 25v145" stroke="#8d877a" stroke-width="6"/>`,
   gabi:`<rect width="320" height="180" fill="#172A23"/><circle cx="250" cy="40" r="18" fill="${C}"/><path d="M0 150q80-40 160-10t160-8v48H0z" fill="#0d1914"/><circle cx="108" cy="128" r="14" fill="${A}" opacity=".5"/><circle cx="108" cy="128" r="5" fill="${C}"/>${man(130,162,1.1,"#000")}${man(195,155,1,"#000")}`};
  return `<svg class="scene" viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" fill="#d8c6a0"/>${S[kind]||S.bahay}<path d="M0 170h320v10H0z" fill="#70543A" opacity=".5"/><rect x="4" y="4" width="312" height="172" fill="none" stroke="${A}" stroke-width="2"/></svg>`;
 },
 icon(k){
  const A="#B5965A",C="#F5EEDC",I="#35251C";
  const S={aklat:`<path d="M30 20h66a8 8 0 018 8v90H38a8 8 0 01-8-8z" fill="${I}"/><path d="M38 108h66v10H38z" fill="${C}"/><rect x="44" y="34" width="46" height="60" fill="none" stroke="${A}" stroke-width="3"/><path d="M67 48l8 16-8 16-8-16z" fill="${A}"/>`,
   larawan:`<ellipse cx="65" cy="70" rx="44" ry="56" fill="${C}" stroke="${A}" stroke-width="8"/><circle cx="65" cy="55" r="17" fill="${I}"/><path d="M36 112q4-36 29-36t29 36q-29 22-58 0z" fill="${I}"/>`,
   bukas:`<path d="M8 36q30-14 57 4 27-18 57-4v74q-30-12-57 6-27-18-57-6z" fill="${C}" stroke="${I}" stroke-width="4"/><path d="M65 40v76M20 55q18-5 33 4M20 70q18-5 33 4M20 85q18-5 33 4M77 59q15-9 33-4M77 74q15-9 33-4" stroke="${A}" stroke-width="3" fill="none"/>`,
   tabla:`<g transform="rotate(-8 65 70)"><rect x="17" y="22" width="96" height="96" fill="${C}" stroke="${I}" stroke-width="6"/>${[0,1,2,3].flatMap(r=>[0,1,2,3].map(c=>(r+c)%2?`<rect x="${25+c*20}" y="${30+r*20}" width="20" height="20" fill="${I}"/>`:"")).join("")}<circle cx="55" cy="60" r="9" fill="${A}"/><circle cx="95" cy="100" r="9" fill="${A}"/></g>`};
  return `<svg viewBox="0 0 130 140" aria-hidden="true">${S[k]}</svg>`;
 }
};
