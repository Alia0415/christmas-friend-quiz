FROM node:24-bookworm-slim
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --chown=node:node .openai/hosting.json .openai/hosting.json
COPY --chown=node:node public/ public/
COPY --chown=node:node scripts/ scripts/
COPY --chown=node:node src/ src/
RUN npm run build

ENV NODE_ENV=production PORT=8080 QUIZ_HOST=0.0.0.0
EXPOSE 8080
USER node
CMD ["node", "scripts/local.mjs"]
