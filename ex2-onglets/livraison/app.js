// Page d'accueil : les biens à vendre et à louer, dans deux onglets.

const ADRESSE_ACCUEIL = 'https://nicolaspineau.github.io/maisonpicarde-api/accueil.json';

// Les deux onglets de la page d'accueil, avec l'adresse de l'API qui fournit leurs biens.
const ONGLETS = [
  { id: 'vente', libelle: 'Acheter', adresse: 'https://nicolaspineau.github.io/maisonpicarde-api/biens-vente.json' },
  { id: 'location', libelle: 'Louer', adresse: 'https://nicolaspineau.github.io/maisonpicarde-api/biens-location.json' },
];

const conteneurOnglets = document.getElementById('onglets');
const liste = document.getElementById('liste');
const resume = document.getElementById('resume');

// Formate un prix : « 349 000 € » à la vente, « 690 € / mois » à la location.
function formaterPrix(prix, transaction) {
  const montant = prix.toLocaleString('fr-FR') + ' €';
  return transaction === 'location' ? `${montant} / mois` : montant;
}

// Crée la carte d'un bien.
function creerCarte(bien, transaction) {
  const carte = document.createElement('article');
  carte.className = 'bien';
  carte.innerHTML = `
    <img src="${bien.image}" alt="" loading="lazy">
    <div class="infos">
      <div class="prix"></div>
      <h2></h2>
      <p class="details"></p>
    </div>`;
  carte.querySelector('img').alt = bien.titre;
  carte.querySelector('.prix').textContent = formaterPrix(bien.prix, transaction);
  carte.querySelector('h2').textContent = bien.titre;
  carte.querySelector('.details').textContent = `${bien.ville} · ${bien.surface} m² · ${bien.pieces} pièce${bien.pieces > 1 ? 's' : ''}`;
  return carte;
}

// Charge et affiche les biens d'un onglet.
async function afficherOnglet(onglet) {
  for (const bouton of conteneurOnglets.children) {
    bouton.setAttribute('aria-selected', String(bouton.dataset.id === onglet.id));
  }
  try {
    const reponse = await fetch(onglet.adresse);
    if (!reponse.ok) throw new Error(`Réponse ${reponse.status}`);
    const { transaction, biens } = await reponse.json();
    resume.textContent = `${biens.length} biens disponibles`;
    liste.replaceChildren(...biens.map((bien) => creerCarte(bien, transaction)));
  } catch (erreur) {
    resume.textContent = 'Les biens ne peuvent pas être affichés pour le moment.';
    liste.replaceChildren();
    console.error(erreur);
  }
}

// Construit les onglets.
function creerOnglets() {
  for (const onglet of ONGLETS) {
    const bouton = document.createElement('button');
    bouton.className = 'onglet';
    bouton.type = 'button';
    bouton.role = 'tab';
    bouton.dataset.id = onglet.id;
    bouton.textContent = onglet.libelle;
    bouton.addEventListener('click', () => afficherOnglet(onglet));
    conteneurOnglets.append(bouton);
  }
}

// Charge les textes de la page d'accueil.
async function chargerAccueil() {
  try {
    const reponse = await fetch(ADRESSE_ACCUEIL);
    if (!reponse.ok) throw new Error(`Réponse ${reponse.status}`);
    const accueil = await reponse.json();
    document.getElementById('accroche').textContent = accueil.accroche;
    document.getElementById('sous-titre').textContent = accueil.sousTitre;
  } catch (erreur) {
    console.error(erreur);
  }
}

chargerAccueil();
creerOnglets();
afficherOnglet(ONGLETS[0]);
