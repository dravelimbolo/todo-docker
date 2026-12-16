<div align="center">

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Inter&weight=900&size=48&duration=2800&pause=1200&color=0A3C6E&center=true&vCenter=true&width=1000&height=90&lines=Todo+Docker;Apprendre+Docker+par+un+CRUD)](https://github.com/dravelimbolo/todo-docker)

**`Cours · Docker · Docker Compose · Node.js · Express · PostgreSQL`**

_Un cours Docker du niveau débutant au niveau expert, avec des images de la vraie vie et des schémas._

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
Images   ·   Conteneurs   ·   Volumes   ·   Réseau   ·   Docker Compose   ·   Production
```

_Chaque notion : le mot, son sens en clair, une image du quotidien, les commandes._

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

## Démarrer le projet d'exemple

Le dépôt contient une petite application qui sert de terrain d'essai. Il faut seulement Docker.

```bash
git clone https://github.com/dravelimbolo/todo-docker.git
cd todo-docker
docker compose up --build
```

Ouvre ensuite **[http://localhost:3000](http://localhost:3000)**.

<div align="center">

![L'application d'exemple](docs/assets/tableau-de-bord.png)

</div>

Pour arrêter : `Ctrl + C`, puis `docker compose down`.

---

## Comment lire ce cours

Le cours va du niveau débutant au niveau expert. Lis-le dans l'ordre.

| Niveau | Tu sauras |
|---|---|
| **1. Débutant** | Dire ce qu'est Docker et lancer ton premier conteneur |
| **2. Intermédiaire** | Écrire un Dockerfile, ouvrir un port, garder des données |
| **3. Avancé** | Lancer plusieurs conteneurs ensemble avec Docker Compose |
| **4. Expert** | Préparer une image légère, sûre et prête pour la production |

Chaque notion suit le même plan :

- **Le mot** : le terme technique, tel que tu le liras partout.
- **En clair** : ce qu'il veut dire, en une phrase simple.
- **Dans la vraie vie** : une image du quotidien pour le retenir.
- **Les commandes** : ce que tu tapes. Elles ont été testées sur ce projet.
- **À retenir** : l'essentiel en une ligne.

---

## Sommaire

**Niveau 1 : débutant**

1. [Le problème que Docker résout](#1-le-problème-que-docker-résout)
2. [Conteneur ou machine virtuelle](#2-conteneur-ou-machine-virtuelle)
3. [Installer et vérifier](#3-installer-et-vérifier)
4. [L'image et le conteneur](#4-limage-et-le-conteneur)
5. [Le client, le moteur et le registre](#5-le-client-le-moteur-et-le-registre)
6. [Les premières commandes](#6-les-premières-commandes)
7. [La vie d'un conteneur](#7-la-vie-dun-conteneur)

**Niveau 2 : intermédiaire**

8. [Le Dockerfile](#8-le-dockerfile)
9. [Les couches et le cache](#9-les-couches-et-le-cache)
10. [Le fichier .dockerignore](#10-le-fichier-dockerignore)
11. [Les étiquettes de version](#11-les-étiquettes-de-version)
12. [Les ports](#12-les-ports)
13. [Les volumes](#13-les-volumes)
14. [Le réseau](#14-le-réseau)
15. [Les variables d'environnement](#15-les-variables-denvironnement)

**Niveau 3 : avancé**

16. [Docker Compose](#16-docker-compose)
17. [L'ordre de démarrage et la santé](#17-lordre-de-démarrage-et-la-santé)
18. [Les utilisateurs](#18-les-utilisateurs)
19. [Les secrets](#19-les-secrets)
20. [Sauvegarder et restaurer](#20-sauvegarder-et-restaurer)
21. [Publier une image](#21-publier-une-image)
22. [Faire le ménage](#22-faire-le-ménage)

**Niveau 4 : expert**

23. [Construire en plusieurs étapes](#23-construire-en-plusieurs-étapes)
24. [Alléger une image](#24-alléger-une-image)
25. [Sécuriser un conteneur](#25-sécuriser-un-conteneur)
26. [Limiter les ressources](#26-limiter-les-ressources)
27. [Redémarrer tout seul](#27-redémarrer-tout-seul)
28. [Les journaux et la surveillance](#28-les-journaux-et-la-surveillance)
29. [Isoler avec plusieurs réseaux](#29-isoler-avec-plusieurs-réseaux)
30. [Développement et production](#30-développement-et-production)
31. [Construire pour plusieurs processeurs](#31-construire-pour-plusieurs-processeurs)
32. [Automatiser avec la CI](#32-automatiser-avec-la-ci)
33. [Et après : l'orchestration](#33-et-après--lorchestration)

**Pour finir**

- [Aide-mémoire](#aide-mémoire)
- [Exercices](#exercices)
- [Quand ça ne marche pas](#quand-ça-ne-marche-pas)
- [Glossaire](#glossaire)
- [Contributions](#contributions)
- [Licence](#licence)

---

## Niveau 1 : débutant

### 1. Le problème que Docker résout

**En clair :** un programme marche sur ta machine. Il plante sur celle d'un collègue. Docker règle ce problème.

Pourquoi ça plante ? Les machines sont différentes. Tu as Node 22, ton collègue a Node 18. Tu as PostgreSQL, le serveur ne l'a pas.

**Dans la vraie vie : le conteneur maritime.** Avant lui, chaque marchandise se chargeait à sa façon. Depuis, tout voyage dans la même boîte. Le bateau, le train et le camion la transportent sans l'ouvrir.

Docker fait pareil. Il range le programme dans une boîte, avec tout ce qu'il lui faut. La boîte marche partout.

```mermaid
flowchart LR
    subgraph Sans["Sans Docker"]
        A1["Ta machine<br/>Node 22"] --> X1(("ça marche"))
        A2["Machine du collègue<br/>Node 18"] --> X2(("ça plante"))
    end
    subgraph Avec["Avec Docker"]
        I["La même boîte"] --> B1["Ta machine"]
        I --> B2["Machine du collègue"]
        I --> B3["Serveur"]
    end
```

**À retenir :** Docker emballe un programme avec tout ce qu'il lui faut, pour qu'il marche partout pareil.

### 2. Conteneur ou machine virtuelle

**Le mot : conteneur.** Une boîte isolée qui fait tourner un programme.

**Le mot : machine virtuelle.** Un ordinateur complet, simulé dans ton ordinateur.

**Dans la vraie vie :**

- La machine virtuelle est une **maison**. Elle a ses fondations, sa plomberie, son compteur. C'est lourd et long à construire.
- Le conteneur est un **appartement**. Il a sa porte et sa clé. Mais il partage les fondations et la plomberie de l'immeuble.

```mermaid
flowchart TB
    subgraph VM["Machines virtuelles : des maisons"]
        direction TB
        V1["Programme A<br/>+ système complet"] --> H1["Hyperviseur"]
        V2["Programme B<br/>+ système complet"] --> H1
        H1 --> M1["Machine"]
    end
    subgraph CT["Conteneurs : des appartements"]
        direction TB
        C1["Programme A"] --> D1["Docker"]
        C2["Programme B"] --> D1
        D1 --> N1["Un seul système partagé"]
        N1 --> M2["Machine"]
    end
```

| | Machine virtuelle | Conteneur |
|---|---|---|
| Taille | Des gigaoctets | Des mégaoctets |
| Démarrage | Des minutes | Une seconde |
| Contient | Un système complet | Le programme et ses dépendances |

**À retenir :** un conteneur est léger, parce qu'il partage le système de la machine.

### 3. Installer et vérifier

| Système | Quoi installer |
|---|---|
| Windows, Mac | [Docker Desktop](https://www.docker.com/products/docker-desktop/) |
| Linux | [Docker Engine](https://docs.docker.com/engine/install/) et son extension Compose |

**Les commandes :**

```bash
docker --version             # la version de Docker
docker compose version       # la version de Compose
docker run hello-world       # un conteneur de test
```

Si la dernière affiche « Hello from Docker! », tout est prêt.

### 4. L'image et le conteneur

**Le mot : image.** Un modèle figé. Il contient le programme et tout ce qu'il lui faut.

**Le mot : conteneur.** Une image en train de tourner.

**Dans la vraie vie :**

- L'image est un **plat surgelé**. Il est prêt, il ne change pas, il attend.
- Le conteneur est le **plat réchauffé et servi**. Avec un seul plat surgelé en stock, tu ne sers qu'une fois. Avec une image, tu sers autant de fois que tu veux.

```mermaid
flowchart LR
    DF["Dockerfile<br/>la recette"] -- "docker build" --> IMG["Image<br/>le plat surgelé"]
    IMG -- "docker run" --> C1["Conteneur 1"]
    IMG -- "docker run" --> C2["Conteneur 2"]
    IMG -- "docker run" --> C3["Conteneur 3"]
```

Trois règles :

- **Une image ne change jamais.** Tu modifies le programme ? Tu construis une nouvelle image.
- **Un conteneur est jetable.** On le supprime et on le recrée sans regret.
- **Un conteneur, un seul rôle.** Un pour l'application, un autre pour la base de données.

**À retenir :** l'image est le modèle, le conteneur est le modèle en marche.

### 5. Le client, le moteur et le registre

**Le mot : client.** La commande `docker` que tu tapes.

**Le mot : moteur** (daemon, engine). Le programme qui fait le vrai travail, en arrière-plan.

**Le mot : registre** (registry). Un entrepôt d'images sur Internet. Le plus connu est Docker Hub.

**Dans la vraie vie : le restaurant.** Tu passes commande au serveur (le client). La cuisine prépare (le moteur). S'il manque un ingrédient, elle l'envoie chercher chez le fournisseur (le registre).

```mermaid
flowchart LR
    U["Toi"] --> CLI["Client<br/>la commande docker"]
    CLI --> D["Moteur Docker"]
    D -- "image absente" --> R[("Registre<br/>Docker Hub")]
    R -- "image" --> D
    D --> C["Conteneur en marche"]
```

Ce qui se passe quand tu tapes `docker run postgres:17-alpine` :

1. Le client transmet la demande au moteur.
2. Le moteur cherche l'image sur ta machine.
3. Elle n'y est pas. Il la télécharge depuis le registre.
4. Il crée un conteneur à partir de l'image.
5. Il le démarre.

**À retenir :** tu donnes l'ordre, le moteur exécute, le registre fournit les images.

### 6. Les premières commandes

```bash
docker run hello-world            # crée et lance un conteneur
docker run -d nginx               # le lance en arrière-plan
docker ps                         # les conteneurs en marche
docker ps -a                      # tous, même arrêtés
docker logs <nom>                 # ce que le conteneur a écrit
docker stop <nom>                 # l'arrête
docker rm <nom>                   # le supprime
docker images                     # les images sur ta machine
```

`<nom>` est le nom du conteneur, ou le début de son identifiant. `docker ps` te les donne.

Les options de `docker run` à connaître :

| Option | En clair | Exemple |
|---|---|---|
| `-d` | Lance en arrière-plan | `docker run -d nginx` |
| `--name` | Donne un nom | `--name ma-base` |
| `-p` | Ouvre un port | `-p 8080:80` |
| `-v` | Branche un volume | `-v donnees:/data` |
| `-e` | Passe un réglage | `-e MOT_DE_PASSE=secret` |
| `--rm` | Supprime le conteneur à l'arrêt | `docker run --rm hello-world` |
| `-it` | Ouvre un terminal | `docker run -it node:22-alpine sh` |

**À retenir :** `docker run` crée un nouveau conteneur. `docker ps` montre ce qui tourne.

### 7. La vie d'un conteneur

**Dans la vraie vie : une lampe.** Tu la branches (créer), tu l'allumes (démarrer), tu l'éteins (arrêter), tu la jettes (supprimer).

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
```

`docker run` fait `create` puis `start` d'un seul coup.

**Le piège :** un conteneur arrêté existe encore. Il prend de la place. `docker ps -a` le montre, `docker rm` le supprime.

**À retenir :** arrêter n'est pas supprimer.

---

## Niveau 2 : intermédiaire

### 8. Le Dockerfile

**Le mot : Dockerfile.** Un fichier texte. Il décrit comment fabriquer une image, étape par étape.

**Dans la vraie vie : la recette de cuisine.** Les ingrédients, puis les étapes, dans l'ordre.

Voici celui du projet :

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
USER node
EXPOSE 3000
CMD ["node", "src/server.js"]
```

Ligne par ligne :

| Ligne | En clair |
|---|---|
| `FROM node:22-alpine` | On part d'une image qui contient déjà Node |
| `WORKDIR /app` | On travaille dans le dossier `/app` |
| `COPY package*.json ./` | On copie la liste des dépendances |
| `RUN npm ci --omit=dev` | On installe les dépendances |
| `COPY src ./src` | On copie le code |
| `USER node` | On quitte le compte administrateur |
| `EXPOSE 3000` | On note que le programme écoute sur le port 3000 |
| `CMD [...]` | On dit quoi lancer au démarrage |

Toutes les instructions :

| Instruction | En clair |
|---|---|
| `FROM` | L'image de départ. Toujours en premier. |
| `WORKDIR` | Le dossier de travail |
| `COPY` | Copie des fichiers de ta machine vers l'image |
| `RUN` | Exécute une commande pendant la fabrication |
| `CMD` | La commande lancée au démarrage du conteneur |
| `ENTRYPOINT` | Comme `CMD`, mais plus difficile à remplacer |
| `EXPOSE` | Note le port écouté. N'ouvre rien. |
| `ENV` | Définit un réglage dans l'image |
| `ARG` | Définit un réglage pour la fabrication seulement |
| `USER` | Change l'utilisateur |
| `HEALTHCHECK` | Dit comment vérifier que le programme va bien |

**`RUN` ou `CMD` ?** C'est la confusion la plus fréquente.

- `RUN` : une fois, à la fabrication. C'est cuisiner le plat à l'usine.
- `CMD` : à chaque démarrage. C'est le réchauffer chez toi.

**Les commandes :**

```bash
docker build -t todo-app .       # fabrique l'image et la nomme todo-app
docker history todo-app          # montre ses étapes et leur taille
```

Le point final désigne le dossier où Docker va chercher les fichiers.

**À retenir :** le Dockerfile est la recette, `docker build` la cuisine.

### 9. Les couches et le cache

**Le mot : couche** (layer). Le résultat d'une ligne du Dockerfile.

**Le mot : cache.** La mémoire des couches déjà faites. Docker les réutilise.

**Dans la vraie vie : un gâteau à étages.** Tu changes le glaçage ? Tu ne refais pas la génoise. Tu changes la génoise ? Tout ce qui est dessus est à refaire.

```mermaid
flowchart TB
    L1["FROM node:22-alpine<br/>change rarement"] --> L2["COPY package*.json"]
    L2 --> L3["RUN npm ci<br/>long"]
    L3 --> L4["COPY src<br/>change tout le temps"]
    L4 --> L5["CMD"]
    style L4 fill:#ffe3b3,stroke:#b36b00
    style L5 fill:#ffe3b3,stroke:#b36b00
```

Quand une couche change, Docker refait cette couche et toutes celles du dessous dans le schéma.

C'est pour cela que le Dockerfile copie `package.json` **avant** le code. Tu modifies le code ? Seules les couches en orange sont refaites. L'installation des dépendances n'est pas relancée.

**À retenir :** ce qui change rarement en haut, ce qui change souvent en bas.

### 10. Le fichier .dockerignore

**En clair :** la liste de ce qui ne doit pas entrer dans l'image.

**Dans la vraie vie : la valise.** Tu ne pars pas en voyage avec toute ta maison. Tu laisses ce qui ne sert pas.

```text
node_modules
.git
.env
```

Deux raisons :

- L'image est plus petite et se fabrique plus vite.
- Les secrets du fichier `.env` ne partent pas dans l'image.

**À retenir :** c'est le `.gitignore` de Docker.

### 11. Les étiquettes de version

**Le mot : étiquette** (tag). La version d'une image. Elle s'écrit après les deux points.

```text
dravelimbolo/todo-app:1.0
└────┬─────┘ └───┬──┘ └┬┘
  compte        nom   étiquette
```

**Dans la vraie vie : la date sur un pot de confiture.** Sans date, tu ne sais pas ce que tu ouvres.

Sans étiquette, Docker prend `latest`. Ce mot veut dire « la dernière publiée ». Elle change sans prévenir.

```bash
docker pull postgres:17-alpine     # une version précise : toujours la même
docker pull postgres               # latest : peut changer demain
```

**À retenir :** écris toujours une version précise.

### 12. Les ports

**Le mot : port.** Un numéro de porte. Un programme y attend les connexions.

**Le mot : publier un port.** Relier une porte de ta machine à une porte du conteneur.

**Dans la vraie vie : le standard téléphonique.** Tu appelles le numéro de l'entreprise. Le standard transfère vers le bon poste intérieur.

Un conteneur est fermé par défaut. Personne n'y entre de l'extérieur. Pour ouvrir :

```bash
docker run -p 8080:3000 todo-app
```

```mermaid
flowchart LR
    NAV["Ton navigateur<br/>localhost:8080"] -- "port 8080<br/>de ta machine" --> P["-p 8080:3000"]
    P -- "port 3000<br/>du conteneur" --> APP["Programme<br/>dans le conteneur"]
```

Le **premier** nombre est le port de ta machine. Le **second** est celui du conteneur.

| Ce que tu écris | Effet |
|---|---|
| `EXPOSE 3000` dans le Dockerfile | Une note. N'ouvre rien. |
| `-p 8080:3000` | Ouvre vraiment la porte |

**À retenir :** `-p machine:conteneur`. Sans `-p`, la porte reste fermée.

### 13. Les volumes

**Le problème :** un conteneur a son disque. Ce disque disparaît avec lui.

**Dans la vraie vie : la chambre d'hôtel.** Tu poses tes affaires. Quand tu rends la clé, la chambre est vidée. Pour garder quelque chose, tu le ranges ailleurs.

**Le mot : volume.** Un espace de stockage en dehors du conteneur. Il survit à sa suppression.

Il y a trois façons de stocker :

| Le mot | En clair | Dans la vraie vie | Pour quoi |
|---|---|---|---|
| **Volume nommé** | Un espace géré par Docker, avec un nom | Le box de stockage loué | Les données à garder |
| **Montage de dossier** (bind mount) | Un dossier de ta machine, visible dans le conteneur | Une fenêtre entre deux pièces | Ton code, en développement |
| **tmpfs** | Un espace en mémoire vive | L'ardoise, effacée à l'extinction | Des données temporaires |

```mermaid
flowchart LR
    subgraph PC["Ta machine"]
        SRC["Dossier ./src"]
        subgraph ZONE["Zone gérée par Docker"]
            VOL[("Volume db_data")]
        end
    end
    subgraph APP["Conteneur app"]
        ASRC["/app/src"]
    end
    subgraph DB["Conteneur db"]
        DATA["/var/lib/postgresql/data"]
    end
    SRC <-- "montage de dossier" --> ASRC
    VOL <-- "volume nommé" --> DATA
```

**Comment les reconnaître ?** Regarde la partie gauche.

```bash
-v db_data:/var/lib/postgresql/data     # un simple nom : volume nommé
-v ./src:/app/src                       # commence par ./ ou / : montage de dossier
-v ./init.sql:/init.sql:ro              # :ro veut dire lecture seule
```

La vie des données :

```mermaid
sequenceDiagram
    participant Toi
    participant C as Conteneur
    participant V as Volume
    Toi->>C: démarre
    C->>V: écrit les données
    Toi->>C: supprime le conteneur
    Note over V: le volume reste
    Toi->>C: recrée le conteneur
    C->>V: relit les données
    Note over C: rien n'est perdu
```

**Les commandes :**

```bash
docker volume ls                    # la liste des volumes
docker volume inspect <nom>         # ses détails
docker volume rm <nom>              # le supprimer
```

**À retenir :** ce qui compte va dans un volume, jamais dans le conteneur.

### 14. Le réseau

**Le mot : réseau.** Un lien privé entre des conteneurs.

**Dans la vraie vie : l'interphone de l'immeuble.** Les voisins s'appellent par leur nom, sans sortir dans la rue.

Sur un même réseau, un conteneur en appelle un autre **par son nom**. Docker tient l'annuaire.

```mermaid
flowchart LR
    NAV["Ton navigateur"]
    subgraph NET["Réseau privé"]
        APP["Conteneur app"]
        DB[("Conteneur db")]
        APP -- "db:5432<br/>par son nom" --> DB
    end
    NAV -- "port publié 3000" --> APP
    NAV -. "aucun port publié" .-x DB
```

Dans ce projet, l'application joint la base à l'adresse `db`. La base n'a aucun port publié. Seule l'application peut lui parler.

**Le piège de `localhost`.** Dans un conteneur, `localhost` désigne **le conteneur lui-même**. Pas ta machine. Pas le conteneur voisin. C'est comme composer son propre numéro sur l'interphone.

**Les commandes :**

```bash
docker network ls                                  # les réseaux
docker network create mon-reseau                   # en créer un
docker run --network mon-reseau --name db postgres:17-alpine
docker compose exec app sh -c "getent hosts db"    # l'adresse de db, vue depuis app
```

**À retenir :** entre conteneurs, on s'appelle par le nom, jamais par `localhost`.

### 15. Les variables d'environnement

**Le mot : variable d'environnement.** Un réglage donné au conteneur au démarrage.

**Dans la vraie vie : le thermostat.** Le radiateur est le même partout. Seule la température réglée change.

La même image sert en développement et en production. Seuls les réglages changent.

```bash
docker run -e POSTGRES_PASSWORD=secret postgres:17-alpine
```

```mermaid
flowchart LR
    ENV["Fichier .env<br/>ou option -e"] --> CT["Conteneur<br/>reçoit la variable"]
    CT --> CODE["Le programme<br/>la lit au démarrage"]
```

**Les commandes :**

```bash
docker compose exec app env        # les variables vues par le conteneur
```

**À retenir :** le code ne change pas, le réglage change.

---

## Niveau 3 : avancé

### 16. Docker Compose

**Le problème :** une application a souvent plusieurs conteneurs. Les lancer un par un est long et source d'erreurs.

**Le mot : Docker Compose.** Un outil qui lance plusieurs conteneurs d'un coup, à partir d'un seul fichier.

**Le mot : service.** Dans ce fichier, la description d'un conteneur.

**Dans la vraie vie : le chef d'orchestre.** Chaque musicien sait jouer. Le chef dit qui entre, et quand.

Voici le fichier du projet, simplifié :

```yaml
services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:-todo_secret}
    volumes:
      - db_data:/var/lib/postgresql/data

  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DB_HOST: db
    depends_on:
      db:
        condition: service_healthy

