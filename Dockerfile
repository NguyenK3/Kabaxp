# Single-stage Dockerfile for development
FROM node:22.16-alpine3.20 AS development

# Set working directory
WORKDIR /app

# Copy package manifest and install dependencies
COPY package*.json ./
RUN npm install

# Copy application code
COPY .. .

# Expose the development port
EXPOSE 3000

# Launch the development server
CMD ["npm", "run", "dev"]
