FROM node:22-alpine

WORKDIR /app

# Install npm dependencies before copying source for faster rebuilds
COPY package*.json ./
RUN npm ci

COPY . .

EXPOSE 5173

# --host 0.0.0.0 exposes Vite dev server outside the container
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
