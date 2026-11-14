import { createPool } from 'mysql2/promise';

export async function connectMySQL(env) {
  for (const key of ['MYSQL_HOST', 'MYSQL_DATABASE', 'MYSQL_USER', 'MYSQL_PASSWORD']) {
    if (!env[key]) throw new Error('Missing environment variable: ' + key);
  }
  const pool = createPool({
    host: env.MYSQL_HOST,
    port: Number(env.MYSQL_PORT || 3306),
    database: env.MYSQL_DATABASE,
    user: env.MYSQL_USER,
    password: env.MYSQL_PASSWORD,
    ssl: env.MYSQL_SSL_CA ? { ca: env.MYSQL_SSL_CA.replace(/\\n/g, '\n') } : undefined,
    charset: 'utf8mb4',
    connectionLimit: 5,
  });

  try {
    await pool.execute('SELECT id FROM quizzes LIMIT 0');
    await pool.execute('SELECT quiz_id FROM submissions LIMIT 0');
  } catch (error) {
    await pool.end();
    throw new Error('MySQL startup check failed (' + (error.code || 'connection error') + '). Check credentials, network and deploy/mysql.sql.');
  }

  return {
    prepare(sql) {
      return {
        bind(...args) {
          const execute = async () => (await pool.execute(sql, args))[0];
          return {
            run: execute,
            first: async () => (await execute())[0],
            all: async () => ({ results: await execute() }),
          };
        },
      };
    },
  };
}