volumes:
  db_data:
```

Les mots-clés :

| Mot-clé | En clair |
|---|---|
| `services` | La liste des conteneurs |
| `image` | Une image toute prête à télécharger |
| `build` | Le dossier du Dockerfile à construire |
| `ports` | Les ports à publier |
| `environment` | Les réglages |
| `volumes` (dans un service) | Ce qu'on branche sur le conteneur |
| `volumes` (tout en bas) | La déclaration des volumes nommés |
| `depends_on` | Qui doit démarrer avant |
| `healthcheck` | Comment vérifier que le service est prêt |
| `command` | Remplace la commande de démarrage |
| `restart` | Quoi faire si le conteneur s'arrête |

`${POSTGRES_PASSWORD:-todo_secret}` se lit : la valeur du fichier `.env` si elle existe, sinon `todo_secret`.

Compose crée tout seul un réseau privé. Chaque service y porte son nom. C'est pour cela que `DB_HOST` vaut `db`.

Avec et sans Compose :

```mermaid
flowchart TB
    subgraph Sans["Sans Compose : 5 commandes"]
        direction TB
        S1["docker network create"] --> S2["docker volume create"]
        S2 --> S3["docker run ... postgres"]
        S3 --> S4["docker build"]
        S4 --> S5["docker run ... app"]
    end
    subgraph Avec["Avec Compose : 1 commande"]
        A1["docker compose up"]
    end
