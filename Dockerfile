# Building pages
FROM node:22-trixie-slim AS webpack
WORKDIR /app
COPY . /app

RUN npm install
RUN npm run build

# Serve the static files
FROM nginx:1.30-trixie
COPY --from=webpack /app/dist /usr/share/nginx/html
