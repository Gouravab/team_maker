#!/bin/sh
cd "$(dirname "$0")"
docker compose -f ../docker/docker-compose.yml up --build
