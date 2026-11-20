# E1-5b · Le même prompt, un autre outil

## Le prompt envoyé aux deux outils

> Je suis élève en Médiamatique (M291) et je débute en HTML et CSS.
> Voici mon fichier index.html (en pièce jointe).
> Pas de framework, pas de Bootstrap, pas de JavaScript.
>
> Tâche unique : à côté du bouton « Me contacter », ajoute un lien « Voir les prestations » qui mène à la section d'id « prestations ».
>
> Ne touche à rien d'autre.
> Donne-moi seulement les lignes modifiées, puis explique chaque ligne ajoutée en français simple, comme à quelqu'un qui débute.

Outils comparés : ChatGPT (outil A) et Gemini (outil B). Fichier : `index.html` à la racine du dépôt.

## Le code proposé

Les deux outils ont donné **le même code** :

```html
<a href="#prestations">Voir les prestations</a>
```

## Tableau de comparaison

| Point à comparer | ChatGPT (A) | Gemini (B) |
|---|---|---|
| Code ajouté | `<a href="#prestations">Voir les prestations</a>` | identique |
| Emplacement | après le bouton « Me contacter » (ligne 339) | non précisé |
| Ajout de JavaScript | non | non |
| Ajout de style | non | non |
| Explication | balise par balise (`<a>`, `href`, texte, `</a>`) | explique le `href` et le défilement doux, en citant le CSS (`scroll-behavior: smooth`) |
| Remarques | aucune autre modification | texte copié avec des références (« index.html + 1 ») qui ne sont pas du code |

## Vérification

- L'identifiant `id="prestations"` existe bien dans `index.html` (ligne 367). Le lien pointe donc vers la bonne section.
- Le fichier contient `scroll-behavior: smooth` dans le CSS : le défilement est doux, comme le dit Gemini.
- Limite : le lien n'a aucun style. Il apparaît en bleu souligné par défaut. Aucun des deux outils ne l'a signalé, car la tâche ne le demandait pas.

## Ce que j'en retiens

- Pour une tâche courte et précise, les deux outils ont donné le même code.
- Ce qui change, c'est l'explication : ChatGPT détaille chaque balise et indique où se trouve la ligne. Gemini explique le comportement de la page (défilement doux) en se référant au CSS.
- Une tâche précise limite les différences. Une tâche plus vague (« rends la page plus jolie ») aurait sans doute produit des réponses très différentes.
