FROM node:20-alpine

WORKDIR /app

# Install dependencies first (leverage Docker layer cache)
COPY package*.json ./
RUN npm ci --omit=dev

# Copy app source
COPY . .

# Default port; can be overridden by compose
ENV PORT=4000

EXPOSE 4000

CMD ["npm", "start"]

