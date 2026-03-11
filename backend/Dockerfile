# Use Node.js 22 LTS as base image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files first to leverage Docker layer caching
COPY package.json package-lock.json* ./

# Install dependencies (including native bindings for better-sqlite3)
RUN npm install

# Copy the rest of the application code
COPY . .

# Ensure the data directory exists for the SQLite database
RUN mkdir -p /app/data

# Expose the port the app runs on
EXPOSE 3001

# Start the application
CMD ["npm", "start"]
