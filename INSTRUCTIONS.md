# Technical Test – Senior Back-End Developer

## Back-end NestJS + MySQL

### Objective

Build a scraper with NestJS to collect and store news article information from a chosen website into a MySQL database.

### Requirements

1. **Create a NestJS application** with the following features:
    - A **scraping service** that extracts articles from a news site (you may choose, e.g. https://news.ycombinator.com/ or https://www.bbc.com/news). Each article must include:
        - `id` (auto-generated)
        - `title` (article title)
        - `url` (article link)
        - `publication_date` (publication date, if available)
        - `source` (news site name)
    - A `POST /scrape` endpoint to trigger scraping manually and save the articles into the database.
    - A `GET /articles` endpoint to retrieve all stored articles from MySQL.

2. **Database:**
    - Use **MySQL** to store the articles.
    - Create a table `articles` with the fields listed above.

3. **MySQL Optimization:**
    - Write an SQL query to retrieve articles published in the last 7 days, ordered by publication date (descending).
    - Propose one or more **indexes** to improve the performance of this query.
    - Explain why these indexes are relevant.

4. **Expected Criteria:**
    - Use **Sequelize** to interact with the MySQL database.
    - Provide an optimized SQL query with an explanation of your indexing choices.
    - Apply **Hexagonal Architecture** principles.

---

## Deliverables

1. **Complete source code** of the NestJS application including the scraping service and endpoints.
2. **SQL script** to create the `articles` table and add the index(es).
3. **Bonus:** A **Dockerfile** to containerize the application.
4. **README** file with instructions for running and deploying the application.
5. **Demonstrate your senior-level expertise** through technical choices, especially in API optimization.  
