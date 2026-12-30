/* NetKit SIO : code commun à toutes les pages. */
(function(){
  /* En anglais, la traduction (assets/en.js) doit être là avant que les outils se construisent : on la charge, puis ce fichier à nouveau. */
  {
    let l = new URLSearchParams(location.search).get("lang");
    try{ l = l || localStorage.getItem("netkit-lang"); }catch(e){}
    if(l === "en" && !window.NETKIT_EN){
      const charger = src => new Promise(ok=>{ const s = document.createElement("script"); s.src = src; s.onload = s.onerror = ok; document.body.appendChild(s); });
      const racine = (document.body.dataset.root || "") + "assets/";
      window.NETKIT_EN = {};
      charger(racine + "en.js").then(()=>charger(racine + "netkit.js"));
      return;
    }
  }
  /* Sur une page, les éléments des autres outils n'existent pas : $ renvoie alors un champ vide détaché,
     ce qui laisse le code commun s'exécuter sans erreur. */
  const $ = s => document.querySelector(s) || document.createElement("input");
  const ROOT = document.body.dataset.root || "";
  const PAGE = document.body.dataset.page || "";
  /* Langue : français par défaut, anglais au choix (bouton EN / FR, ou ?lang=en), gardée dans le navigateur. */
  const LANG = (()=>{ const q = new URLSearchParams(location.search).get("lang");
    try{ if(q==="en"||q==="fr") localStorage.setItem("netkit-lang", q); return q || localStorage.getItem("netkit-lang") || "fr"; }catch(e){ return q || "fr"; } })();
  const EN = LANG === "en", L = (fr, en) => EN ? en : fr;
  /* Version anglaise d'une rubrique ou d'une page : champ "en" de _rubrique.json ou de netkit-meta. */
  const traduire = o => EN && o.en ? Object.assign(o, o.en) : o;
  (function langue(){
    document.documentElement.lang = LANG;
    const barre = document.querySelector(".appbar-in"); if(!barre) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "back lang";
    b.textContent = L("EN","FR"); b.title = L("English version","Version française");
    b.addEventListener("click", e=>{ e.stopPropagation(); try{ localStorage.setItem("netkit-lang", L("en","fr")); }catch(x){}
      const u = new URL(location.href); u.searchParams.set("lang", L("en","fr")); location.href = u; });
    const fin = document.createElement("span"); fin.className = "appbar-end";
    /* Thème clair ou sombre : celui du système tant qu'on n'a rien choisi. */
    const t = document.createElement("button"); t.type = "button"; t.className = "back theme";
    let choix = null; try{ choix = localStorage.getItem("netkit-theme"); }catch(x){}
    if(choix) document.documentElement.dataset.theme = choix;
    const estSombre = () => (document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
    const libelle = () => { const s = estSombre(), texte = s ? L("Thème clair","Light theme") : L("Thème sombre","Dark theme");
      t.innerHTML = `<span class="long">${texte}</span><span class="court" aria-hidden="true">${s?"☀":"☾"}</span>`; t.setAttribute("aria-label", texte); };
    t.addEventListener("click", ()=>{ const v = estSombre() ? "light" : "dark";
      const changer = () => { document.documentElement.dataset.theme = v; try{ localStorage.setItem("netkit-theme", v); }catch(x){} libelle(); };
      if(document.startViewTransition) document.startViewTransition(changer); else changer(); });
    libelle();
    fin.append(t, b); barre.appendChild(fin);
    if(!EN) return;
    const txt = (s, v) => { const e = document.querySelector(s); if(e) e.innerHTML = v; };
    txt("#backBtn", "← Back");
    txt("#heroTitre", "The whole network lab,<br>in one place.");
    ["Subnet calculator","Linux commands","Build a firewall","Add a PBS"].forEach((v,i)=>txt(`#quick a:nth-child(${i+1})`, v));
    txt("body > footer", "NetKit SIO · the lab's network and system toolkit · vibe coded with Claude Code · MIT licence. Calculations run in your browser: no data is sent.");
    const s = document.querySelector("#gsearch"); if(s) s.placeholder = "Search…  ( / )";
  })();
  /* ---------- Traduction anglaise : blocs des pages, attributs, puis textes écrits par les outils ---------- */
  const TR = (EN && window.NETKIT_EN) || {};
  const net = t => t.replace(/\s+/g," ").trim();
  function traduireTexte(noeud){
    const brut = noeud.nodeValue, t = net(brut); if(!t) return;
    let v = (TR.e && TR.e[t]) || (TR.g && TR.g[t]);
    if(v === undefined){ v = brut; for(const [fr, en] of TR.f || []) if(v.includes(fr)) v = v.split(fr).join(en); }
    else v = brut.replace(brut.trim(), () => v);
    v = v.replace(/(\d) To(?![\p{L}])/gu, "$1 TB");
    if(v !== brut) noeud.nodeValue = v;
  }
  function traduireDans(el){
    if(el.nodeType === 3){ traduireTexte(el); return; }
    if(el.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(el.tagName) || el.closest(".md")) return;
    ["placeholder","aria-label","title"].forEach(a=>{ const v = el.getAttribute(a), n = v && ((TR.a && TR.a[v]) || (TR.e && TR.e[v])); if(n) el.setAttribute(a, n); });
    [...el.childNodes].forEach(traduireDans);
  }
  /* Blocs entiers d'abord (le texte avec son gras, ses liens), texte par texte ensuite. */
  function traduirePage(racine){
    if(!TR.t || !racine) return;
    racine.querySelectorAll("*").forEach(el=>{ if(!racine.contains(el) || el.closest("script,style")) return;
      const k = net(el.textContent), v = k && Object.prototype.hasOwnProperty.call(TR.t, k) ? TR.t[k] : null;
      /* jamais sur un bloc qui contient un champ, un bouton ou une zone de résultat : les outils les tiennent par référence */
      if(v !== null && !el.querySelector("input,select,textarea,button,pre,[id]")) el.innerHTML = v; });
    traduireDans(racine);
  }
  if(EN){
    traduirePage(document.querySelector("main"));
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if(n.parentElement && n.parentElement.closest("main, .gsearch")) traduireDans(n); })))
      .observe(document.body, {childList:true, subtree:true});
    if(TR.a) document.querySelectorAll("main [aria-label], main [placeholder], main [title]").forEach(el=>traduireDans(el));
  }

  /* Sur petit écran, le champ de recherche est court : sans le raccourci clavier. */
  if(matchMedia("(max-width:560px)").matches){ const s = document.querySelector("#gsearch"); if(s) s.placeholder = L("Rechercher…","Search…"); }

  /* Ancres des titres : mêmes numéros que ceux calculés par la recherche (chargerCatalogue). */
  (function anchorHeadings(){ let k = 0;
    document.querySelectorAll("main h2, main h3, main .code-label").forEach(el=>{ k++; if(!el.id) el.id = "h-"+k; }); })();
  const hx = n => n.toString(16).padStart(2,'0');
  const h4 = n => n.toString(16).padStart(4,'0');
  const OUI = {"bc2411":"Proxmox Server Solutions","525400":"QEMU/KVM (convention, préfixe administré localement)","080027":"VirtualBox","000c29":"VMware","005056":"VMware","00155d":"Microsoft Hyper-V"};

  /* ---------- Rubriques et outils : découverts au chargement (voir chargerCatalogue plus bas) ---------- */
  let MENU = [];
  const plural = n => n+L(" outil"," tool")+(n>1?"s":"");
  const findTool = p => { for(const c of MENU){ const i = c.items.find(x=>x.page===p); if(i) return {c, i}; } return null; };
  /* Une page est soit rubriques/x/y.html, soit une fiche Markdown rubriques/x/y.md affichée par fiche.html. */
  const FICHES = new Set();
  const chemin = p => FICHES.has(p) ? "fiche.html?p=" + p.split("/").map(encodeURIComponent).join("/") : "rubriques/" + p + ".html";
  const toolHref = p => ROOT + chemin(p);
  function renderHome(){
    const carte = (c, rang) => { const reste = c.items.length - 3;
      return `
      <a class="hcard" href="#${c.id}" data-color="${esc(c.color||"bleu")}" style="--cc:var(--c-${c.color||'bleu'});--i:${rang}">
        <span class="hcard-top"><span class="badge-r" aria-hidden="true">${esc(c.mark)}</span>
          <span class="nb">${c.review?`<span class="avoir">${esc(c.review)}</span><br>`:""}${plural(c.items.length)}</span></span>
        <h2>${esc(c.label)}</h2>
        <ul>${c.items.slice(0,3).map(i=>`<li>${esc((i.sub && c.items.filter(x=>x.label===i.label).length>1 ? i.sub+L(" : ",": ") : "") + i.label)}</li>`).join("")}${reste>0?`<li class="plus">+ ${reste} ${L(reste>1?"autres":"autre","more")}</li>`:""}</ul>
      </a>`; };
    const familles = [["reseau",L("Réseau","Network")],["securite",L("Sécurité","Security")],["serveurs",L("Serveurs et services","Servers and services")],
      ["memo",L("Commandes et fiches","Commands and notes")],["",L("Autres","Other")]];
    const connue = c => familles.some(f=>f[0] && f[0]===c.famille);
    let n = 0;
    $("#homeTiles").innerHTML = familles.map(([id,nom])=>{
      const liste = MENU.filter(c=>!c.bottom && (id ? c.famille===id : !connue(c)));
      return liste.length ? `<section class="famille"><h2>${nom}</h2><div class="homegrid">${liste.map(c=>carte(c, n++)).join("")}</div></section>` : "";
    }).join("");
    /* La rubrique des prompts n'a pas de carte : un lien en haut de l'accueil. */
    const bas = MENU.find(c=>c.bottom), fin = document.querySelector(".appbar-end");
    if(bas && fin && !fin.querySelector(".navlink")){ const a = document.createElement("a"); a.className = "navlink"; a.href = "#"+bas.id;
      a.textContent = L("Prompts pour ajouter un outil","Prompts to add a tool"); fin.prepend(a); }
  }
  /* Sur l'accueil, la recherche est au centre de la page ; ailleurs, dans la barre du haut. */
  function placerRecherche(accueil){
    const s = document.querySelector(".gsearch"), hero = document.querySelector("#heroRecherche"), fin = document.querySelector(".appbar-end");
    document.body.classList.toggle("accueil", accueil);
    if(!s || !hero || !fin) return;
    if(accueil) hero.appendChild(s); else fin.before(s);
    const champ = s.querySelector("input");
    champ.placeholder = matchMedia("(max-width:560px)").matches ? L("Rechercher…","Search…")
      : accueil ? L("Rechercher un outil, une commande ou une erreur…","Search a tool, a command or an error…") : L("Rechercher…  ( / )","Search…  ( / )");
  }
  function renderCat(c){
    $("#catEyebrow").textContent = L("Rubrique","Section")+" · "+plural(c.items.length);
    $("#catTitle").textContent = c.label;
    $("#catDesc").textContent = c.desc;
    const rv = $("#catReview");
    rv.hidden = !c.review;
    if(c.review) rv.textContent = c.review + L(" : le contenu de cette rubrique doit encore être vérifié avant de s'y fier.", ": check this section's content before relying on it.");
    const genre = {outil:L("Outil","Tool"), cours:L("Cours","Lesson"), commandes:L("Commandes","Commands"), fiche:L("Fiche","Note")};
    const card = i=>`
      <a class="tile tool" href="${toolHref(i.page)}" style="--cc:var(--c-${c.color||'bleu'})">
        <span class="genre">${genre[i.type]||""}</span>
        <h2>${esc(i.label)}</h2>
        <p>${esc(i.desc)}</p>
        ${etiquettes(i.tags)}
        ${i.sample?`<span class="sample">${esc(i.sample)}</span>`:""}
      </a>`;
    const groups = [];
    c.items.forEach(i=>{ const k = i.sub||""; let g = groups.find(x=>x.k===k); if(!g){ g={k, items:[]}; groups.push(g); } g.items.push(i); });
    $("#catTiles").innerHTML = groups.map(g=>`
      <div class="subgroup">
        ${g.k ? `<div class="subhead"><h2>${esc(g.k)}</h2><span>${L("Sous-catégorie","Subcategory")} · ${plural(g.items.length)}</span></div>` : ""}
        <div class="tiles">${g.items.map(card).join("")}</div>
      </div>`).join("");
  }
  /* ---------- Habillage commun : pastille de la rubrique, autres rubriques, sommaire des cours ---------- */
  const pastille = (c, cl) => `<span class="pastille ${cl||""}" data-color="${esc(c.color||"bleu")}" aria-hidden="true">${esc(c.mark)}</span>`;
  const etiquettes = (tags, bouton) => tags && tags.length ? `<span class="tags">${tags.map(t=>
    bouton ? `<button type="button" class="tag" data-tag="${esc(t)}">#${esc(t)}</button>` : `<span class="tag" data-tag="${esc(t)}">#${esc(t)}</span>`).join("")}</span>` : "";
  /* Cliquer un tag, où qu'il soit, ouvre la recherche sur ce tag. */
  document.addEventListener("click", e=>{ const t = e.target.closest("[data-tag]"); if(!t || t.closest(".gres")) return;
    e.preventDefault(); e.stopPropagation(); gs.value = "#"+t.dataset.tag; window.scrollTo({top:0, behavior:"smooth"}); gs.focus({preventScroll:true}); search(); }, true);
  function habiller(entete, c){
    if(!entete) return;
    entete.querySelectorAll(":scope > .pastille").forEach(x=>x.remove());
    entete.classList.add("avec-pastille"); entete.insertAdjacentHTML("afterbegin", pastille(c,"grande"));
  }
  function autresRubriques(c){
    let n = document.querySelector("#autres");
    if(!n){ n = document.createElement("nav"); n.id = "autres"; n.className = "autres"; $("#catTiles").after(n); }
    n.innerHTML = `<h2>${L("Autres rubriques","Other sections")}</h2><div>` + MENU.filter(x=>x!==c && !x.bottom)
      .map(x=>`<a href="#${x.id}">${pastille(x,"petite")}${esc(x.label)}</a>`).join("") + `</div>`;
  }
  function mettreEnPage(){
    if(!PAGE) return;
    const r = findTool(PAGE); if(!r) return;
    const vue = document.querySelector("main .view"); if(!vue) return;
    habiller(vue.querySelector(":scope > header"), r.c);
    const tete = vue.querySelector(":scope > header");
    if(tete && r.i.tags && r.i.tags.length && !tete.querySelector(".tags")) tete.insertAdjacentHTML("beforeend", etiquettes(r.i.tags, true));
    /* Calculateur : la saisie, puis les résultats, puis le binaire. */
    const bin = document.querySelector("#v4Bin");
    if(bin){ const p = document.createElement("div"); p.className = "panel binaire"; p.innerHTML = `<h2>${L("En binaire","In binary")}</h2>`; p.appendChild(bin); vue.querySelector(".tools").after(p); }
    /* Fiche à cartes : un champ pour filtrer. */
    const cartes = [...vue.querySelectorAll(".md-carte")];
    if(cartes.length){
      const f = document.createElement("input"); f.type = "search"; f.className = "filtre-cartes";
      f.placeholder = L("port, disque, dns, sauvegarder…","port, disk, dns, backup…"); f.setAttribute("aria-label", L("Chercher une astuce","Search a tip"));
      const rien = document.createElement("p"); rien.className = "note"; rien.hidden = true; rien.textContent = L("Rien trouvé. Essaie un autre mot.","Nothing found. Try another word.");
      vue.querySelector(".md").prepend(f, rien);
      f.addEventListener("input", ()=>{ const q = norm(f.value).trim(); let k = 0;
        cartes.forEach(x=>{ x.hidden = !!q && !norm(x.textContent).includes(q); if(!x.hidden) k++; }); rien.hidden = !!k;
        /* un titre dont toutes les cartes sont cachées disparaît avec elles */
        vue.querySelectorAll(".md-cartes").forEach(g=>{ const vide = !g.querySelector(".md-carte:not([hidden])"), h = g.previousElementSibling; g.hidden = vide; if(h && /^H[23]$/.test(h.tagName)) h.hidden = vide; }); });
      return;
    }
    /* Cours et fiches : sommaire à gauche, « Voir aussi » à droite. */
    if(r.i.type !== "cours" && r.i.type !== "fiche") return;
    const titres = [...vue.querySelectorAll("h2")].filter(h=>!h.closest(".seealso, .tools, .md-encadre, figure"));
    if(titres.length < 2) return;
    const grille = document.createElement("div"); grille.className = "lecture " + r.i.type;
    const corps = document.createElement("div"); corps.className = "corps";
    [...vue.children].filter(e=>e.tagName!=="HEADER" && !e.classList.contains("seealso")).forEach(e=>corps.appendChild(e));
    const som = document.createElement("nav"); som.className = "sommaire"; som.setAttribute("aria-label", L("Sommaire","Contents"));
    som.innerHTML = `<strong>${L("Sur cette page","On this page")}</strong>`;
    titres.forEach((h,n)=>{ if(!h.id) h.id = "s-"+n; const a = document.createElement("a"); a.href = "#"+h.id; a.textContent = h.textContent; som.appendChild(a); });
    grille.append(som, corps);
    const aussi = vue.querySelector(":scope > .seealso"); if(aussi) grille.appendChild(aussi);
    vue.appendChild(grille);
    const liens = [...som.querySelectorAll("a")];
    const suivre = () => { let n = 0; titres.forEach((h,i)=>{ if(h.getBoundingClientRect().top < 160) n = i; });
      liens.forEach((a,i)=>a.classList.toggle("ici", i===n)); };
    addEventListener("scroll", suivre, {passive:true}); suivre();
  }
  function flashEl(el){
    const tp = el.closest(".tabpanel[hidden]");
    if(tp){ const b = document.querySelector(`.tab[aria-controls="${tp.id}"]`); if(b) b.click(); }
    setTimeout(()=>{ el.scrollIntoView({block:"center", behavior:"smooth"}); el.classList.add("flash"); setTimeout(()=>el.classList.remove("flash"), 1800); }, 60);
  }
  function route(){
    const back = $("#backBtn"); let cr = "";
    const debut = `<a href="${ROOT}index.html#">${L("Accueil","Home")}</a>`;
    if(PAGE){
      const r = findTool(PAGE);
      if(r){
        document.documentElement.style.setProperty("--cc", `var(--c-${r.c.color||"bleu"})`);
        back.hidden = false; back.setAttribute("href", ROOT+"index.html#"+r.c.id);
        cr = debut + `<span class="sl">/</span><a href="${ROOT}index.html#${r.c.id}">${esc(r.c.label)}</a>`
           + (r.i.sub ? `<span class="sl">/</span><span>${esc(r.i.sub)}</span>` : "")
           + `<span class="sl">/</span><span class="cur">${esc(r.i.label)}</span>`;
      }
      $("#crumbs").innerHTML = cr;
      const h = decodeURIComponent((location.hash||"").slice(1));
      if(h.startsWith("cmd=")){
        setTimeout(()=>{ const q = document.querySelector(".gl input"); if(q){ q.value = h.slice(4); q.dispatchEvent(new Event("input")); flashEl(q); } }, 50);
      } else if(h){ const el = document.getElementById(h); if(el) flashEl(el); }
      return;
    }
    const h = (location.hash||"").replace(/^#/,"");
    const cat = MENU.find(c=>c.id===h) || null;
    const view = cat ? "__cat" : "accueil";
    if(cat){ renderCat(cat); habiller(document.querySelector("#catTitle").closest("header"), cat); autresRubriques(cat); }
    document.querySelectorAll(".view").forEach(v=>v.hidden = v.dataset.view!==view);
    placerRecherche(view === "accueil");
    document.documentElement.style.setProperty("--cc", cat ? `var(--c-${cat.color||"bleu"})` : "var(--accent)");
    back.hidden = !cat; back.setAttribute("href", "#accueil");
    if(cat) cr = debut.replace(ROOT+"index.html#","#") + `<span class="sl">/</span><span class="cur">${esc(cat.label)}</span>`;
    $("#crumbs").innerHTML = cr;
    window.scrollTo(0,0);
  }
  function renderSee(){
    if(!PAGE) return;
    const r = findTool(PAGE); if(!r || !r.i.see || !r.i.see.length) return;
    const items = r.i.see.map(([p, why])=>{ const x = findTool(p); if(!x) return "";
      return `<li><a href="${toolHref(p)}" style="--sc:var(--c-${x.c.color||"bleu"})"><b><i></i>${esc(x.c.label)} › ${esc(x.i.label)}</b><span>${esc(why || x.i.desc)}</span></a></li>`; }).join("");
    if(!items) return;
    const nav = document.createElement("nav"); nav.className = "seealso"; nav.setAttribute("aria-label", L("Voir aussi","See also"));
    nav.innerHTML = `<h2>${L("Voir aussi","See also")}</h2><ul>${items}</ul>`;
    const v = document.querySelector("main .view"); if(v) v.appendChild(nav);
  }
  window.addEventListener("hashchange", route);
  document.addEventListener("keydown", e=>{
    if(e.key==="Escape" && !$("#backBtn").hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName))
      location.href = $("#backBtn").getAttribute("href");
  });

  /* ---------- Outils communs ---------- */
  function parseMac(s){
    s = s.trim();
    if(!/^[0-9a-fA-F:\-.\s]+$/.test(s)) return null;
    const h = s.replace(/[^0-9a-fA-F]/g,'');
    if(h.length!==12) return null;
    return h.match(/../g).map(x=>parseInt(x,16));
  }
  function expand(s){
    s = s.trim().replace(/%.*$/,'').replace(/\/\d+$/,'').toLowerCase();
    const m4 = s.match(/(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if(m4){
      const o = m4.slice(1).map(Number);
      if(o.some(x=>x>255)) return null;
      s = s.slice(0,m4.index) + h4(o[0]<<8|o[1]) + ':' + h4(o[2]<<8|o[3]);
    }
    if(!s || /[^0-9a-f:]/.test(s)) return null;
    const dbl = s.split('::');
    if(dbl.length>2) return null;
    const head = dbl[0] ? dbl[0].split(':') : [];
    const tail = dbl.length===2 && dbl[1] ? dbl[1].split(':') : [];
    let groups;
    if(dbl.length===2){
      const miss = 8-head.length-tail.length;
      if(miss<1) return null;
      groups = head.concat(Array(miss).fill('0'), tail);
    } else groups = head;
    if(groups.length!==8 || groups.some(g=>!/^[0-9a-f]{1,4}$/.test(g))) return null;
    return groups.map(g=>parseInt(g,16));
  }
  function compress(g){
    let bs=-1,bl=0;
    for(let i=0;i<8;){ if(g[i]===0){let j=i;while(j<8&&g[j]===0)j++; if(j-i>bl){bs=i;bl=j-i;} i=j;} else i++; }
    const t = g.map(x=>x.toString(16));
    if(bl<2) return t.join(':');
    return t.slice(0,bs).join(':')+'::'+t.slice(bs+bl).join(':');
  }
  const bytesHtml = (arr, cls={}) => arr.map((b,i)=>`<span class="b ${cls[i]||''}">${hx(b)}</span>`).join('');
  const bitsHtml = b => b.toString(2).padStart(8,'0').split('').map((x,i)=>`<span class="bit ${i===6?'hl':''}">${x}</span>`).join('');
  const groupsOf = bytes => { const g=[]; for(let i=0;i<bytes.length;i+=2) g.push(hx(bytes[i])+hx(bytes[i+1])); return g; };
  const copyBtn = v => `<button class="copy" data-copy="${v}">Copier</button>`;
  const kvRow = (k,v,sub) => `<div><dt>${k}</dt><dd>${v}${sub?`<span class="sub">${sub}</span>`:''}</dd></div>`;

  /* ---------- EUI-64 : construire ---------- */
  function build(){
    const out = $('#buildOut');
    const m = parseMac($('#mac').value);
    if(!m){ out.innerHTML = `<p class="err">Adresse MAC invalide : il faut 12 chiffres hexadécimaux, par exemple <code>bc:24:11:12:34:56</code>.</p>`; return; }
    const pg = expand($('#pfx').value);
    const f = m[0]^0x02;
    const eui = [f,m[1],m[2],0xff,0xfe,m[3],m[4],m[5]];
    const iid = groupsOf(eui);
    const iidStr = iid.map(g=>g.replace(/^0+(?=.)/,'')).join(':');
    let full = null;
    if(pg){ full = compress(pg.slice(0,4).concat(iid.map(g=>parseInt(g,16)))); }
    const vendor = OUI[m.slice(0,3).map(hx).join('')];
    const ul = (m[0]&2) ? "Cette MAC est administrée localement (bit U/L à 1). Une fois inversé, il passe à 0." : "Cette MAC est universelle, attribuée par un constructeur (bit U/L à 0). Une fois inversé, il passe à 1.";
    out.innerHTML = `
    <div class="steps">
      <div class="step"><span class="n">01</span><div class="body"><span class="t">Couper la MAC (48 bits) en deux moitiés de 3 octets</span>
        <div class="bytes">${bytesHtml(m.slice(0,3))}<span class="sep"></span>${bytesHtml(m.slice(3))}</div>
        ${vendor?`<span class="note">${(m[0]&2)?'Préfixe':'OUI (identifiant du constructeur)'} <code>${m.slice(0,3).map(hx).join(':')}</code> : ${vendor}</span>`:''}</div></div>
      <div class="step"><span class="n">02</span><div class="body"><span class="t">Insérer <code>ff:fe</code> au milieu pour arriver à 64 bits</span>
        <div class="bytes">${bytesHtml(m.slice(0,3))}${bytesHtml([0xff,0xfe],{0:'ins',1:'ins'})}${bytesHtml(m.slice(3))}</div></div></div>
      <div class="step"><span class="n">03</span><div class="body"><span class="t">Inverser le bit U/L : 7<sup>e</sup> bit du premier octet en partant de la gauche (valeur 0x02)</span>
        <div class="bits"><code>${hx(m[0])}</code><span class="arrow">=</span>${bitsHtml(m[0])}<span class="arrow">→</span>${bitsHtml(f)}<span class="arrow">=</span><code>${hx(f)}</code></div>
        <div class="bytes">${bytesHtml(eui,{0:'flip',3:'ins',4:'ins'})}</div>
        <span class="note">${ul}</span></div></div>
      <div class="step"><span class="n">04</span><div class="body"><span class="t">Regrouper par 16 bits et coller derrière le préfixe</span>
        <div class="bytes mono">${iid.join(':')}</div></div></div>
    </div>
    <div class="result">
      <div class="rrow"><span class="k">Identifiant d'interface</span>${copyBtn(iidStr)}</div>
      <span class="v">${iidStr}</span>
      ${full?`<div class="rrow"><span class="k">Adresse complète</span>${copyBtn(full+'/64')}</div><span class="v">${full}/64</span>`
            :`<p class="err">Préfixe invalide. Écris-le comme <code>fe80::</code> ou <code>fd12:3456:789a:aa::</code>.</p>`}
    </div>`;
  }

  /* ---------- EUI-64 : déconstruire ---------- */
  function reverse(){
    const out = $('#revOut');
    const g = expand($('#v6').value);
    if(!g){ out.innerHTML = `<p class="err">Adresse IPv6 invalide. Exemple : <code>fe80::be24:11ff:fe12:3456</code>.</p>`; return; }
    const b = []; g.slice(4).forEach(x=>{b.push(x>>8,x&255)});
    const pfx = compress(g.slice(0,4).concat([0,0,0,0]));
    const isEui = b[3]===0xff && b[4]===0xfe;
    const head = `<div class="step"><span class="n">01</span><div class="body"><span class="t">Garder les 64 derniers bits (identifiant d'interface). Préfixe : <code>${pfx}/64</code></span>
        <div class="bytes">${bytesHtml(b, isEui?{3:'ins',4:'ins'}:{})}</div></div></div>`;
    if(!isEui){
      out.innerHTML = `<div class="steps">${head}</div>
      <div class="verdict no"><span class="pill">PAS EUI-64</span><span>Les octets 4 et 5 valent <code>${hx(b[3])}:${hx(b[4])}</code> au lieu de <code>ff:fe</code>. L'identifiant n'est pas tiré de la MAC : il a été généré en mode stable-privacy (RFC 7217), aléatoire ou temporaire (RFC 8981). On ne peut pas retrouver la MAC à partir de cette adresse.</span></div>`;
      return;
    }
    const f = b[0]^0x02;
    const mac = [f,b[1],b[2],b[5],b[6],b[7]];
    const macStr = mac.map(hx).join(':');
    const vendor = OUI[mac.slice(0,3).map(hx).join('')];
    out.innerHTML = `
    <div class="steps">${head}
      <div class="step"><span class="n">02</span><div class="body"><span class="t">Retirer le <code>ff:fe</code> du milieu</span>
        <div class="bytes">${bytesHtml(b.slice(0,3))}${bytesHtml([0xff,0xfe],{0:'ins cut',1:'ins cut'})}${bytesHtml(b.slice(5))}</div></div></div>
      <div class="step"><span class="n">03</span><div class="body"><span class="t">Ré-inverser le bit U/L (7<sup>e</sup> bit du premier octet, valeur 0x02)</span>
        <div class="bits"><code>${hx(b[0])}</code><span class="arrow">=</span>${bitsHtml(b[0])}<span class="arrow">→</span>${bitsHtml(f)}<span class="arrow">=</span><code>${hx(f)}</code></div></div></div>
    </div>
    <div class="verdict yes"><span class="pill">EUI-64</span><span><code>ff:fe</code> est présent au milieu : l'identifiant est très probablement tiré d'une adresse MAC (un identifiant choisi à la main pourrait, en théorie, contenir ff:fe par hasard).${vendor?` Constructeur : ${vendor}.`:''}</span></div>
    <div class="result"><div class="rrow"><span class="k">Adresse MAC retrouvée</span>${copyBtn(macStr)}</div><span class="v">${macStr}</span></div>`;
  }

  /* ---------- IPv4 ---------- */
  const ip2s = n => [n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join('.');
  function parse4(s){
    const m = s.trim().match(/^(\d{1,3}(?:\.\d{1,3}){3})(?:\s*\/\s*(\d{1,2})|\s+(\d{1,3}(?:\.\d{1,3}){3}))?$/);
    if(!m) return {err:"Format attendu : <code>192.168.50.104/24</code> ou <code>192.168.50.104 255.255.255.0</code>."};
    const toInt = q => { const o=q.split('.').map(Number); if(o.some(x=>x>255)) return null; return ((o[0]<<24)|(o[1]<<16)|(o[2]<<8)|o[3])>>>0; };
    const ip = toInt(m[1]); if(ip===null) return {err:"Chaque octet doit être compris entre 0 et 255."};
    let len, guessed=false;
    if(m[2]!==undefined){ len=+m[2]; if(len>32) return {err:"Le préfixe CIDR va de /0 à /32."}; }
    else if(m[3]){
      const mk = toInt(m[3]); if(mk===null) return {err:"Masque invalide."};
      const inv = (~mk)>>>0;
      if((inv & (inv+1))!==0) return {err:"Masque invalide : ses bits à 1 doivent être contigus (ex. 255.255.240.0)."};
      len = 32 - Math.log2(inv+1);
    } else { len=24; guessed=true; }
    return {ip,len,guessed};
  }
  function type4(ip){
    const a=ip>>>24, b=(ip>>>16)&255;
    if(ip===0xffffffff) return ["Broadcast limité","warn","255.255.255.255 : diffusion sur le lien local."];
    if(a===0) return ["« Ce réseau »","warn","0.0.0.0/8 : adresse non spécifiée, comme :: en IPv6."];
    if(a===127) return ["Boucle locale","","127.0.0.0/8 : équivalent IPv6 ::1."];
    if(a===169 && b===254) return ["APIPA (lien local)","warn","169.254.0.0/16 : attribuée seule quand le DHCP ne répond pas. Équivalent IPv6 : fe80::/10, mais lui est toujours présent."];
    if(a===10 || (a===172 && b>=16 && b<=31) || (a===192 && b===168)) return ["Privée (RFC 1918)","","Non routée sur Internet. Équivalent IPv6 : ULA fc00::/7."];
    if(a===100 && b>=64 && b<=127) return ["CGNAT (RFC 6598)","warn","100.64.0.0/10 : partagée par les opérateurs."];
    if(a>=224 && a<=239) return ["Multicast","flip","224.0.0.0/4 : équivalent IPv6 ff00::/8."];
    if(a>=240) return ["Réservée","warn","240.0.0.0/4 : classe E, inutilisable."];
    if((a===192&&b===0&&((ip>>>8)&255)===2)||(a===198&&b===51&&((ip>>>8)&255)===100)||(a===203&&b===0&&((ip>>>8)&255)===113)) return ["Documentation (RFC 5737)","warn","Réservée aux exemples, comme 2001:db8::/32 en IPv6."];
    return ["Publique","","Routable sur Internet."];
  }
  function calc4(){
    const out=$('#v4Out'), bin=$('#v4Bin');
    const r = parse4($('#v4').value);
    if(r.err){ out.innerHTML=`<p class="err">${r.err}</p>`; bin.innerHTML=''; return; }
    const {ip,len}=r;
    const mask = len===0?0:((0xffffffff<<(32-len))>>>0);
    const net = (ip & mask)>>>0, bc = (net | (~mask>>>0))>>>0;
    const total = 2**(32-len);
    let hosts, first, last;
    if(len===32){hosts=1;first=last=ip;} else if(len===31){hosts=2;first=net;last=bc;} else {hosts=total-2;first=net+1;last=bc-1;}
    const a=ip>>>24;
    const cls = a<128?"A":a<192?"B":a<224?"C":a<240?"D (multicast)":"E (réservée)";
    const [tname,tcls,tnote]=type4(ip);
    let role="";
    if(len<=30 && ip===net) role="C'est l'adresse du réseau : elle ne peut pas être attribuée à un hôte.";
    else if(len<=30 && ip===bc) role="C'est l'adresse de broadcast : elle ne peut pas être attribuée à un hôte.";
    out.innerHTML = `
      <div class="badges"><span class="badge ${tcls}">${tname}</span><span class="badge">Classe ${cls}</span><span class="badge">/${len}</span></div>
      <p class="note">${tnote}${r.guessed?" Aucun masque donné : /24 utilisé par défaut.":""}</p>
      ${role?`<div class="verdict no"><span class="pill">ATTENTION</span><span>${role}</span></div>`:''}
      <dl class="kv">
        ${kvRow("Adresse", ip2s(ip))}
        ${kvRow("Masque", ip2s(mask), `/${len} · inverse (wildcard) ${ip2s((~mask)>>>0)}`)}
        ${kvRow("Réseau", ip2s(net)+"/"+len)}
        ${kvRow("Broadcast", len>=31?"—":ip2s(bc), len>=31?"Pas de broadcast en /31 et /32":"")}
        ${kvRow("Première adresse hôte", ip2s(first))}
        ${kvRow("Dernière adresse hôte", ip2s(last))}
        ${kvRow("Hôtes utilisables", hosts.toLocaleString('fr-FR'), len<31?`2<sup>${32-len}</sup> − 2 (réseau et broadcast exclus)`:"")}
      </dl>`;
    const bits = n => n.toString(2).padStart(32,'0');
    const draw = (n,label) => {
      const s=bits(n); let h='';
      for(let o=0;o<4;o++){ h+='<span class="oct">'; for(let i=o*8;i<o*8+8;i++) h+=`<span class="${i<len?'nb':'hb'}">${s[i]}</span>`; h+='</span>'; }
      return `<div class="field"><span class="code-label">${label} · ${ip2s(n)}</span><div class="bin32">${h}</div></div>`;
    };
    bin.innerHTML = `<div class="steps" style="border-top:0;gap:14px">
      ${draw(ip,"Adresse")}${draw(mask,"Masque")}${draw(net,"Réseau (adresse ET masque)")}</div>
      <div class="legend"><span><i class="sw" style="background:var(--accent)"></i>bits réseau (${len})</span><span><i class="sw" style="background:var(--muted)"></i>bits hôte (${32-len})</span></div>`;
  }

  /* ---------- IPv6 : analyse ---------- */
  function analyse6(){
    const out=$('#a6Out'), st=$('#a6Struct');
    const g = expand($('#a6').value);
    if(!g){ out.innerHTML=`<p class="err">Adresse IPv6 invalide. Exemple : <code>fd12:3456:789a:18::12</code>.</p>`; st.innerHTML=''; return; }
    const bytes=[]; g.forEach(x=>bytes.push(x>>8,x&255));
    const g0=g[0];
    const allZero = g.every(x=>x===0);
    const isLoop = g.slice(0,7).every(x=>x===0) && g[7]===1;
    const isMapped = g.slice(0,5).every(x=>x===0) && g[5]===0xffff;
    let type, cls="", note="", segs=null, unicast=true;
    if(allZero){ type="Non spécifiée"; cls="warn"; note="Équivalent de 0.0.0.0. Source des messages de détection d'adresse dupliquée (DAD), envoyés avant que la machine ait le droit d'utiliser une adresse."; unicast=false; }
    else if(isLoop){ type="Boucle locale"; note="Équivalent de 127.0.0.1."; unicast=false; }
    else if(isMapped){ type="IPv4 mappée"; note=`Représente l'adresse IPv4 ${bytes.slice(12).join('.')} dans une socket IPv6. C'est ce qu'un service en double pile voit pour un client IPv4.`; unicast=false; }
    else if((g0&0xff00)===0xff00){
      unicast=false;
      const scope={1:"interface",2:"lien local",4:"administration",5:"site",8:"organisation",14:"global"}[g0&15]||"réservée";
      const known={"ff02::1":"tous les nœuds du lien","ff02::2":"tous les routeurs du lien","ff02::fb":"mDNS","ff02::1:2":"agents DHCPv6"};
      const c=compress(g);
      let extra = known[c] ? ` (${known[c]})` : "";
      if(g0===0xff02 && g[5]===1 && (g[6]&0xff00)===0xff00) extra=" (sollicitation de nœud : visée par la DAD et la résolution d'adresse NDP)";
      type="Multicast"; cls="flip"; note=`Portée : ${scope}${extra}. Remplace le broadcast IPv4.`;
    }
    else if((g0&0xffc0)===0xfe80){ type="Lien local"; note="fe80::/10, toujours présente sur chaque interface. Ne passe pas les routeurs.";
      segs=[["a","fe80","préfixe fe80::/10"],["","0000:0000:0000","zéros"],["i",g.slice(4).map(h4).join(':'),"identifiant d'interface"]]; }
    else if((g0&0xfe00)===0xfc00){ const L=(g0&0x0100)?"fd : attribuée localement":"fc : réservée, non utilisée";
      type="ULA (privée, RFC 4193)"; note=`fc00::/7, équivalent des adresses privées IPv4. Préfixe ${L}.`;
      segs=[["a",hx(g0>>8),"préfixe fd (8 bits)"],["",hx(g0&255)+h4(g[1])+h4(g[2]),"Global ID (40 bits)"],["",h4(g[3]),"sous-réseau (16 bits)"],["i",g.slice(4).map(h4).join(':'),"identifiant d'interface"]]; }
    else if((g0===0x2001) && g[1]===0x0db8){ type="Documentation"; cls="warn"; note="2001:db8::/32, réservée aux exemples (comme 192.0.2.0/24).";
      segs=[["a",g.slice(0,4).map(h4).join(':'),"préfixe /64"],["i",g.slice(4).map(h4).join(':'),"identifiant d'interface"]]; }
    else if((g0&0xe000)===0x2000){ type="Globale (unicast)"; note="2000::/3, routable sur Internet.";
      segs=[["a",g.slice(0,3).map(h4).join(':'),"préfixe de site (/48 typique)"],["",h4(g[3]),"sous-réseau"],["i",g.slice(4).map(h4).join(':'),"identifiant d'interface"]]; }
    else { type="Réservée / autre"; cls="warn"; note="Hors des plages courantes."; }

    st.innerHTML = segs ? `<div class="field"><span class="code-label">Structure</span><div class="struct">${segs.map(s=>`<span class="seg ${s[0]}">${s[1]}<small>${s[2]}</small></span>`).join('')}</div></div>` : '';

    let iidInfo="", snm="";
    if(unicast){
      const ib=bytes.slice(8);
      if(ib[3]===0xff && ib[4]===0xfe){
        const mac=[ib[0]^2,ib[1],ib[2],ib[5],ib[6],ib[7]].map(hx).join(':');
        iidInfo = kvRow("Identifiant", "EUI-64", `Dérivé de la MAC ${mac}`);
      } else if(g[4]===0 && g[5]===0 && g[6]===0){
        iidInfo = kvRow("Identifiant", "Manuel", "Petit identifiant choisi à la main (ex. ::12), typique d'une adresse statique");
      } else {
        iidInfo = kvRow("Identifiant", "Opaque", "Stable-privacy, temporaire ou aléatoire : la MAC n'est pas visible");
      }
      const s=[0xff02,0,0,0,0,1,0xff00|bytes[13],(bytes[14]<<8)|bytes[15]];
      snm = kvRow("Sollicitation de nœud", compress(s), `MAC multicast : 33:33:ff:${hx(bytes[13])}:${hx(bytes[14])}:${hx(bytes[15])}. Destination des NS pour la DAD et la résolution d'adresse.`);
    } else if((g0&0xff00)===0xff00){
      snm = kvRow("MAC multicast", `33:33:${bytes.slice(12).map(hx).join(':')}`, "33:33 + les 32 derniers bits de l'adresse");
    }
    const c = compress(g);
    out.innerHTML = `
      <div class="badges"><span class="badge ${cls}">${type}</span></div>
      <p class="note">${note}</p>
      <dl class="kv">
        <div><dt>Compressée</dt><dd>${c} ${copyBtn(c)}</dd></div>
        ${kvRow("Complète", g.map(h4).join(':'))}
        ${iidInfo}${snm}
      </dl>`;
  }

  /* ---------- Filtrage : générateur nftables ---------- */
  const esc = v => String(v).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const splitList = v => String(v||"").split(/[\s,;]+/).map(x=>x.trim()).filter(Boolean);
  const isV6 = a => a.includes(":");
  const nftSet = arr => arr.length===1 ? arr[0] : `{ ${arr.join(", ")} }`;
  let svcs = [
    {name:"SSH", proto:"tcp", port:"22", src:"lan", addrs:""},
    {name:"Web", proto:"tcp", port:"80", src:"lan", addrs:""},
    {name:"Service restreint", proto:"tcp", port:"8080", src:"custom", addrs:"fd12:3456:789a:18::7"}
  ];
  function renderSvcs(){
    $("#g-svcs").innerHTML = svcs.map((v,i)=>`
      <div class="svc-row" data-i="${i}">
        <input type="text" id="svc-${i}-name" data-f="name" value="${esc(v.name)}" placeholder="Nom" aria-label="Nom du service" autocomplete="off">
        <select id="svc-${i}-proto" data-f="proto" aria-label="Protocole"><option${v.proto==="tcp"?" selected":""}>tcp</option><option${v.proto==="udp"?" selected":""}>udp</option></select>
        <input type="text" id="svc-${i}-port" data-f="port" value="${esc(v.port)}" placeholder="port" aria-label="Port ou ports" spellcheck="false" autocomplete="off">
        <select id="svc-${i}-src" data-f="src" aria-label="Source autorisée">
          <option value="lan"${v.src==="lan"?" selected":""}>Réseaux locaux</option>
          <option value="any"${v.src==="any"?" selected":""}>Tout le monde</option>
          <option value="custom"${v.src==="custom"?" selected":""}>Adresses précises</option>
        </select>
        <button class="iconbtn" data-del="${i}" aria-label="Supprimer ce service">×</button>
        ${v.src==="custom"?`<input type="text" class="src-custom" id="svc-${i}-addrs" data-f="addrs" value="${esc(v.addrs)}" placeholder="ex. 192.168.50.20, fd12:3456:789a:18::7" aria-label="Adresses autorisées" spellcheck="false" autocomplete="off">`:""}
      </div>`).join("");
  }
  function gen(){
    const lan4 = splitList($("#g-lan4").value), lan6 = splitList($("#g-lan6").value);
    const dhcp = $("#g-dhcp").value.trim();
    const on = id => $(id).checked;
    let rate = $("#g-rate").value.trim(); if(!/^\d+\/(second|minute)$/.test(rate)) rate = "5/second";
    const verdict = $("#g-v-rej").checked ? "reject with icmpx admin-prohibited" : "drop";
    const I = "        ";
    const L = ["#!/usr/sbin/nft -f", "# /etc/nftables.conf (généré avec NetKit SIO)", "# Vérifier avant d'appliquer : nft -c -f /etc/nftables.conf", "", "flush ruleset", "", "table inet filtre {"];
    if(lan4.length) L.push("    # Réseaux locaux IPv4", "    set lan4 {", "        type ipv4_addr; flags interval", `        elements = { ${lan4.join(", ")} }`, "    }", "");
    if(lan6.length) L.push("    # Réseaux locaux IPv6", "    set lan6 {", "        type ipv6_addr; flags interval", `        elements = { ${lan6.join(", ")} }`, "    }", "");
    L.push("    chain input {", "        type filter hook input priority filter; policy drop;", "", I+"# Boucle locale", I+'iif "lo" accept');
    if(on("#g-icmp6")) L.push("", I+"# ICMPv6 indispensable (RFC 4890)",
      I+"# NDP et annonces de routeur : hop limit 255 = le paquet vient du lien",
      I+"icmpv6 type { nd-router-solicit, nd-router-advert, nd-neighbor-solicit, nd-neighbor-advert, ind-neighbor-solicit, ind-neighbor-advert } ip6 hoplimit 255 accept",
      I+"# Erreurs : packet-too-big est vital, les routeurs IPv6 ne fragmentent pas",
      I+"icmpv6 type { destination-unreachable, packet-too-big, time-exceeded, parameter-problem } accept",
      I+"# MLD (abonnements multicast), seulement depuis le lien local",
      I+"icmpv6 type { mld-listener-query, mld-listener-report, mld-listener-done, mld2-listener-report } ip6 saddr fe80::/10 accept");
    else L.push("", I+"# ATTENTION : ICMPv6 indispensable non autorisé, la machine deviendra injoignable en IPv6");
    L.push("", I+"# Réponses aux connexions déjà ouvertes", I+"ct state established,related accept", I+"ct state invalid drop");
    if(on("#g-dhcp4")) L.push("", I+"# Réponses DHCP IPv4", I+"udp sport 67 udp dport 68 "+(dhcp?`ip saddr ${dhcp} `:"")+"accept");
    if(on("#g-dhcp6")) L.push("", I+"# Réponses DHCPv6", I+"udp sport 547 udp dport 546 ip6 saddr fe80::/10 accept");
    if(on("#g-ping")) L.push("", I+`# Ping limité à ${rate}, l'excédent est refusé`,
      I+"icmp type echo-request "+(lan4.length?"ip saddr @lan4 ":"")+`limit rate ${rate} accept`,
      I+"icmpv6 type echo-request "+(lan6.length?"ip6 saddr @lan6 ":"")+`limit rate ${rate} accept`);
    let ssh = false;
    svcs.forEach(v=>{
      const name = (v.name||"Service").replace(/[\r\n#]/g," ").trim() || "Service";
      const ports = splitList(v.port);
      const bad = !ports.length || ports.some(p=>!/^\d{1,5}(-\d{1,5})?$/.test(p) || p.split("-").some(x=>+x<1||+x>65535));
      if(bad){ L.push("", I+`# ${name} : port invalide, règle ignorée`); return; }
      const m = `${v.proto} dport ${nftSet(ports)}`;
      L.push("", I+`# ${name} (${v.proto.toUpperCase()} ${ports.join(", ")})`);
      let n = 0;
      if(v.src==="any"){ L.push(I+m+" accept"); n++; }
      else if(v.src==="lan"){
        if(lan4.length){ L.push(I+`${m} ip saddr @lan4 accept`); n++; }
        if(lan6.length){ L.push(I+`${m} ip6 saddr @lan6 accept`); n++; }
        if(!n) L.push(I+"# aucun réseau local défini : règle ignorée");
      } else {
        const a = splitList(v.addrs), a4 = a.filter(x=>!isV6(x)), a6 = a.filter(isV6);
        if(a4.length){ L.push(I+`${m} ip saddr ${nftSet(a4)} accept`); n++; }
        if(a6.length){ L.push(I+`${m} ip6 saddr ${nftSet(a6)} accept`); n++; }
        if(!n) L.push(I+"# aucune adresse donnée : règle ignorée");
      }
      if(n && v.proto==="tcp" && ports.some(p=>{ const [x,y=x]=p.split("-").map(Number); return x<=22 && 22<=y; })) ssh = true;
    });
    L.push("", I+"# Tout le reste : refusé et compté");
    if(on("#g-log")) L.push(I+'limit rate 5/minute log prefix "nft-refus: "');
    L.push(I+"counter "+verdict, "    }", "", "    chain forward {", "        type filter hook forward priority filter; policy drop;", "    }", "", "    chain output {", "        type filter hook output priority filter; policy accept;", "    }", "}");
    $("#g-out").innerHTML = L.map(l => l.trim().startsWith("#") ? `<span class="cm">${esc(l)}</span>` : esc(l)).join("\n");
    const w = $("#g-warn");
    const warns = [];
    if(!ssh) warns.push("Aucun service n'ouvre le port 22 : si tu appliques ces règles en SSH, ta session sera coupée.");
    if(!on("#g-icmp6")) warns.push("Sans ICMPv6 indispensable, les voisins ne peuvent plus résoudre l'adresse MAC de la machine : elle devient injoignable en IPv6.");
    w.hidden = !warns.length; w.textContent = warns.join(" ");
  }
  const gform = $("#g-form");
  const syncSvc = e => { const row = e.target.closest(".svc-row"); if(row && e.target.dataset.f){ svcs[+row.dataset.i][e.target.dataset.f] = e.target.value; return e.target.dataset.f; } return null; };
  gform.addEventListener("input", e=>{ syncSvc(e); gen(); });
  gform.addEventListener("change", e=>{ if(syncSvc(e)==="src") renderSvcs(); gen(); });
  gform.addEventListener("click", e=>{
    const d = e.target.closest("[data-del]");
    if(d){ svcs.splice(+d.dataset.del,1); renderSvcs(); gen(); return; }
    if(e.target.closest("#g-add")){
      svcs.push({name:"", proto:"tcp", port:"", src:"lan", addrs:""});
      renderSvcs(); gen();
      const n = $("#svc-"+(svcs.length-1)+"-name"); if(n) n.focus();
    }
  });

  /* ---------- Prompt templates ---------- */
  function promptAdd(){
    const rub = $("#pa-rub").value.trim() || "[rubrique]";
    const name = $("#pa-name").value.trim() || "[nom de l'outil]";
    const desc = $("#pa-desc").value.trim() || "[ce que l'outil doit faire]";
    const cats = MENU.filter(c=>!c.bottom);
    const known = cats.find(c=>c.label.toLowerCase()===rub.toLowerCase() || c.id===rub.toLowerCase());
    const list = cats.map(c=>`${c.label} (id "${c.id}" : ${c.items.map(i=>i.label).join(", ")})`).join("\n- ");
    $("#pa-out").textContent =
`Tu vas modifier NetKit SIO, ma boîte à outils : un dossier de pages HTML rangées par rubriques (dossier joint, ou au moins README.md, assets/netkit.css et une page d'outil existante comme modèle).

Ajoute cet outil :
- Rubrique : ${rub}${known ? ` (existe déjà, dossier "${known.id}/")` : " (nouvelle rubrique à créer)"}
- Nom de l'outil : ${name}
- Ce qu'il doit faire : ${desc}

Rubriques déjà présentes :
- ${list}

Comment le projet est construit (à respecter) :
1. Un dossier par rubrique dans rubriques/ (ex. rubriques/ipv4/) avec un fichier _rubrique.json : {"id", "label", "mark", "color", "desc", "ordre"}, plus "famille" (reseau, securite, serveurs ou memo : la catégorie sur l'accueil), "review" ou "bottom" facultatifs. color est le nom d'un câble : bleu, violet, rouge, sarcelle, gris, rose, vert, jaune. Une nouvelle rubrique prend un ordre plus petit que celui de "prompts", qui reste en bas de l'accueil.
2. Une page HTML par notion, dans le dossier de sa rubrique, nommée d'après la notion en minuscules avec des tirets (ex. rubriques/ipv4/sous-reseau.html). Copie la structure d'une page existante : <body data-root="../../" data-page="rubrique/nom-du-fichier">, la barre du haut, <main class="wrap"> avec une seule <section class="view">, le pied de page et les 2 scripts en bas (glossaire-data.js, netkit.js).
3. Les infos de la page sont dans <script type="application/json" id="netkit-meta"> : {"label", "glyph", "desc", "sample", "sub", "ordre", "see", "tags"}. glyph est un texte très court (2 à 5 caractères) affiché en grand sur la tuile, sample un exemple d'une ligne, sub la sous-catégorie (facultative), see la liste [["rubrique/page", "pourquoi"]] du bloc « Voir aussi ». Mets dans see les outils dont celui-ci a besoin, et ajoute le nouvel outil dans le see des pages existantes qui en ont besoin.
4. La section commence par un <header> avec span.eyebrow, h1 et p.lede. Réutilise les composants existants plutôt que d'en créer : .tools (deux colonnes), .panel, .panel-head, .field avec label et input[type=text] ou textarea, .chips/.chip (exemples cliquables), .result, dl.kv, .steps/.step, .badge, .verdict, .callout, .note, .tablewrap avec table.modes, .tabs/.tab/.tabpanel, et .code > button.copy + pre (le bouton Copier fonctionne seul).
5. Couleurs : uniquement les variables CSS existantes (--bg, --surface, --sunk, --ink, --muted, --line, --accent, --accent-soft, --ok, --warn, --flip, --ins…). Elles gèrent déjà les thèmes clair et sombre. Lien vers un autre outil : chemin relatif, ex. ../proxmox/multi-entreprise.html.
6. JavaScript propre à l'outil : dans un <script> en bas de sa page, après netkit.js. Donne un id stable à chaque champ de formulaire.
7. Rien à générer ni à déclarer ailleurs : l'accueil découvre tout seul les dossiers qui contiennent un _rubrique.json et les pages qui contiennent un netkit-meta. Le serveur liste le contenu des dossiers : npm start (serveur.js) le fait, nginx et Apache avec l’autoindex.
8. Contraintes : aucune requête réseau, pas de bibliothèque externe sauf nécessité réelle, textes en français, utilisable sur téléphone (400 px de large).
9. L'outil s'ouvre avec un exemple déjà rempli qui montre tout de suite ce qu'il fait.
10. Exemples, captures et commandes : uniquement des données fictives. Jamais une vraie adresse IP, un vrai nom de machine, de domaine ou de personne, un vrai compte, un mot de passe, une empreinte de certificat ou une adresse MAC réelle, même si je t'en donne. Utilise :
   - IPv4 privées d'exemple : 192.168.50.0/24, 192.168.60.0/24, 172.16.150.0/24 ; adresses publiques : plages de documentation 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 (RFC 5737) ;
   - IPv6 : 2001:db8::/32 (documentation, RFC 3849) ou l'ULA fd12:3456:789a::/48 ;
   - MAC : bc:24:11:12:34:56, bc:24:11:ab:cd:01… ; empreintes : 12:34:56:78:9a:bc:… ;
   - noms : pve-01, pbs-01, srv-web, poste-labo-01, entreprise Alpha ou Cortex, domaine exemple.local ;
   - mots de passe : 'MotDePasse'.
   Garde les exemples cohérents entre eux (même réseau d'un outil à l'autre).

Ne modifie pas les outils existants, sauf leur « see ». Rends en entier chaque fichier créé ou modifié.`;
    const chips = $("#pa-chips");
    if(!chips.dataset.done){ chips.innerHTML = cats.map(c=>`<button class="chip" data-parub="${esc(c.label)}">${esc(c.label)}</button>`).join(""); chips.dataset.done = "1"; }
  }
  function promptCreate(){
    const title = $("#pc-title").value.trim() || "Mon carnet de labo";
    const list = $("#pc-list").value.trim() || "[rubriques et outils]";
    $("#pc-out").textContent =
`Crée-moi « ${title} » : une page HTML unique, qui s'ouvre sans serveur, et qui regroupe mes petits outils par rubriques.

Mes rubriques et outils de départ :
${list}

Structure attendue :
1. Accueil : une grosse tuile par rubrique, avec un texte très court affiché en grand (2 à 5 caractères), le nom, une description et le nombre d'outils.
2. Clic sur une rubrique : un nouvel écran avec une grosse tuile par outil (texte court en grand, nom, description, exemple d'une ligne).
3. Clic sur un outil : son interface. En haut, une barre collante avec un bouton « ← Retour » (outil → rubrique → accueil), le nom de la boîte à outils et un fil d'Ariane. La touche Échap fait aussi retour.
4. Navigation par hash (#rubrique/outil), pour pouvoir donner un lien direct vers un outil.
5. Tout est déclaré dans un seul tableau JavaScript MENU. Les tuiles, les écrans de rubrique et le fil d'Ariane sont générés à partir de lui. Ajouter un outil = une entrée dans MENU + une <section class="view" data-view="rubrique/outil" hidden>. Une seule vue visible à la fois ([hidden]{display:none!important}).
6. Thèmes clair et sombre avec des variables CSS (prefers-color-scheme). Polices : Space Grotesk pour les titres, Inter pour le texte, JetBrains Mono pour les valeurs techniques.
7. Composants réutilisables : panneaux, champs, exemples cliquables, résultats en liste clé/valeur, étapes numérotées, blocs de code avec bouton Copier, tableaux, onglets.
8. Chaque outil s'ouvre avec un exemple déjà rempli. Aucune requête réseau, textes en français, utilisable sur téléphone (400 px de large).
9. Tous les exemples sont fictifs : jamais de vraie adresse IP, MAC, nom de machine, domaine, compte, mot de passe ou empreinte de certificat, même si je t'en donne. IPv4 : 192.168.50.0/24 et les plages de documentation 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24. IPv6 : 2001:db8::/32. Noms : srv-01, poste-labo-01, exemple.local. Garde les mêmes exemples d'un outil à l'autre.
9. En bas de l'accueil, séparée des autres, une rubrique « Prompt templates » contenant un prompt prêt à copier pour qu'une autre IA ajoute un outil en respectant cette structure.

Rends le fichier HTML complet.`;
  }
  ["#pa-rub","#pa-name","#pa-desc"].forEach(id=>$(id).addEventListener("input", promptAdd));
  ["#pc-title","#pc-list"].forEach(id=>$(id).addEventListener("input", promptCreate));
  $("#pa-form").addEventListener("click", e=>{ const c = e.target.closest("[data-parub]"); if(c){ $("#pa-rub").value = c.dataset.parub; promptAdd(); } });

  /* ---------- Nom d'interface partagé ---------- */
  function setIface(v, from){
    const name = (v||"").trim() || "eth0";
    document.querySelectorAll(".iface").forEach(e=>e.textContent = name);
    document.querySelectorAll(".iface-input").forEach(i=>{ if(i!==from) i.value = v; });
    try{ localStorage.setItem("toolbox:iface", v); }catch(e){}
  }
  document.querySelectorAll(".iface-input").forEach(i=>i.addEventListener("input", ()=>setIface(i.value, i)));
  try{ const saved = localStorage.getItem("toolbox:iface"); if(saved) setIface(saved); }catch(e){}

  /* ---------- Glossaire de commandes ---------- */
  // Linux : [catégorie, commande, ce que ça fait, à retenir (essentiels seulement)]
  // Cisco : [catégorie, mode/invite, commande, ce que ça fait, à retenir]
  /* Données dans assets/glossaire-data.js */
  const GL = window.NETKIT_GL || {};
  function renderGloss(key){
    const box = document.querySelector(`.gl[data-gl="${key}"]`); if(!box || box.dataset.done) return;
    box.dataset.done = "1";
    const g = GL[key], cats = [...new Set(g.rows.map(r=>r[0]))];
    const ess = g.rows[0].length === (g.cisco ? 5 : 4);
    const [os, niveau] = key.split("-");
    const lien = (o, n, texte) => `<a href="${o}-${n}.html"${o===os && n===niveau ? ' aria-current="page"' : ''}>${texte}</a>`;
    box.innerHTML = `
      <nav class="glnav" aria-label="${L("Autres glossaires","Other glossaries")}">
        <span>${lien("linux",niveau,"Linux")}${lien("powershell",niveau,"PowerShell")}${lien("cisco",niveau,"Cisco IOS")}</span>
        <span>${lien(os,"essentiels",L("À retenir","Must know"))}${lien(os,"utiles",L("Utiles","Useful"))}</span>
      </nav>
      <div class="glbar">
        <input type="text" id="gl-${key}-q" aria-label="Filtrer les commandes" placeholder="Filtrer (ex. route, vlan, dns)" autocomplete="off" spellcheck="false">
        <div class="chips">${["Toutes",...cats].map((c,i)=>`<button class="chip glchip${i?'':' on'}" data-glcat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      </div>
      <div class="tablewrap"><table class="modes plain gltable">
        <thead><tr><th>Catégorie</th>${g.cisco?'<th>Mode</th>':''}<th>Commande</th><th>Ce que ça fait</th><th></th></tr></thead>
        <tbody>${g.rows.map(r=>{
          const [cat, ...rest] = r; const mode = g.cisco ? rest.shift() : null; const [cmd, what, why] = rest;
          return `<tr data-cat="${esc(cat)}" data-s="${esc((cat+" "+(mode||"")+" "+cmd+" "+what+" "+(why||"")).toLowerCase())}">
            <td class="glcat">${esc(cat)}</td>${g.cisco?`<td><code class="glmode">${esc(mode)}</code></td>`:''}
            <td class="glcmd"><code>${esc(cmd)}</code></td>
            <td>${esc(what)}${why?`<span class="glwhy">À retenir : ${esc(why)}</span>`:''}</td><td class="glcopie"><button class="copy" data-copy="${esc(cmd)}">Copier</button></td></tr>`;}).join("")}</tbody>
      </table></div>
      <p class="note gln"></p>`;
    const q = box.querySelector("input"), n = box.querySelector(".gln");
    let cat = "Toutes";
    const apply = () => {
      const t = q.value.trim().toLowerCase(); let k = 0;
      box.querySelectorAll("tbody tr").forEach(tr=>{ const ok = (cat==="Toutes" || tr.dataset.cat===cat) && (!t || tr.dataset.s.includes(t)); tr.hidden = !ok; if(ok) k++; });
      n.textContent = `${k} commande(s) affichée(s) sur ${g.rows.length}.` + (g.cisco ? " La colonne Mode indique l'invite dans laquelle taper la commande." : " Remplace les éléments entre < > par tes propres valeurs.");
    };
    q.addEventListener("input", apply);
    box.addEventListener("click", e=>{ const c = e.target.closest("[data-glcat]"); if(!c) return;
      cat = c.dataset.glcat; box.querySelectorAll(".glchip").forEach(x=>x.classList.toggle("on", x===c)); apply(); });
    apply();
  }
  if(TR.g) Object.values(GL).forEach(g=>g.rows.forEach(r=>r.forEach((c,i)=>{ if(i !== (g.cisco?2:1) && TR.g[c]) r[i] = TR.g[c]; })));
  const MOTS = {"hôte":"host","utilisateur":"user","commande":"command","propriété":"property","valeur":"value","préfixe":"prefix","réseau":"network","fichier":"file","dossier":"folder","chemin":"path","nom":"name"};
  if(EN) Object.values(GL).forEach(g=>g.rows.forEach(r=>{ const i = g.cisco?2:1;
    r[i] = r[i].replace(/<([^<>]+)>/g,(m,x)=>MOTS[x] ? "<"+MOTS[x]+">" : m).replace(/(^| )(fichier|dossier)(?=[ .\/]|$)/g,(m,a,x)=>a+MOTS[x]).replace(/\/chemin\//g,"/path/").replace("#Accès réservé#","#Restricted access#"); }));
  Object.keys(GL).forEach(renderGloss);

  /* ---------- Recherche globale ---------- */
  const norm = t => (t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
  /* ---------- Découverte automatique ----------
     Le serveur liste le contenu du dossier rubriques/ et de ses sous-dossiers (serveur.js lancé par npm start, ou autoindex nginx, Apache, Caddy…).
     La racine ne peut pas être listée : elle contient index.html, que le serveur renvoie à la place. On y lit :
     - les dossiers qui contiennent un _rubrique.json  -> les rubriques ;
     - les .html de ces dossiers qui contiennent un <script id="netkit-meta"> -> les pages.
     Rien à générer : un git pull suffit pour qu'une nouvelle page apparaisse. */
  const IDX = [];
  const nomLien = h => { h = decodeURIComponent(h.split("#")[0].split("?")[0]); const dir = h.endsWith("/");
    const parts = h.replace(/\/+$/,"").split("/"); const n = parts[parts.length-1]; return n ? n + (dir ? "/" : "") : ""; };
  async function lister(url){
    const r = await fetch(url, {cache:"no-store"}); if(!r.ok) throw new Error(`${url} : ${r.status}`);
    const doc = new DOMParser().parseFromString(await r.text(), "text/html");
    return [...new Set([...doc.querySelectorAll("a[href]")].map(a=>a.getAttribute("href"))
      .filter(h=>h && !h.startsWith("?") && !h.startsWith("..") && !/^[a-z]+:/i.test(h)).map(nomLien)
      .filter(n=>n && !n.startsWith(".") && !n.startsWith("_")))];
  }
  function lirePage(page, html){
    const m = html.match(/<script type="application\/json" id="netkit-meta">([\s\S]*?)<\/script>/);
    if(!m) return null;
    let meta; try{ meta = traduire(JSON.parse(m[1])); }catch(e){ console.warn("netkit-meta invalide :", page, e); return null; }
    const doc = new DOMParser().parseFromString(html, "text/html");
    if(EN) traduirePage(doc.querySelector("main"));
    const titres = []; let k = 0;
    doc.querySelectorAll("main h2, main h3, main .code-label").forEach(el=>{ k++;
      const tx = el.textContent.replace(/\s+/g," ").trim(); if(tx.length >= 3) titres.push([el.id || "h-"+k, tx]); });
    const main = doc.querySelector("main");
    const type = doc.querySelector("main .gl") ? "commandes" : doc.querySelector("main input, main textarea, main select") ? "outil" : "cours";
    return {item:{page, type, ...meta}, titres, corps: main ? main.textContent.replace(/\s+/g," ") : ""};
  }
  function lireFiche(page, texte){
    const f = window.NetkitMD.lire(page, texte, LANG);
    const doc = new DOMParser().parseFromString("<main>" + f.html + "</main>", "text/html");
    const titres = []; let k = 0;
    doc.querySelectorAll("main h2, main h3").forEach(el=>{ k++;
      const tx = el.textContent.replace(/\s+/g," ").trim(); if(tx.length >= 3) titres.push(["h-"+k, tx]); });
    FICHES.add(page);
    const corps = [...doc.querySelectorAll("p, li, pre, td, th, h2, h3, summary, strong")].map(e=>e.textContent).join(" ");
    return {item:{type:"fiche", ...f.item}, titres, corps: corps.replace(/\s+/g," ")};
  }
  async function chargerCatalogue(){
    if(!window.NetkitMD) await new Promise((ok, ko)=>{ const s = document.createElement("script"); s.src = ROOT + "assets/markdown.js"; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
    const base = (ROOT || "./") + "rubriques/";
    const dossiers = (await lister(base)).filter(n=>n.endsWith("/"));
    const rubs = (await Promise.all(dossiers.map(async d=>{
      const r = await fetch(base + d + "_rubrique.json", {cache:"no-store"}).catch(()=>null);
      if(!r || !r.ok) return null;
      let rub; try{ rub = await r.json(); }catch(e){ console.warn("_rubrique.json invalide :", d, e); return null; }
      rub.id = d.replace(/\/$/,""); traduire(rub);
      const fichiers = (await lister(base + d)).filter(n=>n.endsWith(".html") || n.endsWith(".md"));
      /* nom.en.md est la traduction de nom.md : lue à sa place en anglais, jamais listée à part. */
      const anglais = new Set(fichiers.filter(n=>n.endsWith(".en.md")));
      const pages = (await Promise.all(fichiers.filter(f=>!anglais.has(f)).map(async f=>{
        const en = f.replace(/\.md$/, ".en.md");
        const rp = await fetch(base + d + (EN && anglais.has(en) ? en : f), {cache:"no-store"}).catch(()=>null);
        if(!rp || !rp.ok) return null;
        const nom = rub.id + "/" + f.replace(/\.(html|md)$/,"");
        return f.endsWith(".md") ? lireFiche(nom, await rp.text()) : lirePage(nom, await rp.text());
      }))).filter(Boolean);
      pages.sort((a,b)=>(a.item.ordre??999)-(b.item.ordre??999) || a.item.label.localeCompare(b.item.label));
      rub.items = pages.map(p=>p.item); rub._pages = pages;
      return rub;
    }))).filter(Boolean);
    rubs.sort((a,b)=>(a.ordre??999)-(b.ordre??999) || a.label.localeCompare(b.label));
    return rubs;
  }
  function indexer(rubs){
    const add = (kind, title, sub, href, text, c, tags=[]) => IDX.push({kind, title, sub, c, tags, text:norm(text+" "+tags.join(" ")),
      go:()=>{ location.href = ROOT + href; if(PAGE && href.split("#")[0] === chemin(PAGE)) setTimeout(route, 30); }});
    rubs.forEach(r=>r._pages.forEach(p=>{
      const it = p.item, sub = r.label + (it.sub ? " › " + it.sub : "");
      add("outil", it.label, sub, chemin(it.page), [it.label, it.desc, it.sample, sub, p.corps].join(" "), r, it.tags);
      p.titres.forEach(([id, tx])=>add("page", tx.length > 96 ? tx.slice(0,94)+"…" : tx, r.label + " › " + it.label, chemin(it.page) + "#" + id, tx, r, it.tags));
    }));
    Object.entries(GL).forEach(([k,g])=>g.rows.forEach(row=>{
      const cmd = g.cisco ? row[2] : row[1], what = g.cisco ? row[3] : row[2];
      add("commande", cmd, (g.label||(g.cisco?"Cisco":"Linux"))+" · "+what, "rubriques/glossaire/"+k+".html#cmd="+encodeURIComponent(cmd), row.join(" "), {mark:">_", color:"gris"}, [k.split("-")[0], row[0].toLowerCase().replace(/\s+/g,"-")]);
    }));
  }
  function erreurCatalogue(e){
    console.warn("NetKit SIO : découverte impossible", e);
    const msg = location.protocol === "file:"
      ? "Le menu se construit en lisant les dossiers : lance le serveur (npm start) puis ouvre http://localhost:8080, pas le fichier en double-cliquant."
      : "Le menu n'a pas pu être construit : lance-le avec npm start, ou active l’autoindex de ton serveur web. Voir README.md.";
    const p = document.createElement("p"); p.className = "callout"; p.textContent = msg;
    const v = document.querySelector("main .view"); if(v) v.prepend(p);
  }
  let RES = [], ACT = 0;
  const gs = $("#gsearch"), gr = $("#gres");
  let FILTRE = "tout";
  /* Surligne les mots cherchés (les accents ne comptent pas). */
  function surligner(texte, mots){
    const n = norm(texte); if(n.length !== texte.length) return esc(texte);
    const zones = []; mots.forEach(m=>{ for(let i = n.indexOf(m); m && i >= 0; i = n.indexOf(m, i+m.length)) zones.push([i, i+m.length]); });
    let h = "", fin = 0; zones.sort((a,b)=>a[0]-b[0]).forEach(([a,b])=>{ if(b <= fin) return; a = Math.max(a,fin); h += esc(texte.slice(fin,a)) + "<mark>" + esc(texte.slice(a,b)) + "</mark>"; fin = b; });
    return h + esc(texte.slice(fin));
  }
  function explorer(){
    const nb = {}; IDX.filter(e=>e.kind==="outil").forEach(e=>e.tags.forEach(t=>nb[t] = (nb[t]||0)+1));
    const tags = Object.keys(nb).sort((a,b)=>nb[b]-nb[a] || a.localeCompare(b)).slice(0,24);
    if(!tags.length){ gr.hidden = true; return; }
    RES = [];
    gr.innerHTML = `<h4>${L("Explorer par tag","Browse by tag")}</h4><div class="gtags">${tags.map(t=>
      `<button type="button" class="tag" data-q="#${esc(t)}">#${esc(t)} <i>${nb[t]}</i></button>`).join("")}</div>
      <p class="aide">${L("Tape un mot, une commande, une erreur ou un #tag.","Type a word, a command, an error or a #tag.")}</p>`;
    gr.hidden = false;
  }
  function search(){
    const q = norm(gs.value).trim(); const words = q.split(/\s+/).filter(Boolean);
    if(!words.length){ explorer(); return; }
    const mots = words.filter(w=>w[0]!=="#"), tags = words.filter(w=>w[0]==="#").map(w=>w.slice(1)).filter(Boolean);
    const hit = IDX.filter(e=>mots.every(w=>e.text.includes(w)) && tags.every(t=>e.tags.some(x=>norm(x).startsWith(t))));
    const phrase = mots.join(" ");
    const score = e => norm(e.title).startsWith(phrase) ? 0 : norm(e.title).includes(phrase) ? 1 : e.tags.some(t=>mots.includes(norm(t))) ? 2 : 3;
    const types = [["outil",L("Outils","Tools"),6],["commande",L("Commandes","Commands"),8],["page",L("Dans les pages","In pages"),8]];
    const total = k => hit.filter(e=>e.kind===k).length;
    if(FILTRE!=="tout" && !total(FILTRE)) FILTRE = "tout";
    const groups = types.filter(t=>FILTRE==="tout" || t[0]===FILTRE)
      .map(([k,h,max])=>[h, hit.filter(e=>e.kind===k).sort((a,b)=>score(a)-score(b)).slice(0, FILTRE==="tout" ? max : 40)]).filter(g=>g[1].length);
    RES = groups.flatMap(g=>g[1]); ACT = 0;
    let i = 0;
    const onglets = [["tout",L("Tout","All"),hit.length], ...types.map(([k,h])=>[k,h,total(k)])];
    gr.innerHTML = groups.length ? `<div class="gfiltres">${onglets.map(([k,h,n])=>
        `<button type="button" data-f="${k}" aria-pressed="${k===FILTRE}"${n?"":" disabled"}>${h} <i>${n}</i></button>`).join("")}</div>`
      + groups.map(([h,list])=>`<h4>${h}</h4>`+list.map(e=>`
      <button class="gr-item${e.kind==="commande"?" cmd":""}${i===0?" act":""}" data-gi="${i++}">
        ${pastille(e.c||{mark:"·"},"moyenne")}<span class="txt"><span class="t">${surligner(e.title, mots)}</span><span class="s">${surligner(e.sub, mots)}</span></span>
        <span class="tags">${e.tags.slice(0,3).map(t=>`<span class="tag">#${esc(t)}</span>`).join("")}</span></button>`).join("")).join("")
        + `<p class="aide">${L("↑ ↓ pour choisir · Entrée pour ouvrir · Échap pour fermer","↑ ↓ to choose · Enter to open · Esc to close")}</p>`
      : `<p class="empty">${L("Aucun résultat pour","No result for")} « ${esc(gs.value.trim())} ».</p>`;
    gr.hidden = false;
  }
  function choose(i){ const e = RES[i]; if(!e) return; gr.hidden = true; gs.blur(); e.go(); }
  function moveAct(d){
    if(!RES.length) return; ACT = (ACT + d + RES.length) % RES.length;
    gr.querySelectorAll(".gr-item").forEach(b=>b.classList.toggle("act", +b.dataset.gi===ACT));
    const a = gr.querySelector(".gr-item.act"); if(a) a.scrollIntoView({block:"nearest"});
  }
  gs.addEventListener("input", search);
  gs.addEventListener("focus", search);
  gs.addEventListener("keydown", e=>{
    if(e.key==="ArrowDown"){ e.preventDefault(); moveAct(1); }
    else if(e.key==="ArrowUp"){ e.preventDefault(); moveAct(-1); }
    else if(e.key==="Enter"){ e.preventDefault(); choose(ACT); }
    else if(e.key==="Escape"){ gr.hidden = true; gs.blur(); }
  });
  gr.addEventListener("mousedown", e=>e.preventDefault()); /* le curseur reste dans le champ */
  gr.addEventListener("click", e=>{ e.stopPropagation();
    const f = e.target.closest("[data-f]"), q = e.target.closest("[data-q]"), b = e.target.closest(".gr-item");
    if(f){ FILTRE = f.dataset.f; search(); gr.scrollTop = 0; }
    else if(q){ gs.value = q.dataset.q; gs.focus(); search(); }
    else if(b) choose(+b.dataset.gi); });
  document.addEventListener("click", e=>{ if(!e.target.closest(".gsearch")) gr.hidden = true; });
  document.addEventListener("keydown", e=>{
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if((e.key==="/" && !typing) || (e.key.toLowerCase()==="k" && (e.ctrlKey||e.metaKey))){ e.preventDefault(); gs.focus(); gs.select(); }
  });

  /* ---------- Nextcloud · LDAP ---------- */
  function ldapSync(){
    const ip = $("#ldap-ip").value.trim() || "NOUVELLE_IP";
    const pf = $("#ldap-pfx").value.trim() || "s01";
    document.querySelectorAll(".ldapip").forEach(e=>e.textContent = ip);
    document.querySelectorAll(".ldappfx").forEach(e=>e.textContent = pf);
  }
  $("#ldap-ip").addEventListener("input", ldapSync);
  $("#ldap-pfx").addEventListener("input", ldapSync);

  /* ---------- Proxmox · multi-entreprise ---------- */
  function pxSync(){
    const v = (id, d) => $(id).value.trim() || d;
    const map = {".pxent":v("#px-ent","alpha"), ".pxstore":v("#px-store","STORE"), ".pxpbs":v("#px-pbs","IP-PBS"), ".pxvms":v("#px-vms","101")};
    Object.entries(map).forEach(([s,val])=>document.querySelectorAll(s).forEach(e=>e.textContent = val));
  }
  ["#px-ent","#px-store","#px-pbs","#px-vms"].forEach(id=>$(id).addEventListener("input", pxSync));

  /* ---------- Copier ---------- */
  function copy(text, btn){
    const done = () => { const o=btn.textContent; btn.textContent=L('Copié','Copied'); btn.classList.add('ok'); setTimeout(()=>{ btn.textContent=o; btn.classList.remove('ok'); },1200); };
    try{ navigator.clipboard.writeText(text).then(done, ()=>fallback()); }catch(e){ fallback(); }
    function fallback(){
      const ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select();
      try{document.execCommand('copy'); done();}catch(e){ btn.textContent='Sélectionne le texte'; }
      ta.remove();
    }
  }

  document.addEventListener('click', e=>{
    const t = e.target.closest('button'); if(!t) return;
    if(t.dataset.mac){ $('#mac').value=t.dataset.mac; build(); }
    else if(t.dataset.pfx){ $('#pfx').value=t.dataset.pfx; build(); }
    else if(t.dataset.v6){ $('#v6').value=t.dataset.v6; reverse(); }
    else if(t.dataset.v4){ $('#v4').value=t.dataset.v4; calc4(); }
    else if(t.dataset.a6){ $('#a6').value=t.dataset.a6; analyse6(); }
    else if(t.classList.contains('copy')){
      const txt = t.dataset.copy ?? t.parentElement.querySelector('pre').innerText;
      copy(txt, t);
    } else if(t.classList.contains('tab')){
      document.querySelectorAll('.tab').forEach(x=>{
        const on = x===t; x.setAttribute('aria-selected', on);
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
    }
  });
  $('#mac').addEventListener('input', build);
  $('#pfx').addEventListener('input', build);
  $('#v6').addEventListener('input', reverse);
  $('#v4').addEventListener('input', calc4);
  $('#a6').addEventListener('input', analyse6);
  build(); reverse(); calc4(); analyse6(); renderSvcs(); gen(); promptCreate(); if(!PAGE) route();
  chargerCatalogue()
    .then(rubs=>{ MENU = rubs; indexer(rubs); })
    .catch(erreurCatalogue)
    .finally(()=>{ if(!PAGE) renderHome(); renderSee(); promptAdd(); mettreEnPage(); route(); if(gs.value.trim()) search(); });
})();
