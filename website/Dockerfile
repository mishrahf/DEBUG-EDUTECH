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

# The SQLite database and uploaded photos live in volumes, not in the image
ENV NODE_ENV=production
ENV DATABASE_URL=file:/data/app.db
RUN mkdir -p /data public/uploads && chown -R node:node /data public/uploads .next
VOLUME ["/data", "/app/public/uploads"]

USER node
EXPOSE 3000

# AUTH_SECRET must be supplied at runtime (docker run --env-file .env ...)
CMD ["sh", "-c", "npx prisma migrate deploy && exec npx next start -H 0.0.0.0 -p ${PORT:-3000}"]
