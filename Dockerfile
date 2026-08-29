# Enterprise ERP Monorepo Production Dockerfile
FROM node:22-alpine AS builder

WORKDIR /app

# Copy package manifests
COPY package.json turbo.json tsconfig.json ./
COPY apps/api/package.json ./apps/api/
COPY apps/web/package.json ./apps/web/
COPY apps/worker/package.json ./apps/worker/
COPY packages/database/package.json ./packages/database/
COPY packages/common/package.json ./packages/common/

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Generate Prisma Client & Build Monorepo
RUN npx prisma generate --schema=packages/database/prisma/schema.prisma
RUN npm run build

# Production Stage
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=4000

COPY --from=builder /app ./

EXPOSE 4000 3000

CMD ["npm", "start"]
