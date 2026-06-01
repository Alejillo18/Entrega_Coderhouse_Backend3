FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --prod
COPY --from=builder /app/src ./src

EXPOSE 8080
ENV NODE_ENV=production

CMD ["node", "src/app.js"]