-- Start the rotation on the current rota week so next Monday is the first swap.
UPDATE settings
SET value = '2026-12-28'
WHERE key = 'rotation_anchor_monday'
  AND value = '2027-01-04';
