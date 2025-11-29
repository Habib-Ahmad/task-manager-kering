FROM node:22-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Generate Prisma Client (needs dummy DATABASE_URL for build)
ARG DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy"
RUN npx prisma generate

# Expose port
EXPOSE 5000

# Start the application with tsx (handles TypeScript + ESM)
CMD ["npx", "tsx", "src/index.ts"]
