# Stage 1: Build (fast using full Node Debian)
FROM node:20-bullseye-slim AS builder
WORKDIR /app

# Install dependencies first for caching
COPY package*.json ./
RUN npm ci

# Copy all source code
COPY . .

# Build production files
RUN npm run build

# Stage 2: Run (tiny Alpine image)
FROM node:20-alpine AS runner
WORKDIR /app

# Copy only production files from builder
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

EXPOSE 8080
CMD ["npm", "start"]
