// Affiche le bulletin météo de la semaine à partir de l'API.

const ADRESSE_API = 'https://nicolaspineau.github.io/meteonord-api/bulletin.json';

const conteneurBlocs = document.getElementById('blocs');
const message = document.getElementById('message');

// Formate la date de mise à jour, par exemple « samedi 6 décembre à 17:30 ».
function formaterDate(dateIso) {
  const date = new Date(dateIso);
  const jour = date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const heure = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  return `${jour} à ${heure}`;
}

// Crée un visuel de remplacement aux couleurs du site, pour que la grille reste régulière.
function creerVisuelDeRemplacement(titre) {
  const visuel = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  visuel.setAttribute('viewBox', '0 0 640 360');
  visuel.setAttribute('class', 'visuel');
  visuel.setAttribute('role', 'img');
  visuel.setAttribute('aria-label', titre);
  visuel.innerHTML = `
    <defs>
      <linearGradient id="degrade-${titre.length}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e7effc"/>
        <stop offset="1" stop-color="#f6f9fe"/>
      </linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#degrade-${titre.length})"/>
    <circle cx="290" cy="150" r="38" fill="#f5b82e" opacity="0.85"/>
    <path d="M262 236a34 34 0 0 1 4-68 42 42 0 0 1 80 12 28 28 0 0 1-4 56z" fill="#ffffff"/>
    <path d="M262 236a34 34 0 0 1 4-68 42 42 0 0 1 80 12 28 28 0 0 1-4 56z" fill="none" stroke="#c9d8f2" stroke-width="2"/>`;
  return visuel;
}

// Crée la carte d'un bloc : l'image en haut, le titre et le commentaire en dessous.
function creerBloc(bloc) {
  const article = document.createElement('article');
  article.className = 'bloc';

  const figure = document.createElement('figure');
  if (bloc.image) {
    const image = document.createElement('img');
    image.src = bloc.image;
    image.alt = bloc.titre;
    image.loading = 'lazy';
    figure.append(image);
  } else {
    figure.append(creerVisuelDeRemplacement(bloc.titre));
  }

  const contenu = document.createElement('div');
  contenu.className = 'contenu';
  const titre = document.createElement('h2');
  titre.textContent = bloc.titre;
  const commentaire = document.createElement('p');
  commentaire.textContent = bloc.commentaire;
  contenu.append(titre, commentaire);

  article.append(figure, contenu);
  return article;
}

// Charge le bulletin et affiche tous les blocs, dans l'ordre de l'API.
async function chargerBulletin() {
  try {
    const reponse = await fetch(ADRESSE_API);
    if (!reponse.ok) {
      throw new Error(`Réponse ${reponse.status}`);
    }
    const bulletin = await reponse.json();

    document.getElementById('titre').textContent = `Le bulletin de la semaine — ${bulletin.bulletin}`;
    document.getElementById('sous-titre').textContent = `Prévisions ${bulletin.semaine}`;
    document.getElementById('mise-a-jour').textContent = `Mis à jour le ${formaterDate(bulletin.misAJour)}.`;

    conteneurBlocs.append(...bulletin.blocs.map(creerBloc));
  } catch (erreur) {
    document.getElementById('sous-titre').textContent = '';
    message.textContent = 'Le bulletin est momentanément indisponible. Réessayez dans quelques minutes.';
    message.hidden = false;
    console.error(erreur);
  }
}

chargerBulletin();
