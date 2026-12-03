#!/usr/bin/env node
// The desktop package and documented release workflow own PaperForge releases.
// Keep the legacy npm commands as a non-mutating compatibility guard.
const type = process.argv[2] || 'patch';
if (!['patch', 'minor', 'major'].includes(type)) {
  console.error('Invalid version increment: use patch, minor or major.');
} else {
  console.error('PaperForge releases use the desktop package, not the inherited BentoPDF package.');
  console.error('To prepare the desktop version explicitly:');
  console.error('  npm --prefix desktop version ' + type + ' --no-git-tag-version --ignore-scripts');
  console.error('Follow docs/BUILDING.md (Releasing) for review, commit and tagging.');
}
process.exitCode = 1;
