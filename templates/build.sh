#!/bin/sh
echo "Starting build..."
npm run build
echo "Build complete ✅"
mkdir -p dist
echo "Build Output" > dist/app.txt