// Charge data.json (à la racine du dépôt) avec fetch() et affiche une carte par prestation.
// Semaine 11 : les 4 états de l'interface (chargement, succès, vide, erreur).
// Semaine 12 : recherche instantanée, filtres par catégorie et formulaire réactif.

// La collection complète reste en mémoire : les filtres travaillent sur une copie (.filter)
let toutesLesPrestations = [];
let categorieActive = "Toutes";

const conteneur = document.getElementById("liste-cartes");
const champRecherche = document.getElementById("recherche");
const zoneCategories = document.getElementById("categories");
const compteur = document.getElementById("compteur");

// Met en minuscules et retire les accents : « facade » trouve aussi « Façade »
function normaliser(texte) {
  return texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

async function chargerPrestations() {
  if (!conteneur) return;

  // État 1 : chargement. Semaine 13 (bonus) : 6 cartes grises qui pulsent (skeleton)
  // au lieu du mot « Chargement… » ; le texte reste lu par les lecteurs d'écran.
  const squelette = "<div class='squelette' aria-hidden='true'><span></span><span></span><span></span><span></span></div>";
  conteneur.innerHTML = "<span class='etat-chargement visuellement-cache' role='status'>Chargement des prestations...</span>" + squelette.repeat(6);

  try {
    // Depuis mon_app/, le fichier est un dossier plus haut
    const reponse = await fetch("../data.json");
    if (!reponse.ok) {
      throw new Error("Erreur de chargement : " + reponse.status);
    }
    toutesLesPrestations = await reponse.json();

    // État 3 : aucune prestation dans le fichier
    if (toutesLesPrestations.length === 0) {
      conteneur.innerHTML = "<p class='etat-vide'>Aucune prestation enregistrée pour le moment.</p>";
      return;
    }

    creerBoutonsCategories();
    // État 2 : succès
    appliquerFiltres();
  } catch (erreur) {
    // État 4 : erreur, détail dans la console
    console.error("Détail technique :", erreur);
    conteneur.innerHTML = "<p class='etat-erreur'>Impossible de charger les prestations. Veuillez réessayer plus tard.</p>";
  }
}

// Un bouton « Toutes » + un bouton par catégorie trouvée dans data.json
function creerBoutonsCategories() {
  const categories = ["Toutes"];
  toutesLesPrestations.forEach(function (item) {
    if (!categories.includes(item.categorie)) categories.push(item.categorie);
  });

  zoneCategories.innerHTML = categories.map(function (nom) {
    // aria-pressed dit au lecteur d'écran quel filtre est actif
    return `<button type="button" class="puce" data-categorie="${nom}" aria-pressed="${nom === categorieActive}">${nom}</button>`;
  }).join("");
}

// Combine le mot-clé ET la catégorie, puis affiche le résultat
function appliquerFiltres() {
  const motCle = normaliser(champRecherche.value);

  const resultats = toutesLesPrestations.filter(function (item) {
    const bonneCategorie = categorieActive === "Toutes" || item.categorie === categorieActive;
    // On cherche dans le nom, la catégorie, la description et les mots-clés
    const texte = normaliser([item.nom, item.categorie, item.description, item.motsCles.join(" ")].join(" "));
    // .includes("") vaut true : un champ vide réaffiche toute la liste
    return bonneCategorie && texte.includes(motCle);
  });

  afficherPrestations(resultats);
}

function afficherPrestations(liste) {
  compteur.textContent = liste.length + (liste.length > 1 ? " prestations" : " prestation");

  if (liste.length === 0) {
    conteneur.innerHTML = "<p class='etat-vide'>Aucune prestation ne correspond à votre recherche.</p>";
    return;
  }

  conteneur.innerHTML = liste.map(function (item) {
    return `
      <article class="carte carte-prestation">
        <p class="carte-categorie">${item.categorie}${item.populaire ? ' <span class="badge">Populaire</span>' : ""}</p>
        <h3>${item.nom}</h3>
        <p class="description">${item.description}</p>
        <p class="prix">${item.prix} CHF <span>/ ${item.unite}</span></p>
      </article>
    `;
  }).join("");
}

// Événement input : se déclenche à chaque lettre tapée ou effacée.
// S12-AV1 : l'anti-rebond attend 300 ms après la dernière lettre avant de filtrer
// (debounce vient de exercices/s12/debounce.js, chargé avant ce fichier).
champRecherche.addEventListener("input", debounce(appliquerFiltres, 300));

// Un seul écouteur pour tous les boutons de catégorie (délégation d'événement)
zoneCategories.addEventListener("click", function (event) {
  const bouton = event.target.closest(".puce");
  if (!bouton) return;

  categorieActive = bouton.dataset.categorie;
  zoneCategories.querySelectorAll(".puce").forEach(function (puce) {
    puce.setAttribute("aria-pressed", puce === bouton);
  });
  appliquerFiltres();
});

// ----- Formulaire de demande de devis -----
const formulaire = document.getElementById("form-contact");

formulaire.addEventListener("submit", function (event) {
  // Empêche le rechargement de la page
  event.preventDefault();

  const champs = [
    { champ: document.getElementById("champ-nom"), erreur: document.getElementById("erreur-nom") },
    { champ: document.getElementById("champ-message"), erreur: document.getElementById("erreur-message") }
  ];
  const confirmation = document.getElementById("confirmation");

  let valide = true;
  champs.forEach(function (c) {
    const vide = c.champ.value.trim().length === 0;
    c.erreur.hidden = !vide;
    c.champ.setAttribute("aria-invalid", vide);
    if (vide && valide) {
      c.champ.focus(); // le curseur va sur le premier champ à corriger
      valide = false;
    }
  });

  confirmation.hidden = !valide;
  if (valide) formulaire.reset();
});

chargerPrestations();