```

**Les commandes :**

```bash
docker compose up --build        # construit et démarre tout
docker compose up -d             # démarre en arrière-plan
docker compose ps                # l'état des services
docker compose logs -f app       # les journaux d'un service, en direct
docker compose exec app sh       # un terminal dans un service
docker compose restart app       # redémarre un service
docker compose stop              # arrête sans supprimer
docker compose down              # arrête et supprime les conteneurs
docker compose down -v           # supprime aussi les volumes
docker compose config            # affiche le fichier, variables remplacées
```

**Le piège :** `down` garde les données. `down -v` les efface pour de bon.

**À retenir :** un fichier décrit tout, une commande lance tout.

### 17. L'ordre de démarrage et la santé

**Le problème :** l'application démarre plus vite que la base. Elle l'appelle trop tôt et échoue.

**Le mot : healthcheck.** Une petite commande répétée. Elle dit si le service est prêt.

**Dans la vraie vie : le restaurant qui ouvre.** La porte est ouverte, mais la cuisine chauffe encore. Le serveur attend le signal du chef avant de prendre les commandes.

« Démarré » ne veut pas dire « prêt ».

```yaml
db:
  healthcheck:
    test: ["CMD-SHELL", "pg_isready -U todo -d todo"]
    interval: 5s
    retries: 10

