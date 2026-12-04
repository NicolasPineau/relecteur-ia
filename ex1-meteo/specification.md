# MétéoNord — Bulletin hebdomadaire

**Spécifications fonctionnelles** · v1.2 · rédigées par Claire Vasseur, cheffe de projet

## 1. Contexte

MétéoNord publie chaque samedi un bulletin pour la semaine à venir. Le contenu est produit par un service météo partenaire et livré par une API. Notre site se contente de l'afficher : nous ne produisons ni les images ni les commentaires.

## 2. Source des données

- Une seule adresse : `https://nicolaspineau.github.io/meteonord-api/bulletin.json` (ouvrez-la dans votre navigateur pour voir le bulletin de la semaine).
- Le bulletin contient un nom de région, la semaine couverte, une date de mise à jour et une liste de **blocs**.
- Chaque bloc contient : un identifiant, un titre, une image (graphique ou carte) et un commentaire. Le commentaire est rédigé par un météorologue **pour expliquer l'image** qu'il accompagne.
- Le partenaire envoie en général une vingtaine de blocs. Leur nombre peut varier d'une semaine à l'autre.

## 3. Exigences

| Réf. | Exigence |
|---|---|
| EF-01 | L'en-tête affiche le nom de la région et la semaine couverte. |
| EF-02 | Les blocs s'affichent dans l'ordre de l'API, sous forme de cartes : l'image en haut, puis le titre, puis le commentaire. |
| EF-03 | Les cartes forment une grille régulière : 3 colonnes sur grand écran, 1 colonne sur téléphone. |
| EF-04 | Le pied de page affiche la date de mise à jour, au format « samedi 6 décembre à 17:30 ». |
| EF-05 | Si l'API ne répond pas, la page affiche un message clair à la place des blocs (pas de page blanche). |
| ENF-01 | Les images ont un texte alternatif (le titre du bloc). |
| ENF-02 | La page reste fluide avec 30 blocs : les images sont chargées à la demande (lazy loading). |
| ENF-03 | Charte graphique : bleu MétéoNord `#2f6fdb`, police Inter, cartes blanches à coins arrondis. |

## 4. Hors périmètre

La production des contenus, leur correction et leur traduction sont de la responsabilité du partenaire.
