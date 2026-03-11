# Stage 1: Build the React application using Vite
FROM node:22-alpine AS builder

WORKDIR /app

# Accept API URL build argument
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy application code
COPY . .

# Build for production
RUN npm run build

# Stage 2: Serve the application using Nginx
FROM nginx:alpine

# Copy the built assets from the builder stage to Nginx's default public directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port (Nginx defaults to 80)
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
