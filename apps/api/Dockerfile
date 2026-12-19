# ใช้ตอน deploy ที่ Render เท่านั้น ในเครื่องรัน API ด้วย npm run start:dev

# ---- build: ติดตั้ง package, compile แล้วตัด devDependencies ออก ----
FROM node:24-slim AS build
# Prisma ต้องใช้ openssl
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json prisma.config.ts ./
COPY prisma ./prisma
RUN npm ci
COPY . .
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
