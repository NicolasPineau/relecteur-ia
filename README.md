# Relecteur d’IA

Dans chaque exercice, une IA a livré une application à partir d’une spécification. Vous êtes chef de projet : vous **acceptez** ou vous **refusez** la livraison, et vous justifiez votre décision.

**L’IA n’est pas autorisée** pendant ces exercices : c’est votre jugement qu’on évalue.

| Exercice | Énoncé | Le site livré |
|---|---|---|
| 1. Le bulletin météo | [ex1-meteo/enonce.md](ex1-meteo/enonce.md) | [ouvrir le site](https://nicolaspineau.github.io/relecteur-ia/ex1-meteo/livraison/) |
| 2. Les onglets de l’agence | [ex2-onglets/enonce.md](ex2-onglets/enonce.md) | [ouvrir le site](https://nicolaspineau.github.io/relecteur-ia/ex2-onglets/livraison/) |
| 3. Le formulaire de VéloCité | [ex3-formulaire/enonce.md](ex3-formulaire/enonce.md) | [ouvrir le site](https://nicolaspineau.github.io/relecteur-ia/ex3-formulaire/livraison/) |

## Comment travailler

1. Lisez l’énoncé, puis la spécification (`specification.md`) de l’exercice.
2. Ouvrez le site livré avec le lien ci-dessus : rien à installer.
3. Les fichiers de la livraison (code, message de l’IA) sont dans le dossier `livraison/` de chaque exercice. Les données viennent d’une API : pour l’exercice 1, son adresse est dans la spécification ; pour les exercices 2 et 3, ses réponses sont dans `livraison/api/`.
4. Pour modifier une réponse de l’API et voir ce que fait le site (exercice 2) : clonez le dépôt, modifiez le fichier JSON, puis lancez `npx serve` dans le dossier `livraison/`. Un double-clic sur `index.html` ne suffit pas : le navigateur bloque `fetch` sur un fichier local.

Vous rendez un **PV de recette** par exercice : copiez le modèle [`PV-recette.md`](PV-recette.md) et remplissez-le. Ce qu’il doit contenir est précisé à la fin de chaque énoncé.
