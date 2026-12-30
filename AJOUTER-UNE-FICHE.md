# Ajouter une fiche Markdown, sans savoir coder

Une fiche est un simple fichier texte qui finit par `.md`. Il apparaît tout seul dans le menu et dans la recherche.

> [!NOTE]
> NetKit SIO accepte **deux formats** : les fiches Markdown (`.md`, ce guide) et les pages HTML (`.html`). On peut mélanger les deux dans une même rubrique. Pour un outil avec des champs à remplir ou un calcul, il faut une page HTML : [Ajouter une page HTML](AJOUTER-UNE-PAGE-HTML.md).

## En 4 étapes

1. Ouvre le modèle : [`rubriques/fiches/_modele.md`](rubriques/fiches/_modele.md) et copie tout son contenu (bouton « Copy raw file »).
2. Dans le dossier `rubriques/fiches/`, crée un nouveau fichier (sur GitHub : **Add file → Create new file**).
3. Donne-lui un nom en minuscules, avec des tirets et sans accent : `monter-un-partage.md`.
4. Colle le modèle, remplace le texte, enregistre (**Commit changes**). Sur GitHub, si tu n'as pas les droits sur le dépôt, il te proposera d'envoyer une *pull request* : accepte.

Sur le serveur, `git pull` suffit ensuite à la publier.

Le strict minimum, c'est ça :

```markdown
# Mon titre

Mon texte.
```

## Ce qu'on peut écrire

| Pour obtenir | On écrit |
|---|---|
| un titre de partie | `## Titre` (et `###` pour une sous-partie) |
| **gras**, *italique* | `**gras**`, `*italique*` |
| une liste | `- un élément` ou `1. une étape` |
| une commande avec bouton « Copier » | trois accents graves <code>```</code> avant et après |
| un lien | `[texte](https://adresse)` |
| un lien vers une autre fiche | `[texte](autre-fiche.md)` |
| une image | `![description](images/schema.png "légende")` |
| un schéma draw.io | `![description](images/reseau.drawio.svg "légende")` |
| une touche du clavier | `<kbd>Ctrl</kbd>` |
| un encadré | `> [!TIP]` puis `> le texte` (aussi `NOTE`, `IMPORTANT`, `WARNING`, `CAUTION`) |
| des cartes côte à côte | `:::cartes`, puis un `### Titre` par carte, puis `:::` |
| un bloc à déplier | `:::plier Titre`, le contenu, puis `:::` |
| un tableau | voir le modèle |

GitHub affiche presque tout pareil ; seules les lignes `:::` y restent visibles.

## Les réglages en haut du fichier (facultatifs)

```markdown
---
pastille: SSH            (2 à 5 caractères sur la tuile)
resume: Une phrase.      (sous le titre et sur la tuile)
ordre: 20                (petit nombre = affiché en premier)
groupe: Linux            (regroupe les fiches d'une même rubrique)
tags: linux, dns         (affichés sur la fiche, à chercher avec #dns)
voir: vpn/ipsec-pfsense  (liens « Voir aussi », séparés par des virgules)
---
```

## Ajouter une image

Mets le fichier dans `rubriques/fiches/images/` (sur GitHub : **Add file → Upload files**), puis écris
`![description](images/nom-du-fichier.png)`.

**Avant d'envoyer une capture d'écran**, vérifie qu'on n'y voit ni mot de passe, ni vraie adresse IP, ni nom de personne : le dépôt est public.

## Ajouter un schéma draw.io

1. Dessine le schéma sur [app.diagrams.net](https://app.diagrams.net) (ou l'application draw.io).
2. **Fichier → Exporter en tant que → SVG**, et laisse coché **Inclure une copie de mon diagramme** : on pourra le rouvrir et le modifier.
3. Nomme-le `quelque-chose.drawio.svg`, mets-le dans `rubriques/fiches/images/`.
4. Dans la fiche : `![Ce que montre le schéma](images/quelque-chose.drawio.svg "Légende")`.

Il s'affiche sur fond blanc (lisible aussi en thème sombre) et s'ouvre en grand d'un clic. Exemple : [`exemple-reseau.drawio.svg`](rubriques/fiches/images/exemple-reseau.drawio.svg).

## Version anglaise (facultative)

À côté de `ma-fiche.md`, crée `ma-fiche.en.md` avec le texte en anglais : il s'affiche quand le site est en anglais. Sans lui, la fiche reste en français.

## Ranger ailleurs que dans « Fiches & astuces »

Le même fichier `.md` marche dans n'importe quel dossier de `rubriques/` (`proxmox/`, `vpn/`…), à côté des pages HTML.

Attention aux images : `images/…` désigne le dossier `images/` **de la même rubrique**. Pour une fiche dans `rubriques/proxmox/`, mets l'image dans `rubriques/proxmox/images/`, ou écris `../fiches/images/nom-du-fichier.png` si elle est restée dans `fiches/`.

## Voir sa fiche avant de l'envoyer

Avec [Node.js](https://nodejs.org) installé : `npm start` dans le dossier du projet, puis ouvre <http://localhost:8080>.
