CREATE TABLE IF NOT EXISTS quizzes (
  id VARCHAR(36) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
  secret_hash CHAR(64) CHARACTER SET ascii NOT NULL,
  title VARCHAR(50) NOT NULL,
  author VARCHAR(24) NOT NULL,
  questions TEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS submissions (
  quiz_id VARCHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  attempt_id VARCHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  name VARCHAR(24) NOT NULL,
  answers TEXT NOT NULL,
  marks TEXT NOT NULL,
  score INT NOT NULL,
  created_at VARCHAR(24) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  PRIMARY KEY (quiz_id, attempt_id),
  INDEX submissions_by_rank (quiz_id, score, created_at, attempt_id),
  CONSTRAINT submissions_quiz_fk FOREIGN KEY (quiz_id) REFERENCES quizzes(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
