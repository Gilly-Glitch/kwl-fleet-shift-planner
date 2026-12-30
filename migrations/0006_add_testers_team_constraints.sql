-- Add Testers to the database-level team constraints.
-- SQLite cannot alter CHECK constraints, so rebuild the affected tables
-- while preserving all existing employee, override and absence records.

CREATE TABLE employees_new (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  team TEXT NOT NULL CHECK (team IN ('early','late','days','front_desk','testers','early_supervisor','late_supervisor')),
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  work_days TEXT NOT NULL DEFAULT '[0,1,2,3,4,5,6]'
);

INSERT INTO employees_new (id,name,team,active,created_at,updated_at,work_days)
SELECT id,name,team,active,created_at,updated_at,work_days FROM employees;

CREATE TABLE overrides_new (
  id TEXT PRIMARY KEY,
  employee_id TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  shift TEXT NOT NULL CHECK (shift IN ('early','late','days','front_desk','testers','early_supervisor','late_supervisor','off')),
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (end_date >= start_date),
  FOREIGN KEY (employee_id) REFERENCES employees_new(id) ON DELETE CASCADE
);

INSERT INTO overrides_new (id,employee_id,start_date,end_date,shift,note,created_at)
SELECT id,employee_id,start_date,end_date,shift,note,created_at FROM overrides;

CREATE TABLE absences_new (
  id TEXT PRIMARY KEY,
  employee_id TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  absence_type TEXT NOT NULL CHECK (absence_type IN ('full_day','half_day','sick')),
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees_new(id) ON DELETE CASCADE
);

INSERT INTO absences_new (id,employee_id,start_date,end_date,absence_type,note,created_at)
SELECT id,employee_id,start_date,end_date,absence_type,note,created_at FROM absences;

DROP TABLE absences;
DROP TABLE overrides;
DROP TABLE employees;

ALTER TABLE employees_new RENAME TO employees;
ALTER TABLE overrides_new RENAME TO overrides;
ALTER TABLE absences_new RENAME TO absences;

CREATE INDEX IF NOT EXISTS idx_absences_dates ON absences(start_date, end_date);
