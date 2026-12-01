// Calculateur de capacité RAID (NetKit SIO)
(function () {
  const N = document.getElementById('raidN'), T = document.getElementById('raidT'), out = document.getElementById('raidOut');
  const NIV = [
    { nom: 'RAID 0', min: 2, cap: n => n, pannes: () => '0' },
    { nom: 'RAID 1', min: 2, cap: () => 1, pannes: n => String(n - 1) },
    { nom: 'RAID 5 / RAIDZ-1', min: 3, cap: n => n - 1, pannes: () => '1' },
    { nom: 'RAID 6 / RAIDZ-2', min: 4, cap: n => n - 2, pannes: () => '2' },
    { nom: 'RAID 10', min: 4, pair: true, cap: n => n / 2, pannes: n => '1 (jusqu’à ' + n / 2 + ')' },
    { nom: 'RAIDZ-3', min: 5, cap: n => n - 3, pannes: () => '3' },
  ];
  const fmt = x => (Math.round(x * 100) / 100).toLocaleString('fr-FR') + ' To';
  function calc() {
    const n = parseInt(N.value, 10), t = parseFloat(String(T.value).replace(',', '.'));
    if (!(n >= 1 && n <= 64) || !(t > 0)) {
      out.innerHTML = '<p class="err">Entre un nombre de disques entre 1 et 64 et une taille positive (ex. 4 ou 1,92).</p>';
      return;
    }
    let rows = '';
    for (const L of NIV) {
      const ok = n >= L.min && (!L.pair || n % 2 === 0);
      if (ok) {
        const c = L.cap(n) * t, eff = Math.round(L.cap(n) / n * 100);
        rows += `<tr><td><strong>${L.nom}</strong></td><td>${fmt(c)}<span class="sub">${eff} % de la place</span></td><td>${L.pannes(n)}</td></tr>`;
      } else {
        rows += `<tr><td><strong>${L.nom}</strong></td><td colspan="2"><span class="sub">impossible : ${L.min} disques minimum${L.pair ? ', en nombre pair' : ''}</span></td></tr>`;
      }
    }
    out.innerHTML = `<div class="panel-head"><span class="eyebrow">Résultat</span><h2>${n} × ${fmt(t)} = ${fmt(n * t)} bruts</h2></div>
      <div class="tablewrap"><table class="modes plain" style="min-width:0"><thead><tr><th>Niveau</th><th>Capacité utile</th><th>Pannes supportées</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  N.addEventListener('input', calc); T.addEventListener('input', calc);
  document.querySelectorAll('.chip[data-n]').forEach(b => b.addEventListener('click', () => { N.value = b.dataset.n; T.value = b.dataset.t; calc(); }));
  calc();
})();
