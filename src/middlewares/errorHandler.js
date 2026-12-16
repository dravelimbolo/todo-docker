const { NotFoundError } = require('../errors');

// Aucune route ne correspond à l'adresse demandée.
function notFound(req, res, next) {
  next(new NotFoundError('Cette page est introuvable.'));
}

// Toutes les erreurs arrivent ici : une seule page d'erreur pour toute l'application.
function errorHandler(error, req, res, next) {
  const isNotFound = error instanceof NotFoundError;
  if (!isNotFound) {
    console.error(error);
  }
  res.status(isNotFound ? 404 : 500).render('pages/error', {
    pageTitle: isNotFound ? 'Introuvable' : 'Erreur du serveur',
    pageSubtitle: isNotFound ? "L'adresse demandée ne correspond à rien." : 'Le serveur a rencontré un problème.',
    activeNav: '',
    message: isNotFound ? error.message : 'Une erreur est survenue sur le serveur. Regarde les journaux avec : docker compose logs app',
  });
}

module.exports = { notFound, errorHandler };
