# Dockerfile for MySQL only
FROM mysql:8.4

# Set environment variables for MySQL
ENV MYSQL_ROOT_PASSWORD=yourpassword
ENV MYSQL_DATABASE=news

EXPOSE 3306
