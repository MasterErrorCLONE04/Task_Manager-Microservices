FROM node:22-alpine

WORKDIR /app

# Copy shared utilities
COPY shared/ ./shared/

# Copy service files
COPY services/user-service/package*.json ./services/user-service/
RUN cd services/user-service && npm install --production

COPY services/user-service/ ./services/user-service/

WORKDIR /app/services/user-service

EXPOSE 4001

CMD ["node", "src/index.js"]
