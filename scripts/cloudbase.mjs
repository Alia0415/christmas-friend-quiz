import cloudbase from '@cloudbase/node-sdk';
import { createHash } from 'node:crypto';

const submissionId = (quiz, attempt) => createHash('sha256').update(quiz + ':' + attempt).digest('hex').slice(0, 32);

function data(result) {
  if (result.code) throw new Error('CloudBase database error: ' + result.code);
  return result.data;
}

export function cloudBaseStore(db) {
  const quizzes = db.collection('christmas_quizzes');
  const submissions = db.collection('christmas_submissions');

  async function find(collection, id) {
    return data(await collection.where({ _id: id }).limit(1).get())[0];
  }

  return {
    async create(id, secret_hash, title, author, questions) {
      data(await quizzes.add({ _id: id, secret_hash, title, author, questions }));
    },
    quiz: (id) => find(quizzes, id),
    attempt: (id, attempt) => find(submissions, submissionId(id, attempt)),
    async submit(id, attempt_id, name, answers, marks, score, created_at) {
      const record = { _id: submissionId(id, attempt_id), quiz_id: id, attempt_id, name, answers, marks, score, created_at };
      try {
        data(await submissions.add(record));
        return record;
      } catch (error) {
        const saved = await find(submissions, record._id);
        if (saved) return saved;
        throw error;
      }
    },
    async list(id, details) {
      const records = [];
      let cursor;
      for (;;) {
        const filter = cursor ? { quiz_id: id, _id: db.command.gt(cursor) } : { quiz_id: id };
        const query = submissions.where(filter).orderBy('_id', 'asc').limit(100);
        const page = data(await (details ? query : query.field({
          _id: true, name: true, score: true, created_at: true, attempt_id: true,
        })).get());
        if (!page.length) break;
        records.push(...page);
        cursor = page.at(-1)._id;
      }
      return records.sort((a, b) => b.score - a.score ||
        a.created_at.localeCompare(b.created_at) || a.attempt_id.localeCompare(b.attempt_id));
    },
  };
}

export async function connectCloudBase(env) {
  if (!env.CLOUDBASE_ENV_ID) throw new Error('Missing environment variable: CLOUDBASE_ENV_ID');
  const config = {
    env: env.CLOUDBASE_ENV_ID,
    region: env.CLOUDBASE_REGION || undefined,
    accessKey: env.CLOUDBASE_APIKEY || undefined,
  };
  const db = cloudbase.init(config).database();
  try {
    for (const name of ['christmas_quizzes', 'christmas_submissions']) {
      data(await db.collection(name).limit(1).get());
    }
  } catch (error) {
    throw new Error('CloudBase startup check failed. Verify environment ID, API Key and collections. ' + (error.code || error.message));
  }
  return cloudBaseStore(db);
}
