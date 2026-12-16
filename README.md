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
[![PRs bienvenues](https://img.shields.io/badge/PRs-bienvenues-0A3C6E.svg)](#contribuer)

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
  - [Pourquoi Docker ?](#2-pourquoi-docker-)
  - [Les notions, avec des images de la vraie vie](#3-les-notions-avec-des-images-de-la-vraie-vie)
  - [Le Dockerfile, ligne par ligne](#4-le-dockerfile-ligne-par-ligne)
  - [Les volumes, en détail](#5-les-volumes-en-détail)
  - [Le réseau et les ports](#6-le-réseau-et-les-ports)
  - [docker-compose.yml, ligne par ligne](#7-docker-composeyml-ligne-par-ligne)
  - [La modélisation](#8-la-modélisation)
  - [L'architecture du code : MVC](#9-larchitecture-du-code--mvc)
  - [SOLID et DRY dans ce projet](#10-solid-et-dry-dans-ce-projet)
  - [Aide-mémoire des commandes](#11-aide-mémoire-des-commandes)
  - [Exercices](#12-exercices)
  - [Quand ça ne marche pas](#13-quand-ça-ne-marche-pas)
- [Design](#design)
- [CI](#ci)
- [Contribuer](#contribuer)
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
├── LICENSE                            # Licence MIT
└── README.md                          # Présentation, cours, design et guide de contribution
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

Le projet est volontairement petit : le but est de comprendre Docker, pas l'application. Le cours contient 14 schémas Mermaid, affichés directement par GitHub.

### 1. Démarrer en 2 minutes

Il faut seulement Docker (Docker Desktop sur Windows et Mac, Docker Engine sur Linux). Pas besoin d'installer Node ni PostgreSQL.

```bash
docker compose up --build
```

Puis ouvre http://localhost:3000

Pour arrêter : `Ctrl + C`, puis :

```bash
docker compose down
```

Les fichiers du projet sont décrits dans la partie [Architecture](#architecture).

### 2. Pourquoi Docker ?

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


### 3. Les notions, avec des images de la vraie vie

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


### 4. Le Dockerfile, ligne par ligne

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


### 5. Les volumes, en détail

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


### 6. Le réseau et les ports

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


### 7. docker-compose.yml, ligne par ligne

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


### 8. La modélisation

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


### 9. L'architecture du code : MVC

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


### 10. SOLID et DRY dans ce projet

#### SOLID : cinq principes pour un code facile à faire évoluer

**S : une seule responsabilité (Single Responsibility)**

*Chaque fichier a une seule raison de changer.* Comme dans un restaurant : le serveur ne cuisine pas, le cuisinier ne fait pas la caisse.

- La table change ? Seul `models/postgresTodoRepository.js` bouge.
- Une règle change (titre de 200 caractères) ? Seul `services/todoService.js` bouge.
- Le HTML change ? Seules les vues bougent.

**O : ouvert à l'extension, fermé à la modification (Open/Closed)**

*On ajoute du neuf sans casser l'existant.* Comme une multiprise : tu branches un nouvel appareil sans refaire l'installation électrique.

Pour stocker les tâches ailleurs (un fichier, MongoDB), on écrit un **nouveau** dépôt avec les mêmes méthodes. Le service et le contrôleur ne changent pas d'une ligne. La preuve : `InMemoryTodoRepository` existe déjà à côté de `PostgresTodoRepository`.

**L : substitution de Liskov**

*Un remplaçant doit faire le même travail, sans surprise.* Comme une pile : n'importe quelle marque de pile AA fait marcher la télécommande.

Les deux dépôts ont les mêmes méthodes, qui renvoient la même forme d'objet (`{ id, title, done, createdAt }`) et `null` quand la tâche n'existe pas. Le service marche avec l'un comme avec l'autre : c'est ce qui permet aux tests de tourner sans base de données.

**I : ségrégation des interfaces (Interface Segregation)**

*Ne pas forcer quelqu'un à dépendre de ce qu'il n'utilise pas.* Comme une télécommande simple à cinq boutons, plutôt qu'une à cinquante dont on n'utilise que trois.

Le contrat du dépôt tient en cinq méthodes, toutes utilisées. Le contrôleur ne voit que le service ; il ne sait même pas qu'une base de données existe.

**D : inversion des dépendances (Dependency Inversion)**

*Dépendre d'un contrat, pas d'un outil précis.* Comme une prise murale : la lampe dépend de la forme de la prise, pas de la centrale qui fabrique le courant.

Le service ne fabrique pas son dépôt : il le **reçoit**.

```js
class TodoService {
  constructor(repository) {
    this.repository = repository;
  }
}
```

C'est `src/server.js`, et lui seul, qui assemble les pièces :

```js
const pool = createPool(config.db);
const todoService = new TodoService(new PostgresTodoRepository(pool));
const app = createApp({ todoService });
```

```mermaid
flowchart TB
    SRV["server.js<br/>(assemble tout)"]
    SRV --> APP["app.js"]
    APP --> CTRL["Contrôleur"]
    CTRL --> SVC["Service"]
    SVC --> CONTRAT{{"Contrat du dépôt<br/>findAll, findById, create, update, remove"}}
    PG["PostgresTodoRepository"] -. respecte .-> CONTRAT
    MEM["InMemoryTodoRepository"] -. respecte .-> CONTRAT
    SRV -. "choisit" .-> PG
    TEST["Les tests"] -. "choisissent" .-> MEM
```

#### DRY : ne te répète pas (Don't Repeat Yourself)

*Chaque chose est écrite à un seul endroit.* Comme une recette de pâte brisée notée une fois dans le carnet, et réutilisée pour toutes les tartes.

| Ce qui aurait pu être répété | Où c'est écrit une seule fois |
| --- | --- |
| Le haut et le bas des pages | `views/templates/dashboard-start.ejs` et `dashboard-end.ejs` |
| Le champ de formulaire (ajout et modification) | `views/molecules/form-field.ejs` |
| Le bouton, l'étiquette, l'icône | `views/atoms/` |
| Les couleurs et les espacements | `public/css/tokens.css` |
| La règle sur le titre | `cleanTitle()` dans `services/todoService.js` |
| La limite de 120 caractères côté serveur | `TITLE_MAX`, lue aussi par le formulaire |
| Le `try / catch` de chaque route | `middlewares/asyncHandler.js` |
| La page d'erreur | `middlewares/errorHandler.js` |
| La conversion d'une ligne SQL en objet | `toTodo()` dans le dépôt |
| Les réglages (ports, base) | `src/config.js` |

Une limite honnête : les 120 caractères sont aussi écrits dans `db/init.sql` (`VARCHAR(120)`). La base et le code sont deux mondes séparés ; si tu changes l'un, change l'autre.


### 11. Aide-mémoire des commandes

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


### 12. Exercices

Du plus simple au plus difficile. Chacun fait pratiquer une notion.

1. **Les données survivent.** Ajoute une tâche, fais `docker compose down` puis `docker compose up`. La tâche est-elle là ? Recommence avec `docker compose down -v`. Explique la différence.
2. **Le montage de dossier.** Conteneurs lancés, change un texte dans `src/views/organisms/todo-table.ejs` et recharge la page. As-tu dû reconstruire l'image ? Pourquoi ?
3. **Le port.** Crée un fichier `.env` avec `APP_PORT=8080`, relance, et ouvre la bonne adresse.
4. **Entrer dans un conteneur.** Avec `docker compose exec db psql -U todo -d todo`, tape `SELECT * FROM todo;`. Puis ajoute une ligne à la main et regarde la page.
5. **Le piège de `localhost`.** Dans `docker-compose.yml`, remplace `DB_HOST: db` par `DB_HOST: localhost`. Relance et lis les journaux. Explique l'erreur, puis remets `db`.
6. **Le cache.** Lance `docker compose build` deux fois de suite. Modifie un fichier de `src/` et reconstruis : quelles couches sont refaites ? Ajoute une ligne vide dans `package.json` et reconstruis : qu'est-ce qui change ?
7. **Une nouvelle colonne.** Ajoute une priorité (basse, normale, haute) à une tâche. Liste les fichiers à modifier : lequel pour la base, le modèle, le service, la vue ? Lesquels ne changent pas ?
8. **Un nouveau dépôt.** Écris un `JsonFileTodoRepository` qui range les tâches dans un fichier JSON, avec un volume pour ce fichier. Combien de lignes du service as-tu modifiées ?


### 13. Quand ça ne marche pas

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

## Contribuer

Merci de t'intéresser à **Todo Docker**. Tout le monde peut contribuer : corriger une faute, améliorer une explication du cours, ajouter un exercice ou une fonctionnalité. Ce guide explique comment proposer une modification.

### Branches (Git Flow)

| Branche | Rôle | Protégée |
|---|---|---|
| `main` | Version stable et publiée | Oui |
| `develop` | Branche d'intégration, base de toutes les nouvelles branches | Oui |
| `feature/<nom>` | Nouvelle fonctionnalité, créée depuis `develop` | Non |
| `fix/<nom>` | Correction de bug, créée depuis `develop` | Non |
| `hotfix/<nom>` | Correction urgente, créée depuis `main` puis fusionnée dans `main` et `develop` | Non |
| `release/<version>` | Préparation d'une version, créée depuis `develop` puis fusionnée dans `main` | Non |
| `docs/<nom>` · `chore/<nom>` · `ci/<nom>` | Documentation, maintenance, intégration continue | Non |

Aucun push direct n'est possible sur `main` et `develop` : tout passe par une pull request.

Les noms de branches sont en minuscules, avec des tirets entre les mots : `feature/priorite-des-taches`, `fix/titre-vide`.

### Étapes (GitHub Flow)

1. **Fork** le dépôt puis clone ton fork.
2. Pars de `develop` à jour :
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/ma-fonctionnalite
   ```
3. Code, en respectant l'architecture existante (voir plus bas).
4. Vérifie que tout fonctionne :
   ```bash
   npm install
   npm test
   docker compose up --build
   ```
5. Commit avec la convention ci-dessous, puis pousse ta branche.
6. Ouvre une **pull request vers `develop`** (jamais vers `main`) en remplissant le modèle.
7. Après revue et CI verte, la PR est fusionnée par le mainteneur.

### Convention de commits

Format [Conventional Commits](https://www.conventionalcommits.org/fr/), en français :

```text
<type>(<portée>): <description courte à l'infinitif>
```

| Type | Usage |
|---|---|
| `feat` | Nouvelle fonctionnalité |
| `fix` | Correction de bug |
| `docs` | Documentation et cours |
| `refactor` | Refactorisation sans changement de comportement |
| `test` | Ajout ou modification de tests |
| `chore` | Maintenance, dépendances, configuration |
| `ci` | Intégration continue |
| `style` | Mise en forme, sans impact sur le code |

Portées courantes : `app`, `docker`, `design`, `cours`, `readme`, `ci`.

Exemples :

```text
feat(app): ajouter une priorité aux tâches
fix(app): refuser un titre composé uniquement d'espaces
docs(cours): préciser la différence entre volume et montage de dossier
```

Un commit correspond à une modification cohérente. Évite les commits du type « modifs » ou « wip ».

### Règles d'architecture

- **MVC** : le SQL vit dans `src/models/`, le HTML dans `src/views/`, la lecture de la requête dans `src/controllers/`. Les règles du métier vivent dans `src/services/`.
- **SOLID** : une responsabilité par fichier. Les dépendances sont assemblées dans `src/server.js` et injectées, jamais créées dans un service ou un contrôleur.
- **DRY** : réutilise ce qui existe (`asyncHandler`, `errorHandler`, `cleanTitle`, les composants de `src/views/`) avant d'en créer.
- Un nouveau mode de stockage est un nouveau dépôt dans `src/models/`, avec les mêmes méthodes que `PostgresTodoRepository`.
- Toute nouvelle règle du métier est couverte par un test dans `test/`.
- Les commentaires du code sont **en français**.

### Règles de design

L'interface suit un **système de design atomique**, décrit dans la partie [Design](#design).

| Niveau | Dossier des vues | Feuille de style |
|---|---|---|
| Jetons | | `src/public/css/tokens.css` |
| Atomes | `src/views/atoms/` | `atoms.css` |
| Molécules | `src/views/molecules/` | `molecules.css` |
| Organismes | `src/views/organisms/` | `organisms.css` |
| Gabarits | `src/views/templates/` | `templates.css` |
| Pages | `src/views/pages/` | aucune : une page assemble des organismes |

- Les couleurs, les espacements et les tailles viennent des jetons. Pas de valeur écrite en dur dans une règle.
- Avant de créer un composant, vérifie qu'un atome ou une molécule ne fait pas déjà le travail.
- Un composant inclut seulement des composants de niveau inférieur : une molécule inclut des atomes, jamais un organisme.
- Tout couple texte et fond atteint un contraste de 4,5:1 (3:1 pour un grand texte ou un élément graphique). Les mesures sont dans la partie [Les contrastes mesurés](#les-contrastes-mesurés).
- Une seule action principale en couleur pleine par écran.

### Règles de rédaction

- Écrire en français, avec un vocabulaire accessible aux débutants.
- Pas d'emoji.
- Pas de tiret cadratin ni de tiret utilisé comme ponctuation : utiliser les deux points, une virgule ou une nouvelle phrase.
- Les commandes et les fichiers cités doivent être **exacts et testés** : les apprenants les copient tels quels.
- Indiquer le langage de chaque bloc de code (`bash`, `yaml`, `js`, `sql`, `text`).

### Signaler un bug ou proposer une idée

Ouvre une [issue](https://github.com/dravelimbolo/todo-docker/issues) en choisissant le modèle adapté. Décris le contexte, les étapes pour reproduire et le résultat attendu.

En contribuant, tu acceptes que ton travail soit distribué sous la licence [MIT](LICENSE) du projet.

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
