# Site de Dhikr

Site vitrine de l'application Dhikr (FR / EN / AR, mise en page de droite à gauche pour l'arabe), en React + Vite.
Publié sur https://dhikr.io par GitHub Pages.

## Développer

```bash
npm install
npm run dev       # serveur local avec rechargement
npm run build     # produit dist/
npm run preview   # sert dist/ en local
```

## Contenu

- Textes des trois langues : `src/i18n/strings.json`.
- Liens Google Play / App Store et adresse de contact : `src/config.js`. À la sortie de l'application, renseigner
  les adresses et passer `live: true` ; les boutons affichent « Bientôt sur » tant que `live` vaut `false`.
- Pages : `index.html` → `src/pages/Home.jsx`, `privacy.html` → `src/pages/Privacy.jsx`.
  L'adresse de la politique de confidentialité à donner aux boutiques est `https://dhikr.io/privacy.html`.
- Composants : tasbih interactif (`Tasbih.jsx`), journée de prière animée (`DayCycle.jsx`),
  apparitions au défilement (`Reveal.jsx`). Les animations se coupent si le visiteur a demandé de réduire les animations.

## Publication

Chaque envoi sur `main` construit et publie le site (`.github/workflows/deploy.yml`).
Dans le dépôt GitHub : Settings › Pages › Source : **GitHub Actions**, puis Custom domain : `dhikr.io`
(le fichier `public/CNAME` le fixe déjà) et cocher **Enforce HTTPS** quand il est disponible.

DNS de dhikr.io chez le registraire :

| Type  | Nom | Valeur |
|-------|-----|--------|
| A     | @   | 185.199.108.153 |
| A     | @   | 185.199.109.153 |
| A     | @   | 185.199.110.153 |
| A     | @   | 185.199.111.153 |
| AAAA  | @   | 2606:50c0:8000::153 |
| AAAA  | @   | 2606:50c0:8001::153 |
| AAAA  | @   | 2606:50c0:8002::153 |
| AAAA  | @   | 2606:50c0:8003::153 |
| CNAME | www | `<utilisateur>.github.io` |

## Licences

Icônes Phosphor (MIT, `src/icons/PHOSPHOR_LICENSE.txt`). Polices Google Fonts sous licence SIL OFL.
Texte coranique : Tanzil.