app:
  depends_on:
    db:
      condition: service_healthy
```

```mermaid
sequenceDiagram
    participant Compose
    participant db
    participant app
    Compose->>db: démarre
    loop toutes les 5 secondes
        Compose->>db: es-tu prête ?
    end
    db-->>Compose: oui
    Compose->>app: démarre
```

**Les commandes :**

```bash
docker compose ps                                              # la colonne STATUS affiche (healthy)
docker inspect --format '{{.State.Health.Status}}' <nom>       # healthy, starting ou unhealthy
```

**À retenir :** `depends_on` seul attend le démarrage. Avec `service_healthy`, il attend que le service soit prêt.

### 18. Les utilisateurs

**En clair :** dans un conteneur, un programme tourne sous un compte. Par défaut, c'est `root`, le compte qui a tous les droits.

**Dans la vraie vie : le badge d'accès.** Le badge d'un stagiaire n'ouvre pas la salle des serveurs. S'il est volé, les dégâts sont limités.

Si une faille livre ton programme à un attaquant, il obtient les droits du compte. Autant qu'ils soient petits.

```dockerfile
RUN npm ci --omit=dev      # a besoin des droits complets
USER node                  # à partir d'ici, droits réduits
```

L'ordre compte. L'installation vient **avant** `USER`.

**Les commandes :**

```bash
docker compose exec app whoami              # node
docker compose exec app touch /app/essai    # Permission denied
docker compose exec -u root app whoami      # root, pour un dépannage
```

**À retenir :** jamais `root` sans raison.

### 19. Les secrets

**Le mot : secret.** Une information à ne pas montrer : mot de passe, clé.

**Dans la vraie vie : la clé de la maison.** Tu ne la colles pas sur la porte. Tu ne la photographies pas pour la publier.

| Où | Pourquoi c'est dangereux |
|---|---|
| Dans le Dockerfile | Le secret reste dans l'image, lisible par qui la télécharge |
| Sur GitHub | Tout le monde peut le lire |
| Dans l'image | Même après suppression, il reste dans les anciennes couches |

Ce que fait le projet :

- Les réglages vivent dans un fichier `.env`.
- `.env` est dans `.gitignore` : il ne part pas sur GitHub.
- `.env` est dans `.dockerignore` : il n'entre pas dans l'image.
- `.env.example` montre les noms des réglages, sans vraie valeur.

**À retenir :** un secret se passe au démarrage, il ne s'écrit jamais dans l'image.

### 20. Sauvegarder et restaurer

**En clair :** un volume protège d'une suppression de conteneur. Il ne protège pas d'une erreur ou d'une panne de disque.

**Dans la vraie vie : la photocopie d'un papier important.** L'original est bien rangé. Tu gardes quand même une copie ailleurs.

**Les commandes :**

```bash
# Sauvegarder : la base entière dans un fichier de ta machine
docker compose exec -T db pg_dump -U todo --clean --if-exists todo > sauvegarde.sql

