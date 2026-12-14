
# Grille de contrôle avant remise

| Critère | Points | État |
|---|---:|---|
| Header commun et logo accueil | 1 | Validé |
| Footer commun | 1 | Validé |
| Charte graphique | 2 | Implémentée, écarts mineurs sur les illustrations |
| Trois réalisations | 1 | Validé |
| Six articles | 1 | Validé |
| Navigation mobile et tablette | 1 | Validée |
| Affichage mobile | 1 | Validé à 375 px |
| Affichage tablette | 1 | Validé à 768 px |
| Informations GitHub | 1 | API, gestion des erreurs et bouton Réessayer validés |
| JSX | 2 | Compilation Vite réussie |
| Composant fonctionnel et hooks | 2 | Implémenté avec useState et useEffect |
| Composant profil séparé | 2 | Implémenté dans Profile.jsx |
| Hébergement | 1 | Site publié sur GitHub Pages |
| SEO | 1 | Titres, descriptions et noindex présents, audit SEO à 100/100 sur le site publié |
| W3C | 1 | Sept pages HTML contrôlées sans erreur ni avertissement. CSS : 0 erreur et 269 avertissements |
| README | 1 | Finalisé, les dix liens des justificatifs sont validés |
| Total | 20 | Contrôles fonctionnels et techniques terminés |

## Résultats des audits Lighthouse en local

| Critère | Mobile | Ordinateur |
|---|---:|---:|
| Performance | 78/100 | 97/100 |
| Accessibilité | 100/100 | 100/100 |
| Bonnes pratiques | 100/100 | 100/100 |
| SEO | 92/100 | 92/100 |

## Bilan des tests fonctionnels

| Domaine | Résultat |
|---|---:|
| Navigation et liens | 7/7 |
| Formulaire de contact | 3/3 |
| Fonctionnalités complémentaires | 6/6 |
| Responsive design | 8/8 |
| Gestion des erreurs de l'API GitHub | 2/2 |
| Total | 26/26 |

Les 26 tests fonctionnels et techniques ont été réalisés avec succès.

La console du navigateur a également été vérifiée sur les sept pages du site en conditions normales : aucune erreur ni aucun avertissement visible.

Le blocage volontaire de l'API GitHub a permis de vérifier l'affichage du message d'erreur et le fonctionnement du bouton Réessayer.

Après rétablissement de la connexion à l'API, la requête a retourné un statut HTTP 200 et le profil s'est affiché correctement.

## Justificatifs

Les captures des validations W3C et des audits Lighthouse
sont disponibles dans le dossier validation/.

## Site publié

https://fadiprog2024.github.io/CV-React-John-Doe/

## Derniers contrôles avant remise

- [x] Vérifier les liens de navigation.
- [x] Vérifier le header et le footer.
- [x] Vérifier le menu mobile et tablette.
- [x] Vérifier l'accordéon des mentions légales.
- [x] Vérifier le formulaire de contact.
- [x] Vérifier les boutons des cartes.
- [x] Vérifier le retour en haut de page.
- [x] Vérifier la carte de localisation.
- [x] Vérifier le profil GitHub et la gestion des erreurs.
- [x] Vérifier l'absence de débordement horizontal.
- [x] Vérifier l'affichage à 375, 768 et 1440 px.
- [x] Vérifier la console du navigateur.
- [x] Vérifier les liens des justificatifs dans le README.
- [ ] Effectuer le commit et le push final.

## Limites

Les droits de réutilisation publique des illustrations
pédagogiques restent à confirmer.

Des écarts graphiques mineurs subsistent par rapport
aux maquettes pédagogiques.

Le formulaire de contact réalise une validation locale
des données, sans envoi réel de message ni serveur de messagerie.

La validation W3C par URL ne couvre pas l'intégralité
du DOM généré dynamiquement par React.

Les informations du profil GitHub peuvent évoluer
en fonction des données retournées par l'API.

La note finale dépend de l'évaluation du correcteur.
