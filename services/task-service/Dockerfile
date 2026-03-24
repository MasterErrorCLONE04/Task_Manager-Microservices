FROM node:22-alpine

WORKDIR /app

# Copy shared utilities
COPY shared/ ./shared/

# Copy service files
COPY services/task-service/package*.json ./services/task-service/
RUN cd services/task-service && npm install --production

COPY services/task-service/ ./services/task-service/

WORKDIR /app/services/task-service

EXPOSE 4002

CMD ["node", "src/index.js"]
