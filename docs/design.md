# Notes de design

[Retour au README](../README.md)

Ce document garde la trace de la refonte de l'interface : la palette, le système de design atomique, les contrastes mesurés et les changements faits, avec la règle qui les justifie.

## 1. Le projet

| Élément | Valeur |
|---|---|
| Produit | Une liste de tâches, support d'un cours sur Docker |
| Public | Des apprenants qui découvrent Docker, souvent débutants |
| Appareils | Ordinateur d'abord (le cours se suit au clavier), téléphone possible |
| Langue | Français |
| Objectif de l'écran principal | Ajouter une tâche et suivre l'état de ses tâches |
| Exigence d'accessibilité | Contraste WCAG 2.1 niveau AA |

## 2. La palette et les rôles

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

## 3. Le système de design atomique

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
| **Molécules** | Un mur fait de quelques briques | `molecules/` : `form-field`, `stat`, `nav-item`, `filter-tabs`, `swatch` | `molecules.css` |
| **Organismes** | Une pièce de la maison | `organisms/` : `sidebar`, `page-header`, `stats`, `todo-add`, `todo-table`, `todo-edit-form` | `organisms.css` |
| **Gabarits** | Le plan de la maison, sans les meubles | `templates/` : `dashboard-start`, `dashboard-end` | `templates.css` |
| **Pages** | La maison meublée | `pages/` : `todos`, `todo-edit`, `error`, `design-system` | aucune |

Les règles du système :

- **Les jetons sont la seule source des valeurs.** Aucune couleur ni aucun espacement n'est écrit en dur dans une feuille de style de composant.
- **Espacements** : 4, 8, 12, 16, 24, 32, 48. Rien d'autre.
- **Typographie** : une seule police, Inter, servie par l'application (aucun appel à un site extérieur). Cinq tailles : 12, 14, 16, 20, 28.
- **Formes** : arrondis de 4 et 6 px, bordures d'un pixel, une seule ombre très légère. Pas de dégradé.
- **Boutons** : une forme, quatre rangs (principal, secondaire, de ligne, suppression). Un seul bouton principal par écran.
- **Taille des commandes** : 40 px avec une souris, 48 px sur un écran tactile (`@media (pointer: coarse)`).

Le système se consulte dans l'application, à l'adresse `/design-system` : la page affiche les jetons et rend les vrais composants.

![La page « Système de design »](assets/systeme-de-design.png)

## 4. Les contrastes mesurés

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

## 5. Avant et après

### Écran « Tâches » : ajouter une tâche et suivre l'état de ses tâches

| Avant | Après |
|---|---|
| ![Avant](assets/avant.png) | ![Après, sur ordinateur](assets/tableau-de-bord.png) |

Sur téléphone, la barre latérale devient une barre du haut et chaque ligne du tableau devient un bloc :

![Après, sur téléphone](assets/tableau-de-bord-telephone.png)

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

## 6. Ce qui reste à faire

- **Aucun test avec de vrais utilisateurs n'a été mené.** Les effets de la colonne de droite sont des effets attendus, pas des gains mesurés. Un test avec 3 à 5 apprenants, sur la tâche « ajoute une tâche, marque-la comme faite, puis supprime-la », reste à faire.
- **La suppression est immédiate**, sans confirmation ni annulation. C'est acceptable pour un exercice, mais une application réelle devrait proposer d'annuler.
- **Après une action, le filtre revient sur « Toutes ».** Garder le filtre en cours serait plus confortable.
- **Pas de mode sombre** : hors du périmètre de cette refonte.
- Le texte agrandi à 200 % et la navigation au clavier ont été prévus dans le code (pas de hauteur fixe sur les textes, focus visible), mais pas vérifiés sur tous les navigateurs.
