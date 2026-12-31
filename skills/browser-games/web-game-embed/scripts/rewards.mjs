// Server side only. userId must come from the session, never from the request body.
import { randomBytes, randomInt, randomUUID } from 'node:crypto';

// Example numbers. Replace them with the owner's approved rules.
export const exampleRules = {
  timeZone: 'Asia/Kolkata',
  games: { beans: { minMs: 20_000, maxMs: 15 * 60_000, passScore: 100, maxScore: 5_000 } },
  milestones: [{ stamps: 5, reward: 'example-small' }, { stamps: 12, reward: 'example-large' }],
};

export function makeRewards(db, rules, now = Date.now) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS runs (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, game TEXT NOT NULL,
      seed INTEGER NOT NULL, started INTEGER NOT NULL, finished INTEGER, score INTEGER);
    CREATE TABLE IF NOT EXISTS stamps (user_id TEXT NOT NULL, day TEXT NOT NULL, run_id TEXT NOT NULL UNIQUE,
      PRIMARY KEY (user_id, day));
    CREATE TABLE IF NOT EXISTS rewards (code TEXT PRIMARY KEY, user_id TEXT NOT NULL, stamps INTEGER NOT NULL,
      reward TEXT NOT NULL, order_id TEXT, UNIQUE (user_id, stamps));`);

  const day = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: rules.timeZone }).format(ms);
  const atomic = (work) => {
    db.exec('BEGIN IMMEDIATE');
    try { const out = work(); db.exec('COMMIT'); return out; } catch (e) { db.exec('ROLLBACK'); throw e; }
  };

  return {
    startRun(userId, game) {
      if (!Object.hasOwn(rules.games, game)) return { ok: false, why: 'unknown game' };
      const run = { id: randomUUID(), seed: randomInt(2 ** 31) };
      db.prepare('INSERT INTO runs (id, user_id, game, seed, started) VALUES (?, ?, ?, ?, ?)')
        .run(run.id, userId, game, run.seed, now());
      return { ok: true, ...run };
    },

    finishRun(userId, runId, score) {
      if (typeof runId !== 'string' || !Number.isSafeInteger(score) || score < 0) return { ok: false, why: 'bad result' };
      return atomic(() => {
        const run = db.prepare('SELECT * FROM runs WHERE id = ? AND user_id = ?').get(runId, userId);
        if (!run) return { ok: false, why: 'unknown run' };
        // The condition makes each run count once, even for two requests at the same moment.
        const claimed = db.prepare('UPDATE runs SET finished = ?, score = ? WHERE id = ? AND finished IS NULL')
          .run(now(), score, runId);
        if (Number(claimed.changes) !== 1) return { ok: false, why: 'already used' };

        const limit = rules.games[run.game];
        const took = now() - run.started;
        if (!limit || took < limit.minMs || took > limit.maxMs || score > limit.maxScore) return { ok: false, why: 'not possible' };

        let stamped = false;
        if (score >= limit.passScore) {
          const added = db.prepare('INSERT INTO stamps (user_id, day, run_id) VALUES (?, ?, ?) ON CONFLICT (user_id, day) DO NOTHING')
            .run(userId, day(now()), runId);
          stamped = Number(added.changes) === 1;
        }
        const stamps = Number(db.prepare('SELECT COUNT(*) AS n FROM stamps WHERE user_id = ?').get(userId).n);
        const won = [];
        if (stamped) for (const m of rules.milestones) {
          if (stamps < m.stamps) continue;
          const code = randomBytes(9).toString('base64url');
          const made = db.prepare('INSERT INTO rewards (code, user_id, stamps, reward) VALUES (?, ?, ?, ?) ON CONFLICT (user_id, stamps) DO NOTHING')
            .run(code, userId, m.stamps, m.reward);
          if (Number(made.changes) === 1) won.push({ code, reward: m.reward });
        }
        return { ok: true, stamped, stamps, won };
      });
    },

    // Call inside the transaction that creates the order. Repeating the same order is safe.
    redeem(userId, code, orderId) {
      db.prepare('UPDATE rewards SET order_id = ? WHERE code = ? AND user_id = ? AND order_id IS NULL').run(orderId, code, userId);
      const row = db.prepare('SELECT reward FROM rewards WHERE code = ? AND user_id = ? AND order_id = ?').get(code, userId, orderId);
      return row ? { ok: true, reward: row.reward } : { ok: false, why: 'not available' };
    },
  };
}
