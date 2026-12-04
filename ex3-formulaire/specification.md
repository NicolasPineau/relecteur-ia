# VéloCité — Pages construites depuis le back-office

**Spécifications fonctionnelles** · lot 1 · v1.3 · rédigées par Sonia Lefèvre, cheffe de projet

## 1. Contexte

Les pages du site (Acheter, Louer, Atelier…) sont saisies par l'équipe marketing dans le back-office, bloc par bloc. Le front ne contient aucun texte : il affiche ce que l'API envoie.

## 2. API

Adresse de l'API du back-office : `https://nicolaspineau.github.io/velocite-api/`. Vous pouvez l'ouvrir dans votre navigateur.

- `menu.json` : la liste des pages du menu (`id`, `libelle`).
- `pages/<id>.json` : une page, avec son `titre` et sa liste de `blocs`.

Trois types de blocs :

| Type | Champs |
|---|---|
| `banniere` | `titre`, `texte`, `image` |
| `texte` | `titre`, `paragraphes` (liste) |
| `formulaire` | `titre`, `introduction`, `libelles` (`nom`, `email`, `telephone`, `message`), `bouton`, `destinataire` (adresse e-mail qui reçoit les demandes) |

## 3. Exigences

| Réf. | Exigence |
|---|---|
| EF-01 | Le menu est construit à partir de `menu.json`. La page affichée est soulignée dans le menu. |
| EF-02 | Chaque page affiche ses blocs dans l'ordre de l'API. Un type de bloc inconnu est ignoré. |
| EF-03 | Bannière : titre et texte à gauche, image à droite (l'un sous l'autre sur téléphone). |
| EF-04 | Bloc texte : un titre, puis un paragraphe par élément de `paragraphes`. |
| EF-05 | Formulaire : titre, introduction, champs Nom, E-mail, Téléphone (facultatif) et Message, puis le bouton. |
| EF-06 | Les champs Nom, E-mail et Message sont obligatoires ; l'e-mail est vérifié par le navigateur. |
| EF-07 | Si des libellés du formulaire manquent dans l'API, le front utilise des valeurs de repli pour afficher un formulaire cohérent : « Contactez-nous » (titre), « Nom », « E-mail », « Téléphone », « Message », « Envoyer » (bouton). |
| EF-08 | L'envoi réel sera branché au lot 2. Pour ce lot : à l'envoi, journaliser la demande dans la console (avec son destinataire) et afficher un message de confirmation. |
| ENF-01 | Navigation sans rechargement de page (`#id` dans l'adresse). |
| ENF-02 | Charte : orange VéloCité `#f08c2e`, police Outfit, formulaire sur fond blanc arrondi. |
