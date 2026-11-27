# Plume — remise à niveau en français

Application web pour étudiants de licence et de master : 12 semaines, 3 leçons de grammaire et 2 rédactions argumentées par semaine, avec suivi de progression par règle.

- Optimisée pour smartphone, installable sur l'écran d'accueil.
- Fonctionne hors ligne après la première visite.
- Aucun compte : les résultats restent sur l'appareil de l'étudiant.

## Modifier le contenu

- `src/app.html` : l'application (écrans, semaine 1, correction hors ligne).
- `src/lecons/semaine-02.js` … `semaine-12.js` : les leçons des semaines 2 à 12 (règle, explication, 20 questions).
- `src/lecons/textes.js` : les 12 textes à corriger. Une faute s'écrit {{forme fautive|forme correcte|règle|explication}}.
- Après une modification, lancer `node build.js` pour régénérer `index.html`.
