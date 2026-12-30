<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/banniere-sombre.svg">
    <img src="assets/readme/banniere-clair.svg" alt="NetKit SIO, le kit réseau et système du labo SIO" width="100%">
  </picture>
</p>

<p align="center">
  <strong>Les outils et aide-mémoire d'un labo réseau de BTS SIO, au même endroit.</strong><br>
  Calculer un sous-réseau, retrouver une MAC dans une IPv6, écrire un pare-feu nftables, relier Proxmox VE à un PBS,<br>
  monter un VPN IPsec, ou juste retrouver <em>la</em> commande Linux, PowerShell ou Cisco qu'on a oubliée.
</p>

<p align="center">
  <a href="LICENSE"><img alt="Licence MIT" src="https://img.shields.io/badge/licence-MIT-1f5fbf?style=flat-square"></a>
  <img alt="HTML, CSS et JavaScript sans dépendance" src="https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JS-sans%20d%C3%A9pendance-25803f?style=flat-square">
  <img alt="Node.js 18 ou plus" src="https://img.shields.io/badge/Node.js-18%2B-25803f?style=flat-square">
  <img alt="28 outils" src="https://img.shields.io/badge/outils-28-6a3fc7?style=flat-square">
  <img alt="Vibe codé avec Claude Code" src="https://img.shields.io/badge/vibe%20cod%C3%A9%20avec-Claude%20Code-b8357f?style=flat-square">
  <img alt="BTS SIO" src="https://img.shields.io/badge/BTS-SIO-a07800?style=flat-square">
</p>

