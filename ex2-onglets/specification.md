# Maison Picarde — Nouvelle page d'accueil

**Spécifications fonctionnelles** · v2.0 · rédigées par Julien Morel, chef de projet

## 1. Objectif

Remplacer l'ancienne page d'accueil par une page qui met les biens en avant dès l'arrivée : un visiteur doit voir des annonces sans avoir à lancer de recherche.

## 2. Exigences

| Réf. | Exigence |
|---|---|
| EF-01 | En haut de page : l'accroche et le sous-titre fournis par l'API d'accueil. |
| EF-02 | Sous l'accroche, des onglets permettent de passer d'un type de transaction à l'autre (aujourd'hui : « Acheter » et « Louer »). |
| EF-03 | À l'arrivée sur la page, le premier onglet est sélectionné et ses biens sont affichés. |
| EF-04 | Chaque bien s'affiche sous forme de carte : photo, prix, titre, ville, surface et nombre de pièces. |
| EF-05 | Le prix d'une location est suivi de « / mois ». |
| EF-06 | Le nombre de biens de l'onglet est affiché au-dessus des cartes. |
| ENF-01 | Le changement d'onglet se fait sans recharger la page. |
| ENF-02 | Charte : vert Maison Picarde `#0f6b5c`, police DM Sans, cartes blanches arrondies. |

## 3. Annexe — API

L'équipe back fournit deux types de réponses, à l'adresse `https://nicolaspineau.github.io/maisonpicarde-api/` (environnement de recette : `https://nicolaspineau.github.io/maisonpicarde-api/recette/`) :

**`accueil.json`** : les contenus de la page d'accueil.

| Champ | Description |
|---|---|
| `accroche` | Le titre principal. |
| `sousTitre` | La phrase sous le titre. |
| `ctas` | Les appels à l'action de la page : pour chacun, un `libelle` et une `action` (adresse de l'API à appeler). Les libellés sont saisis par l'équipe commerciale dans le back-office, qui peut les modifier à tout moment. |

**`biens-….json`** : une liste de biens.

| Champ | Description |
|---|---|
| `transaction` | `vente`, `location`… |
| `biens` | La liste : `reference`, `titre`, `ville`, `type`, `surface` (m²), `pieces`, `prix` (€), `image`. |
