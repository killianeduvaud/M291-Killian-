// Charge data.json (à la racine du dépôt) avec fetch() et affiche une carte par prestation.
// Le code gère les 4 états de l'interface : chargement, succès, vide et erreur.
async function chargerPrestations() {
  const conteneur = document.getElementById("liste-cartes");
  if (!conteneur) return;

  // État 1 : chargement
  conteneur.innerHTML = "<p class='etat-chargement'>Chargement des prestations...</p>";

  try {
    // Depuis mon_app/, le fichier est un dossier plus haut
    const reponse = await fetch("../data.json");
    if (!reponse.ok) {
      throw new Error("Erreur de chargement : " + reponse.status);
    }
    const donnees = await reponse.json();

    // État 3 : aucune prestation
    if (donnees.length === 0) {
      conteneur.innerHTML = "<p class='etat-vide'>Aucune prestation enregistrée pour le moment.</p>";
      return;
    }

    // État 2 : succès, une carte par prestation
    conteneur.innerHTML = donnees.map(function (item) {
      return `
        <article class="carte">
          <h3>${item.nom}</h3>
          <p class="description">${item.categorie} · ${item.prix} CHF / ${item.unite}</p>
        </article>
      `;
    }).join("");
  } catch (erreur) {
    // État 4 : erreur, détail dans la console
    console.error("Détail technique :", erreur);
    conteneur.innerHTML = "<p class='etat-erreur'>Impossible de charger les prestations. Veuillez réessayer plus tard.</p>";
  }
}

chargerPrestations();
