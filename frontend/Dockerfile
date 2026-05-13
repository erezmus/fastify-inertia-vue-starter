FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json ./
RUN npm install

FROM node:24-alpine AS dev
WORKDIR /app
ENV NODE_ENV=development
COPY --from=deps /app/node_modules ./node_modules
COPY . .
EXPOSE 5173
# Vite requires --host to accept connections from outside the container
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
