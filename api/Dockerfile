FROM node:18

# Directorio de trabajo
WORKDIR /app

# Copiar package.json e instalar dependencias
COPY package*.json ./
RUN npm install

# Copiar el resto del código
COPY . .

# Puerto expuesto
EXPOSE 4000

CMD ["node", "src/app.js"]
