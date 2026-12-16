# Guide de contribution

Merci de t'intéresser à **Todo Docker**. Tout le monde peut contribuer : corriger une faute, améliorer une explication du cours, ajouter un exercice ou une fonctionnalité. Ce guide explique comment proposer une modification.

---

## Branches (Git Flow)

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

---

## Étapes (GitHub Flow)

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

---

## Convention de commits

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

---

## Règles d'architecture

- **MVC** : le SQL vit dans `src/models/`, le HTML dans `src/views/`, la lecture de la requête dans `src/controllers/`. Les règles du métier vivent dans `src/services/`.
- **SOLID** : une responsabilité par fichier. Les dépendances sont assemblées dans `src/server.js` et injectées, jamais créées dans un service ou un contrôleur.
- **DRY** : réutilise ce qui existe (`asyncHandler`, `errorHandler`, `cleanTitle`, les composants de `src/views/`) avant d'en créer.
- Un nouveau mode de stockage est un nouveau dépôt dans `src/models/`, avec les mêmes méthodes que `PostgresTodoRepository`.
- Toute nouvelle règle du métier est couverte par un test dans `test/`.
- Les commentaires du code sont **en français**.

## Règles de design

L'interface suit un **système de design atomique**. Il se consulte dans l'application, à l'adresse `/design-system`.

| Niveau | Dossier des vues | Feuille de style |
|---|---|---|
| Jetons | | `src/public/css/tokens.css` |
| Atomes | `src/views/atoms/` | `atoms.css` |
| Molécules | `src/views/molecules/` | `molecules.css` |
| Organismes | `src/views/organisms/` | `organisms.css` |
| Gabarits | `src/views/templates/` | `templates.css` |
| Pages | `src/views/pages/` | aucune : une page assemble des organismes |

- Les couleurs, les espacements et les tailles viennent des jetons. Pas de valeur écrite en dur dans une règle.
- Avant de créer un composant, vérifie qu'un atome ou une molécule ne fait pas déjà le travail. Un nouveau composant est ajouté à la page `/design-system`.
- Un composant inclut seulement des composants de niveau inférieur : une molécule inclut des atomes, jamais un organisme.
- Tout couple texte et fond atteint un contraste de 4,5:1 (3:1 pour un grand texte ou un élément graphique). Les mesures sont dans [docs/design.md](docs/design.md).
- Une seule action principale en couleur pleine par écran.

## Règles de rédaction

- Écrire en français, avec un vocabulaire accessible aux débutants.
- Pas d'emoji.
- Pas de tiret cadratin ni de tiret utilisé comme ponctuation : utiliser les deux points, une virgule ou une nouvelle phrase.
- Les commandes et les fichiers cités doivent être **exacts et testés** : les apprenants les copient tels quels.
- Indiquer le langage de chaque bloc de code (`bash`, `yaml`, `js`, `sql`, `text`).

---

## Signaler un bug ou proposer une idée

Ouvre une [issue](https://github.com/dravelimbolo/todo-docker/issues) en choisissant le modèle adapté. Décris le contexte, les étapes pour reproduire et le résultat attendu.

---

## Licence

En contribuant, tu acceptes que ton travail soit distribué sous la licence [MIT](LICENSE) du projet.
