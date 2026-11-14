CREATE TABLE quizzes (
  id TEXT PRIMARY KEY,
  secret_hash TEXT NOT NULL,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  questions TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE submissions (
  quiz_id TEXT NOT NULL REFERENCES quizzes(id),
  attempt_id TEXT NOT NULL,
  name TEXT NOT NULL,
  answers TEXT NOT NULL,
  marks TEXT NOT NULL,
  score INTEGER NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (quiz_id, attempt_id)
);
--> statement-breakpoint
CREATE INDEX submissions_by_quiz ON submissions(quiz_id, created_at DESC);