> [!NOTE]
> **Projet vibe codé.** Je ne suis pas développeur : NetKit SIO a été entièrement écrit par [Claude Code](https://claude.com/claude-code), l'assistant de programmation d'Anthropic, à partir de mes demandes en langage naturel. J'ai décrit ce que je voulais, testé dans mon labo et fait corriger au fil de l'eau ; le code lui-même vient de l'IA.
> Vérifie les commandes avant de les lancer sur une vraie machine, et ouvre une issue si quelque chose est faux.

---

## Ce qu'il y a dedans

Chaque rubrique a la couleur d'un câble, comme dans une baie de brassage : on sait toujours où on est.

| | Rubrique | Outils |
|:-:|---|---|
| <img src="https://img.shields.io/badge/-%20%20%20-1f5fbf?style=flat-square" alt="" height="14"> | **IPv4** | Calculateur de sous-réseau : réseau, broadcast, plage d'hôtes, masque en binaire, type d'adresse |
| <img src="https://img.shields.io/badge/-%20%20%20-6a3fc7?style=flat-square" alt="" height="14"> | **IPv6** | EUI-64 (MAC ↔ IPv6) · Anonymisation (stable-privacy, adresses temporaires) · Analyse d'adresse · Quel gestionnaire réseau ? |
| <img src="https://img.shields.io/badge/-%20%20%20-c4302f?style=flat-square" alt="" height="14"> | **Filtrage** | Tables, chaînes et hooks nftables · Générateur de `/etc/nftables.conf` · ICMPv6 indispensable (RFC 4890) · Aide-mémoire `nft` |
| <img src="https://img.shields.io/badge/-%20%20%20-0f7f7b?style=flat-square" alt="" height="14"> | **Dashboard** | Voisins IPv6 : un tableau de bord dans le terminal qui dessine les machines du lien |
| <img src="https://img.shields.io/badge/-%20%20%20-5f6b77?style=flat-square" alt="" height="14"> | **Glossaire** | Linux, PowerShell et Cisco IOS : « à retenir absolument » et « commandes utiles », avec recherche et bouton Copier |
| <img src="https://img.shields.io/badge/-%20%20%20-b8357f?style=flat-square" alt="" height="14"> | **VPN** | IPsec pfSense (Remote Gateway) · FortiGate (Policy & Routing), avec schémas · Tester un VPN site-à-site (ping, MTU, services, transfert, flux interdits, coupure et relance) |
| <img src="https://img.shields.io/badge/-%20%20%20-1f5fbf?style=flat-square" alt="" height="14"> | **Accès admin** | Bastion SSH et ProxyJump : `ssh -J`, PermitOpen, qui bloque quoi (bastion, pare-feu, cible), schéma des 4 cas, pièges du shell et des groupes, droits par groupes AD (SSSD) |
| <img src="https://img.shields.io/badge/-%20%20%20-25803f?style=flat-square" alt="" height="14"> | **Services** | Nextcloud : changer l'IP du serveur LDAP sans tout casser |
| <img src="https://img.shields.io/badge/-%20%20%20-a07800?style=flat-square" alt="" height="14"> | **Proxmox** | Ajouter un stockage PBS · Un utilisateur par entreprise (namespaces, droits) · Prune, GC, Verify et Sync · Console xterm.js pour les VM Linux (avec script) |
| <img src="https://img.shields.io/badge/-%20%20%20-0f7f7b?style=flat-square" alt="" height="14"> | **Stockage** | Les niveaux de RAID (0, 1, 5, 6, 10, RAIDZ) et leurs équivalents ZFS dans Proxmox, avec un calculateur de capacité |

Et en bas de l'accueil, des **prompts prêts à copier** pour faire ajouter un outil par une IA en respectant la structure du projet.

## Aperçu

Les notions qui se comprennent mieux en image ont leur schéma, lisible en thème clair comme en sombre :

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/schema-vpn-sombre.svg">
    <img src="assets/readme/schema-vpn-clair.svg" alt="Schéma : deux sites reliés par un tunnel IPsec entre leurs WAN ; chaque pfSense met le WAN de l'autre dans Remote Gateway" width="100%">
  </picture>
  <br><sub>Rubrique VPN : ce que chaque pfSense met dans <em>Remote Gateway</em>.</sub>
</p>

## Pourquoi c'est pratique

- **Tout se relie.** Chaque outil se termine par un bloc *Voir aussi* : le générateur nftables renvoie vers *ICMPv6 indispensable*, le stockage PBS vers la page des droits par entreprise, etc.
- **Une recherche pour tout** (touche <kbd>/</kbd>) : un outil, un titre de section, une commande, ou un message d'erreur comme `403 Forbidden`.
- **Des exemples déjà remplis.** Chaque outil s'ouvre sur un cas réaliste ; il suffit de remplacer les valeurs.
- **Rien ne part sur Internet.** Les calculs se font dans le navigateur, sans compte ni traceur.
- **Thème clair et sombre**, utilisable sur téléphone.
- **Que des données fictives.** Adresses de documentation, noms génériques, captures floutées : rien d'un vrai réseau.

## Comment ça marche

Pas de framework, pas de compilation, aucune dépendance. `serveur.js` (Node.js seul) sert les fichiers et liste les dossiers ; l'accueil **découvre tout seul** les rubriques en lisant ces listes :

```mermaid
flowchart LR
    A["index.html"] -->|lit la liste de| B["rubriques/"]
    B --> C["ipv4/ · ipv6/ · proxmox/ …"]
    C -->|_rubrique.json| D["une tuile de rubrique"]
    C -->|"page.html + netkit-meta"| E["une tuile<br>+ entrées de recherche"]
    C -->|"fiche.md"| F["markdown.js<br>convertit en HTML dans le navigateur"]
    F --> E
```

### Deux formats : HTML et Markdown

Une page peut être écrite **en HTML ou en Markdown**, et une même rubrique peut mélanger les deux. C'est voulu : les outils (calculateurs, générateurs) ont besoin de HTML, une fiche de cours n'a besoin que de texte.

| | Page HTML | Fiche Markdown |
|---|---|---|
| Fichier | `rubriques/<rubrique>/nom.html` | `rubriques/<rubrique>/nom.md` |
| Affichée par | elle-même | `fiche.html?p=<rubrique>/nom` |
| Titre, tags, ordre… | bloc `netkit-meta` | lignes entre `---` en haut du fichier (facultatif) |
| Guide | [Ajouter une page HTML](AJOUTER-UNE-PAGE-HTML.md) | [Ajouter une fiche Markdown](AJOUTER-UNE-FICHE.md) |

Le fichier `.md` n'est jamais transformé en fichier `.html` : la conversion se fait à l'affichage. Menu, recherche et tags marchent pareil pour les deux. Seule règle : pas de `nom.html` et de `nom.md` avec le même nom dans une même rubrique.

Résultat : on ajoute une page, on fait `git pull` sur le serveur, elle apparaît. Dans le menu comme dans la recherche, sans redémarrer.

```
netkit-sio/
├── serveur.js                 serveur Node.js (npm start), sans dépendance
├── package.json
├── index.html                 accueil, écrans de rubrique, recherche
├── fiche.html                 affiche les fiches Markdown
├── assets/
│   ├── netkit.css             charte graphique
│   ├── netkit.js              code commun : barre, recherche, découverte, outils
│   ├── markdown.js            convertit les fiches .md en HTML
│   ├── glossaire-data.js      commandes Linux, PowerShell et Cisco
│   └── img/                   captures (fictives ou floutées)
└── rubriques/
    ├── ipv4/
    │   ├── _rubrique.json     nom, couleur, description, ordre
    │   └── sous-reseau.html   une page HTML par notion
    ├── fiches/
    │   ├── _modele.md         modèle à copier
    │   └── trucs-qu-on-oublie.md   une fiche Markdown
    └── ipv6/  filtrage/  dashboard/  glossaire/  vpn/  services/  proxmox/  prompts/
```

> [!IMPORTANT]
> Les rubriques sont dans `rubriques/` et pas à la racine : un serveur web ne liste pas un dossier qui contient un `index.html`. Et en double-cliquant sur `index.html`, les pages s'ouvrent mais le menu reste vide, car le navigateur interdit à une page locale de lire un dossier : lance `npm start`.

## Lancer avec Node.js

Il faut **Node.js 18 ou plus récent**. Rien à installer d'autre (`npm install` n'est pas nécessaire).

