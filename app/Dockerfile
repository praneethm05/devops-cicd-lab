FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY app.js server.js ./
ARG APP_VERSION=dev
ARG BUILT_BY=local
ENV APP_VERSION=$APP_VERSION BUILT_BY=$BUILT_BY PORT=3000
EXPOSE 3000
USER node
CMD ["node", "server.js"]
