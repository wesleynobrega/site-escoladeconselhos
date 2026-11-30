# Imagem para homologação (Easypanel): build com Node, serve estático com Nginx.

# ── Build ───────────────────────────────────────────────────────────────────
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# O Vite embute a URL do Strapi no momento do build (não em runtime).
ARG VITE_STRAPI_URL
ENV VITE_STRAPI_URL=${VITE_STRAPI_URL}
RUN test -n "$VITE_STRAPI_URL" || (echo "ERRO: defina VITE_STRAPI_URL" && exit 1)

RUN npm run build

# ── Servidor ────────────────────────────────────────────────────────────────
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
