#!/bin/bash

# Remove the 'dist' directory
echo "Removing ./dist directory..."
rm -rf ./dist

# Install the project dependencies
echo "Running npm install..."
npm install

# Build the project
echo "Running npm run build..."
npm run build

# Restart the PM2 process with the name 'events.api.5000'
echo "Restarting PM2 process 'events.api.5000'..."
pm2 restart events.api.5000

echo "Deployment process completed successfully!"

