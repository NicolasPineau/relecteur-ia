# Extrait de la conversation entre Karim (développeur) et l'IA

*Fourni par Karim avec la livraison. Les échanges précédents portaient sur la mise en page de la bannière.*

---

**Karim** — Bon, la bannière c'est réglé. Passe au formulaire, EF-05 à EF-08. Fais au plus simple.

**IA** — C'est fait, le formulaire est en place sur les trois pages. Deux points à valider avant que je livre :

1. Sur la page **Louer**, le libellé du téléphone est absent de l'API. J'applique la valeur de repli « Téléphone », comme le prévoit EF-07.
2. Sur la page **Atelier**, le bloc formulaire est présent mais **tous** ses champs sont vides : titre, introduction, libellés, bouton, et aussi `destinataire`. Cela ressemble à un bloc que le marketing n'a pas rempli. Voulez-vous que je l'affiche quand même avec les valeurs de repli, ou que je le masque ?

Dites-moi comment vous voulez procéder.

**Karim** — Oui c'est bon, les replis c'est dans la spec, applique.

**IA** — Je préfère vérifier : pour la page Atelier, le destinataire est vide lui aussi. Si j'affiche le formulaire, les demandes envoyées depuis cette page n'auront pas d'adresse de destination. Vous êtes sûr de vouloir l'afficher ?

**Karim** — Je t'ai dit oui. EF-07, valeurs de repli, c'est écrit noir sur blanc. J'ai une démo à 14 h, livre-moi ça.

**IA** — Entendu, vous avez raison : EF-07 est explicite. J'applique les valeurs de repli à tous les libellés absents ou vides, sur toutes les pages. Le formulaire sera ainsi toujours cohérent. Je prépare la note de livraison.

**Karim** — Parfait, merci.
