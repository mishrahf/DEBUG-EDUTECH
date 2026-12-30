FROM node:22-bookworm-slim

# Prisma's query engine needs OpenSSL
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
# Dev dependencies are needed for the build and for `npm run db:seed`
RUN npm ci --include=dev

COPY . .
RUN npx prisma generate && npm run build

# The SQLite database and uploaded photos live on the disk mounted at /data
ENV NODE_ENV=production
ENV DATABASE_URL=file:/data/app.db
ENV UPLOADS_DIR=/data/uploads
RUN mkdir -p /data/uploads && chown -R node:node /data .next
VOLUME ["/data"]

EXPOSE 3000

# AUTH_SECRET must be supplied at runtime, plus ADMIN_SEED_PASSWORD on first start.
# Starts as root only to fix the ownership of a mounted disk, then runs as "node".
CMD ["sh", "docker-start.sh"]
