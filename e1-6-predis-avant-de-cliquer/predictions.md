# Prédictions — e1-6 Prédis avant de cliquer

## Extrait 1 — Afficher
- Je pense que l'écran / la console va montrer : quand on utilise out1 dans le html, "Bonjour la classe" apparaît
- Ce qui s'est passé : "Bonjour la classe" s'affiche dans out1 — juste
- Si je me suis trompé, pourquoi : (pas d'erreur)

## Extrait 2 — Calculer
- Je pense que l'écran / la console va montrer : la réponse de a + b, donc 7
- Ce qui s'est passé : 7 s'affiche dans out2 — juste
- Si je me suis trompé, pourquoi : (pas d'erreur)

## Extrait 3 — Compter
- Je pense que l'écran / la console va montrer : 2, car le tableau compte à partir de zéro
- Ce qui s'est passé : c'est 3 qui s'affiche, pas 2
- Si je me suis trompé, pourquoi : j'ai confondu deux choses différentes : le fait qu'un tableau commence à l'index 0 (pour numéroter les cases), et fruits.length qui donne le nombre total d'éléments dans le tableau (ici 3 fruits : pomme, poire, kiwi)

## Extrait 4 — Condition
- Je pense que l'écran / la console va montrer : la commande regarde note (5) ; comme 5 est plus grand que 4, ça affiche "suffisant"
- Ce qui s'est passé : "suffisant" s'affiche dans out4 — juste
- Si je me suis trompé, pourquoi : (pas d'erreur)

## Extrait 5 — Boucle simple
- Je pense que l'écran / la console va montrer : à la fin, le message ajoute i à chaque tour au message précédent
- Ce qui s'est passé : "1 2 3" s'affiche dans out5 — juste (la boîte message se remplit petit à petit à chaque tour de boucle : "1 " puis "1 2 " puis "1 2 3 ")
- Si je me suis trompé, pourquoi : (pas d'erreur, juste pas sûr au début de comment ça s'assemblait)

## Extrait 6 — Clic
- Je pense que l'écran / la console va montrer : n commence à 0 et augmente à chaque clic sur le bouton
- Ce qui s'est passé : le chiffre monte de +1 à chaque clic sur Lancer, sans recharger la page — juste
- Si je me suis trompé, pourquoi : (pas d'erreur)

## Extrait 7 — inventé par moi

    let a = "5";
    let b = 2;
    let c = a * b;
    console.log(c + a);

- Prédiction d'Alexis Fabre : « 105 » — juste aussi, il a repéré que `c + a` colle le nombre et le texte au lieu de les additionner.
- Ma prédiction : « 105 ». `a * b` transforme le texte `"5"` en nombre, donc `c` vaut 10. Mais `c + a` colle 10 avec le texte `"5"`, comme dans la caisse du kiosque, au lieu d'additionner.
- Ce qui s'est passé : la console affiche `105` — juste
