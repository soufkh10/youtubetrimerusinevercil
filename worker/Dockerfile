FROM node:20-bullseye-slim

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
COPY prisma ./prisma
RUN npm ci

COPY src ./src
COPY worker ./worker
COPY tsconfig.json ./
RUN npm run prisma:generate && npm run worker:build

CMD ["npm", "run", "worker:start"]
