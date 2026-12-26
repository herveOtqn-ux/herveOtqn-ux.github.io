# Plume

Correcteur d'orthographe et de grammaire en français. Il met aussi le texte en page (courrier ou annonce).

**Ouvrir l'appli : https://herveotqn-ux.github.io/plume/**

- Gratuit, sans compte et sans publicité.
- Marche sans Internet après la première ouverture.
- Le texte reste sur l'appareil : la page n'a pas le droit de l'envoyer ailleurs.

## Installer

- **Chrome ou Edge (Mac, Windows)** : ouvrir l'appli, puis cliquer sur « Installer ».
- **Safari (Mac)** : menu Fichier, puis « Ajouter au Dock ».
- **Android (Chrome)** : cliquer sur « Installer », ou menu ⋮ puis « Ajouter à l'écran d'accueil ».

## Code source

`index.html` contient toute l'appli. Le dossier `source` contient de quoi le reconstruire :

- `core.js`, `gram.js`, `union.js`, `inflate.js` : le moteur ; `ui.html` : l'écran.
- `lex.raw.gz`, `wei.bin.gz`, `h.json` : le dictionnaire et le modèle de contexte (à décompresser avant).
- `lexique.py`, `lexique-compact.py`, `mk.js`, `tr.c` : la fabrication de ces données.
- `construire.py`, puis `version-web.py` : l'assemblage. Adapter les chemins de dossiers.

Les règles de grammaire viennent de Grammalecte 2.3.0, sans modification, construit avec `python3 make.py fr -d -js`
depuis https://github.com/Pofilo/grammalecte (révision `08511c222029b3be20bf547563315d10fb48d44b`).

## Licence

Plume est distribué sous licence [GNU GPL v3](LICENSE.txt), car il inclut [Grammalecte](https://grammalecte.net), d'Olivier R. et ses contributeurs.
Le dictionnaire est dérivé du lexique français de Grammalecte (MPL 2.0). Le modèle de contexte a été calculé à partir de citations du Wiktionnaire.
