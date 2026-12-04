// S12-AV1 — Anti-rebond (debounce) sur le champ de recherche
//
// Problème : l'événement input lance le filtre à chaque touche.
// 10 lettres tapées vite = 10 filtrages et 10 re-rendus de la grille.
//
// Solution : attendre que la personne arrête de taper.
// - setTimeout programme l'action dans « attenteMs » millisecondes ;
// - à chaque nouvelle frappe, clearTimeout annule l'action programmée
//   et on reprogramme : seule la DERNIÈRE frappe déclenche le filtre.
//
// Utilisé dans mon_app/js/app.js : debounce(appliquerFiltres, 300)

function debounce(action, attenteMs) {
  let minuteur = null;

  // On renvoie une nouvelle fonction qui « enveloppe » l'action
  return function (...args) {
    clearTimeout(minuteur); // annule la frappe précédente
    // Fonction fléchée : garde le même « this » que l'élément qui a déclenché l'événement
    minuteur = setTimeout(() => action.apply(this, args), attenteMs);
  };
}