# Restaurer
docker compose exec -T db psql -U todo -d todo < sauvegarde.sql
```

L'option `-T` est nécessaire dès qu'on redirige vers un fichier.

**À retenir :** un volume n'est pas une sauvegarde.

### 21. Publier une image

**En clair :** tu envoies ton image dans un registre. Les autres peuvent la télécharger.

**Dans la vraie vie : mettre un produit en rayon.** Tant qu'il est dans ta cuisine, personne ne peut l'acheter.

```mermaid
flowchart LR
    A["Ta machine<br/>docker build"] -- "docker push" --> R[("Registre")]
    R -- "docker pull" --> B["Le serveur"]
    R -- "docker pull" --> C["Un collègue"]
```

**Les commandes :**

```bash
docker login
docker build -t ton-compte/todo-app:1.0 .
docker push ton-compte/todo-app:1.0
docker pull ton-compte/todo-app:1.0
```

Il faut un compte sur [hub.docker.com](https://hub.docker.com). Ces quatre commandes n'ont pas été testées ici pour cette raison.

**À retenir :** `push` envoie, `pull` récupère.

### 22. Faire le ménage

**En clair :** Docker garde tout. Les vieilles images et les conteneurs arrêtés remplissent le disque.

**Dans la vraie vie : le garage.** Si tu ne tries jamais, tu ne peux plus rentrer la voiture.

**Les commandes :**

```bash
docker system df                 # la place occupée
docker container prune           # supprime les conteneurs arrêtés
docker image prune               # supprime les images inutiles
docker system prune              # conteneurs arrêtés, réseaux inutiles, cache
```

**Le piège :** `docker system prune --volumes` supprime aussi les volumes inutilisés. Donc des données.

**À retenir :** regarde avec `df` avant de supprimer avec `prune`.

---

## Niveau 4 : expert

### 23. Construire en plusieurs étapes

**Le mot : multi-stage build.** Un Dockerfile avec plusieurs `FROM`. Chaque `FROM` ouvre une étape. Seule la dernière devient l'image finale.

**Dans la vraie vie : l'échafaudage.** Il faut un échafaudage pour bâtir la maison. On ne le livre pas avec.

Les outils de fabrication restent dans la première étape. L'image finale ne garde que le résultat.

```dockerfile
# Étape 1 : préparer
FROM node:22-alpine AS dependances
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

