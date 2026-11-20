// Charge data.json avec fetch() et affiche une carte par prestation.
// Le code gère les 4 états de l'interface : chargement, succès, vide et erreur.
async function chargerPrestations() {
  const conteneur = document.getElementById("liste-cartes");
  if (!conteneur) return;

  // État 1 : chargement, le temps que le fichier arrive
  conteneur.innerHTML = "<p class='etat-chargement'>Chargement des données en cours...</p>";

  try {
    const reponse = await fetch("./data.json");
    if (!reponse.ok) {
      throw new Error("Erreur de chargement : " + reponse.status);
    }
    const donnees = await reponse.json();

    // État 3 : le fichier est vide, on le dit à l'utilisateur
    if (donnees.length === 0) {
      conteneur.innerHTML = "<p class='etat-vide'>Aucune prestation enregistrée pour le moment.</p>";
      return;
    }

    // État 2 : succès, on crée une carte pour chaque prestation
    conteneur.innerHTML = donnees.map(function (item) {
      return `
        <article class="carte">
          <h3>${item.nom}</h3>
          <p class="categorie">${item.categorie}</p>
          <p class="prix">${item.prix} CHF / ${item.unite}</p>
        </article>
      `;
    }).join("");
  } catch (erreur) {
    // État 4 : erreur réseau ou fichier introuvable, on garde le détail dans la console
    console.error("Détail technique :", erreur);
    conteneur.innerHTML = "<p class='etat-erreur'>Impossible de charger les données. Veuillez réessayer ultérieurement.</p>";
  }
}

chargerPrestations();
