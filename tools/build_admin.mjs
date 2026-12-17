// Encrypts admin/data/recital2026.json with a password you type, and writes the protected admin page to site/admin/.
// Usage: npm run admin:build   (password is asked here; never stored in the repo). Or set ADMIN_PASSWORD for automation.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataFile = path.join(root, 'admin/data/recital2026.json');
const outDir = path.join(root, 'site/admin');

function ask(q) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(q)) rl.output.write(s); else rl.output.write(s.replace(/[^\r\n]/g, '*')); };
    rl.question(q, (a) => { rl.close(); console.log(); resolve(a); });
  });
}

if (!fs.existsSync(dataFile)) { console.error('Missing admin/data/recital2026.json. Run: python tools/extract_recital.py'); process.exit(1); }
const pw = process.env.ADMIN_PASSWORD || await ask('Choose admin password (min 12 characters): ');
if (!process.env.ADMIN_PASSWORD) { const again = await ask('Repeat password: '); if (again !== pw) { console.error('Passwords do not match.'); process.exit(1); } }
if (pw.length < 12) { console.error('Password must be at least 12 characters (use a passphrase of several words).'); process.exit(1); }

const iter = 600000, salt = crypto.randomBytes(16), iv = crypto.randomBytes(12);
const key = crypto.pbkdf2Sync(pw, salt, iter, 32, 'sha256');
const c = crypto.createCipheriv('aes-256-gcm', key, iv);
const ct = Buffer.concat([c.update(fs.readFileSync(dataFile)), c.final(), c.getAuthTag()]); // WebCrypto expects tag appended
fs.mkdirSync(path.join(outDir, 'data'), { recursive: true });
fs.writeFileSync(path.join(outDir, 'data/recital2026.enc.json'), JSON.stringify({ v: 1, iter, salt: salt.toString('base64'), iv: iv.toString('base64'), ct: ct.toString('base64') }));
fs.copyFileSync(path.join(root, 'admin/index.html'), path.join(outDir, 'index.html'));
console.log('Protected admin written to site/admin/ (plain data is NOT included).');
