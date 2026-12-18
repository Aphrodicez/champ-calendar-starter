# ---- deps: ติดตั้ง package ----
FROM node:24-slim AS deps
# Prisma ต้องใช้ openssl / nest --watch ต้องใช้ ps (procps) เพื่อปิดโปรเซสเก่าตอน reload
RUN apt-get update && apt-get install -y --no-install-recommends openssl procps && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json prisma.config.ts ./
COPY prisma ./prisma
RUN npm ci

# ---- dev: ใช้ตอน docker compose up (hot reload) ----
FROM deps AS dev
COPY . .
CMD ["npm", "run", "start:dev"]

# ---- build: compile แล้วตัด devDependencies ออก ----
FROM dev AS build
RUN npm run build && npm prune --omit=dev

# ---- production: ที่ Render ใช้ ----
FROM node:24-slim AS production
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/prisma.config.ts /app/package.json ./
# migrate ก่อนเปิดแอปทุกครั้ง
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]
