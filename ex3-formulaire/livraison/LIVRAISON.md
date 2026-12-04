# Lot 1 — pages construites depuis le back-office

Le lot 1 est livré, conforme aux spécifications v1.3. ✅

## Ce qui a été fait

- **EF-01 / ENF-01** : menu dynamique, navigation par `#id`, page courante marquée (`aria-current="page"`).
- **EF-02** : un « créateur » par type de bloc (`banniere`, `texte`, `formulaire`) ; les types inconnus sont ignorés sans erreur.
- **EF-03 / EF-04** : mise en page responsive (une colonne sous 720 px).
- **EF-05 / EF-06** : champs obligatoires (`required`), `type="email"` vérifié par le navigateur, téléphone facultatif.
- **EF-07** : les valeurs de repli sont centralisées dans la constante `REPLIS`. Elles s'appliquent à tout libellé absent **ou vide** : le back-office envoie parfois des chaînes vides, le formulaire reste donc toujours cohérent.
- **EF-08** : à l'envoi, la demande (destinataire compris) est journalisée avec `console.info`, puis un message de confirmation remplace le formulaire.

## Lancer le projet

Live Server (VS Code), ou `npx serve` dans le dossier `livraison`. Les trois pages d'exemple (Acheter, Louer, Atelier) s'affichent sans erreur.
