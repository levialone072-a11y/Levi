# Multi-Stage Dockerfile for Production Deployment

# Stage 1: Build Frontend SPA
FROM node:20-alpine AS client-builder
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Stage 2: Production Server
FROM node:20-alpine AS runner
WORKDIR /app

# Create data & uploads directories
RUN mkdir -p server/data server/uploads

# Install Server Dependencies
COPY server/package*.json ./server/
RUN cd server && npm install --production

# Copy Server Code & Built Frontend Assets
COPY server/ ./server/
COPY --from=client-builder /app/client/dist ./client/dist

# Expose Port
EXPOSE 5000

ENV NODE_ENV=production
ENV PORT=5000

# Start Application
CMD ["node", "server/server.js"]