# Étape 2 : l'image finale
FROM node:22-alpine
WORKDIR /app
COPY --from=dependances /app/node_modules ./node_modules
COPY package.json ./
COPY src ./src
USER node
CMD ["node", "src/server.js"]
```

`AS dependances` nomme l'étape. `COPY --from=dependances` vient y chercher des fichiers.

```mermaid
flowchart LR
    subgraph E1["Étape 1 : fabrication"]
        O["Outils de construction"] --> R1["Résultat"]
    end
    subgraph E2["Étape 2 : image finale"]
        R2["Résultat seulement"]
    end
    R1 -- "COPY --from" --> R2
    O -. "jetés" .-x R2
```

Le gain dépend du langage. Sur ce projet, l'image passe de 256 à 248 Mo : peu, car Node n'a rien à compiler. Avec un langage compilé comme Go, l'image finale peut ne peser que quelques mégaoctets.

**À retenir :** on construit dans une étape, on livre dans une autre.

### 24. Alléger une image

**Pourquoi :** une petite image se télécharge vite, démarre vite, et offre moins de prises à un attaquant.

**Dans la vraie vie : le sac de randonnée.** Chaque objet en trop se porte toute la journée.

| Geste | Effet |
|---|---|
| Partir d'une petite base : `node:22-alpine` plutôt que `node:22` | Des centaines de mégaoctets gagnés |
| Écrire un `.dockerignore` | Rien d'inutile n'entre |
| Installer sans les outils de développement : `npm ci --omit=dev` | Moins de dépendances |
| Construire en plusieurs étapes | Les outils de fabrication restent dehors |
| Copier le code en dernier | Le cache évite de tout refaire |

**Les commandes :**

```bash
docker images                    # la taille de chaque image
docker history todo-app          # la taille de chaque couche
```

**À retenir :** une image ne contient que ce qui sert à faire tourner le programme.

### 25. Sécuriser un conteneur

**Le principe : le moindre privilège.** Chacun reçoit les droits dont il a besoin, pas un de plus.

**Dans la vraie vie : les clés de l'hôtel.** La femme de chambre a la clé des chambres, pas celle du coffre.

| Mesure | En clair | Comment |
|---|---|---|
| Pas de `root` | Le programme tourne avec un compte limité | `USER node` |
| Disque en lecture seule | Le programme ne peut rien écrire dans le conteneur | `--read-only` |
| Retirer les capacités | On enlève les pouvoirs spéciaux du système | `--cap-drop ALL` |
| Pas de montée en droits | Le programme ne peut pas gagner de nouveaux droits | `--security-opt no-new-privileges` |
| Version épinglée | L'image de base ne change pas dans ton dos | `postgres:17-alpine` |
| Pas de port inutile | Moins de portes, moins de risques | Ne publier que le nécessaire |
| Images à jour | Les failles connues sont corrigées | Reconstruire régulièrement |

**Les commandes :**

```bash
docker run --rm --read-only --cap-drop ALL --security-opt no-new-privileges todo-app
```

Dans Compose :

```yaml
app:
  read_only: true
  cap_drop: [ALL]
  security_opt: ["no-new-privileges:true"]
```

Pour épingler une image au bit près, on utilise son **empreinte** (digest) :

```bash
docker images --digests                        # affiche l'empreinte sha256 de chaque image
```

**À retenir :** par défaut tout est fermé, et on n'ouvre que le nécessaire.

### 26. Limiter les ressources

**Le problème :** sans limite, un conteneur peut prendre toute la mémoire. Il fait tomber les autres.

**Dans la vraie vie : le disjoncteur.** Un appareil qui consomme trop fait sauter son propre circuit, pas toute la maison.

**Les commandes :**

```bash
docker run --memory 256m --cpus 0.5 todo-app      # 256 Mo et un demi-processeur au plus
docker stats --no-stream                          # la consommation réelle
```

Dans Compose :

```yaml
app:
  deploy:
    resources:
      limits:
        cpus: "0.50"
        memory: 256M
```

**À retenir :** chaque conteneur a son plafond.

### 27. Redémarrer tout seul

**Le mot : politique de redémarrage** (restart policy). Ce que fait Docker quand un conteneur s'arrête.

**Dans la vraie vie : le veilleur de nuit.** Si une lumière s'éteint, il la rallume sans te réveiller.

| Valeur | En clair |
|---|---|
| `no` | Ne redémarre jamais. C'est le réglage par défaut. |
| `on-failure` | Redémarre seulement après une erreur |
| `always` | Redémarre toujours, même après un arrêt manuel puis un redémarrage de Docker |
| `unless-stopped` | Redémarre toujours, sauf si tu l'as arrêté toi-même |

```yaml
app:
  restart: unless-stopped
```

Un contrôle de santé peut aussi s'écrire dans le Dockerfile :

```dockerfile
HEALTHCHECK --interval=10s --timeout=3s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1
```

**À retenir :** en production, un service doit se relever seul.

### 28. Les journaux et la surveillance

**Le mot : journal** (log). Ce que le programme écrit pendant qu'il tourne.

**Dans la vraie vie : la boîte noire d'un avion.** Quand quelque chose casse, c'est elle qu'on lit en premier.

La règle : un programme dans un conteneur écrit sur sa **sortie standard**. Pas dans un fichier. Docker récupère tout.

**Les commandes :**

```bash
docker compose logs -f                # tous les services, en direct
docker compose logs --tail 20 db      # les 20 dernières lignes
docker compose top                    # les programmes en marche
docker stats                          # processeur et mémoire, en direct
docker events                         # tout ce qui se passe dans Docker
docker inspect <nom>                  # tous les détails d'un conteneur
```

**À retenir :** le premier réflexe en cas de panne, c'est `logs`.

### 29. Isoler avec plusieurs réseaux

**En clair :** tous les conteneurs n'ont pas à se parler. On les range dans des réseaux séparés.

**Dans la vraie vie : les étages d'une banque.** Le hall est ouvert au public. La salle des coffres ne l'est pas. Seuls les employés passent de l'un à l'autre.

```mermaid
flowchart LR
    NAV["Internet"]
    subgraph FRONT["Réseau public"]
        WEB["Serveur web"]
    end
    subgraph BACK["Réseau privé"]
        DB[("Base de données")]
    end
    APP["Application<br/>sur les deux réseaux"]
    NAV --> WEB
    WEB --> APP
    APP --> DB
    WEB -. "aucun lien" .-x DB
