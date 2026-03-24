FROM node:22-alpine

WORKDIR /app

# Copy shared utilities
COPY shared/ ./shared/

# Copy service files
COPY services/notification-service/package*.json ./services/notification-service/
RUN cd services/notification-service && npm install --production

COPY services/notification-service/ ./services/notification-service/

WORKDIR /app/services/notification-service

EXPOSE 4003

CMD ["node", "src/index.js"]
