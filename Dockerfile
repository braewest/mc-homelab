# --- frontend ---
FROM node:22-alpine AS frontend-build
WORKDIR /app/web
COPY web/package*.json ./
RUN npm install
COPY web/ ./
RUN npm run build

# --- backend ---
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Bring in the frontend's built files
COPY --from=frontend-build /app/web/dist ./web/dist

EXPOSE 3000
CMD ["npm", "start"]