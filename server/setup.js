// Creates server/.env from your Atlas connection string
import { writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';

const rl = createInterface({ input: process.stdin, output: process.stdout });
const uri = (await rl.question('Paste your Atlas connection string: ')).trim();
const match = uri.match(/^mongodb\+srv:\/\/([^:@/]+)(?::.*)?@([^/?@]+)/);

if (!match) {
  console.error('That should look like mongodb+srv://user:<db_password>@cluster0.xxxxx.mongodb.net/');
  process.exit(1);
}

const password = (await rl.question('Database password: ')).trim();
rl.close();

const [, user, host] = match;
const mongoUri = `mongodb+srv://${user}:${encodeURIComponent(password)}@${host}/placement_tracker?retryWrites=true&w=majority`;
writeFileSync(new URL('.env', import.meta.url), `PORT=5000\nMONGO_URI=${mongoUri}\n`);
console.log('Saved server/.env. Now run: npm run dev');
