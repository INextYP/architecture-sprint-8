FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

RUN rm -rf /app/dist/ && npm run build

EXPOSE $SERVER_PORT
CMD [ "node", "/app/dist/index.js" ]
