#!/bin/sh
echo "Starting Deployment"
echo "Copying build files to /deploy directory"
mkdir -p /deploy
cp -r dist/* /deploy/
echo "Deployed Successfully"