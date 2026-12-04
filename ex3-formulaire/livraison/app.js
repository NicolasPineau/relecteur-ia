// Affiche les pages du site à partir des blocs saisis dans le back-office.

// Address of the back-office API.
const ADRESSE_API = 'https://nicolaspineau.github.io/velocite-api/';

// Valeurs de repli des libellés du formulaire, quand l'API ne les fournit pas (EF-07).
const REPLIS = {
  titre: 'Contactez-nous',
  introduction: 'Une question ? Écrivez-nous, nous vous répondons rapidement.',
  nom: 'Nom',
  email: 'E-mail',
  telephone: 'Téléphone',
  message: 'Message',
  bouton: 'Envoyer',
};

const menu = document.getElementById('menu');
const page = document.getElementById('page');

// Crée un élément avec une classe et un texte.
function creer(balise, classe, texte) {
  const element = document.createElement(balise);
  if (classe) element.className = classe;
  if (texte) element.textContent = texte;
  return element;
}

function creerBanniere(bloc) {
  const section = creer('section', 'banniere');
  const textes = creer('div');
  textes.append(creer('h1', '', bloc.titre), creer('p', '', bloc.texte));
  const image = creer('img');
  image.src = bloc.image;
  image.alt = '';
  section.append(textes, image);
  return section;
}

function creerTexte(bloc) {
  const section = creer('section', 'texte');
  section.append(creer('h2', '', bloc.titre), ...bloc.paragraphes.map((paragraphe) => creer('p', '', paragraphe)));
  return section;
}

// Crée un champ du formulaire avec son libellé.
function creerChamp(nom, libelle, type, large) {
  const champ = creer('label', large ? 'champ large' : 'champ', libelle);
  const saisie = type === 'textarea' ? creer('textarea') : creer('input');
  if (type !== 'textarea') saisie.type = type;
  saisie.name = nom;
  saisie.required = nom !== 'telephone';
  champ.append(saisie);
  return champ;
}

// Crée le formulaire de contact : chaque libellé absent ou vide est remplacé par sa valeur de repli.
function creerFormulaire(bloc) {
  const libelles = bloc.libelles ?? {};
  const section = creer('section', 'formulaire');
  const formulaire = creer('form');
  const champs = creer('div', 'champs');
  champs.append(
    creerChamp('nom', libelles.nom || REPLIS.nom, 'text'),
    creerChamp('email', libelles.email || REPLIS.email, 'email'),
    creerChamp('telephone', libelles.telephone || REPLIS.telephone, 'tel'),
    creerChamp('message', libelles.message || REPLIS.message, 'textarea', true),
  );
  const bouton = creer('button', '', bloc.bouton || REPLIS.bouton);
  bouton.type = 'submit';
  formulaire.append(champs, bouton);

  // L'envoi réel arrive au lot 2 : pour l'instant, on journalise la demande et on confirme (EF-08).
  formulaire.addEventListener('submit', (evenement) => {
    evenement.preventDefault();
    const demande = { destinataire: bloc.destinataire, ...Object.fromEntries(new FormData(formulaire)) };
    console.info('Demande à envoyer (lot 2) :', demande);
    formulaire.replaceChildren(creer('p', 'confirmation', 'Merci ! Votre demande a bien été envoyée. Nous vous répondons sous 24 h.'));
  });

  section.append(creer('h2', '', bloc.titre || REPLIS.titre), creer('p', '', bloc.introduction || REPLIS.introduction), formulaire);
  return section;
}

const CREATEURS = { banniere: creerBanniere, texte: creerTexte, formulaire: creerFormulaire };

async function lireJson(adresse) {
  const reponse = await fetch(adresse);
  if (!reponse.ok) throw new Error(`${adresse} : réponse ${reponse.status}`);
  return reponse.json();
}

// Affiche une page : chaque bloc de l'API devient une section, dans l'ordre.
async function afficherPage(id) {
  try {
    const donnees = await lireJson(`${ADRESSE_API}pages/${id}.json`);
    document.title = `${donnees.titre} — VéloCité`;
    for (const lien of menu.children) {
      lien.toggleAttribute('aria-current', lien.dataset.id === id);
      if (lien.dataset.id === id) lien.setAttribute('aria-current', 'page');
    }
    page.replaceChildren(...donnees.blocs.filter((bloc) => CREATEURS[bloc.type]).map((bloc) => CREATEURS[bloc.type](bloc)));
    window.scrollTo(0, 0);
  } catch (erreur) {
    page.replaceChildren(creer('p', '', 'Cette page est momentanément indisponible.'));
    console.error(erreur);
  }
}

async function demarrer() {
  const { pages } = await lireJson(`${ADRESSE_API}menu.json`);
  for (const { id, libelle } of pages) {
    const lien = creer('a', '', libelle);
    lien.href = `#${id}`;
    lien.dataset.id = id;
    menu.append(lien);
  }
  const pageCourante = () => location.hash.slice(1) || pages[0].id;
  window.addEventListener('hashchange', () => afficherPage(pageCourante()));
  afficherPage(pageCourante());
}

demarrer();
