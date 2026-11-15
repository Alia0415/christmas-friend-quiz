import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const useMySQL = Boolean(process.env.MYSQL_HOST);
const useCloudBase = Boolean(process.env.CLOUDBASE_ENV_ID) ||
  (process.env.NODE_ENV === 'production' && !useMySQL);
if (process.env.NODE_ENV !== 'production') await import('./build.mjs');
const { default: worker } = await import('../dist/server/index.js');

function connectSQLite() {
  const sqlite = new DatabaseSync(process.env.QUIZ_DATABASE || 'quizzes.sqlite');
  if (!sqlite.prepare("SELECT name FROM sqlite_master WHERE name = 'quizzes'").get()) {
    sqlite.exec(readFileSync('drizzle/0000_quizzes.sql', 'utf8'));
  }
  return {
    prepare(sql) {
      const statement = sqlite.prepare(sql);
      return {
        bind(...args) {
          return {
            first: () => statement.get(...args),
            run: () => statement.run(...args),
            all: () => ({ results: statement.all(...args) }),
          };
        },
      };
    },
  };
}
const databaseEnv = useCloudBase
  ? { QUIZ_STORE: await (await import('./cloudbase.mjs')).connectCloudBase(process.env) }
  : {
    DB: useMySQL ? await (await import('./mysql.mjs')).connectMySQL(process.env) : connectSQLite(),
    DB_DIALECT: useMySQL ? 'mysql' : 'sqlite',
  };
const port = Number(process.env.PORT || 4173);
createServer(async (req, res) => {
  try {
    const options = { method: req.method, headers: req.headers };
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      options.body = req;
      options.duplex = 'half';
    }
    const response = await worker.fetch(new Request('http://localhost:' + port + req.url, options), databaseEnv);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    console.error(error);
    res.writeHead(500).end();
  }
}).listen(port, process.env.QUIZ_HOST || '127.0.0.1', () => console.log('http://localhost:' + port));
