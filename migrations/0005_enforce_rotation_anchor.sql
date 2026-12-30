-- Ensure the baseline is the week beginning 28 December 2026.
UPDATE settings
SET value = '2026-12-28'
WHERE key = 'rotation_anchor_monday';
INSERT OR IGNORE INTO settings (key, value)
VALUES ('rotation_anchor_monday', '2026-12-28');
