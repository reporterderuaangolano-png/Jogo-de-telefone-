FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY server.mjs ./
COPY src ./src
COPY scripts ./scripts
RUN node scripts/build.mjs && mkdir -p /app/data
ENV NODE_ENV=production PORT=8080
EXPOSE 8080
VOLUME ["/app/data"]
CMD ["node", "server.mjs"]
