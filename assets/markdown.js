/* NetKit SIO : lecteur Markdown des fiches (.md), sans dépendance.
   Tout le texte est échappé : une fiche ne peut pas injecter de HTML ni de script (seul <kbd> passe). */
(function(){
  const ech = t => t.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let EN = false;
  const TITRES_EN = {"À noter":"Note","Astuce":"Tip","Important":"Important","Attention":"Warning","Danger":"Danger"};
  const ENCADRES = {
    note:["note","À noter"], tip:["astuce","Astuce"], astuce:["astuce","Astuce"],
    important:["important","Important"], warning:["attention","Attention"], attention:["attention","Attention"],
    caution:["danger","Danger"], danger:["danger","Danger"]
  };

  /* Adresse d'un lien ou d'une image. base = dossier de la fiche, vu depuis la racine du site. */
  function adresse(u, base, image){
    u = u.trim();
    if(/^(https?:|mailto:)/i.test(u) || u.startsWith("#")) return u;
    if(/^[a-z][a-z0-9+.-]*:/i.test(u) || u.startsWith("//") || u.startsWith("/")) return "#";
    const url = new URL(u, "http://x/" + base);
    const chemin = url.pathname.slice(1);
    const fiche = !image && chemin.match(/^rubriques\/(.+\/[^_/][^/]*)\.md$/);
    if(fiche) return "fiche.html?p=" + fiche[1] + url.hash;
    return chemin + url.hash;
  }

  function ligne(t, base){
    const gardes = [];
    const garder = h => "\u0000" + (gardes.push(h) - 1) + "\u0000";
    t = t.replace(/\u0000/g, "").replace(/`([^`]+)`/g, (_, c) => garder(`<code>${ech(c)}</code>`));
    t = t.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, alt, u) =>
    {
      const src = ech(adresse(u, base, true));
      if(/\.drawio$/i.test(u)) return garder(`<em>Schéma à exporter en SVG depuis draw.io (${ech(u)}).</em>`);
      const img = `<img src="${src}" alt="${ech(alt)}">`;
      /* Un schéma draw.io s'ouvre en grand d'un clic. */
      return garder(/\.drawio\.svg$/i.test(u) ? `<a class="md-schema" href="${src}" target="_blank" title="Voir le schéma en grand">${img}</a>` : img);
    });
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, u) => {
      const h = adresse(u, base);
      const ext = /^https?:/i.test(h) ? ' target="_blank" rel="noopener"' : "";
      return garder(`<a href="${ech(h)}"${ext}>`) + txt + garder("</a>");
    });
    t = t.replace(/<(\/?)kbd>/gi, (_, f) => garder(`<${f}kbd>`));
    t = ech(t)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^\w*])\*([^*\s](?:[^*]*[^*\s])?)\*(?!\w)/g, "$1<em>$2</em>")
      .replace(/~~(.+?)~~/g, "<del>$1</del>");
    while(/\u0000\d+\u0000/.test(t)) t = t.replace(/\u0000(\d+)\u0000/g, (_, i) => gardes[+i]);
    return t;
  }

  const estListe = l => /^\s*([-*+]|\d+[.)])\s+/.test(l);
  const cellules = l => l.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, "|"));
  const debutBloc = l => /^\s*(```|#{1,4}\s|>|:::|\|)/.test(l) || estListe(l) || /^\s*---+\s*$/.test(l);

  function liste(lignes, base){
    const items = lignes.map(l => {
      const m = l.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
      return m ? {n: m[1].length, ord: /\d/.test(m[2]), t: m[3]} : {suite: l.trim()};
    }).reduce((a, x) => { if(x.suite !== undefined) a[a.length-1].t += " " + x.suite; else a.push(x); return a; }, []);
    let i = 0;
    const monter = n => {
      const tag = items[i].ord ? "ol" : "ul"; let h = `<${tag}>`;
      while(i < items.length && items[i].n >= n){
        let t = items[i].t, coche = "";
        const c = t.match(/^\[([ xX])\]\s+(.*)$/);
        if(c){ coche = `<input type="checkbox" disabled${c[1] === " " ? "" : " checked"}> `; t = c[2]; }
        h += "<li>" + coche + ligne(t, base); const moi = items[i].n; i++;
        if(i < items.length && items[i].n > moi) h += monter(items[i].n);
        h += "</li>";
      }
      return h + `</${tag}>`;
    };
    let h = ""; while(i < items.length) h += monter(items[i].n);
    return h;
  }

  function blocs(L, base){
    let h = "", i = 0;
    while(i < L.length){
      const l = L[i]; let m;
      if(!l.trim()){ i++; continue; }
      if((m = l.match(/^\s*(`{3,})/))){
        const fin = m[1], code = []; i++;
        while(i < L.length && !L[i].trim().startsWith(fin)) code.push(L[i++]);
        i++;
        h += `<div class="code"><button class="copy">${EN ? "Copy" : "Copier"}</button><pre>${ech(code.join("\n"))}</pre></div>`;
      } else if((m = l.match(/^\s*:::\s*(cartes|plier)\s*(.*)$/i))){
        const dedans = []; let code = false; i++;
        while(i < L.length && (code || !/^\s*:::\s*$/.test(L[i]))){ if(/^\s*```/.test(L[i])) code = !code; dedans.push(L[i++]); }
        i++;
        if(m[1].toLowerCase() === "plier"){
          h += `<details class="md-plier"><summary>${ligne(m[2] || (EN ? "Show more" : "Voir plus"), base)}</summary><div class="md">${blocs(dedans, base)}</div></details>`;
        } else {
          const cartes = []; let dansCode = false;
          dedans.forEach(x => {
            if(/^\s*```/.test(x)) dansCode = !dansCode;
            if(!dansCode && /^###\s/.test(x)) cartes.push([x]); else if(cartes.length) cartes[cartes.length-1].push(x);
          });
          h += `<div class="md-cartes">${cartes.map(c => `<div class="md-carte">${blocs(c, base)}</div>`).join("")}</div>`;
        }
      } else if((m = l.match(/^(#{1,4})\s+(.*)$/))){
        const n = Math.max(2, m[1].length); h += `<h${n}>${ligne(m[2], base)}</h${n}>`; i++;
      } else if(/^\s*---+\s*$/.test(l)){ h += "<hr>"; i++; }
      else if(/^\s*>/.test(l)){
        const q = []; while(i < L.length && /^\s*>/.test(L[i])) q.push(L[i++].replace(/^\s*>\s?/, ""));
        const t = q[0].match(/^\[!(\w+)\]\s*(.*)$/); const e = t && ENCADRES[t[1].toLowerCase()];
        if(e){ q[0] = t[2]; h += `<aside class="md-encadre ${e[0]}"><strong>${EN ? TITRES_EN[e[1]] : e[1]}</strong>${blocs(q, base)}</aside>`; }
        else h += `<blockquote>${blocs(q, base)}</blockquote>`;
      } else if(/^\s*\|/.test(l) && /^\s*\|[\s:|-]+\|?\s*$/.test(L[i+1] || "")){
        const tete = cellules(l); i += 2; const rangs = [];
        while(i < L.length && /^\s*\|/.test(L[i])) rangs.push(cellules(L[i++]));
        h += `<div class="tablewrap"><table class="modes plain"><thead><tr>${tete.map(c => `<th>${ligne(c, base)}</th>`).join("")}</tr></thead><tbody>${
          rangs.map(r => `<tr>${r.map(c => `<td>${ligne(c, base)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      } else if(estListe(l)){
        const bloc = [];
        while(i < L.length && (estListe(L[i]) || /^\s{2,}\S/.test(L[i])) && !/^\s*```/.test(L[i])) bloc.push(L[i++]);
        h += liste(bloc, base);
      } else if((m = l.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/))){
        h += `<figure class="md-image">${ligne(l.trim(), base)}${m[3] ? `<figcaption>${ech(m[3])}</figcaption>` : ""}</figure>`; i++;
      } else {
        const p = [l]; i++;
        while(i < L.length && L[i].trim() && !debutBloc(L[i])) p.push(L[i++]);
        h += `<p>${p.map(x => ligne(x.replace(/(\\| {2,})$/, ""), base) + (/(\\| {2,})$/.test(x) ? "<br>" : "")).join("\n")}</p>`;
      }
    }
    return h;
  }

  const brut = t => t.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[`*~]/g, "").trim();

  /* page = « rubrique/nom » ; texte = contenu du fichier .md. Tout est facultatif sauf le texte. */
  function lire(page, texte, langue){
    EN = langue === "en";
    let L = texte.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, "").split("\n");
    const tete = {};
    while(L.length && !L[0].trim()) L.shift();
    if(L[0] && L[0].trim() === "---"){
      const fin = L.findIndex((l, i) => i > 0 && l.trim() === "---");
      if(fin > 0){
        L.slice(1, fin).forEach(l => { const m = l.match(/^\s*([\wéè]+)\s*:\s*(.*?)\s*$/); if(m) tete[m[1].toLowerCase()] = m[2].replace(/^"(.*)"$/, "$1"); });
        L = L.slice(fin + 1);
      }
    }
    let titre = tete.titre;
    const t1 = L.findIndex(l => l.trim());
    if(t1 >= 0 && /^#\s/.test(L[t1])){ titre = titre || brut(L[t1].slice(2)); L.splice(t1, 1); }
    const nom = page.split("/").pop().replace(/[-_]+/g, " ");
    titre = titre || nom.charAt(0).toUpperCase() + nom.slice(1);
    const premier = L.find(l => l.trim() && !debutBloc(l) && !l.trim().startsWith("!")) || "";
    const resume = tete.resume || tete["résumé"] || brut(premier).slice(0, 160);
    const base = "rubriques/" + page.split("/")[0] + "/";
    const item = {
      page, md: true, label: titre, desc: resume, sample: tete.exemple || "",
      glyph: tete.pastille || titre.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 2).toUpperCase(),
      sub: tete.groupe || "", tags: (tete.tags || "").split(",").map(t => t.trim().toLowerCase().replace(/^#/, "").replace(/\s+/g, "-")).filter(Boolean), ordre: tete.ordre ? Number(tete.ordre) : 999,
      see: (tete.voir || "").split(",").map(s => s.trim()).filter(Boolean).map(p => [p, ""])
    };
    return {item, resume: tete.resume || tete["résumé"] || "", html: blocs(L, base)};
  }
  window.NetkitMD = {lire};
})();
