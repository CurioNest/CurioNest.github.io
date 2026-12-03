import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const isRemote = args.includes('--remote');
const modeFlags = isRemote ? ['--remote', '--yes'] : ['--local'];

const seedPath = path.resolve(process.cwd(), 'migrations', '0002_seed.sql');
const sqlText = fs.readFileSync(seedPath, 'utf8');

// Split into individual SQL statements while preserving multi-row INSERT batches
const statements = sqlText
  .split(/;\r?\n/)
  .map((s) => s.trim())
  .filter((s) => s.length > 0 && !s.startsWith('--'));

// Group into <= 220 KB chunks so Windows workerd never hits KJ table buffer crashes
const MAX_CHUNK_BYTES = 220 * 1024;
const chunks = [];
let current = [];
let currentBytes = 0;

for (const stmt of statements) {
  const fullStmt = `${stmt};`;
  const stmtBytes = Buffer.byteLength(fullStmt, 'utf8');
  if (current.length > 0 && currentBytes + stmtBytes > MAX_CHUNK_BYTES) {
    chunks.push(current.join('\n\n'));
    current = [];
    currentBytes = 0;
  }
  current.push(fullStmt);
  currentBytes += stmtBytes;
}
if (current.length > 0) chunks.push(current.join('\n\n'));

console.log(`Applying ${statements.length} SQL statements across ${chunks.length} chunks (${modeFlags.join(' ')})...`);

const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
for (let i = 0; i < chunks.length; i++) {
  const tmpFile = path.join(os.tmpdir(), `catlas_seed_${process.pid}_${i}.sql`);
  fs.writeFileSync(tmpFile, chunks[i] + '\n', 'utf8');
  try {
    execFileSync(
      npxCmd,
      ['wrangler', 'd1', 'execute', 'curionest', ...modeFlags, `--file=${tmpFile}`],
      { stdio: 'pipe', shell: process.platform === 'win32' }
    );
    console.log(`  Chunk ${i + 1}/${chunks.length} applied.`);
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }
}

console.log('Seed applied cleanly to curionest D1 database.');
