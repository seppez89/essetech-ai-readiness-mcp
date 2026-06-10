FROM node:20-alpine
WORKDIR /app

# Install deps (incl. dev deps for the TypeScript build)
COPY package.json ./
COPY tsconfig.json ./
RUN npm install --no-audit --no-fund

# Build
COPY src ./src
RUN npm run build

# Run over stdio
CMD ["node", "dist/index.js"]
