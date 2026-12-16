// Les erreurs "métier" : le contrôleur les reconnaît pour choisir la bonne réponse.

class ValidationError extends Error {}

class NotFoundError extends Error {}

module.exports = { ValidationError, NotFoundError };
