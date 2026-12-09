// Creates tables and seeds demo accounts. Run once: DATABASE_URL=... npm run db:setup
// Demo accounts (all password "demo123"): student@demo.com, teacher@demo.com, admin@demo.com
const fs = require('fs'), path = require('path');
const { neon } = require('@neondatabase/serverless');
const { hash } = require('../lib/auth');

(async () => {
  if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL first');
  const sql = neon(process.env.DATABASE_URL);
  for (const stmt of fs.readFileSync(path.join(__dirname, '../db/schema.sql'), 'utf8').split(';').map(s => s.trim()).filter(Boolean)) await sql.query(stmt);
  const pw = hash('demo123');
  const users = [
    ['student@demo.com', 'Sara Ahmed', 'student', 'A', 18], ['teacher@demo.com', 'Mr. Daniel', 'teacher', 'A', 0], ['admin@demo.com', 'Admin', 'admin', null, 0],
    ['omar@demo.com', 'Omar Khan', 'student', 'B', 13], ['lina@demo.com', 'Lina Park', 'student', 'A', 26],
  ];
  for (const [email, name, role, track, done] of users)
    await sql`insert into users (email, name, role, track, password_hash, lessons_done, last_active) values (${email}, ${name}, ${role}, ${track}, ${pw}, ${done}, now()) on conflict (email) do nothing`;
  const [{ id: teacherId }] = await sql`select id from users where email = 'teacher@demo.com'`;
  const [{ n }] = await sql`select count(*)::int as n from live_sessions`;
  if (!n) for (const [title, day, hour, link] of [['Speaking Club: Greetings', 0, 9, 'https://meet.google.com/abc-defg-hij'], ['Grammar: Present Simple', 2, 11, 'https://zoom.us/j/123456789'], ['Listening Practice', 3, 14, 'https://meet.google.com/xyz-abcd-efg']])
    await sql`insert into live_sessions (title, track, day, hour, link, teacher_id) values (${title}, 'A', ${day}, ${hour}, ${link}, ${teacherId})`;
  console.log('Database ready.');
})().catch(e => { console.error(e.message); process.exit(1); });
