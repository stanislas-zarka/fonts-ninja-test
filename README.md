# News Scraper

## Overview

A robust, hexagonal-architecture NestJS API to scrape news articles (e.g., from Hacker News), store them in MySQL, and expose REST endpoints for retrieval and management.

- **Modern TypeScript** (strict, ES2022)
- **Sequelize ORM** for MySQL
- **Docker-ready MySQL**
- **Fully tested** (unit & integration)
- **Biome** for linting/formatting
- **Hexagonal architecture** for maintainability

## Challenge & Instructions

For the full technical test description, requirements, and expected deliverables, see [INSTRUCTIONS.md](./INSTRUCTIONS.md).

## Quick Start

1. **Install dependencies**
   ```bash
   pnpm install
   ```
2. **Build the MySQL image:**
   ```bash
   docker build -t custom-mysql .
   ```
3. **Run the MySQL container:**
   ```bash
   docker run --name news-mysql \
     -e MYSQL_ROOT_PASSWORD=yourpassword \
     -e MYSQL_DATABASE=news \
     -p 3306:3306 \
     -d custom-mysql
   ```
    - This will start MySQL 8 with your schema loaded and data persisted in the container.
    - You can connect to this database from your app using the following environment variables:
      ```
      DB_HOST=localhost
      DB_PORT=3306
      DB_USER=root
      DB_PASSWORD=yourpassword
      DB_NAME=news
      ```
4. **Run the app**
   ```bash
   pnpm run start:dev
   ```
5. **Stop and remove the container when done:**
   ```bash
   docker stop news-mysql
   docker rm news-mysql
   ```

## Using Docker Compose (Recommended)

You can run both the MySQL database and the app together using Docker Compose:

1. **Start both services:**
   ```bash
   docker-compose up --build
   ```
   This will build the app image and start both the MySQL and app containers.

2. **Access the app:**
   - The API will be available at [http://localhost:3000](http://localhost:3000)
   - MySQL will be available on port 3306.

3. **Stop the services:**
   ```bash
   docker-compose down
   ```

> The `docker-compose.yml` file is already configured with the correct environment variables for both services.

## Environment Variables

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=news
PORT=3000
```

## Endpoints

- `POST /scrape` — Trigger scraping and store articles
- `GET /articles` — Paginated list of all articles
- `GET /articles/recent` — Articles from the last N days (default: 7)

## Quality & Testing

- **Lint:**
  ```bash
  pnpm lint
  ```
- **Auto-fix lint issues:**
  ```bash
  pnpm lint:fix
  ```
- **Format code:**
  ```bash
  pnpm format
  ```
- **Unit tests:**
  ```bash
  pnpm test
  ```

> Biome is used for linting and formatting. See package.json for script details.

## SQL Script

See `articles.sql` for table creation and index optimization.

## Technical Choices & Optimizations

- Index on `publication_date` for fast recent-article queries
- Strict hexagonal architecture (domain, application, infrastructure, adapters)
- Native SQL pagination, strict validation, robust error handling
- Clear separation of concerns, explicit dependency injection
- Biome for consistent code style and quality
