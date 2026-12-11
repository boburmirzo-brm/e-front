#!/usr/bin/env bash
# Updates this package on the server to the latest main. Run by GitHub Actions,
# or by hand. Everything is inside main() because git pull may replace this file
# while bash is still reading it.
set -euo pipefail

main() {
  cd "$(dirname "${BASH_SOURCE[0]}")/.."
  git pull --ff-only
  docker compose -f docker-compose.prod.yml up -d --build --wait
  # Only the images that this project's earlier builds left behind.
  docker image prune -f --filter label=com.docker.compose.project=mini-shop-frontend
}

main
exit
