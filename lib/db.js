// Data layer. Uses Postgres (Neon) when DATABASE_URL is set; otherwise an in-memory demo store
// (handy for local runs; resets on restart and is not shared between Vercel instances).
const { hash } = require('./auth');

const TOTAL_LESSONS = { A: 29, B: 34, C: 31 };
const QUESTIONS = { '3.6-q2': { answer: 1 } }; // lesson quiz answer keys (graded server-side)

let sql = null;
if (process.env.DATABASE_URL) {
  const { neon } = require('@neondatabase/serverless');
  sql = neon(process.env.DATABASE_URL);
}

const day = 864e5;
const demoHash = hash('demo123');
const DEMO_PORTALS = [
  ['student@demo.com', 'Sara Ahmed', 'student', 'A', 18],
  ['teacher@demo.com', 'Mr. Daniel', 'teacher', 'A', 0],
  ['admin@demo.com', 'Admin', 'admin', null, 0],
];

// Creates tables and the three portal logins once per server process.
let demoReady = null;
function ensureDemoAccounts() {
  if (!sql) return Promise.resolve();
  if (!demoReady) {
    demoReady = provisionDemo().catch(err => {
      console.error(err);
      sql = null; // database is not ready; built-in demo accounts still sign in
      demoReady = Promise.resolve();
    });
  }
  return demoReady;
}

async function provisionDemo() {
  const fs = require('fs');
  const path = require('path');
  const schema = fs.readFileSync(path.join(__dirname, '../db/schema.sql'), 'utf8');
  for (const stmt of schema.split(';').map(s => s.trim()).filter(Boolean)) await sql.query(stmt);
  const extras = [
    ['omar@demo.com', 'Omar Khan', 'student', 'B', 13],
    ['lina@demo.com', 'Lina Park', 'student', 'A', 26],
  ];
  for (const [email, name, role, track, done] of DEMO_PORTALS)
    await sql`insert into users (email, name, role, track, password_hash, lessons_done, last_active) values (${email}, ${name}, ${role}, ${track}, ${demoHash}, ${done}, now()) on conflict (email) do update set password_hash = excluded.password_hash, role = excluded.role`;
  for (const [email, name, role, track, done] of extras)
    await sql`insert into users (email, name, role, track, password_hash, lessons_done, last_active) values (${email}, ${name}, ${role}, ${track}, ${demoHash}, ${done}, now()) on conflict (email) do nothing`;
  const [{ id: teacherId }] = await sql`select id from users where email = 'teacher@demo.com'`;
  const [{ n }] = await sql`select count(*)::int as n from live_sessions`;
  if (!n) for (const [title, sessionDay, hour, link] of [['Speaking Club: Greetings', 0, 9, 'https://meet.google.com/abc-defg-hij'], ['Grammar: Present Simple', 2, 11, 'https://zoom.us/j/123456789'], ['Listening Practice', 3, 14, 'https://meet.google.com/xyz-abcd-efg']])
    await sql`insert into live_sessions (title, track, day, hour, link, teacher_id) values (${title}, 'A', ${sessionDay}, ${hour}, ${link}, ${teacherId})`;
}
const mem = {
  users: [
    { id: 1, email: 'student@demo.com', name: 'Sara Ahmed', role: 'student', track: 'A', lessons_done: 18, last_active: new Date() },
    { id: 2, email: 'teacher@demo.com', name: 'Mr. Daniel', role: 'teacher', track: 'A' },
    { id: 3, email: 'admin@demo.com', name: 'Admin', role: 'admin', track: null },
    { id: 4, email: 'omar@demo.com', name: 'Omar Khan', role: 'student', track: 'B', lessons_done: 13, last_active: new Date(Date.now() - day) },
    { id: 5, email: 'lina@demo.com', name: 'Lina Park', role: 'student', track: 'A', lessons_done: 26, last_active: new Date(Date.now() - 2 * day) },
    { id: 6, email: 'tom@demo.com', name: 'Tom Reyes', role: 'student', track: 'C', lessons_done: 4, last_active: new Date(Date.now() - 21 * day) },
  ].map(u => ({ password_hash: demoHash, ...u })),
  sessions: [
    { id: 1, title: 'Speaking Club: Greetings', track: 'A', day: 0, hour: 9, link: 'https://meet.google.com/abc-defg-hij', teacher_id: 2 },
    { id: 2, title: 'Grammar: Present Simple', track: 'A', day: 2, hour: 11, link: 'https://zoom.us/j/123456789', teacher_id: 2 },
    { id: 3, title: 'Listening Practice', track: 'A', day: 3, hour: 14, link: 'https://meet.google.com/xyz-abcd-efg', teacher_id: 2 },
  ],
  attempts: [],
  nextId: 100,
};

