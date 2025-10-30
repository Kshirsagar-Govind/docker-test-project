# Use Node 18 Alpine image
FROM node:18-alpine

# Set working directory inside container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all remaining project files
COPY . .

# Expose your app’s port (change if your app uses a different one)
EXPOSE 3000

# Command to start your app
CMD ["npm", "start"]
