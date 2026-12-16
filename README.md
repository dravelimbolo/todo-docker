<div align="center">

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Inter&weight=900&size=48&duration=2800&pause=1200&color=0A3C6E&center=true&vCenter=true&width=600&height=90&lines=Todo+Docker;Apprendre+Docker+par+un+CRUD)](https://github.com/dravelimbolo/todo-docker)

**`Cours · Docker · Docker Compose · Node.js · Express · PostgreSQL`**

_Une liste de tâches en CRUD, pensée pour expliquer Docker avec des images de la vraie vie et des schémas._

<br/>

[![Portfolio](https://img.shields.io/badge/-dravelimbolo.com-111111?style=for-the-badge&logo=safari&logoColor=white)](https://dravelimbolo.com)
[![LinkedIn](https://img.shields.io/badge/-LinkedIn-111111?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/dravel-imbolo)
[![GitHub](https://img.shields.io/badge/-GitHub-111111?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dravelimbolo)
[![Email](https://img.shields.io/badge/-contact@dravelimbolo.com-111111?style=for-the-badge&logo=gmail&logoColor=white)](mailto:contact@dravelimbolo.com)

<br/>

[![CI](https://github.com/dravelimbolo/todo-docker/actions/workflows/ci.yml/badge.svg)](https://github.com/dravelimbolo/todo-docker/actions/workflows/ci.yml)
[![Licence MIT](https://img.shields.io/badge/licence-MIT-0A3C6E.svg)](LICENSE)
[![PRs bienvenues](https://img.shields.io/badge/PRs-bienvenues-0A3C6E.svg)](CONTRIBUTING.md)

</div>

---

<div align="center">

```
Express MVC   ·   PostgreSQL   ·   Docker Compose   ·   Système de design atomique
```

_Créer, lister, modifier, cocher et supprimer des tâches, dans deux conteneurs lancés par une seule commande._

</div>

---

## Aperçu

<div align="center">

![Le tableau de bord des tâches, sur ordinateur](docs/assets/tableau-de-bord.png)

</div>

---

## Stack technique

<table align="center">
<tr>
  <td align="center">
    <strong>Backend</strong><br/>
    <img src="https://skillicons.dev/icons?i=nodejs,express,js" />
  </td>
  <td align="center">
    <strong>Vues</strong><br/>
    <img src="https://skillicons.dev/icons?i=html,css" />
  </td>
  <td align="center">
    <strong>Base de données</strong><br/>
    <img src="https://skillicons.dev/icons?i=postgres" />
  </td>
  <td align="center">
    <strong>DevOps & Outils</strong><br/>
    <img src="https://skillicons.dev/icons?i=docker,npm,git,github,githubactions,linux" />
  </td>
</tr>
</table>

---

## Le cours

Le projet est volontairement petit : le but est de comprendre Docker, pas l'application.

**[Lire le cours complet : docs/cours-docker.md](docs/cours-docker.md)**

| Chapitre | Ce que tu y trouves |
|---|---|
| [Pourquoi Docker ?](docs/cours-docker.md#2-pourquoi-docker-) | Le conteneur maritime, l'appartement et la maison |
| [Les notions](docs/cours-docker.md#3-les-notions-avec-des-images-de-la-vraie-vie) | Image, conteneur, couche, registre, volume, réseau, port, chacun avec une image de la vraie vie |
| [Le Dockerfile](docs/cours-docker.md#4-le-dockerfile-ligne-par-ligne) | Chaque ligne expliquée, les couches et le cache |
| [Les volumes](docs/cours-docker.md#5-les-volumes-en-détail) | Volume nommé, montage de dossier, différence entre `down` et `down -v` |
| [Le réseau et les ports](docs/cours-docker.md#6-le-réseau-et-les-ports) | L'interphone de l'immeuble et la porte sur la rue |
| [Docker Compose](docs/cours-docker.md#7-docker-composeyml-ligne-par-ligne) | Le fichier ligne par ligne, l'ordre de démarrage |
| [La modélisation](docs/cours-docker.md#8-la-modélisation) | Cas d'utilisation, MCD, MLD, SQL, diagramme de classes |
| [MVC](docs/cours-docker.md#9-larchitecture-du-code--mvc) | Le restaurant, le trajet d'une requête, le lien avec le MVT de Django |
| [SOLID et DRY](docs/cours-docker.md#10-solid-et-dry-dans-ce-projet) | Chaque principe, avec l'endroit du code qui l'applique |
| [Exercices](docs/cours-docker.md#12-exercices) | 8 exercices, du plus simple au plus difficile |

Le cours contient 14 schémas Mermaid, affichés directement par GitHub.

---

## Architecture

```
navigateur (:3000)  ──>  conteneur app (Express)  ──>  conteneur db (PostgreSQL)  ──>  volume db_data
```

```
todo-docker/
├── src/
│   ├── server.js                      # Point d'entrée : assemble les dépendances
│   ├── app.js                         # Fabrique l'application Express
│   ├── config.js                      # Réglages lus dans l'environnement
│   ├── errors.js                      # Erreurs du métier
│   ├── db/                            # Connexion à PostgreSQL
│   ├── models/                        # M : dépôt PostgreSQL · dépôt en mémoire pour les tests
│   ├── views/                         # V : vues EJS en design atomique
│   │   ├── atoms/                     #     bouton · étiquette · champ · icône
│   │   ├── molecules/                 #     champ de formulaire · chiffre clé · onglets · lien de navigation
│   │   ├── organisms/                 #     barre latérale · chiffres clés · tableau des tâches · formulaires
│   │   ├── templates/                 #     gabarit du tableau de bord
│   │   └── pages/                     #     tâches · modification · erreur · système de design
│   ├── controllers/                   # C : lit la requête, choisit la réponse
│   ├── services/                      # Règles du métier
│   ├── routes/                        # Adresse vers action du contrôleur
│   ├── middlewares/                   # asyncHandler · gestion centralisée des erreurs
│   └── public/                        # CSS par niveau (jetons, atomes, molécules, organismes, gabarits) · police Inter
│
├── db/init.sql                        # Création de la table au premier démarrage
├── test/                              # Tests des règles, sans Docker ni base
├── docs/
│   ├── cours-docker.md                # Le cours complet
│   ├── design.md                      # Palette, système de design, contrastes, avant et après
│   └── assets/                        # Captures d'écran
│
├── .github/                           # CI · modèles de PR et d'issues
├── Dockerfile                         # Recette de l'image de l'application
├── docker-compose.yml                 # Les deux conteneurs en une commande
├── .env.example                       # Réglages (port, base, mot de passe)
├── CONTRIBUTING.md                    # Guide de contribution
├── LICENSE                            # Licence MIT
└── README.md
```

### Principes appliqués

| Principe | Mise en oeuvre |
|---|---|
| **MVC** | Modèle dans `models/`, vues EJS dans `views/`, contrôleur dans `controllers/`, règles dans `services/` |
| **S** (responsabilité unique) | Le SQL dans le dépôt, les règles dans le service, le HTTP dans le contrôleur, le HTML dans les vues |
| **O** (ouvert / fermé) | Un nouveau stockage est un nouveau dépôt, sans toucher au service ni au contrôleur |
| **L** (Liskov) | `InMemoryTodoRepository` remplace `PostgresTodoRepository` sans rien casser : les tests en profitent |
| **I** (ségrégation) | Contrat de dépôt minimal : `findAll` · `findById` · `create` · `update` · `remove` |
| **D** (inversion) | Le service reçoit son dépôt, l'application reçoit son service, tout est assemblé dans `server.js` |
| **DRY** | Validation du titre centralisée, `asyncHandler` unique, composants de vue réutilisés, jetons de design, page d'erreur commune, réglages dans `config.js` |
| **Design atomique** | Jetons, atomes, molécules, organismes, gabarits, pages : chaque niveau n'utilise que ceux du dessous |

---

## Démarrage avec Docker

> **Prérequis :** Docker Desktop (ou Docker Engine + Compose Plugin)

```bash
git clone https://github.com/dravelimbolo/todo-docker.git
cd todo-docker
docker compose up --build
```

L'application est disponible sur **[http://localhost:3000](http://localhost:3000)**

Pour arrêter :

```bash
docker compose down        # garde les données
docker compose down -v     # supprime aussi les données
```

Pour changer un réglage (par exemple le port) :

```bash
cp .env.example .env
```

## Tests en local

> **Prérequis :** Node.js 20+

```bash
npm install
npm test
```

Les tests vérifient les règles du métier avec un dépôt en mémoire : ils n'ont besoin ni de Docker ni de PostgreSQL.

### Ports exposés

| Service | Port local |
|---|---|
| Application (Express) | **3000** |
| PostgreSQL | aucun : la base n'est joignable que par l'application, sur le réseau Docker |

---

## Routes

| Méthode | Route | Corps | Réponse |
|---|---|---|---|
| `GET` | `/todos` | | `200` tableau de bord : chiffres clés, formulaire d'ajout, liste |
| `GET` | `/todos?filter=todo` · `?filter=done` | | `200` liste filtrée : à faire ou faites |
| `POST` | `/todos` | `title` | `302` vers la liste · `400` titre invalide |
| `GET` | `/todos/:id/edit` | | `200` formulaire de modification · `404` |
| `POST` | `/todos/:id` | `title` | `302` vers la liste · `400` · `404` |
| `POST` | `/todos/:id/toggle` | | `302` vers la liste · `404` |
| `POST` | `/todos/:id/delete` | | `302` vers la liste · `404` |
| `GET` | `/design-system` | | `200` vitrine des jetons et des composants |
| `GET` | `/health` | | `200` état du service |

> Les modifications et la suppression passent par `POST` : un formulaire HTML ne sait envoyer que `GET` et `POST`.

> Les données sont rangées dans le volume `db_data` : elles survivent à l'arrêt et à la suppression des conteneurs.

---

## Design

L'interface est un tableau de bord construit avec un **système de design atomique**, sur une palette bleu profond où chaque couleur a un rôle.

| Couleur | Valeur | Rôle |
|---|---|---|
| Bleu profond | `#0A3C6E` | Barre latérale, action principale, titres |
| Bleu vif | `#1783C1` | Focus, barre d'avancement, onglet actif |
| Gris anthracite | `#333333` | Texte courant |
| Blanc | `#FFFFFF` | Panneaux et champs |

| Niveau | Contenu |
|---|---|
| **Jetons** | Couleurs, espacements en base 4, typographie, formes |
| **Atomes** | Bouton · étiquette · champ · icône |
| **Molécules** | Champ de formulaire · chiffre clé · onglets de filtre · lien de navigation |
| **Organismes** | Barre latérale · chiffres clés · formulaire d'ajout · tableau des tâches |
| **Gabarit** | Tableau de bord : barre latérale et contenu |
| **Pages** | Tâches · modification · erreur · système de design |

Le système se consulte dans l'application : **[http://localhost:3000/design-system](http://localhost:3000/design-system)**

<div align="center">

![La page « Système de design »](docs/assets/systeme-de-design.png)

</div>

Les contrastes mesurés, les changements faits et ce qui reste à tester sont dans **[docs/design.md](docs/design.md)**.

---

## CI

| Workflow | Déclencheur | Description |
|---|---|---|
| `ci.yml` | PR + push sur `main` et `develop` | Installation · vérification de la syntaxe · tests unitaires · `docker compose up` puis CRUD de bout en bout |

---

## Contributions

<table style="border-spacing:0; font-size:13px; width:100%;">
<tr>
  <th style="padding:8px 12px;">Rôle</th>
  <th style="padding:8px 12px;">Personne</th>
  <th style="padding:8px 12px;">Contribution</th>
</tr>
<tr>
  <td style="padding:8px 12px;"><strong>Auteur & mainteneur</strong></td>
  <td style="padding:8px 12px;"><a href="https://github.com/dravelimbolo">Dravel IMBOLO</a></td>
  <td style="padding:8px 12px;">Architecture · développement · cours · Docker · CI · design</td>
</tr>
</table>

Les contributions sont les bienvenues, pour le code comme pour le cours. Avant d'ouvrir une pull request, lis le **[guide de contribution](CONTRIBUTING.md)** : branches Git Flow, commits conventionnels et pull request obligatoire sur `develop` et `main`.

---

## Licence

Distribué sous licence **MIT**. Voir le fichier [LICENSE](LICENSE).

Copyright (c) 2026 **Dravel IMBOLO**.

---

<div align="center">

<br/>

_"Transformer des idées en applications fonctionnelles, robustes et scalables."_

<br/>

</div>