const pct = u => Math.round(100 * (u.lessons_done || 0) / (TOTAL_LESSONS[u.track] || 1));
const isActive = u => u.last_active && Date.now() - new Date(u.last_active) < 14 * day;
const publicUser = u => u && { id: u.id, email: u.email, name: u.name, role: u.role, track: u.track };

module.exports = {
  TOTAL_LESSONS, QUESTIONS, publicUser,

  async userByEmail(email) {
    email = String(email || '').trim().toLowerCase();
    await ensureDemoAccounts();
    if (sql) return (await sql`select * from users where email = ${email}`)[0];
    return mem.users.find(u => u.email === email);
  },

  async touch(id) {
    if (sql) return sql`update users set last_active = now() where id = ${id}`;
    const u = mem.users.find(u => u.id === id); if (u) u.last_active = new Date();
  },

  async listSessions(track) {
    if (sql) return track ? sql`select * from live_sessions where track = ${track} order by day, hour` : sql`select * from live_sessions order by day, hour`;
    return mem.sessions.filter(s => !track || s.track === track).sort((a, b) => a.day - b.day || a.hour - b.hour);
  },

  async createSession(s) {
    if (sql) return (await sql`insert into live_sessions (title, track, day, hour, link, teacher_id) values (${s.title}, ${s.track}, ${s.day}, ${s.hour}, ${s.link}, ${s.teacher_id}) returning *`)[0];
    const row = { id: mem.nextId++, ...s }; mem.sessions.push(row); return row;
  },

  async listStudents() {
    const rows = sql ? await sql`select id, name, email, track, lessons_done, last_active from users where role = 'student' order by id desc`
      : mem.users.filter(u => u.role === 'student').sort((a, b) => b.id - a.id);
    return rows.map(u => ({ id: u.id, name: u.name, email: u.email, track: u.track, progress: pct(u), last_active: u.last_active, status: isActive(u) ? 'Active' : 'Inactive' }));
  },

  async createStudent({ name, email, track, password }) {
    const row = { name, email: email.toLowerCase(), role: 'student', track, password_hash: hash(password), lessons_done: 0 };
    if (sql) return (await sql`insert into users (name, email, role, track, password_hash, lessons_done) values (${row.name}, ${row.email}, 'student', ${row.track}, ${row.password_hash}, 0) returning id`)[0];
    if (mem.users.some(u => u.email === row.email)) { const e = new Error('duplicate'); e.code = '23505'; throw e; }
    row.id = mem.nextId++; mem.users.push(row); return { id: row.id };
  },

  async stats() {
    const students = await this.listStudents();
    const sessions = await this.listSessions();
    const by = t => students.filter(s => s.track === t).length;
    return {
      active_students: students.filter(s => s.status === 'Active').length,
      total_students: students.length,
      tracks: { A: by('A'), B: by('B'), C: by('C') },
      live_this_week: sessions.length,
      avg_progress: students.length ? Math.round(students.reduce((a, s) => a + s.progress, 0) / students.length) : 0,
    };
  },

  async progress(userId) {
    const u = sql ? (await sql`select * from users where id = ${userId}`)[0] : mem.users.find(u => u.id === userId);
    const attempts = sql ? await sql`select correct from quiz_attempts where user_id = ${userId}` : mem.attempts.filter(a => a.user_id === userId);
    const correct = attempts.filter(a => a.correct).length;
    return {
      track: u.track, lessons_done: u.lessons_done || 0, total_lessons: TOTAL_LESSONS[u.track] || 0, percent: pct(u),
      xp: correct * 10, accuracy: attempts.length ? Math.round(100 * correct / attempts.length) : null,
    };
  },

  async recordAttempt(userId, questionId, correct) {
    if (sql) return sql`insert into quiz_attempts (user_id, question_id, correct) values (${userId}, ${questionId}, ${correct})`;
    mem.attempts.push({ user_id: userId, question_id: questionId, correct, at: new Date() });
  },
};
