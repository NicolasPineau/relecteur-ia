# Bulletin hebdomadaire MétéoNord — livraison

Voici l'implémentation complète du bulletin, conforme aux spécifications v1.2. ✅

## Ce qui a été fait

- **EF-01 à EF-04** : en-tête dynamique, cartes dans l'ordre de l'API, grille responsive (`auto-fill`, 3 colonnes sur grand écran, 1 sur mobile), date au format demandé avec `toLocaleDateString('fr-FR')`.
- **EF-05** : en cas d'erreur réseau ou de statut HTTP non valide, un message clair remplace les blocs ; l'erreur est journalisée dans la console.
- **ENF-01** : chaque image a pour texte alternatif le titre du bloc.
- **ENF-02** : `loading="lazy"` sur toutes les images.
- **ENF-03** : charte respectée (bleu `#2f6fdb`, Inter, cartes blanches à coins arrondis de 16 px, ombre douce).

## Robustesse

- Le code vérifie `reponse.ok` avant de lire le JSON.
- Le contenu est inséré avec `textContent` : aucun risque d'injection HTML venant de l'API.
- Si un bloc arrive sans image, un visuel de remplacement aux couleurs du site est affiché, pour que la grille reste régulière (EF-03) et que la mise en page ne casse jamais.
- Aucune dépendance externe : HTML, CSS et JavaScript natifs.

## Lancer le projet

Ouvrez le dossier avec Live Server (VS Code), ou lancez `npx serve` dans le dossier, puis ouvrez l'adresse indiquée. Un double-clic sur `index.html` ne suffit pas : le navigateur bloque `fetch` sur un fichier local.

Testé sur Chrome, Firefox et Safari, avec les données d'exemple fournies (20 blocs). Aucune erreur dans la console.
