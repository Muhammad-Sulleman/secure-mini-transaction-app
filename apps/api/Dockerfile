# Use Node base image
ARG NODE_VERSION=24.13.1
FROM node:${NODE_VERSION}-slim AS base

# -------------------------
# Prepare Stage
# -------------------------
FROM base AS prepare
WORKDIR /app

# Install Turbo globally
RUN yarn global add turbo

# Copy entire project
COPY . .

# Prune the api workspace for Docker
RUN turbo prune api --docker

# -------------------------
# Builder Stage
# -------------------------
FROM base AS builder
WORKDIR /app

# Copy isolated package.json + lockfile from prepare stage
COPY --from=prepare /app/out/json/ .

# Install dependencies
RUN yarn install --frozen-lockfile

# Copy full source code
COPY --from=prepare /app/out/full/ .

# Build the project
RUN yarn turbo build

# -------------------------
# Runner Stage
# -------------------------
FROM node:${NODE_VERSION}-alpine AS runner
WORKDIR /app

# Create non-root user for Fastify
RUN addgroup --system --gid 1001 fastify \
    && adduser --system --uid 1001 fastify
USER fastify

# Copy built code from builder
COPY --from=builder /app .

# Expose port your Fastify app listens on
EXPOSE 3000

# Set NODE_ENV for production
ENV NODE_ENV=production

# Start the Fastify server
CMD ["node", "apps/api/dist/server.js"]
