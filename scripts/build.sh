#!/bin/bash

# Get the current working directory
CWD=$(pwd)

# Get a name for the container
NAME=react-$(date +"%s")

docker run \
    --rm \
    --userns host \
    --mount type=bind,src=${CWD},dst=/chakra-frontend \
    --name ${NAME} \
    chakra-frontend:latest \
    yarn build
