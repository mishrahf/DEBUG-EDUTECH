#!/bin/sh
set -e

if [ "$(id -u)" = 0 ]; then
  mkdir -p "$UPLOADS_DIR"
  chown -R node:node /data
  export HOME=/home/node
  exec setpriv --reuid=node --regid=node --init-groups sh "$0"
fi

npx prisma migrate deploy
node prisma/ensure-admin.mjs
exec npx next start -H 0.0.0.0 -p "${PORT:-3000}"
