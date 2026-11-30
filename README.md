# NetKit SIO

Le kit réseau et système du labo SIO : adressage IPv4/IPv6, pare-feu nftables, Proxmox, VPN, glossaires Linux, PowerShell et Cisco.

> **Projet vibe codé.** Je ne suis pas développeur : NetKit SIO a été entièrement écrit par [Claude Code](https://claude.com/claude-code), l'assistant de programmation d'Anthropic, à partir de mes demandes en langage naturel. J'ai décrit ce que je voulais, testé et corrigé au fil de l'eau ; le code lui-même vient de l'IA. Vérifie les commandes avant de les lancer sur une vraie machine, et n'hésite pas à ouvrir une issue si quelque chose est faux.

## Organisation

```
netkit-sio/
├── index.html                 accueil : tuiles des rubriques, écran de chaque rubrique, recherche
├── assets/
│   ├── netkit.css             charte graphique (couleurs, polices, composants)
│   ├── netkit.js              code commun : barre du haut, recherche, découverte des rubriques, outils
│   ├── glossaire-data.js      commandes des glossaires (Linux, PowerShell, Cisco)
│   └── img/                   captures d'écran (données fictives ou floutées)
└── rubriques/
    ├── ipv4/
    │   ├── _rubrique.json     nom, couleur, description et ordre de la rubrique
    │   └── sous-reseau.html   une page par notion
    ├── ipv6/  filtrage/  dashboard/  glossaire/  vpn/  services/  proxmox/  prompts/
```

Les rubriques sont dans `rubriques/` et pas à la racine : un serveur web ne peut pas lister un dossier qui contient un `index.html`, il renvoie la page d'accueil à la place.

## Détection automatique

Rien à générer, aucun script à lancer. À l'ouverture, l'accueil lit la liste des dossiers de `rubriques/` fournie par le serveur web, puis :

- chaque dossier qui contient un `_rubrique.json` devient une rubrique ;
- chaque `.html` de ce dossier qui contient un bloc `<script type="application/json" id="netkit-meta">` devient une page.

Après un `git pull` sur le serveur, une nouvelle rubrique ou une nouvelle page apparaît toute seule, dans le menu comme dans la recherche.

**Condition** : le serveur web doit lister le contenu des dossiers (autoindex). En double-cliquant sur `index.html`, les pages s'ouvrent mais le menu reste vide : le navigateur interdit à une page locale de lire un dossier.

### nginx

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

### Apache

```apache
<Directory /var/www/netkit-sio/rubriques>
    Options +Indexes
</Directory>
<DirectoryMatch "/\.git">
    Require all denied
</DirectoryMatch>
```

### Mise à jour sur le serveur

```
cd /var/www/netkit-sio && git pull
```

## Ajouter une page

1. Copier une page existante de la même rubrique, par exemple `rubriques/proxmox/pbs-taches.html`, sous le nom de la notion : minuscules, tirets, sans accent (`rubriques/proxmox/haute-disponibilite.html`).
2. Modifier le bloc `netkit-meta` en haut du fichier :

```json
{
 "label": "Haute disponibilité",
 "glyph": "HA",
 "desc": "Ce que la tuile affiche sous le titre.",
 "sample": "un exemple d'une ligne",
 "sub": "Proxmox VE",
 "ordre": 40,
 "see": [["proxmox/pbs-taches", "Pourquoi ce lien est utile."]]
}
```

| Champ | Rôle |
|---|---|
| `label` | titre de la page et de sa tuile |
| `glyph` | 2 à 5 caractères affichés en grand sur la tuile |
| `desc`, `sample` | description et exemple d'une ligne sur la tuile |
| `sub` | sous-catégorie (facultatif) |
| `ordre` | position dans la rubrique (10, 20, 30…) |
| `see` | bloc « Voir aussi » en bas de la page : `[["rubrique/page", "pourquoi"]]` |

3. Remplacer le contenu de `<section class="view">` dans `<main>`. Garder `data-page="rubrique/nom-du-fichier"` sur `<body>`.
4. `git push`, puis `git pull` sur le serveur. La page apparaît.

## Ajouter une rubrique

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

`color` : bleu, violet, rouge, sarcelle, gris, rose, vert ou jaune (couleur de câble de la rubrique). `ordre` : position sur l'accueil ; garder la rubrique `prompts` en dernier. Facultatif : `"review": "À revoir"` (tuile orange), `"bottom": true` (rangée du bas).

## Règle des exemples

Toujours des données fictives : `192.168.50.0/24`, `172.16.150.0/24`, plages de documentation `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`, IPv6 `2001:db8::/32` ou `fd12:3456:789a::/48`, noms `pve-01`, `pbs-01`, `poste-labo-01`, `exemple.local`. Jamais une vraie adresse, un vrai nom de machine, un compte, un mot de passe ou une empreinte de certificat. Flouter les captures qui en montrent.

## Licence

Code et contenu sous [licence MIT](LICENSE) : tu peux les utiliser, les modifier et les redistribuer librement, en gardant la mention de copyright.
