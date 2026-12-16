<div align="center">

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Inter&weight=900&size=48&duration=2800&pause=1200&color=0A3C6E&center=true&vCenter=true&width=1000&height=90&lines=Todo+Docker;Apprendre+Docker+par+un+CRUD)](https://github.com/dravelimbolo/todo-docker)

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

## Sommaire

- [Aperçu](#aperçu)
- [Stack technique](#stack-technique)
- [Architecture](#architecture)
- [Démarrage avec Docker](#démarrage-avec-docker)
- [Routes](#routes)
- [Cours Docker](#cours-docker)
  - [1. Pourquoi Docker ?](#1-pourquoi-docker-)
  - [2. Installer et vérifier Docker](#2-installer-et-vérifier-docker)
  - [3. Les notions et les mots-clés](#3-les-notions-et-les-mots-clés)
  - [4. Comment Docker fonctionne](#4-comment-docker-fonctionne)
  - [5. Les fichiers Docker du projet](#5-les-fichiers-docker-du-projet)
  - [6. Le Dockerfile, ligne par ligne](#6-le-dockerfile-ligne-par-ligne)
  - [7. Les images : construire, lister, publier](#7-les-images--construire-lister-publier)
  - [8. Les conteneurs : lancer, observer, arrêter](#8-les-conteneurs--lancer-observer-arrêter)
  - [9. Les volumes, en détail](#9-les-volumes-en-détail)
  - [10. Le réseau et les ports : comment les conteneurs communiquent](#10-le-réseau-et-les-ports--comment-les-conteneurs-communiquent)
  - [11. Les utilisateurs dans un conteneur](#11-les-utilisateurs-dans-un-conteneur)
  - [12. Les variables d'environnement et les secrets](#12-les-variables-denvironnement-et-les-secrets)
  - [13. docker-compose.yml, ligne par ligne](#13-docker-composeyml-ligne-par-ligne)
  - [14. Comment faire, pas à pas](#14-comment-faire-pas-à-pas)
  - [15. Aide-mémoire des commandes](#15-aide-mémoire-des-commandes)
  - [16. Exercices](#16-exercices)
  - [17. Quand ça ne marche pas](#17-quand-ça-ne-marche-pas)
- [L'application](#lapplication)
- [Design](#design)
- [CI](#ci)
- [Contributions](#contributions)
- [Licence](#licence)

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
│   │   ├── molecules/                 #     champ de formulaire · chiffre clé · onglets · pagination · lien de navigation
│   │   ├── organisms/                 #     barre latérale · chiffres clés · tableau des tâches · formulaires
│   │   ├── templates/                 #     gabarit du tableau de bord
│   │   └── pages/                     #     tâches · modification · erreur
│   ├── controllers/                   # C : lit la requête, choisit la réponse
│   ├── services/                      # Règles du métier · découpage en pages
│   ├── routes/                        # Adresse vers action du contrôleur
│   ├── middlewares/                   # asyncHandler · gestion centralisée des erreurs
│   └── public/                        # CSS par niveau (jetons, atomes, molécules, organismes, gabarits) · police Inter
│
├── db/init.sql                        # Création de la table au premier démarrage
├── test/                              # Tests des règles, sans Docker ni base
├── docs/assets/                       # Captures d'écran
│
├── .github/                           # CI · modèles de PR et d'issues
├── Dockerfile                         # Recette de l'image de l'application
├── docker-compose.yml                 # Les deux conteneurs en une commande
├── .env.example                       # Réglages (port, base, mot de passe)
├── CONTRIBUTING.md                    # Guide de contribution
├── LICENSE                            # Licence MIT
└── README.md                          # Présentation, cours et design
```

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
| `GET` | `/todos?page=2` | | `200` page suivante de la liste, 5 tâches par page |
| `POST` | `/todos` | `title` | `302` vers la liste · `400` titre invalide |
| `GET` | `/todos/:id/edit` | | `200` formulaire de modification · `404` |
| `POST` | `/todos/:id` | `title` | `302` vers la liste · `400` · `404` |
| `POST` | `/todos/:id/toggle` | | `302` vers la liste · `404` |
| `POST` | `/todos/:id/delete` | | `302` vers la liste · `404` |
| `GET` | `/health` | | `200` état du service |

> Les modifications et la suppression passent par `POST` : un formulaire HTML ne sait envoyer que `GET` et `POST`.

> Les données sont rangées dans le volume `db_data` : elles survivent à l'arrêt et à la suppression des conteneurs.

---

## Cours Docker

Le projet est volontairement petit : le but est de comprendre Docker, pas l'application. Le cours se lit dans l'ordre. Chaque commande a été testée sur ce projet.

### 1. Pourquoi Docker ?

Le problème classique : « chez moi ça marche ». Sur ton ordinateur tu as Node 22 et PostgreSQL 17 ; ton collègue a Node 18 et pas de PostgreSQL ; le serveur a encore autre chose.

**L'image de la vraie vie : le conteneur maritime.** Avant lui, chaque marchandise se chargeait à sa façon, et chaque port devait s'adapter. Depuis, tout voyage dans la même boîte standard : le bateau, le train et le camion n'ont pas besoin de savoir ce qu'il y a dedans.

Docker fait pareil avec un logiciel : il l'emballe avec tout ce dont il a besoin (le langage, les bibliothèques, les réglages) dans une boîte standard. Cette boîte tourne de la même façon sur ton poste, chez ton collègue et sur le serveur.

```mermaid
flowchart LR
    subgraph Sans["Sans Docker"]
        A1[Ton poste<br/>Node 22] -. "ça marche" .-> X1((OK))
        A2[Poste du collègue<br/>Node 18] -. "ça plante" .-> X2((KO))
        A3[Serveur<br/>pas de Node] -. "ça plante" .-> X3((KO))
    end
    subgraph Avec["Avec Docker"]
        I[La même image] --> B1[Ton poste]
        I --> B2[Poste du collègue]
        I --> B3[Serveur]
    end
```

#### Conteneur ou machine virtuelle ?

- Une **machine virtuelle**, c'est une **maison** entière : ses fondations, sa plomberie, son compteur. Elle embarque un système d'exploitation complet. C'est lourd (des gigaoctets) et long à démarrer (des minutes).
- Un **conteneur**, c'est un **appartement** dans un immeuble : chacun a sa porte et sa clé, mais tous partagent les fondations et la plomberie de l'immeuble (le noyau du système). C'est léger (des mégaoctets) et ça démarre en une seconde.

```mermaid
flowchart TB
    subgraph VM["Machines virtuelles : des maisons"]
        direction TB
        V1["App A<br/>+ système complet"]
        V2["App B<br/>+ système complet"]
        H1[Hyperviseur]
        M1[Machine]
        V1 --> H1
        V2 --> H1
        H1 --> M1
    end
    subgraph CT["Conteneurs : des appartements"]
        direction TB
        C1[App A]
        C2[App B]
        D1[Docker]
        N1["Un seul système (noyau partagé)"]
        M2[Machine]
        C1 --> D1
        C2 --> D1
        D1 --> N1
        N1 --> M2
    end
```

### 2. Installer et vérifier Docker

| Système | Quoi installer |
|---|---|
| Windows, Mac | [Docker Desktop](https://www.docker.com/products/docker-desktop/) |
| Linux | [Docker Engine](https://docs.docker.com/engine/install/) et son extension Compose |

Vérifie que tout marche avant d'aller plus loin :

```bash
docker --version             # la version de Docker
docker compose version       # la version de Compose
docker run hello-world       # télécharge une petite image et lance un conteneur de test
```

Si la dernière commande affiche « Hello from Docker! », Docker est prêt. Sinon, regarde la partie [Quand ça ne marche pas](#17-quand-ça-ne-marche-pas).

### 3. Les notions et les mots-clés

| Notion | Dans la vraie vie | En une phrase |
| --- | --- | --- |
| **Dockerfile** | La recette de cuisine | Un fichier texte qui décrit, étape par étape, comment fabriquer l'image. |
| **Image** | Le plat surgelé, ou le moule à gâteau | Le résultat figé de la recette. On ne la modifie pas, on s'en sert pour créer des conteneurs. |
| **Conteneur** | Le plat réchauffé et servi, ou le gâteau sorti du moule | Une image en train de tourner. On peut en lancer plusieurs à partir de la même image. |
| **Couche (layer)** | Les étages d'un gâteau | Chaque instruction du Dockerfile ajoute un étage. Docker garde les étages qui n'ont pas changé. |
| **Registre (Docker Hub)** | Le supermarché des plats tout prêts | Un site où l'on télécharge des images (`postgres`, `node`) et où l'on publie les siennes. |
| **Volume** | Un disque dur externe, ou un box de stockage | Un endroit pour garder des données en dehors du conteneur. |
| **Montage de dossier (bind mount)** | Une fenêtre entre deux pièces | Un dossier de ton ordinateur visible en direct dans le conteneur. |
| **Réseau** | L'interphone de l'immeuble | Les conteneurs s'appellent par leur nom, sans passer par la rue. |
| **Port publié** | Le numéro de la porte sur la rue | Ce qui rend un conteneur joignable depuis ton navigateur. |
| **Variable d'environnement** | Le post-it sur le frigo | Un réglage donné au conteneur au démarrage, sans toucher au code. |
| **Docker Compose** | Le chef d'orchestre, ou le plan de table | Un fichier qui lance plusieurs conteneurs ensemble, dans le bon ordre. |
| **Healthcheck** | Le serveur qui demande « tout va bien ? » | Une petite commande répétée pour savoir si le conteneur est vraiment prêt. |

#### De la recette au plat servi

```mermaid
flowchart LR
    DF["Dockerfile<br/>(la recette)"] -- "docker build" --> IMG["Image<br/>(le plat surgelé)"]
    IMG -- "docker run" --> C1["Conteneur 1<br/>(un plat servi)"]
    IMG -- "docker run" --> C2["Conteneur 2<br/>(un autre plat servi)"]
    HUB[("Docker Hub<br/>(le supermarché)")] -- "docker pull" --> IMG2["Image postgres"]
    IMG -- "docker push" --> HUB
```

Trois points à retenir :

- **Une image ne change jamais.** Si tu modifies le code, tu reconstruis une nouvelle image.
- **Un conteneur est jetable.** On le supprime et on le recrée sans regret. C'est pour cela que les données importantes n'y restent pas : elles vont dans un volume.
- **Un conteneur = un seul rôle.** Ici, un conteneur pour l'application, un autre pour la base. Pas tout dans la même boîte.

#### Le vocabulaire complet

| Mot | Ce qu'il veut dire |
|---|---|
| **Hôte** (host) | Ta machine, celle où Docker est installé |
| **Moteur** (daemon, engine) | Le programme qui tourne en arrière-plan et fait le vrai travail : construire, lancer, arrêter |
| **Client** | La commande `docker` que tu tapes ; elle envoie tes ordres au moteur |
| **Image** | Le modèle figé, en lecture seule |
| **Conteneur** | Une image en train de tourner |
| **Dockerfile** | La recette qui fabrique une image |
| **Couche** (layer) | Le résultat d'une instruction du Dockerfile |
| **Étiquette** (tag) | La version d'une image, après les deux points : `postgres:17-alpine` |
| **Registre** (registry) | Le serveur qui stocke des images, par exemple Docker Hub |
| **Build** | L'action de construire une image |
| **Pull / Push** | Télécharger une image / publier une image |
| **Volume** | Un espace de stockage géré par Docker, qui survit au conteneur |
| **Montage de dossier** (bind mount) | Un dossier de l'hôte rendu visible dans le conteneur |
| **Réseau** | Le lien privé par lequel les conteneurs se parlent |
| **Port** | Le numéro de la porte par laquelle un programme reçoit des connexions |
| **Service** | Dans Compose, la description d'un conteneur à lancer : `app`, `db` |
| **Projet** | Dans Compose, l'ensemble des services d'un même fichier |
| **Variable d'environnement** | Un réglage passé au conteneur au démarrage |
| **Healthcheck** | Une commande répétée qui vérifie que le conteneur est prêt |

### 4. Comment Docker fonctionne

Quand tu tapes une commande, tu ne lances rien toi-même : tu passes une commande au moteur.

**L'image de la vraie vie : le restaurant.** Tu es le client, tu passes ta commande au serveur (la commande `docker`). La cuisine (le moteur) prépare le plat. S'il lui manque un ingrédient, elle l'envoie chercher chez le fournisseur (le registre).

```mermaid
flowchart LR
    U["Toi<br/>docker run postgres"] --> CLI["Client<br/>(la commande docker)"]
    CLI --> D["Moteur Docker<br/>(daemon)"]
    D -- "image absente :<br/>pull" --> R[("Registre<br/>Docker Hub")]
    R -- "image" --> D
    D --> I["Images<br/>stockées sur l'hôte"]
    I --> C["Conteneurs<br/>en marche"]
```

Ce qui se passe pour `docker run postgres:17-alpine` :

1. Le client envoie la demande au moteur.
2. Le moteur cherche l'image `postgres:17-alpine` sur ta machine.
3. Elle n'y est pas : il la télécharge depuis Docker Hub (`pull`).
4. Il crée un conteneur à partir de cette image.
5. Il lui donne un réseau, monte ses volumes, et lance sa commande de démarrage.

#### Le cycle de vie d'un conteneur

```mermaid
stateDiagram-v2
    state "Créé" as Cree
    state "En marche" as EnMarche
    state "Arrêté" as Arrete
    [*] --> Cree : docker create
    Cree --> EnMarche : docker start
    EnMarche --> Arrete : docker stop
    Arrete --> EnMarche : docker start
    Arrete --> [*] : docker rm
    EnMarche --> [*] : docker rm -f
```

`docker run` fait `create` puis `start` d'un coup. `docker compose up` fait la même chose pour tous les services du fichier.

### 5. Les fichiers Docker du projet

Cinq fichiers suffisent. Chacun a un seul rôle.

| Fichier | Son rôle | Qui le lit | Quand |
|---|---|---|---|
| `Dockerfile` | La recette de l'image de l'application | `docker build` | À la construction de l'image |
| `.dockerignore` | La liste de ce qui ne doit pas entrer dans l'image | `docker build` | À la construction de l'image |
| `docker-compose.yml` | La liste des services à lancer ensemble, avec leurs ports, volumes et réglages | `docker compose` | À chaque commande `docker compose` |
| `.env` (copie de `.env.example`) | Tes réglages personnels : port, nom de la base, mot de passe | `docker compose` | À chaque commande `docker compose` |
| `db/init.sql` | La création de la table et des premières tâches | Le conteneur PostgreSQL | Une seule fois, quand le volume est vide |

```mermaid
flowchart TB
    DF["Dockerfile"] --> B["docker build"]
    DI[".dockerignore"] --> B
    B --> IMG["Image de l'application"]
    DC["docker-compose.yml"] --> UP["docker compose up"]
    ENV[".env"] --> UP
    IMG --> UP
    HUB[("Docker Hub")] -- "postgres:17-alpine" --> UP
    UP --> APP["Conteneur app"]
    UP --> DB["Conteneur db"]
    SQL["db/init.sql"] --> DB
```

### 6. Le Dockerfile, ligne par ligne

```dockerfile
FROM node:22-alpine
```
**D'où l'on part.** On ne cuisine pas à partir de rien : on prend une base toute prête, ici un petit Linux (Alpine) avec Node 22 déjà installé. `node` est le nom de l'image, `22-alpine` son étiquette (tag).

```dockerfile
WORKDIR /app
```
**Le plan de travail.** Toutes les commandes suivantes se passent dans le dossier `/app` de l'image.

```dockerfile
COPY package*.json ./
RUN npm ci --omit=dev
```
**Les ingrédients d'abord.** On copie seulement la liste des dépendances, puis on les installe. `npm ci` installe exactement les versions notées dans `package-lock.json` ; `--omit=dev` laisse de côté les outils de développement.

```dockerfile
COPY src ./src
```
**Puis le code.** On le copie après, exprès (voir le cache ci-dessous).

```dockerfile
USER node
```
**Pas en administrateur.** Par défaut, un conteneur tourne en `root`. On passe à l'utilisateur `node`, qui a moins de droits : si l'application est attaquée, les dégâts sont limités.

```dockerfile
EXPOSE 3000
```
**Une étiquette sur la boîte.** Elle dit « cette application écoute sur le port 3000 ». Elle n'ouvre rien : c'est `ports:` dans Compose qui publie vraiment le port.

```dockerfile
CMD ["node", "src/server.js"]
```
**Ce qui se lance au démarrage du conteneur.** Une seule commande. Quand elle s'arrête, le conteneur s'arrête.

#### Les couches et le cache

Chaque instruction crée une couche. Quand tu reconstruis l'image, Docker repart de la première couche qui a changé et refait toutes les suivantes.

**L'image de la vraie vie : un gâteau à étages.** Si tu changes seulement le glaçage, tu ne refais pas la génoise. Mais si tu changes la génoise, tout ce qui est posé dessus est à refaire.

```mermaid
flowchart TB
    L1["FROM node:22-alpine<br/>(rarement modifié)"] --> L2["COPY package*.json"]
    L2 --> L3["RUN npm ci<br/>(long : 20 secondes)"]
    L3 --> L4["COPY src<br/>(modifié tout le temps)"]
    L4 --> L5["CMD"]
    style L4 fill:#ffe3b3,stroke:#b36b00
    style L5 fill:#ffe3b3,stroke:#b36b00
```

C'est pour cela qu'on copie `package.json` **avant** le code : quand tu modifies un fichier de `src/`, seules les deux dernières couches (en orange) sont refaites, et `npm ci` n'est pas relancé. La règle : **ce qui change rarement en haut, ce qui change souvent en bas.**

#### Le fichier `.dockerignore`

Il liste ce qui ne doit pas entrer dans l'image : `node_modules` (réinstallé dans l'image), `.git`, `.env` (les mots de passe), les tests. C'est le `.gitignore` de Docker. L'image est plus petite et ne contient pas de secrets.

#### Les mots-clés du Dockerfile

| Instruction | Ce qu'elle fait | Exemple |
|---|---|---|
| `FROM` | Choisit l'image de départ. Toujours la première ligne. | `FROM node:22-alpine` |
| `WORKDIR` | Fixe le dossier de travail dans l'image | `WORKDIR /app` |
| `COPY` | Copie des fichiers de ta machine vers l'image | `COPY src ./src` |
| `RUN` | Exécute une commande **pendant la construction** de l'image | `RUN npm ci` |
| `CMD` | La commande lancée **au démarrage du conteneur** | `CMD ["node", "src/server.js"]` |
| `ENTRYPOINT` | Comme `CMD`, mais plus difficile à remplacer au lancement | `ENTRYPOINT ["node"]` |
| `EXPOSE` | Indique le port écouté (une information, pas une ouverture) | `EXPOSE 3000` |
| `ENV` | Définit une variable d'environnement dans l'image | `ENV NODE_ENV=production` |
| `ARG` | Définit une variable utilisable seulement pendant la construction | `ARG NODE_VERSION=22` |
| `USER` | Change l'utilisateur qui exécute la suite | `USER node` |
| `VOLUME` | Déclare un dossier destiné à recevoir un volume | `VOLUME /data` |
| `HEALTHCHECK` | Définit la commande qui vérifie la santé du conteneur | `HEALTHCHECK CMD wget -q localhost:3000/health` |

**`RUN` ou `CMD` ?** C'est la confusion la plus fréquente. `RUN` se passe une fois, à la fabrication de l'image : c'est préparer le plat à l'usine. `CMD` se passe à chaque démarrage d'un conteneur : c'est réchauffer le plat chez toi. On installe les dépendances avec `RUN`, on lance le serveur avec `CMD`.

### 7. Les images : construire, lister, publier

```bash
docker build -t todo-app .            # construit l'image et la nomme todo-app
docker build -t todo-app:1.0 .        # la même, avec une étiquette de version
docker images                         # liste les images présentes sur la machine
docker history todo-app               # montre les couches de l'image et leur taille
docker pull postgres:17-alpine        # télécharge une image sans la lancer
docker rmi todo-app                   # supprime une image
```

Le point à la fin de `docker build` est le **contexte** : le dossier envoyé au moteur. C'est dans ce dossier que `COPY` va chercher ses fichiers, et c'est lui que `.dockerignore` filtre.

Le nom complet d'une image se lit ainsi :

```text
dravelimbolo/todo-app:1.0
└────┬─────┘ └───┬──┘ └┬┘
  compte        nom   étiquette
```

Sans étiquette, Docker prend `latest`. En pratique, mieux vaut toujours écrire une version précise (`postgres:17-alpine`) : `latest` change sans prévenir.

Avec Compose, tu n'as pas à taper `docker build` : `docker compose build` ou `docker compose up --build` le font pour toi.

### 8. Les conteneurs : lancer, observer, arrêter

```bash
docker run hello-world                       # crée et lance un conteneur
docker ps                                    # les conteneurs en marche
docker ps -a                                 # tous, y compris les arrêtés
docker logs <nom>                            # ce que le conteneur a écrit
docker logs -f <nom>                         # la même chose, en direct
docker exec -it <nom> sh                     # ouvre un terminal dans le conteneur
docker stop <nom>                            # l'arrête proprement
docker start <nom>                           # le relance
docker rm <nom>                              # le supprime (il doit être arrêté)
```

Les options de `docker run` que tu verras partout :

| Option | Ce qu'elle fait | Exemple |
|---|---|---|
| `-d` | Lance en arrière-plan et te rend la main | `docker run -d nginx` |
| `-p hôte:conteneur` | Publie un port | `-p 8080:80` |
| `-v source:destination` | Monte un volume ou un dossier | `-v donnees:/data` |
| `-e NOM=valeur` | Passe une variable d'environnement | `-e POSTGRES_PASSWORD=secret` |
| `--name` | Donne un nom au conteneur | `--name ma-base` |
| `--network` | Branche le conteneur sur un réseau | `--network todo-net` |
| `--rm` | Supprime le conteneur dès qu'il s'arrête | `docker run --rm hello-world` |
| `-it` | Ouvre un terminal interactif | `docker run -it node:22-alpine sh` |

Deux commandes qui se ressemblent :

- `docker run` crée un **nouveau** conteneur à partir d'une image.
- `docker exec` exécute une commande dans un conteneur **déjà en marche**.

### 9. Les volumes, en détail

#### Le problème

Un conteneur a son propre disque, mais ce disque disparaît avec lui.

**L'image de la vraie vie : la chambre d'hôtel.** Tu y poses tes affaires pendant le séjour. Quand tu rends la clé, la chambre est vidée et remise à neuf pour le client suivant. Si tu veux garder quelque chose, tu le mets ailleurs : dans le coffre de la réception, ou dans ta valise.

Pour une base de données, perdre le contenu à chaque suppression du conteneur serait une catastrophe. D'où les volumes.

#### Les trois façons de stocker

| Type | Dans la vraie vie | Où sont les données | Quand l'utiliser |
| --- | --- | --- | --- |
| **Volume nommé** | Le box de stockage loué : il a un nom, il est géré par le gardien, et il reste même si tu déménages | Dans une zone gérée par Docker | Les données à garder : la base de données |
| **Montage de dossier** (bind mount) | Une fenêtre ouverte entre ta pièce et celle d'à côté : ce que tu poses d'un côté se voit de l'autre | Dans un dossier de ton ordinateur, que tu choisis | Le développement : ton code, modifié en direct |
| **tmpfs** | L'ardoise : effacée dès qu'on éteint | En mémoire vive | Des données temporaires ou sensibles |

```mermaid
flowchart LR
    subgraph PC["Ton ordinateur"]
        SRC["./src<br/>(ton code)"]
        SQL["./db/init.sql"]
        subgraph ZONE["Zone gérée par Docker"]
            VOL[("db_data<br/>volume nommé")]
        end
    end
    subgraph APP["Conteneur app"]
        ASRC["/app/src"]
    end
    subgraph DB["Conteneur db"]
        DATA["/var/lib/postgresql/data"]
        INIT["/docker-entrypoint-initdb.d/init.sql"]
    end
    SRC <-- "montage de dossier<br/>(fenêtre)" --> ASRC
    VOL <-- "volume nommé<br/>(box de stockage)" --> DATA
    SQL -- "montage en lecture seule" --> INIT
```

#### Les trois volumes de ce projet

Dans `docker-compose.yml` :

**1. Le volume nommé de la base**
```yaml
- db_data:/var/lib/postgresql/data
```
À gauche le nom du volume, à droite le dossier du conteneur où PostgreSQL range ses données. Le conteneur peut être supprimé et recréé : il retrouve ses tables.

**2. Le montage du code**
```yaml
- ./src:/app/src
```
À gauche un dossier de ton ordinateur (il commence par `./`), à droite son emplacement dans le conteneur. Tu modifies un fichier dans ton éditeur, le conteneur le voit tout de suite, et `node --watch` redémarre le serveur. Pas besoin de reconstruire l'image.

**3. Le montage du script SQL, en lecture seule**
```yaml
- ./db/init.sql:/docker-entrypoint-initdb.d/init.sql:ro
```
`:ro` veut dire « read only » : le conteneur peut lire le fichier, pas le modifier. L'image PostgreSQL exécute les scripts de ce dossier **une seule fois**, quand le volume de données est encore vide.

**Comment les distinguer ?** Si la partie gauche commence par `./` ou `/`, c'est un montage de dossier. Si c'est un simple nom (`db_data`), c'est un volume nommé, déclaré en bas du fichier dans `volumes:`.

#### La vie des données

```mermaid
sequenceDiagram
    participant Toi
    participant Conteneur as Conteneur db
    participant Volume as Volume db_data
    Toi->>Conteneur: docker compose up
    Conteneur->>Volume: volume vide : exécute init.sql
    Toi->>Conteneur: ajoute des tâches
    Conteneur->>Volume: écrit les tâches
    Toi->>Conteneur: docker compose down
    Note over Conteneur: conteneur supprimé
    Note over Volume: le volume reste
    Toi->>Conteneur: docker compose up
    Conteneur->>Volume: relit les tâches
    Note over Conteneur: les tâches sont toujours là
    Toi->>Conteneur: docker compose down -v
    Note over Volume: volume supprimé : données perdues
```

**À retenir :**

- `docker compose down` : supprime les conteneurs, **garde** le volume. Tu rends la chambre, tu gardes ton box.
- `docker compose down -v` : supprime **aussi** le volume. Tu vides le box. Les données sont perdues pour de bon.
- Tu as modifié `db/init.sql` et rien ne change ? Normal : il ne s'exécute que sur un volume vide. Il faut `docker compose down -v` puis `docker compose up`.

Commandes utiles :

```bash
docker volume ls                              # la liste des volumes
docker volume inspect todo-docker_db_data     # où il est rangé, quand il a été créé
docker volume rm todo-docker_db_data          # le supprimer (conteneurs arrêtés)
```

### 10. Le réseau et les ports : comment les conteneurs communiquent

#### Le réseau : l'interphone de l'immeuble

Docker Compose crée un réseau privé pour le projet. Dedans, chaque conteneur est joignable **par le nom de son service**. C'est pour cela que l'application se connecte à l'hôte `db` (voir `DB_HOST: db`), et pas à `localhost`.

**Le piège classique :** dans un conteneur, `localhost` désigne **le conteneur lui-même**, pas ton ordinateur ni le conteneur voisin. C'est comme composer son propre numéro d'appartement sur l'interphone.

#### Les ports : la porte sur la rue

Le réseau privé n'est pas visible de l'extérieur. Pour ouvrir une porte sur la rue, on publie un port :

```yaml
ports:
  - "3000:3000"   # port de ton ordinateur : port du conteneur
```

Le **premier** nombre est celui que tu tapes dans le navigateur ; le **second** est celui où l'application écoute dans le conteneur. Avec `"8080:3000"`, l'adresse deviendrait http://localhost:8080.

Remarque : la base n'a **aucun** port publié. Seule l'application peut lui parler, par l'interphone. C'est voulu : moins de portes sur la rue, moins de risques.

```mermaid
flowchart LR
    NAV["Ton navigateur<br/>http://localhost:3000"]
    subgraph NET["Réseau Docker du projet (privé)"]
        APP["Conteneur app<br/>écoute sur 3000"]
        DB[("Conteneur db<br/>écoute sur 5432")]
        APP -- "db:5432<br/>(par le nom du service)" --> DB
    end
    NAV -- "port publié 3000:3000" --> APP
    NAV -. "aucun port publié :<br/>inaccessible" .-x DB
```

#### `EXPOSE`, `ports`, et l'intérieur du réseau

| Ce que tu écris | Où | Effet |
|---|---|---|
| `EXPOSE 3000` | Dockerfile | Une simple information. N'ouvre rien. |
| `ports: "3000:3000"` | Compose | Ouvre le port sur ta machine : joignable depuis ton navigateur |
| Rien du tout | | Le conteneur reste joignable par les autres conteneurs du même réseau, et par eux seuls |

Tu peux le vérifier depuis l'intérieur du conteneur `app` :

```bash
docker compose exec app sh -c "getent hosts db"
```

La réponse donne l'adresse privée du conteneur `db`, par exemple `172.18.0.2  db`. Docker tient un petit annuaire : le nom du service est traduit en adresse, comme un nom dans le répertoire de ton téléphone.

### 11. Les utilisateurs dans un conteneur

Dans un conteneur, un programme tourne sous un nom d'utilisateur, comme sur n'importe quel Linux. Par défaut, c'est `root`, l'administrateur qui a tous les droits.

**L'image de la vraie vie : le badge d'accès.** Dans une entreprise, le badge d'un stagiaire n'ouvre pas la salle des serveurs. Si son badge est volé, les dégâts sont limités. Donner le badge du directeur à tout le monde serait plus simple, et bien plus risqué.

C'est pour cela que le `Dockerfile` contient `USER node` : l'application tourne avec un utilisateur aux droits réduits. Si une faille permet de prendre le contrôle de l'application, l'attaquant n'est pas administrateur du conteneur.

```bash
docker compose exec app whoami             # node
docker compose exec app touch /app/essai   # Permission denied : node ne peut pas écrire ici
docker compose exec -u root app whoami     # root, pour une intervention ponctuelle
```

| Conteneur | Utilisateur | Pourquoi |
|---|---|---|
| `app` | `node` | Choisi dans le `Dockerfile` avec `USER node` |
| `db` | `postgres` | Choisi par l'image officielle PostgreSQL |

À retenir :

- L'ordre compte dans le `Dockerfile` : `RUN npm ci` est placé **avant** `USER node`, parce que l'installation a besoin des droits d'administrateur. Tout ce qui suit `USER` tourne avec les droits réduits.
- Avec un montage de dossier, les fichiers gardent les droits qu'ils ont sur ta machine. Si le conteneur n'arrive pas à lire ou écrire un fichier monté, c'est presque toujours une question de droits.

### 12. Les variables d'environnement et les secrets

Une variable d'environnement est un réglage donné au conteneur au démarrage. Le code ne change pas, seul le réglage change.

**L'image de la vraie vie : le thermostat.** Le radiateur est le même partout ; c'est la température réglée qui change d'une pièce à l'autre.

Le chemin d'un réglage dans ce projet :

```mermaid
flowchart LR
    ENV[".env<br/>POSTGRES_PASSWORD=..."] --> DC["docker-compose.yml<br/>DB_PASSWORD: ${POSTGRES_PASSWORD:-todo_secret}"]
    DC --> CT["Conteneur app<br/>variable DB_PASSWORD"]
    CT --> CODE["src/config.js<br/>process.env.DB_PASSWORD"]
```

1. Tu écris la valeur dans `.env`.
2. Compose la lit et la place dans la variable du conteneur. `${NOM:-valeur}` veut dire : « la variable `NOM` si elle existe, sinon cette valeur par défaut ».
3. L'application la lit avec `process.env`.

```bash
docker compose exec app env            # toutes les variables vues par le conteneur
docker compose config                  # le fichier Compose une fois les variables remplacées
```

Les règles pour les secrets (mots de passe, clés) :

- Jamais dans le `Dockerfile` : ils resteraient dans l'image, lisibles par tous ceux qui la téléchargent.
- Jamais sur GitHub : `.env` est dans `.gitignore`. Seul `.env.example`, sans vrai secret, est partagé.
- Jamais dans l'image : `.env` est aussi dans `.dockerignore`.

Le mot de passe par défaut de ce projet (`todo_secret`) est là pour que tout démarre du premier coup. Sur un vrai serveur, on le remplace toujours.

### 13. docker-compose.yml, ligne par ligne

Sans Compose, il faudrait taper deux longues commandes `docker run`, créer le réseau et le volume à la main, et lancer la base avant l'application. Compose décrit tout cela dans un fichier, et une seule commande suffit.

**L'image de la vraie vie : le chef d'orchestre.** Chaque musicien (conteneur) sait jouer sa partie ; le chef dit qui entre, quand, et fait jouer tout le monde ensemble.

#### Le service `db`

```yaml
db:
  image: postgres:17-alpine
```
Une image toute prête, téléchargée depuis Docker Hub. Rien à construire.

```yaml
  environment:
    POSTGRES_DB: ${POSTGRES_DB:-todo}
    POSTGRES_USER: ${POSTGRES_USER:-todo}
    POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:-todo_secret}
```
Les post-it donnés au conteneur. `${NOM:-valeur}` se lit : « la variable `NOM` si elle existe dans le fichier `.env`, sinon cette valeur par défaut ». Le projet démarre donc sans fichier `.env`.

```yaml
  healthcheck:
    test: ["CMD-SHELL", "pg_isready -U ... -d ..."]
    interval: 5s
    timeout: 3s
    retries: 10
```
Toutes les 5 secondes, Docker demande à PostgreSQL s'il est prêt. Un conteneur « démarré » n'est pas forcément « prêt » : la base met quelques secondes à s'initialiser.

#### Le service `app`

```yaml
app:
  build: .
```
Pas d'image toute prête : Compose la construit avec le `Dockerfile` du dossier courant.

```yaml
  command: ["node", "--watch", "src/server.js"]
```
Remplace le `CMD` du Dockerfile pour le développement : `--watch` redémarre le serveur à chaque fichier modifié.

```yaml
  depends_on:
    db:
      condition: service_healthy
```
L'application ne démarre qu'une fois la base **en bonne santé** (grâce au healthcheck). Sans cela, elle démarrerait trop tôt et la première requête échouerait.

#### L'ordre de démarrage

```mermaid
sequenceDiagram
    participant Toi
    participant Compose
    participant db
    participant app
    Toi->>Compose: docker compose up --build
    Compose->>Compose: construit l'image de app
    Compose->>Compose: crée le réseau et le volume
    Compose->>db: démarre
    loop toutes les 5 secondes
        Compose->>db: pg_isready ?
    end
    db-->>Compose: en bonne santé
    Compose->>app: démarre
    app-->>Toi: http://localhost:3000
```

#### Changer un réglage

```bash
cp .env.example .env
```

Puis modifie `.env` (par exemple `APP_PORT=8080`). Ce fichier est dans `.gitignore` et `.dockerignore` : un mot de passe ne va ni sur GitHub, ni dans l'image.

#### Les mots-clés de Compose

| Mot-clé | Ce qu'il fait | Dans ce projet |
|---|---|---|
| `services` | La liste des conteneurs à lancer | `app` et `db` |
| `image` | L'image toute prête à utiliser | `postgres:17-alpine` |
| `build` | Le dossier du `Dockerfile` à construire | `build: .` |
| `command` | Remplace le `CMD` de l'image | `node --watch src/server.js` |
| `ports` | Publie des ports sur ta machine | `"3000:3000"` |
| `environment` | Passe des variables d'environnement | `DB_HOST: db` |
| `volumes` (dans un service) | Monte des volumes et des dossiers | `db_data:/var/lib/postgresql/data` |
| `volumes` (à la racine) | Déclare les volumes nommés du projet | `db_data:` |
| `depends_on` | Fixe l'ordre de démarrage | `app` attend `db` |
| `healthcheck` | Vérifie que le service est prêt | `pg_isready` |
| `restart` | Dit quoi faire si le conteneur s'arrête (absent ici) | `restart: unless-stopped` |
| `networks` | Déclare des réseaux (absent ici : Compose en crée un par défaut) | |

#### Les deux services du projet

| | `app` | `db` |
|---|---|---|
| **Rôle** | Répond au navigateur, affiche les pages | Garde les tâches |
| **Image** | Construite avec le `Dockerfile` | `postgres:17-alpine`, téléchargée |
| **Port** | 3000, publié sur ta machine | 5432, non publié |
| **Volume** | `./src` monté pour le développement | `db_data` pour les données, `init.sql` en lecture seule |
| **Utilisateur** | `node` | `postgres` |
| **Parle à** | `db`, par son nom | Personne : il attend les demandes |
| **Démarre** | Après `db`, une fois la base prête | En premier |

**Pourquoi deux conteneurs et pas un seul ?** Chacun fait une seule chose. On peut mettre à jour l'application sans toucher à la base, remplacer PostgreSQL par une autre version, ou lancer plusieurs copies de l'application devant la même base.

### 14. Comment faire, pas à pas

Les gestes du quotidien, dans l'ordre où tu en auras besoin. Toutes les commandes se tapent dans le dossier du projet.

#### Démarrer le projet

```bash
docker compose up --build        # premier lancement : construit puis démarre, journaux à l'écran
docker compose up -d             # les fois suivantes : démarre en arrière-plan
```

#### Voir ce qui tourne

```bash
docker compose ps                # l'état des services du projet
docker compose top               # les programmes en marche dans chaque conteneur
docker stats --no-stream         # le processeur et la mémoire utilisés
```

#### Lire les journaux

```bash
docker compose logs              # tous les services
docker compose logs -f app       # un seul service, en direct (Ctrl + C pour sortir)
docker compose logs --tail 20 db # les 20 dernières lignes
```

#### Entrer dans un conteneur

```bash
docker compose exec app sh       # un terminal dans l'application (exit pour sortir)
docker compose exec app ls src   # ou une seule commande, sans entrer
```

#### Regarder la base de données

```bash
docker compose exec db psql -U todo -d todo
```

Une fois dans `psql` :

```sql
\dt                      -- la liste des tables
SELECT * FROM todo;      -- toutes les tâches
\q                       -- sortir
```

#### Redémarrer un service

```bash
docker compose restart app
```

#### Appliquer une modification

| Tu as modifié | Ce qu'il faut faire |
|---|---|
| Un fichier de `src/` | Rien : le dossier est monté, le serveur redémarre tout seul |
| `package.json` (une dépendance) | `docker compose up -d --build` |
| Le `Dockerfile` | `docker compose up -d --build` |
| `docker-compose.yml` ou `.env` | `docker compose up -d` (Compose recrée ce qui a changé) |
| `db/init.sql` | `docker compose down -v` puis `docker compose up -d` (efface les données) |

#### Changer le port

```bash
cp .env.example .env             # une seule fois
```

Dans `.env`, écris `APP_PORT=8080`, puis :

```bash
docker compose up -d
```

L'application est maintenant sur http://localhost:8080.

#### Sauvegarder la base

```bash
docker compose exec -T db pg_dump -U todo --clean --if-exists todo > sauvegarde.sql
```

`pg_dump` écrit toute la base en SQL. Le `>` range le résultat dans un fichier de ta machine, hors du conteneur. L'option `-T` est nécessaire dès qu'on redirige vers un fichier.

#### Restaurer une sauvegarde

```bash
docker compose exec -T db psql -U todo -d todo < sauvegarde.sql
```

#### Arrêter

```bash
docker compose stop              # arrête les conteneurs, sans les supprimer
docker compose start             # les relance
docker compose down              # arrête et supprime les conteneurs, garde les données
```

#### Repartir de zéro

```bash
docker compose down -v           # supprime aussi le volume : les tâches sont perdues
docker compose up -d --build
```

#### Faire de la place sur le disque

```bash
docker system df                 # la place occupée par les images, conteneurs et volumes
docker image prune               # supprime les images qui ne servent plus
docker system prune              # supprime conteneurs arrêtés, réseaux inutilisés et cache
```

Attention : `docker system prune --volumes` supprime aussi les volumes inutilisés, donc des données.

#### Lancer le projet sans Compose

Pour comprendre ce que Compose fait à ta place, voici les mêmes étapes à la main. Arrête d'abord le projet (`docker compose down`).

```bash
# 1. Le réseau privé et le volume
docker network create todo-net
docker volume create todo-data

# 2. La base de données
docker run -d --name todo-db --network todo-net \
  -e POSTGRES_DB=todo -e POSTGRES_USER=todo -e POSTGRES_PASSWORD=todo_secret \
  -v todo-data:/var/lib/postgresql/data \
  -v "$PWD/db/init.sql":/docker-entrypoint-initdb.d/init.sql:ro \
  postgres:17-alpine

# 3. L'image de l'application, puis son conteneur
docker build -t todo-app .
docker run -d --name todo-app --network todo-net -p 3000:3000 \
  -e DB_HOST=todo-db -e DB_NAME=todo -e DB_USER=todo -e DB_PASSWORD=todo_secret \
  todo-app
```

L'application répond sur http://localhost:3000. Pour tout nettoyer :

```bash
docker stop todo-app todo-db
docker rm todo-app todo-db
docker network rm todo-net
docker volume rm todo-data
```

Neuf commandes, dans un ordre précis, contre une seule avec Compose : c'est tout son intérêt.

#### Publier ton image sur Docker Hub

Il faut un compte sur [hub.docker.com](https://hub.docker.com). Remplace `ton-compte` par ton nom d'utilisateur.

```bash
docker login
docker build -t ton-compte/todo-app:1.0 .
docker push ton-compte/todo-app:1.0
```

N'importe qui peut ensuite la récupérer avec `docker pull ton-compte/todo-app:1.0`. Cette partie n'a pas été testée ici, car elle demande un compte.

### 15. Aide-mémoire des commandes

#### Le projet (Docker Compose)

| Commande | Ce qu'elle fait |
| --- | --- |
| `docker compose up --build` | Construit l'image et lance tout, journaux à l'écran |
| `docker compose up -d` | Lance tout en arrière-plan |
| `docker compose ps` | L'état des conteneurs du projet |
| `docker compose logs -f app` | Les journaux de l'application, en direct |
| `docker compose exec app sh` | Ouvre un terminal dans le conteneur de l'application |
| `docker compose exec db psql -U todo -d todo` | Ouvre PostgreSQL en ligne de commande |
| `docker compose restart app` | Redémarre l'application |
| `docker compose down` | Arrête et supprime les conteneurs, **garde** les données |
| `docker compose down -v` | Pareil, et **supprime** les données |

#### Docker en général

| Commande | Ce qu'elle fait |
| --- | --- |
| `docker ps` | Les conteneurs en marche (`-a` : tous) |
| `docker images` | Les images présentes sur la machine |
| `docker volume ls` | Les volumes |
| `docker network ls` | Les réseaux |
| `docker build -t mon-app .` | Construit une image à partir du Dockerfile |
| `docker run -p 3000:3000 mon-app` | Lance un conteneur à partir d'une image |
| `docker stop <nom>` / `docker rm <nom>` | Arrête / supprime un conteneur |
| `docker system df` | La place occupée par Docker |

#### Les tests, sans Docker

Si Node est installé sur ta machine :

```bash
npm install
npm test
```

### 16. Exercices

Du plus simple au plus difficile. Chacun fait pratiquer une notion.

1. **Les données survivent.** Ajoute une tâche, fais `docker compose down` puis `docker compose up -d`. La tâche est-elle là ? Recommence avec `docker compose down -v`. Explique la différence.
2. **Le montage de dossier.** Conteneurs lancés, change un texte dans `src/views/organisms/todo-table.ejs` et recharge la page. As-tu dû reconstruire l'image ? Pourquoi ?
3. **Le port.** Crée un fichier `.env` avec `APP_PORT=8080`, relance, et ouvre la bonne adresse.
4. **Entrer dans un conteneur.** Avec `docker compose exec db psql -U todo -d todo`, tape `SELECT * FROM todo;`. Puis ajoute une ligne à la main et regarde la page.
5. **Le piège de `localhost`.** Dans `docker-compose.yml`, remplace `DB_HOST: db` par `DB_HOST: localhost`. Relance et lis les journaux. Explique l'erreur, puis remets `db`.
6. **Le cache.** Lance `docker compose build` deux fois de suite. Modifie un fichier de `src/` et reconstruis : quelles couches sont refaites ? Ajoute une ligne vide dans `package.json` et reconstruis : qu'est-ce qui change ?
7. **L'utilisateur.** Lance `docker compose exec app whoami`. Retire la ligne `USER node` du `Dockerfile`, reconstruis, et relance la commande. Qu'est-ce qui a changé, et pourquoi est-ce moins sûr ? Remets la ligne.
8. **Sauvegarde et restauration.** Sauvegarde la base, fais `docker compose down -v`, relance, puis restaure. Tes tâches sont-elles revenues ?
9. **Sans Compose.** Lance le projet à la main en suivant la partie [Lancer le projet sans Compose](#lancer-le-projet-sans-compose). À quelle ligne de `docker-compose.yml` correspond chaque option ?
10. **Un troisième service.** Ajoute le service `adminer` (image `adminer`, port `8081:8080`) pour explorer la base dans le navigateur. Quel nom de serveur faut-il taper dans son formulaire de connexion, et pourquoi ?

### 17. Quand ça ne marche pas

| Ce que tu vois | La cause probable | Que faire |
| --- | --- | --- |
| `port is already allocated` | Le port 3000 est déjà pris sur ta machine | Mets `APP_PORT=8080` dans `.env` |
| `Cannot connect to the Docker daemon` | Docker n'est pas démarré | Lance Docker Desktop, ou `sudo systemctl start docker` |
| `permission denied` sur le socket Docker (Linux) | Ton utilisateur n'est pas dans le groupe `docker` | `sudo usermod -aG docker $USER`, puis reconnecte-toi |
| La page affiche « Une erreur est survenue » | L'application n'arrive pas à parler à la base | `docker compose logs app` puis `docker compose logs db` |
| `ECONNREFUSED 127.0.0.1:5432` dans les journaux | `DB_HOST` vaut `localhost` | Remets `DB_HOST: db` |
| Tu as changé `init.sql` et rien ne bouge | Le script ne s'exécute que sur un volume vide | `docker compose down -v` puis `docker compose up` |
| Tu as changé `package.json` et le module est introuvable | L'image contient les anciennes dépendances | `docker compose up --build` |
| Tu as changé le mot de passe dans `.env` et la base le refuse | Le volume garde l'ancien mot de passe | `docker compose down -v` (perd les données) |

Le premier réflexe, toujours : **lire les journaux**.

```bash
docker compose logs -f
```

---

## L'application

Cette partie décrit rapidement l'application qui sert de support au cours : ses données et l'organisation de son code.

### La modélisation

#### Le besoin

Une personne gère sa liste de tâches. Elle peut :

- voir toutes ses tâches (les tâches à faire d'abord) ;
- ajouter une tâche ;
- modifier le titre d'une tâche ;
- marquer une tâche comme faite, ou la remettre à faire ;
- supprimer une tâche.

Les règles : le titre est obligatoire, sans espaces inutiles autour, et fait 120 caractères au maximum.

```mermaid
flowchart LR
    U(("Utilisateur"))
    U --> A1["Voir les tâches"]
    U --> A2["Ajouter une tâche"]
    U --> A3["Modifier le titre"]
    U --> A4["Marquer faite / à faire"]
    U --> A5["Supprimer une tâche"]
```

#### Le modèle conceptuel (MCD)

Une seule entité suffit : la tâche.

```mermaid
erDiagram
    TODO {
        int id PK "identifiant, créé par la base"
        string title "le titre, 120 caractères au plus"
        boolean done "faite ou non, faux au départ"
        datetime created_at "date de création"
    }
```

#### Le modèle logique (MLD)

```
todo (id, title, done, created_at)
     clé primaire : id
```

#### Le modèle physique (SQL)

C'est le fichier `db/init.sql` :

```sql
CREATE TABLE IF NOT EXISTS todo (
  id         SERIAL PRIMARY KEY,
  title      VARCHAR(120) NOT NULL,
  done       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

| Colonne | Type | Règle |
| --- | --- | --- |
| `id` | `SERIAL` | Numéro donné automatiquement par la base ; clé primaire |
| `title` | `VARCHAR(120)` | Obligatoire (`NOT NULL`), 120 caractères au plus |
| `done` | `BOOLEAN` | `FALSE` par défaut |
| `created_at` | `TIMESTAMPTZ` | La date du moment, remplie par la base |

#### Le CRUD et ses adresses

| Lettre | Action | Adresse | SQL |
| --- | --- | --- | --- |
| **C**reate | Ajouter une tâche | `POST /todos` | `INSERT` |
| **R**ead | Voir la liste | `GET /todos` | `SELECT` |
| **R**ead | Ouvrir le formulaire de modification | `GET /todos/:id/edit` | `SELECT ... WHERE id` |
| **U**pdate | Modifier le titre | `POST /todos/:id` | `UPDATE` |
| **U**pdate | Faite / à faire | `POST /todos/:id/toggle` | `UPDATE` |
| **D**elete | Supprimer | `POST /todos/:id/delete` | `DELETE` |

Les modifications et la suppression passent par `POST` parce qu'un formulaire HTML ne sait envoyer que `GET` et `POST`.

#### Les classes

```mermaid
classDiagram
    class TodoController {
        +index(req, res)
        +create(req, res)
        +edit(req, res)
        +update(req, res)
        +toggle(req, res)
        +remove(req, res)
    }
    class TodoService {
        -repository
        +list()
        +get(id)
        +create(title)
        +rename(id, title)
        +toggle(id)
        +remove(id)
    }
    class TodoRepository {
        <<contrat>>
        +findAll()
        +findById(id)
        +create(data)
        +update(id, data)
        +remove(id)
    }
    class PostgresTodoRepository {
        -pool
    }
    class InMemoryTodoRepository {
        -todos
    }
    TodoController --> TodoService : utilise
    TodoService --> TodoRepository : utilise
    TodoRepository <|.. PostgresTodoRepository : respecte
    TodoRepository <|.. InMemoryTodoRepository : respecte
```

### L'architecture du code : MVC

**MVC** sépare le code en trois rôles.

**L'image de la vraie vie : le restaurant.**

- Le **serveur** (le **Contrôleur**) prend ta commande, la transmet, puis t'apporte le plat. Il ne cuisine pas.
- La **cuisine et sa réserve** (le **Modèle**) : c'est là que sont les ingrédients, c'est-à-dire les données.
- L'**assiette dressée** (la **Vue**) : la présentation de ce qu'on te sert.

Dans ce projet, il y a un rôle de plus entre le contrôleur et le modèle : le **service**, c'est le **chef**. Il connaît les règles de la maison (« pas de titre vide ») et décide si la commande est acceptable.

| Rôle | Dossier | Ce qu'il fait | Ce qu'il ne fait pas |
| --- | --- | --- | --- |
| Routes | `src/routes/` | Relie une adresse à une action | Aucune logique |
| **Contrôleur** | `src/controllers/` | Lit la requête, appelle le service, choisit la vue ou la redirection | Pas de SQL, pas de règle du métier |
| Service | `src/services/` | Applique les règles (titre valide, tâche existante) | Ne connaît ni HTTP ni SQL |
| **Modèle** | `src/models/` | Lit et écrit dans la base | Ne décide de rien |
| **Vue** | `src/views/` | Fabrique le HTML | Aucun calcul |

#### Le trajet d'une requête : « ajouter une tâche »

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant R as Routes
    participant C as Contrôleur
    participant S as Service
    participant M as Modèle (dépôt)
    participant DB as PostgreSQL
    participant V as Vue

    U->>R: POST /todos (title = "Acheter du pain")
    R->>C: create(req, res)
    C->>S: create("Acheter du pain")
    S->>S: vérifie le titre
    S->>M: create({ title })
    M->>DB: INSERT INTO todo ...
    DB-->>M: la nouvelle ligne
    M-->>S: la tâche
    S-->>C: la tâche
    C-->>U: redirection vers /todos
    U->>R: GET /todos
    R->>C: index(req, res)
    C->>S: list()
    S->>M: findAll()
    M->>DB: SELECT * FROM todo ...
    DB-->>M: les lignes
    M-->>C: les tâches
    C->>V: render("pages/todos", { todos })
    V-->>U: la page HTML
```

Si le titre est vide, le service lance une `ValidationError`. Le contrôleur la reconnaît et réaffiche la liste avec le message, à côté du champ, sans perdre ce que la personne avait tapé.

#### Et le MVT de Django ?

C'est la même idée, avec d'autres noms :

| MVC (ce projet) | MVT (Django) |
| --- | --- |
| Modèle | Model |
| Vue (le HTML) | Template |
| Contrôleur | View |

Attention au faux ami : la « View » de Django correspond au **contrôleur**, pas à la vue.

---

## Design

L'interface est un tableau de bord construit avec un **système de design atomique**, sur une palette bleu profond où chaque couleur a un rôle.

Cette partie garde la trace de la refonte de l'interface : la palette, le système de design atomique, les contrastes mesurés et les changements faits, avec la règle qui les justifie.

### Le projet

| Élément | Valeur |
|---|---|
| Produit | Une liste de tâches, support d'un cours sur Docker |
| Public | Des apprenants qui découvrent Docker, souvent débutants |
| Appareils | Ordinateur d'abord (le cours se suit au clavier), téléphone possible |
| Langue | Français |
| Objectif de l'écran principal | Ajouter une tâche et suivre l'état de ses tâches |
| Exigence d'accessibilité | Contraste WCAG 2.1 niveau AA |

### La palette et les rôles

La palette de départ compte quatre couleurs. Chacune reçoit un rôle, et un seul.

| Couleur | Valeur | Jeton | Rôle |
|---|---|---|---|
| Bleu profond | `#0A3C6E` | `--color-primary` | Barre latérale, action principale, titres, chiffres clés |
| Bleu vif | `#1783C1` | `--color-accent` | Anneau de focus, barre d'avancement, trait de l'onglet actif |
| Gris anthracite | `#333333` | `--color-text` | Texte courant |
| Blanc | `#FFFFFF` | `--color-surface` | Panneaux et champs |

Des nuances dérivées complètent la palette, sans ajouter de teinte :

| Nuance | Valeur | Jeton | Rôle |
|---|---|---|---|
| Fond de l'application | `#F3F6FA` | `--color-bg` | Grande surface neutre, légèrement bleutée |
| Teinte claire | `#E6F1F9` | `--color-tint` | Fond de l'étiquette « À faire », piste de la barre |
| Bleu sombre | `#072C52` | `--color-primary-strong` | Survol de l'action principale |
| Texte secondaire | `#566270` | `--color-text-muted` | Aides, dates, en-têtes de tableau |
| Contour | `#6A7B8E` | `--color-border-strong` | Contour des champs et des boutons secondaires |
| Séparateur | `#D5DDE6` | `--color-border` | Bordure des panneaux et lignes du tableau |

Une seule couleur vient d'en dehors de la palette : le rouge `#B3261E` (`--color-danger`), réservé à l'erreur et à la suppression. Une couleur de statut doit rester distincte de la couleur de marque, et elle est toujours accompagnée d'un texte.

Répartition : le fond neutre et le blanc occupent la plus grande surface, le bleu profond structure (barre latérale, titres), le bleu vif reste rare et signale ce qui est actif.

### Le système de design atomique

L'interface est construite par niveaux, du plus petit au plus grand. Chaque niveau n'utilise que les niveaux en dessous de lui.

```mermaid
flowchart LR
    T["Jetons<br/>couleurs, espacements,<br/>typographie"] --> A["Atomes<br/>bouton, étiquette,<br/>champ, icône"]
    A --> M["Molécules<br/>champ de formulaire,<br/>chiffre clé, onglets"]
    M --> O["Organismes<br/>barre latérale,<br/>tableau des tâches"]
    O --> G["Gabarit<br/>tableau de bord"]
    G --> P["Pages<br/>tâches, modification,<br/>erreur"]
```

| Niveau | Image de la vraie vie | Vues | Feuille de style |
|---|---|---|---|
| **Jetons** | Le nuancier et la règle graduée | | `src/public/css/tokens.css` |
| **Atomes** | Les briques | `atoms/` : `button`, `badge`, `input`, `icon` | `atoms.css` |
| **Molécules** | Un mur fait de quelques briques | `molecules/` : `form-field`, `stat`, `nav-item`, `filter-tabs`, `pagination`, `swatch` | `molecules.css` |
| **Organismes** | Une pièce de la maison | `organisms/` : `sidebar`, `page-header`, `stats`, `todo-add`, `todo-table`, `todo-edit-form` | `organisms.css` |
| **Gabarits** | Le plan de la maison, sans les meubles | `templates/` : `dashboard-start`, `dashboard-end` | `templates.css` |
| **Pages** | La maison meublée | `pages/` : `todos`, `todo-edit`, `error` | aucune |

Les règles du système :

- **Les jetons sont la seule source des valeurs.** Aucune couleur ni aucun espacement n'est écrit en dur dans une feuille de style de composant.
- **Espacements** : 4, 8, 12, 16, 24, 32, 48. Rien d'autre.
- **Typographie** : une seule police, Inter, servie par l'application (aucun appel à un site extérieur). Cinq tailles : 14, 16, 18, 22, 32.
- **Formes** : arrondis de 4 et 6 px, bordures d'un pixel, une seule ombre très légère. Pas de dégradé.
- **Boutons** : une forme, quatre rangs (principal, secondaire, de ligne, suppression). Un seul bouton principal par écran.
- **Taille des commandes** : 44 px avec une souris, 48 px sur un écran tactile (`@media (pointer: coarse)`).

### Les contrastes mesurés

Mesures faites avec le calcul WCAG 2.1. Seuils : 4,5:1 pour un texte courant, 3:1 pour un grand texte ou un élément graphique.

| Élément | Fond | Rapport | Usage retenu |
|---|---|---|---|
| Texte `#333333` | Blanc | 12,63 | Tout texte |
| Texte `#333333` | Fond de page `#F3F6FA` | 11,66 | Tout texte |
| Blanc | Bleu profond `#0A3C6E` | 11,14 | Texte de la barre latérale, du bouton principal et de l'étiquette « Faite » |
| Bleu profond `#0A3C6E` | Blanc | 11,14 | Titres, bouton secondaire |
| Bleu profond `#0A3C6E` | Teinte `#E6F1F9` | 9,72 | Étiquette « À faire » |
| Bleu très clair `#D6E6F5` | Bleu profond `#0A3C6E` | 8,75 | Liens inactifs de la barre latérale |
| Texte secondaire `#566270` | Blanc | 6,22 | Aides, dates, onglets inactifs |
| Texte secondaire `#566270` | Fond de page `#F3F6FA` | 5,74 | En-têtes du tableau, sous-titre de page |
| Rouge `#B3261E` | Blanc | 6,54 | Message d'erreur, bouton « Supprimer » |
| Contour `#6A7B8E` | Blanc | 4,34 | Contour de champ (élément graphique) |
| Bleu vif `#1783C1` | Blanc | 4,16 | Élément graphique seulement |
| Bleu vif `#1783C1` | Teinte `#E6F1F9` | 3,62 | Barre d'avancement sur sa piste |

Conséquence : le bleu vif n'atteint pas 4,5:1 sur blanc. Il n'est donc jamais utilisé pour du texte courant, ni comme fond d'un texte blanc. Il sert au focus, à la barre d'avancement et au trait de l'onglet actif. Dans la barre latérale, l'anneau de focus et le repère du lien actif passent en blanc, car le bleu vif sur le bleu profond ne dépasse pas 2,68:1.

### Avant et après

#### Écran « Tâches » : ajouter une tâche et suivre l'état de ses tâches

| Avant | Après |
|---|---|
| ![Avant](docs/assets/avant.png) | ![Après, sur ordinateur](docs/assets/tableau-de-bord.png) |

Sur téléphone, la barre latérale devient une barre du haut et chaque ligne du tableau devient un bloc :

![Après, sur téléphone](docs/assets/tableau-de-bord-telephone.png)

| # | Changement | Règle appliquée | Effet attendu |
|---|---|---|---|
| 1 | Disposition de tableau de bord : barre latérale fixe, contenu à droite | Une navigation constante, toujours permettre de revenir | Savoir où l'on est sur toutes les pages |
| 2 | Quatre chiffres clés en haut : total, à faire, faites, avancement | Le système répond à chaque action | Chaque bascule se voit tout de suite dans les chiffres |
| 3 | Liste en tableau : tâche, état, date, actions | Regrouper et aligner ce qui va ensemble | Comparer les tâches d'un coup d'œil, ligne par ligne |
| 4 | Onglets de filtre avec compteur : toutes, à faire, faites | Ne montrer que ce qui compte au moment où cela compte | Retrouver une tâche sans parcourir toute la liste |
| 5 | Un seul bouton plein : « Ajouter la tâche » | Une seule action principale, visuellement dominante | L'œil trouve tout de suite l'action de l'écran |
| 6 | Actions de ligne sans contour, avec icône et libellé | Jamais l'icône seule ; les actions secondaires restent discrètes | Moins de bruit visuel, sans deviner le sens d'une icône |
| 7 | « Supprimer » en rouge, distinct des autres actions | Une différence de style signale une différence de risque | Moins de suppressions par erreur |
| 8 | Étiquette « À faire » ou « Faite » en toutes lettres | Jamais la couleur seule pour porter un sens | L'état reste lisible sans distinguer les couleurs |
| 9 | Aide « 120 caractères au maximum » sous le champ | Prévenir l'erreur plutôt que la signaler | Moins de titres refusés |
| 10 | Message d'erreur sous le champ, avec icône et le mot « Erreur » | Erreur à côté du champ, qui dit quoi corriger | La correction se fait sans chercher |
| 11 | Message adapté quand un filtre ne donne rien | Aucune impasse, toujours dire quoi faire | Un écran vide qui s'explique |
| 12 | Pagination : 5 tâches par page, avec « Tâches 1 à 5 sur 12 » et « Page 1 sur 3 » | Ne pas surcharger un écran, dire où l'on se trouve | Une liste longue reste lisible, sans défilement sans fin |
| 13 | Plus d'espace entre les blocs et dans les panneaux | L'espace vide communique : il sépare les groupes | Chaque bloc se distingue sans effort |

### Ce qui reste à faire

- **Aucun test avec de vrais utilisateurs n'a été mené.** Les effets de la colonne de droite sont des effets attendus, pas des gains mesurés. Un test avec 3 à 5 apprenants, sur la tâche « ajoute une tâche, marque-la comme faite, puis supprime-la », reste à faire.
- **La suppression est immédiate**, sans confirmation ni annulation. C'est acceptable pour un exercice, mais une application réelle devrait proposer d'annuler.
- **Après une action, le filtre revient sur « Toutes » et la liste sur la première page.** Garder le filtre et la page en cours serait plus confortable.
- **La pagination se fait en mémoire** : l'application lit toutes les tâches puis en affiche 5. C'est suffisant pour une petite liste ; pour des milliers de tâches, il faudrait demander une seule page à la base avec `LIMIT` et `OFFSET`.
- **Pas de mode sombre** : hors du périmètre de cette refonte.
- Le texte agrandi à 200 % et la navigation au clavier ont été prévus dans le code (pas de hauteur fixe sur les textes, focus visible), mais pas vérifiés sur tous les navigateurs.

---

## CI

| Workflow | Déclencheur | Description |
|---|---|---|
| `ci.yml` | PR + push sur `main` et `develop` | Installation · vérification de la syntaxe · tests unitaires · `docker compose up` puis CRUD de bout en bout |

---

## Contributions

Tout le monde peut contribuer, pour le code comme pour le cours : corriger une faute, améliorer une explication, ajouter un exercice ou une fonctionnalité.

Avant d'ouvrir une pull request, lis le **[guide de contribution](CONTRIBUTING.md)** : branches Git Flow, commits conventionnels, règles d'architecture, de design et de rédaction. En résumé : tu forkes le dépôt, tu pars de `develop`, et tu ouvres une pull request vers `develop`.

### Auteur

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
