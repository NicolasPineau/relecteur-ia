# Nouvelle page d'accueil — livraison

La page d'accueil est prête et conforme aux spécifications v2.0. ✅

## Ce qui a été fait

- **EF-01** : accroche et sous-titre chargés depuis l'API d'accueil (`accueil.json`).
- **EF-02 / EF-03** : deux onglets « Acheter » et « Louer » ; « Acheter » est sélectionné à l'arrivée.
- **EF-04 / EF-05** : cartes complètes, prix formatés à la française (`349 000 €`, `690 € / mois`), accord de « pièce(s) ».
- **EF-06** : compteur « N biens disponibles ».
- **ENF-01** : les onglets chargent leurs biens avec `fetch`, sans rechargement.
- **ENF-02** : charte respectée.

## Qualité

- Les onglets sont décrits dans une constante `ONGLETS`, en haut de `app.js` : leur libellé et l'adresse de l'API associée sont faciles à retrouver et à modifier.
- Accessibilité : `role="tablist"`, `role="tab"`, `aria-selected`.
- Erreurs réseau gérées : un message s'affiche à la place des cartes.
- Les textes venant de l'API sont insérés avec `textContent`.

## Lancer le projet

Live Server (VS Code), ou `npx serve` dans le dossier `livraison`.
