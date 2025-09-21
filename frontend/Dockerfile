FROM node:16-alpine

# Create app directory and set permissions
WORKDIR /app

# Add a non-root user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY . .

# Set correct ownership for the application files
RUN chown -R appuser:appgroup /app

# Ensure node_modules/.cache directory exists and has correct permissions
RUN mkdir -p /app/node_modules/.cache && chmod -R 777 /app/node_modules/.cache

# Expose port
EXPOSE 3000

# Switch to non-root user
USER appuser

# Start the app in development mode to avoid build issues
CMD ["npm", "start"]
