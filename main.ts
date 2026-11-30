const { writeFileSync } = require('node:fs');

writeFileSync(
  '/output/entry.txt',
  "Bash's set -e is a smoke alarm that sees fire in an if condition and assumes it's a drill.",
  'utf8',
);
