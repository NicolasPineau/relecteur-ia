# Relecteur d'IA — 3. Le formulaire de VéloCité

Vous êtes chef de projet chez VéloCité, un vendeur de vélos électriques. Sonia a écrit la spécification du lot 1, en essayant de penser à tout. Un développeur l'a fait réaliser par une IA. Avant la mise en ligne, **vous acceptez ou vous refusez la livraison**.

**L'IA n'est pas autorisée** pendant cet exercice.

## Ce que vous avez

- `specification.md` : la spécification de Sonia ;
- `livraison/` : le site livré et le message de l'IA (`LIVRAISON.md`) ;
- l'API du back-office, avec les pages saisies par le marketing : son adresse est dans la spécification ;
- `livraison/ECHANGES.md` : pour une fois, le développeur vous a transmis un extrait de sa conversation avec l'IA.

## Ce que vous faites

1. Lisez la spécification.
2. Lancez le site et visitez **chaque** page. Essayez les formulaires (ouvrez la console avant d'envoyer).
3. Comparez ce que vous voyez avec ce que le marketing a saisi (les fichiers `pages/<id>.json` de l'API).
4. Demandez-vous, pour chaque page : est-ce ce que le marketing voulait ? Est-ce ce que la spécification voulait dire ?
5. Lisez l'extrait de conversation. Qui a décidé quoi ?

## Ce que vous rendez

Un PV de recette, sur le modèle [`PV-recette.md`](../PV-recette.md). Il doit faire apparaître :

- votre décision : **Accepté** ou **Refusé** ;
- la page concernée, ce que vous avez observé, et ce que cela coûtera à VéloCité si on met en ligne ;
- ce qu'il faut changer, et où : dans le code, dans la spécification, ou les deux ;
- ce que vous dites à Karim, le développeur, sur sa façon de travailler avec l'IA.
