CREATE TABLE stories (
  id INTEGER PRIMARY KEY,
  url TEXT NOT NULL UNIQUE,
  headline_key TEXT NOT NULL UNIQUE,
  headline TEXT NOT NULL,
  publisher TEXT NOT NULL,
  sector TEXT NOT NULL,
  place TEXT NOT NULL,
  stage TEXT NOT NULL,
  analysis TEXT NOT NULL,
  published_at INTEGER NOT NULL
);

CREATE INDEX stories_by_date ON stories(published_at DESC, id DESC);
CREATE INDEX stories_by_sector_date ON stories(sector, published_at DESC, id DESC);

CREATE TABLE feed_sources (
  id TEXT PRIMARY KEY,
  last_attempt INTEGER NOT NULL,
  last_success INTEGER,
  error TEXT
);
