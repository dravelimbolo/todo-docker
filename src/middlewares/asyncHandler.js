// Express 4 n'attrape pas les erreurs des fonctions async : ce petit emballage les lui transmet.
// Écrit une fois ici, plutôt qu'un try/catch dans chaque route.
function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

module.exports = { asyncHandler };
