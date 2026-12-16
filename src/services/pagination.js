// Découpe une liste en pages. Fonction pure : elle ne connaît ni HTTP, ni SQL.

// "2" devient 2 ; une valeur absente ou invalide donne la première page.
function parsePage(value) {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

function paginate(items, requestedPage, perPage) {
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / perPage));
  // Une page trop grande (après une suppression, par exemple) ramène à la dernière page.
  const page = Math.min(parsePage(requestedPage), pageCount);
  const start = (page - 1) * perPage;
  const pageItems = items.slice(start, start + perPage);

  return {
    items: pageItems,
    page,
    pageCount,
    total,
    from: total === 0 ? 0 : start + 1,
    to: start + pageItems.length,
  };
}

module.exports = { paginate, parsePage };
