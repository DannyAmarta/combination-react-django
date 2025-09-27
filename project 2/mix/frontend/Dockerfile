# --------------------
# Build stage
# --------------------
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files for caching
COPY package*.json ./

# Install dependencies
RUN npm ci --silent

# Copy source code
COPY . .

# Set environment variable for API base (so frontend knows API path)
ENV VITE_API_BASE_URL=/api

# Build React app for production
RUN npm run build

# --------------------
# Production stage
# --------------------
FROM nginx:alpine

# Remove default nginx files
RUN rm -rf /usr/share/nginx/html/*

# Copy React build from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom Nginx config
COPY nginx-setup.conf /etc/nginx/conf.d/default.conf
# Expose port 80 (Nginx will serve it)
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