```bash
git clone https://github.com/bideur2006-code/netkit-sio.git
cd netkit-sio
npm start                          # http://localhost:8080
PORT=3000 npm start                # autre port
HOTE=127.0.0.1 npm start           # seulement depuis la machine (derrière un reverse proxy)
```

Mise à jour : `git pull`. Les pages ajoutées apparaissent sans redémarrer le serveur.

<details>
<summary><strong>Service systemd (démarrage automatique sur une VM)</strong></summary>

`/etc/systemd/system/netkit-sio.service` :

```ini
[Unit]
Description=NetKit SIO
After=network.target

[Service]
WorkingDirectory=/opt/netkit-sio
ExecStart=/usr/bin/node serveur.js
Environment=PORT=8080
DynamicUser=yes
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

```bash
sudo git clone https://github.com/bideur2006-code/netkit-sio.git /opt/netkit-sio
sudo systemctl daemon-reload && sudo systemctl enable --now netkit-sio
```

Derrière nginx, il suffit d'un `proxy_pass http://127.0.0.1:8080;`.
</details>

## Ou avec un serveur web classique

```bash
git clone https://github.com/bideur2006-code/netkit-sio.git /var/www/netkit-sio
```

Il faut seulement que le serveur web **liste le dossier `rubriques/`** (autoindex). Mise à jour : `cd /var/www/netkit-sio && git pull`.

<details>
<summary><strong>nginx</strong></summary>

```nginx
server {
    listen 80;
    server_name netkit.exemple.local;
    root /var/www/netkit-sio;
    index index.html;

    location /rubriques/ {
        autoindex on;                 # indispensable à la détection automatique
    }
    location ~ /\.git {
        deny all;                     # ne pas publier l'historique git
    }
}
```
</details>

<details>
<summary><strong>Apache</strong></summary>

```apache
<Directory /var/www/netkit-sio/rubriques>
    Options +Indexes
</Directory>
<DirectoryMatch "/\.git">
    Require all denied
</DirectoryMatch>
```
</details>

## Tags

Chaque page a des tags (`"tags": [...]` dans `netkit-meta`, ligne `tags: a, b` en tête d'une fiche Markdown) : ils s'affichent sur la page et se cherchent avec `#tag`.

## Français et anglais

Le bouton **EN / FR** en haut de chaque page change la langue (ou `?lang=en` dans l'adresse). La traduction des pages et du glossaire est dans `assets/en.js`, chargé seulement en anglais. Un texte absent de ce fichier reste en français : après avoir modifié un paragraphe, mets à jour son entrée (la clé est le texte français). Les fiches Markdown se traduisent avec un fichier `ma-fiche.en.md`.

## Contribuer

Deux guides, selon ce que tu veux ajouter :

- **[Ajouter une fiche Markdown](AJOUTER-UNE-FICHE.md)** : un cours, une procédure, des commandes. Pas besoin de savoir coder, il y a un [modèle à copier](rubriques/fiches/_modele.md).
- **[Ajouter une page HTML](AJOUTER-UNE-PAGE-HTML.md)** : un outil avec des champs à remplir ou un calcul.

<details>
<summary><strong>Ajouter une rubrique</strong></summary>

Créer `rubriques/<id>/_rubrique.json` :

```json
{
  "label": "Windows Server",
  "mark": "WS",
  "color": "bleu",
  "desc": "Active Directory, DNS, DHCP et GPO.",
  "ordre": 85
}
```

`color` : `bleu`, `violet`, `rouge`, `sarcelle`, `gris`, `rose`, `vert` ou `jaune`. Garder `prompts` en dernier.
Facultatif : `"review": "À revoir"` (tuile orange), `"bottom": true` (rangée du bas).
</details>

<details>
<summary><strong>Règle des exemples fictifs</strong></summary>

Toujours : `192.168.50.0/24`, `172.16.150.0/24`, plages de documentation `192.0.2.0/24` · `198.51.100.0/24` · `203.0.113.0/24`, IPv6 `2001:db8::/32` ou `fd12:3456:789a::/48`, noms `pve-01`, `pbs-01`, `poste-labo-01`, `exemple.local`.
Jamais une vraie adresse, un vrai nom de machine, un compte, un mot de passe ou une empreinte de certificat. Flouter les captures qui en montrent.
</details>

## Licence

[MIT](LICENSE) : utilise, modifie et redistribue librement, en gardant la mention de copyright.

<p align="center"><sub>Fait pour le labo SIO · vibe codé avec <a href="https://claude.com/claude-code">Claude Code</a></sub></p>
