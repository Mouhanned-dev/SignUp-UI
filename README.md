# mouhanned-dev-login

Une interface web moderne en deux panneaux:
- Panneau gauche: création de compte (formulaire centré)
- Panneau droit: slider image en "cover" avec légende, points et flèches

![Aperçu du projet](Images/SignUp.PNG)


## Fonctionnalités
- Plein écran, design propre et sombre
- Slider avec images en cover, points cliquables et flèches de navigation
- Légende du slider responsive (avec sauts de ligne supportés)
- Formulaire "Create account" centré, champs harmonisés
- Popup de vérification d’email après la soumission
- Favicon basé sur votre image de logo
- Responsive optimisé à `1024px`, `968px` et `600px`

## Démarrage
- Ouvrir `index.html` directement dans votre navigateur
- Option serveur local (si Python installé):
  - `python -m http.server 8080`
  - Aller sur `http://localhost:8080/`

## Personnalisation rapide
- Slides et légendes: `script.js` (tableau `slides`)
- Intervalle d’auto-rotation: `script.js` (`setInterval(..., 6000)`)
- Favicon et logo: `index.html` (`<link rel="icon">` et bloc `.logo`)

## Accessibilité
- Modal: `role="dialog"`, `aria-modal="true"`
- Bouton mot de passe et flèches du slider avec `aria-label`

## Licence
Projet personnel. Libre d’adapter et réutiliser pour vos besoins.
