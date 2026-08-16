# Build Angular
FROM node:22-bookworm-slim AS frontend-build
WORKDIR /workspace/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# Build backend
FROM node:22-bookworm-slim AS backend-build
WORKDIR /workspace/backend
COPY backend/package*.json ./
RUN npm ci
COPY backend/ ./
RUN npm run build

# Runtime
FROM node:22-bookworm-slim AS runtime
ENV NODE_ENV=production
WORKDIR /app

COPY backend/package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=backend-build /workspace/backend/dist ./dist
COPY --from=frontend-build /workspace/frontend/dist ./public/browser

RUN mkdir -p /app/uploads && chown -R node:node /app
USER node

EXPOSE 8080
CMD ["node", "dist/server.js"]
