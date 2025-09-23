CREATE TABLE IF NOT EXISTS articles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  url VARCHAR(512) NOT NULL,
  publication_date DATETIME NULL,
  source VARCHAR(100) NOT NULL
);

-- Optional: Add indexes for faster queries
CREATE INDEX idx_publication_date ON articles(publication_date);
CREATE INDEX idx_source ON articles(source);
