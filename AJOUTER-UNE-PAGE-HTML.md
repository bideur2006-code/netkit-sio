# Ajouter une page HTML

NetKit SIO accepte **deux formats**, côte à côte dans les mêmes rubriques :

| | Fiche Markdown (`.md`) | Page HTML (`.html`) |
|---|---|---|
| Pour | un cours, une procédure, une liste de commandes | un outil : calculateur, générateur, champs à remplir |
| Il faut savoir | écrire du texte | un peu de HTML, et du JavaScript si la page calcule |
| Guide | [Ajouter une fiche Markdown](AJOUTER-UNE-FICHE.md) | celui-ci |

Dans le doute, prends le Markdown. Les deux apparaissent tout seuls dans le menu et dans la recherche.

## En 5 étapes

1. **Copie une page existante**, par exemple [`rubriques/filtrage/icmpv6.html`](rubriques/filtrage/icmpv6.html), dans le dossier de ta rubrique. Nom en minuscules, avec des tirets et sans accent : `rubriques/proxmox/haute-disponibilite.html`.
2. **En haut du fichier**, change `<title>`, puis `description`, `og:title` et `og:description` (l'aperçu quand on partage le lien).
3. **Remplis le bloc `netkit-meta`** (voir plus bas). Sans lui, la page n'apparaît pas dans le menu.
4. **Sur `<body>`**, mets `data-page="proxmox/haute-disponibilite"` : la rubrique, puis le nom du fichier sans `.html`. Mets la même chose dans `data-view`, sur `<section class="view">`.
5. **Remplace le contenu de `<section class="view">`**. Ne touche ni à la barre du haut, ni au pied de page, ni aux deux scripts à la fin.

Sur le serveur, `git pull` suffit ensuite à la publier.

## Le bloc `netkit-meta`

```html
<script type="application/json" id="netkit-meta">
{
 "label": "Haute disponibilité",
 "glyph": "HA",
 "desc": "Ce que la tuile affiche sous le titre.",
 "sample": "un exemple d'une ligne",
 "sub": "Proxmox VE",
 "ordre": 40,
 "tags": ["proxmox", "cluster"],
 "see": [["proxmox/pbs-taches", "Pourquoi ce lien est utile."]]
}
</script>
```

| Champ | Rôle | Équivalent dans une fiche `.md` |
|---|---|---|
| `label` | titre de la tuile | `# Titre` |
| `glyph` | 2 à 5 caractères affichés en grand sur la tuile | `pastille` |
| `desc` | phrase de la tuile | `resume` |
| `sample` | exemple d'une ligne | `exemple` |
| `sub` | sous-catégorie (facultatif) | `groupe` |
| `ordre` | position dans la rubrique (10, 20, 30…) | `ordre` |
| `tags` | tags, à chercher avec `#tag` | `tags` |
| `see` | bloc « Voir aussi » : `[["rubrique/page", "pourquoi"]]` | `voir` |

C'est du JSON : guillemets droits `"`, une virgule entre deux lignes, **pas de virgule après la dernière**. Une erreur ici fait disparaître la page du menu (le navigateur affiche `netkit-meta invalide` dans sa console, touche <kbd>F12</kbd>).

## Un contenu de départ

```html
<section class="view" data-view="proxmox/haute-disponibilite">
  <header>
    <span class="eyebrow">Proxmox</span>
    <h1>Haute disponibilité</h1>
    <p class="lede">À quoi sert cette page, en une ou deux phrases.</p>
  </header>

  <section class="cfg">
    <div class="panel-head"><span class="eyebrow">Étape 1</span><h2>Voir l'état du cluster</h2></div>
    <div class="code"><button class="copy">Copier</button><pre>ha-manager status</pre></div>
    <p class="note">Une précision en petit.</p>
    <p class="callout">Un piège à éviter.</p>
  </section>
</section>
```

Le bouton « Copier » marche tout seul. Pour les couleurs, utilise seulement les variables du site (`var(--accent)`, `var(--muted)`…) : elles suivent le thème clair ou sombre.

## Ajouter du JavaScript

Mets-le dans un `<script>` **après** `netkit.js`, en bas de la page. Pour un exemple complet, regarde [`raid.html`](rubriques/stockage/raid.html) et [`raid.js`](rubriques/stockage/raid.js).

## Version anglaise (facultative)

Ajoute `"en": {"label": "…", "desc": "…"}` dans `netkit-meta`, et la traduction des textes dans `assets/en.js`. Un texte non traduit reste en français.

## Avant d'envoyer

- Regarde le résultat : `npm start` dans le dossier du projet, puis <http://localhost:8080>.
- Le dépôt est public : ni mot de passe, ni vraie adresse IP, ni nom de personne.
