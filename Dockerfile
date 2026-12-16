# La recette de l'image de l'application.

# 1. L'image de base : un petit Linux avec Node.js déjà installé.
FROM node:22-alpine

# 2. Le dossier de travail dans l'image.
WORKDIR /app

# 3. Les dépendances d'abord : tant que package.json ne change pas,
#    Docker réutilise cette couche et ne relance pas npm.
COPY package*.json ./
RUN npm ci --omit=dev

# 4. Le code de l'application.
COPY src ./src

# 5. Ne pas tourner en administrateur (root) dans le conteneur.
USER node

# 6. Le port sur lequel l'application écoute (une information, pas une ouverture).
EXPOSE 3000

# 7. La commande lancée au démarrage du conteneur.
CMD ["node", "src/server.js"]
