// Contrôleur de la page « Système de design » : une vitrine des jetons et des composants.

const COLORS = [
  { token: '--color-primary', role: 'Navigation, action principale, titres' },
  { token: '--color-primary-strong', role: "Survol de l'action principale" },
  { token: '--color-accent', role: "Focus, barre d'avancement, onglet actif" },
  { token: '--color-text', role: 'Texte courant' },
  { token: '--color-text-muted', role: 'Texte secondaire' },
  { token: '--color-surface', role: 'Panneaux et champs' },
  { token: '--color-bg', role: "Fond de l'application" },
  { token: '--color-tint', role: 'Fond léger : étiquette, piste' },
  { token: '--color-border', role: 'Séparateurs' },
  { token: '--color-border-strong', role: 'Contour des champs et des boutons' },
  { token: '--color-danger', role: 'Erreur et suppression' },
];

const SPACES = [4, 8, 12, 16, 24, 32, 48];

const ICONS = ['list', 'grid', 'plus', 'check', 'undo', 'pencil', 'trash', 'alert', 'box', 'back'];

function createDesignSystemController() {
  return {
    // GET /design-system
    index(req, res) {
      res.render('pages/design-system', {
        pageTitle: 'Système de design',
        pageSubtitle: 'Les jetons et les composants de l\'interface, du plus petit au plus grand.',
        activeNav: 'design-system',
        colors: COLORS,
        spaces: SPACES,
        icons: ICONS,
      });
    },
  };
}

module.exports = { createDesignSystemController };
