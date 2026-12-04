# Site de Dhikr

Site vitrine de l'application Dhikr (FR / EN / AR, mise en page de droite à gauche pour l'arabe), en React + Vite.
Publié par GitHub Pages.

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
  L'adresse de la politique de confidentialité à donner aux boutiques est `<adresse du site>/privacy.html`.
- Composants : tasbih interactif (`Tasbih.jsx`), journée de prière animée (`DayCycle.jsx`),
  apparitions au défilement (`Reveal.jsx`). Les animations se coupent si le visiteur a demandé de réduire les animations.

## Publication

Chaque envoi sur `main` construit et publie le site (`.github/workflows/deploy.yml`).
Dans le dépôt GitHub : Settings › Pages › Source : **GitHub Actions**.

Les chemins sont relatifs (`base: './'`) : le site fonctionne à n'importe quelle adresse.

- Dépôt `dhikr-site` → `https://<utilisateur>.github.io/dhikr-site/`
- Dépôt `<utilisateur>.github.io` → `https://<utilisateur>.github.io/`
- Nom de domaine personnel (à acheter chez un registraire : GitHub n'en vend pas) : Settings › Pages ›
  Custom domain, puis chez le registraire quatre enregistrements A vers 185.199.108.153, 185.199.109.153,
  185.199.110.153, 185.199.111.153, et `www` en CNAME vers `<utilisateur>.github.io`.

## Licences

Icônes dessinées pour le site (`src/icons/`, style inspiré de l'art islamique). Logos Google Play et Apple : marques de
leurs sociétés, utilisés uniquement pour renvoyer vers les fiches de l'application. Polices Google Fonts sous licence SIL OFL.
Texte coranique : Tanzil.
