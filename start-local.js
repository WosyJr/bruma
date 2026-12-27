// Runs the site on this computer only. The first time, it asks you to choose the name and password you will sign in with.
const fs = require('fs');
const path = require('path');
const readline = require('readline/promises');

(async () => {
  const data = process.env.DATA_DIR || path.join(__dirname, 'data');
  fs.mkdirSync(data, { recursive: true });
  const keep = path.join(data, 'session-secret.txt');
  if (!fs.existsSync(keep)) fs.writeFileSync(keep, require('crypto').randomBytes(32).toString('hex'));
  process.env.SESSION_SECRET = process.env.SESSION_SECRET || fs.readFileSync(keep, 'utf8').trim();
  if (!fs.existsSync(path.join(data, 'people.json')) && !process.env.MASTER_USERNAME) {
    const ask = readline.createInterface({ input: process.stdin, output: process.stdout });
    console.log('First time here. Choose how you will sign in.');
    let name = '', word = '';
    while (!/^[a-z0-9._-]{3,32}$/.test(name)) name = (await ask.question('Username (3 or more small letters or numbers): ')).trim().toLowerCase();
    while (word.length < 10) word = await ask.question('Password (at least 10 characters): ');
    ask.close();
    process.env.MASTER_USERNAME = name;
    process.env.MASTER_PASSWORD = word;
    process.env.MASTER_NAME = process.env.MASTER_NAME || name;
  }
  const port = Number(process.env.PORT) || 3000;
  require('./server').listen(port, '127.0.0.1', () => {
    const url = 'http://localhost:' + port + '/inn';
    console.log('The inn is open at ' + url + '. Close this window to shut it.');
    if (process.platform === 'win32' && !process.env.NO_OPEN) require('child_process').exec('start "" "' + url + '"');
  });
})();