```

```yaml
services:
  web:
    networks: [public]
  app:
    networks: [public, prive]
  db:
    networks: [prive]

networks:
  public:
  prive:
```

Les types de réseau :

| Type | En clair |
|---|---|
| `bridge` | Un réseau privé sur une seule machine. C'est le type par défaut. |
| `host` | Le conteneur utilise directement le réseau de la machine |
| `none` | Aucun réseau |
| `overlay` | Un réseau qui relie plusieurs machines |

**À retenir :** la base de données ne voit jamais Internet.

### 30. Développement et production

**Le problème :** en développement, tu veux voir tes modifications tout de suite. En production, tu veux une image figée et sûre.

**Dans la vraie vie : la répétition et le concert.** Même morceau, mêmes musiciens. Mais en répétition on s'arrête et on recommence.

On garde un fichier de base, et on ajoute un fichier par situation :

```mermaid
flowchart LR
    BASE["docker-compose.yml<br/>la base commune"] --> DEV["+ fichier de développement<br/>code monté, rechargement"]
    BASE --> PROD["+ fichier de production<br/>limites, redémarrage, lecture seule"]
```

```bash
docker compose -f docker-compose.yml -f production.yml up -d
```

Le second fichier complète ou remplace le premier.

**Le mot : profil.** Un service qui ne démarre que si on le demande.

```yaml
adminer:
  image: adminer
  profiles: [outils]
```

```bash
docker compose up -d                       # sans adminer
docker compose --profile outils up -d      # avec adminer
```

**À retenir :** une base commune, et des différences écrites à part.

### 31. Construire pour plusieurs processeurs

**Le problème :** les processeurs ne parlent pas tous la même langue. Un PC classique est en `amd64`. Un Mac récent ou un Raspberry Pi est en `arm64`. Une image faite pour l'un ne tourne pas sur l'autre.

**Dans la vraie vie : la prise électrique.** Elle n'a pas la même forme dans tous les pays. Il faut le bon modèle, ou un adaptateur.

**Le mot : buildx.** L'outil de Docker qui construit une image pour plusieurs processeurs à la fois.

```bash
docker buildx build --platform linux/amd64,linux/arm64 -t ton-compte/todo-app:1.0 --push .
```

Cette commande publie les deux versions sous le même nom. Chaque machine télécharge la sienne. Elle n'a pas été testée ici, car elle demande un compte sur un registre.

**À retenir :** une image est faite pour un type de processeur.

### 32. Automatiser avec la CI

**Le mot : intégration continue** (CI). Un robot qui construit et teste le projet à chaque modification.

**Dans la vraie vie : le contrôle qualité d'une usine.** Chaque produit est vérifié en sortie de chaîne, pas une fois par mois.

```mermaid
flowchart LR
    P["git push"] --> T["Tests"]
    T --> B["docker build"]
    B --> V["Démarrage et vérification"]
    V --> PU["docker push"]
    PU --> D["Déploiement"]
```

Ce dépôt fait les trois premières étapes à chaque pull request, dans `.github/workflows/ci.yml` :

```yaml
- run: npm test
- run: docker compose up --build --detach --wait
- run: curl -sf http://localhost:3000/health
```

`--wait` attend que les services soient prêts avant de continuer.

**À retenir :** si la machine de test sait le construire, tout le monde le sait.

### 33. Et après : l'orchestration

**Le problème :** Compose pilote une seule machine. Un grand site en utilise des dizaines.

**Le mot : orchestrateur.** Un outil qui répartit les conteneurs sur plusieurs machines. Il les relance, les multiplie et les met à jour sans coupure.

**Dans la vraie vie : la tour de contrôle.** Un pilote gère son avion. La tour gère tous les avions et toutes les pistes.

```mermaid
flowchart TB
    O["Orchestrateur"] --> M1["Machine 1<br/>3 conteneurs"]
    O --> M2["Machine 2<br/>3 conteneurs"]
    O --> M3["Machine 3<br/>3 conteneurs"]
