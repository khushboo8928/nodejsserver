# Step 1 - Use official Node.js image
FROM node:22

# Step 2 - Create application folder
WORKDIR /app

# Step 3 - Copy project files
COPY . .

# Step 4 - Expose application port
EXPOSE 3000

# Step 5 - Start the application
CMD ["node", "app.js"]
