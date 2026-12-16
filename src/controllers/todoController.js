// Contrôleur : il traduit une requête HTTP en appel au service, puis choisit la réponse.
const { ValidationError } = require('../errors');
const { TITLE_MAX } = require('../services/todoService');
const { paginate } = require('../services/pagination');

// Nombre de tâches affichées par page.
const PER_PAGE = 5;

// Les filtres de la liste : la clé va dans l'adresse (?filter=todo), le test dit quelles tâches garder.
const FILTERS = [
  { key: 'all', label: 'Toutes', keep: () => true, empty: "Aucune tâche pour l'instant. Ajoute la première avec le formulaire ci-dessus." },
  { key: 'todo', label: 'À faire', keep: (todo) => !todo.done, empty: 'Aucune tâche à faire. Tout est terminé.' },
  { key: 'done', label: 'Faites', keep: (todo) => todo.done, empty: "Aucune tâche faite pour l'instant." },
];

const dateFormat = new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });

// Le résumé affiché en haut de page : la vue n'a aucun calcul à faire.
function summarize(todos) {
  const total = todos.length;
  const done = todos.filter((todo) => todo.done).length;
  return {
    total,
    done,
    remaining: total - done,
    percent: total === 0 ? 0 : Math.round((done / total) * 100),
  };
}

// L'adresse de la liste pour un filtre et une page : /todos, /todos?filter=todo, /todos?filter=todo&page=2.
function listUrl(filterKey, page) {
  const params = new URLSearchParams();
  if (filterKey !== 'all') {
    params.set('filter', filterKey);
  }
  if (page > 1) {
    params.set('page', page);
  }
  const query = params.toString();
  return query === '' ? '/todos' : `/todos?${query}`;
}

function createTodoController(todoService) {
  async function renderList(req, res, { status = 200, error = null, title = '' } = {}) {
    const allTodos = await todoService.list();
    const current = FILTERS.find((filter) => filter.key === req.query.filter) ?? FILTERS[0];
    const pageOfTodos = paginate(allTodos.filter(current.keep), req.query.page, PER_PAGE);

    res.status(status).render('pages/todos', {
      pageTitle: 'Tâches',
      pageSubtitle: 'Ajoute, termine et supprime tes tâches.',
      activeNav: 'todos',
      summary: summarize(allTodos),
      todos: pageOfTodos.items.map((todo) => ({ ...todo, createdLabel: dateFormat.format(todo.createdAt) })),
      pagination: {
        from: pageOfTodos.from,
        to: pageOfTodos.to,
        total: pageOfTodos.total,
        page: pageOfTodos.page,
        pageCount: pageOfTodos.pageCount,
        previousHref: pageOfTodos.page > 1 ? listUrl(current.key, pageOfTodos.page - 1) : null,
        nextHref: pageOfTodos.page < pageOfTodos.pageCount ? listUrl(current.key, pageOfTodos.page + 1) : null,
      },
      filters: FILTERS.map((filter) => ({
        label: filter.label,
        href: listUrl(filter.key, 1),
        count: allTodos.filter(filter.keep).length,
        active: filter === current,
      })),
      emptyMessage: current.empty,
      error,
      title,
      titleMax: TITLE_MAX,
    });
  }

  function renderEdit(res, todo, { status = 200, error = null, title = todo.title } = {}) {
    res.status(status).render('pages/todo-edit', {
      pageTitle: 'Modifier la tâche',
      pageSubtitle: `Tâche créée le ${dateFormat.format(todo.createdAt)}.`,
      activeNav: 'todos',
      todo,
      error,
      title,
      titleMax: TITLE_MAX,
    });
  }

  return {
    // GET /todos : les chiffres clés, le formulaire d'ajout et la liste.
    async index(req, res) {
      await renderList(req, res);
    },

    // POST /todos : créer une tâche.
    async create(req, res) {
      try {
        await todoService.create(req.body.title);
        res.redirect('/todos');
      } catch (error) {
        if (!(error instanceof ValidationError)) {
          throw error;
        }
        await renderList(req, res, { status: 400, error: error.message, title: req.body.title });
      }
    },

    // GET /todos/:id/edit : le formulaire de modification.
    async edit(req, res) {
      renderEdit(res, await todoService.get(req.params.id));
    },

    // POST /todos/:id : enregistrer le nouveau titre.
    async update(req, res) {
      try {
        await todoService.rename(req.params.id, req.body.title);
        res.redirect('/todos');
      } catch (error) {
        if (!(error instanceof ValidationError)) {
          throw error;
        }
        renderEdit(res, await todoService.get(req.params.id), { status: 400, error: error.message, title: req.body.title });
      }
    },

    // POST /todos/:id/toggle : faite ou à faire.
    async toggle(req, res) {
      await todoService.toggle(req.params.id);
      res.redirect('/todos');
    },

    // POST /todos/:id/delete : supprimer.
    async remove(req, res) {
      await todoService.remove(req.params.id);
      res.redirect('/todos');
    },
  };
}

module.exports = { createTodoController };
