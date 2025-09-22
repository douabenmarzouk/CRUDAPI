# Utiliser une image légère de Node.js
FROM node:18-alpine

# Crée et se place dans le dossier /app
WORKDIR /app

# Copier package.json et package-lock.json pour installer les dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier tout le code source (routes, util, data, etc.)
COPY . .

# Exposer le port sur lequel ton API va tourner
EXPOSE 5001


# Commande pour démarrer ton serveur
CMD ["node", "server.js"]