```

| Outil | En clair |
|---|---|
| **Docker Swarm** | L'orchestrateur intégré à Docker. Simple à prendre en main. |
| **Kubernetes** | Le plus utilisé. Plus puissant, plus long à apprendre. |

Ce cours s'arrête ici. Tout ce que tu as appris reste vrai avec un orchestrateur : images, volumes, réseaux, contrôles de santé.

**À retenir :** Compose pour une machine, un orchestrateur pour plusieurs.

---

## Aide-mémoire

### Images

| Commande | En clair |
|---|---|
| `docker build -t nom .` | Fabrique une image |
| `docker images` | Liste les images |
| `docker pull nom:version` | Télécharge une image |
| `docker push nom:version` | Publie une image |
| `docker rmi nom` | Supprime une image |
| `docker history nom` | Montre les couches |

### Conteneurs

| Commande | En clair |
|---|---|
| `docker run nom` | Crée et lance un conteneur |
| `docker ps` / `docker ps -a` | En marche / tous |
| `docker logs -f nom` | Les journaux, en direct |
| `docker exec -it nom sh` | Un terminal dans le conteneur |
| `docker stop nom` / `docker start nom` | Arrête / relance |
| `docker rm nom` | Supprime |
| `docker inspect nom` | Tous les détails |
| `docker stats` | La consommation |

### Volumes et réseaux

| Commande | En clair |
|---|---|
| `docker volume ls` | Liste les volumes |
| `docker volume rm nom` | Supprime un volume |
| `docker network ls` | Liste les réseaux |
| `docker network create nom` | Crée un réseau |

### Compose

| Commande | En clair |
|---|---|
| `docker compose up -d --build` | Construit et démarre tout |
| `docker compose ps` | L'état des services |
| `docker compose logs -f service` | Les journaux d'un service |
| `docker compose exec service sh` | Un terminal dans un service |
| `docker compose restart service` | Redémarre un service |
| `docker compose down` | Arrête et supprime, **garde** les données |
| `docker compose down -v` | Arrête et supprime, **efface** les données |

### Que faire après une modification

| Tu as modifié | Ce qu'il faut faire |
|---|---|
| Un fichier du dossier monté (`src/`) | Rien |
| `package.json` ou le `Dockerfile` | `docker compose up -d --build` |
| `docker-compose.yml` ou `.env` | `docker compose up -d` |
| Le script d'initialisation de la base | `docker compose down -v` puis `up -d` (efface les données) |

---

## Exercices

Ils se font sur le projet d'exemple.

**Niveau 1**

1. Lance `docker run hello-world`. Retrouve le conteneur avec `docker ps -a`, puis supprime-le.
2. Lance `docker run -d --name essai nginx`. Lis ses journaux. Arrête-le, puis supprime-le.

**Niveau 2**

3. Démarre le projet. Modifie un texte dans `src/views/organisms/todo-table.ejs` et recharge la page. As-tu reconstruit l'image ? Pourquoi ?
4. Crée un fichier `.env` avec `APP_PORT=8080`. Relance. Quelle est la nouvelle adresse ?
5. Lance `docker compose build` deux fois. Modifie un fichier de `src/` et reconstruis. Quelles couches sont refaites ?
6. Dans `docker-compose.yml`, remplace `DB_HOST: db` par `DB_HOST: localhost`. Relance et lis les journaux. Explique l'erreur, puis remets `db`.

**Niveau 3**

7. Ajoute une tâche. Fais `docker compose down` puis `up -d`. Est-elle là ? Recommence avec `down -v`. Explique.
8. Sauvegarde la base. Fais `docker compose down -v`, relance, restaure. Tes tâches sont-elles revenues ?
9. Lance `docker compose exec app whoami`. Retire `USER node` du Dockerfile, reconstruis, relance. Qu'est-ce qui change ? Remets la ligne.
10. Lance le projet sans Compose, avec `docker network create`, `docker volume create` et deux `docker run`.

**Niveau 4**

11. Réécris le Dockerfile en deux étapes. Compare la taille avec `docker images`.
12. Ajoute une limite de 256 Mo à l'application. Vérifie avec `docker stats`.
13. Ajoute `restart: unless-stopped` à la base. Fais planter son programme avec `docker compose exec db sh -c "kill -INT 1"`, puis regarde `docker compose ps`. Que se passe-t-il ? Recommence avec `docker compose stop db` : pourquoi ne redémarre-t-elle pas ?
14. Ajoute un service `adminer` dans un profil `outils`. Quel nom de serveur faut-il taper pour joindre la base ?

---

## Quand ça ne marche pas

Le premier réflexe : `docker compose logs -f`.

| Ce que tu vois | La cause probable | Que faire |
|---|---|---|
| `port is already allocated` | Le port est déjà pris sur ta machine | Change le port : `APP_PORT=8080` dans `.env` |
| `Cannot connect to the Docker daemon` | Le moteur n'est pas démarré | Lance Docker Desktop, ou `sudo systemctl start docker` |
| `permission denied` sur le socket (Linux) | Ton compte n'est pas dans le groupe `docker` | `sudo usermod -aG docker $USER`, puis reconnecte-toi |
| `ECONNREFUSED 127.0.0.1:5432` | L'application cherche la base sur `localhost` | Utilise le nom du service : `DB_HOST: db` |
| Une modification du code n'apparaît pas | Le dossier n'est pas monté, ou l'image est ancienne | `docker compose up -d --build` |
| Le script SQL modifié ne change rien | Il ne s'exécute que sur un volume vide | `docker compose down -v` puis `up -d` |
| Le nouveau mot de passe est refusé | Le volume garde l'ancien | `docker compose down -v` (efface les données) |
| `no space left on device` | Le disque est plein | `docker system df`, puis `docker system prune` |
| Le conteneur s'arrête tout de suite | Sa commande de démarrage a échoué | `docker logs <nom>` |

---

## Glossaire

| Mot | En clair |
|---|---|
| **Bind mount** | Montage d'un dossier de ta machine dans un conteneur |
| **Build** | Fabriquer une image à partir d'un Dockerfile |
| **Cache** | Les couches déjà construites, que Docker réutilise |
| **Client** | La commande `docker` |
| **Compose** | L'outil qui lance plusieurs conteneurs depuis un fichier |
| **Conteneur** | Une image en train de tourner |
| **Couche** (layer) | Le résultat d'une instruction du Dockerfile |
| **Digest** | L'empreinte unique d'une image |
| **Dockerfile** | La recette d'une image |
| **Docker Hub** | Le registre public le plus connu |
| **Étiquette** (tag) | La version d'une image |
| **Healthcheck** | Le contrôle qui dit si un service est prêt |
| **Hôte** | Ta machine |
| **Image** | Le modèle figé d'un conteneur |
| **Moteur** (daemon) | Le programme qui exécute les ordres |
| **Multi-stage** | Une construction en plusieurs étapes |
| **Orchestrateur** | L'outil qui pilote des conteneurs sur plusieurs machines |
| **Port** | Le numéro de porte d'un programme |
| **Profil** | Un groupe de services lancés seulement sur demande |
| **Pull / Push** | Télécharger / publier une image |
| **Registre** | Un entrepôt d'images |
| **Réseau** | Le lien privé entre des conteneurs |
| **Service** | La description d'un conteneur dans Compose |
| **Variable d'environnement** | Un réglage passé au démarrage |
| **Volume** | Un espace de stockage qui survit au conteneur |

---

## Contributions

Tout le monde peut contribuer : corriger une faute, améliorer une explication, ajouter un exercice.

Le **[guide de contribution](CONTRIBUTING.md)** explique comment faire. En résumé : tu forkes le dépôt, tu pars de `develop`, et tu ouvres une pull request vers `develop`.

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
  <td style="padding:8px 12px;">Cours · développement · Docker · CI</td>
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
