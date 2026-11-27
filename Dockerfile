FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY app/ ./app/

ENV PORT=3000
ENV APP_VERSION=v1

EXPOSE 3000

USER node

CMD ["npm", "start"]