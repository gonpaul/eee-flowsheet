# Stage 1: Build
FROM node:22.13-alpine AS builder

RUN npm install -g pnpm@10.11.0

WORKDIR /app
COPY . .
RUN pnpm install --frozen-lockfile && pnpm run build

# Stage 2: Serve
FROM node:22.13-alpine AS runner

RUN npm install -g serve

WORKDIR /app
COPY --from=builder /app/dist ./dist

EXPOSE 3000
ENV PORT=3000
CMD ["sh", "-c", "serve -s dist -l $PORT"]