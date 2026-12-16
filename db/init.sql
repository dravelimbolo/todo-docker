-- Exécuté une seule fois par PostgreSQL, au premier démarrage, quand le volume est encore vide.
CREATE TABLE IF NOT EXISTS todo (
  id         SERIAL PRIMARY KEY,
  title      VARCHAR(120) NOT NULL,
  done       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO todo (title, done) VALUES
  ('Installer Docker', TRUE),
  ('Lancer docker compose up', FALSE),
  ('Comprendre les volumes', FALSE);
