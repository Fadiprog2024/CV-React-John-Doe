
# John Doe — CV en ligne React.JS

## Présentation du projet

Projet pédagogique réalisé dans le cadre de la formation
Développeur Web et Web Mobile du CEF.

L'objectif est de réaliser un CV en ligne multipage,
responsive, accessible et optimisé, intégrant un profil
GitHub dynamique.

## Technologies utilisées

- HTML5
- CSS3
- JavaScript
- React.JS
- Bootstrap
- Font Awesome
- Vite
- API GitHub
- Git et GitHub

## Prérequis et lancement

Node.js 22, npm et une connexion Internet.

Installation des dépendances :

```bash
npm install
```

Lancement en mode développement :

```bash
npm run dev
```

Ouvrir l'adresse affichée par Vite.

Pour compiler et tester la version de production :

```bash
npm run build
npm run preview
```

## Structure du projet

- Sept pages HTML : accueil, services, réalisations,
  blog, contact, mentions légales et GitHub.
- `src/main.jsx` : composants communs et pages.
- `src/Github.jsx` : récupération asynchrone des données
  GitHub avec useEffect et useState, gestion des erreurs
  et nouvelle tentative.
- `src/Profile.jsx` : présentation du profil GitHub.
- `src/style.css` : charte graphique, responsive design
  et effets visuels.
- `public/images` : illustrations du site.
- `.github/workflows` : configuration du déploiement.
- `CONTROLES.md` : suivi des contrôles du projet.

## Fonctionnalités

- Navigation entre les différentes pages.
- Interface adaptée aux ordinateurs, tablettes et mobiles.
- Présentation des compétences et des réalisations.
- Blog.
- Formulaire de contact avec validation locale.
- Récupération dynamique des données GitHub.
- Gestion des erreurs de récupération des données.
- Optimisation du référencement naturel.
- Balise noindex pour les mentions légales.

## Qualité et validation

### Compilation

La compilation de production avec Vite a été réalisée
avec succès.

### Audit Lighthouse

Audits réalisés le 13 décembre 2026 sur la version
de production locale.

| Critère | Mobile | Ordinateur |
|---|---:|---:|
| Performance | 78/100 | 97/100 |
| Accessibilité | 100/100 | 100/100 |
| Bonnes pratiques | 100/100 | 100/100 |
| SEO | 92/100 | 92/100 |

### Validation W3C

Les sept pages HTML du site publié ont été contrôlées :

- Accueil
- Services
- Réalisations
- Blog
- Contact
- Mentions légales
- GitHub

Résultats :

- HTML : 0 erreur et 0 avertissement sur les sept pages.
- CSS : 0 erreur et 269 avertissements, notamment liés
  aux variables CSS et aux extensions propriétaires
  des navigateurs.

Le validateur confirme la conformité CSS niveau 3 + SVG.

La validation HTML par URL porte sur les documents
HTML servis et non sur l'intégralité du DOM généré
dynamiquement par React.

Validateurs utilisés :

- https://validator.w3.org/nu/
- https://jigsaw.w3.org/css-validator/

Les captures justificatives sont disponibles dans
le dossier `validation/`.

## Publication GitHub Pages

Le projet est publié sur GitHub Pages grâce à
un workflow de déploiement automatisé avec GitHub Actions.

Le site est accessible à l'adresse suivante :

https://fadiprog2024.github.io/CV-React-John-Doe/

## Limites et crédits

Les illustrations sont issues de recadrages des
maquettes pédagogiques du CEF, annoncées comme
provenant de Pixabay.

Les droits de réutilisation publique de ces
recadrages restent à confirmer.

L'arrière-plan d'accueil est partiel, la bannière
est réutilisée pour le contact et le favicon
a été recréé.

Les projets et coordonnées de John Doe sont fictifs.

Le formulaire de contact valide les champs localement
mais ne transmet pas de message à un serveur.

Les liens Twitter et LinkedIn sont génériques,
les profils réels n'ayant pas été fournis.

Les données GitHub sont récupérées en temps réel
et peuvent différer de la maquette initiale.

## Contexte pédagogique

Projet réalisé dans le cadre du devoir
« Optimiser votre CV en ligne avec React.JS » du CEF.

## Résultats des contrôles qualité

### Audits Lighthouse

- [Lighthouse Desktop](validation/Lighthouse-Desktop.png)
- [Lighthouse Mobile](validation/Lighthouse-Mobile.png)

### Validation W3C HTML

- [Accueil](validation/W3C-HTML-Accueil.png)
- [Services](validation/W3C-HTML-Services.png)
- [Réalisations](validation/W3C-HTML-Realisations.png)
- [Blog](validation/W3C-HTML-Blog.png)
- [Contact](validation/W3C-HTML-Contact.png)
- [Mentions légales](validation/W3C-HTML-Mentions-Legales.png)
- [GitHub](validation/W3C-HTML-Github.png)

### Validation W3C CSS

- [Validation CSS](validation/W3C-CSS.png)