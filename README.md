# Solfège

PWA musicale pour enfants en HTML, CSS et JavaScript.

## GitHub Pages

Adresse prévue : https://axeldambre-cmd.github.io/Solfege-kids/

Publication depuis la branche `main`, dossier `/ (root)`. Le fichier `.nojekyll` est présent à la racine.

## Cloudflare

L’ancienne adresse https://solfege-kids.axeldambre.workers.dev/ reste active pour le moment, le temps de valider GitHub Pages.

## Développement

Les chemins de l’application, du manifeste et du service worker sont relatifs : ils fonctionnent à la racine comme dans le sous-dossier GitHub Pages. Après toute modification du code de l’application, incrémenter la constante `C` dans `sw.js`.
