# Build the static site
FROM oven/bun:1.4.5 AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

# Serve it
FROM caddy:2
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/build /srv
