// =====================================================
// TechBridge Task Management API, online version.
// Same endpoints and answers as backend/server.js, but it runs as a
// Netlify Function and keeps the tasks in Netlify Database.
// =====================================================

import { getDatabase } from '@netlify/database';

const VALID_STATUSES = ['completed', 'in-progress', 'not-started'];

function sendError(status, message) {
  return Response.json({ error: message }, { status });
}

function getTasks(db) {
  return db.sql`
    SELECT id, title, description, status, day, difficulty
    FROM tasks ORDER BY id
  `;
}

async function updateStatus(db, id, status) {
  await db.sql`UPDATE tasks SET status = ${status} WHERE id = ${id}`;

  // Keep one task "In Progress": if none is, start the next one not started.
  await db.sql`
    UPDATE tasks SET status = 'in-progress'
    WHERE id = (SELECT id FROM tasks WHERE status = 'not-started' ORDER BY id LIMIT 1)
      AND NOT EXISTS (SELECT 1 FROM tasks WHERE status = 'in-progress')
  `;
}

async function handleTask(req, db, idText) {
  if (!/^\d+$/.test(idText)) {
    return sendError(400, 'Task id must be a whole number');
  }

  const id = Number(idText);
  const findTask = async () => (await getTasks(db)).find((task) => task.id === id);
  const task = await findTask();

  if (!task) {
    return sendError(404, 'Task ' + id + ' was not found');
  }
  if (req.method === 'GET') {
    return Response.json(task);
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return sendError(400, 'The request body is not valid JSON');
  }

  if (!VALID_STATUSES.includes(body?.status)) {
    return sendError(400, 'Status must be one of: ' + VALID_STATUSES.join(', '));
  }

  await updateStatus(db, id, body.status);
  return Response.json(await findTask());
}

export default async (req) => {
  const path = new URL(req.url).pathname.replace(/\/$/, '');
  const route = req.method + ' ' + path;

  try {
    if (route === 'GET /api/health') {
      return Response.json({ status: 'ok' });
    }

    const db = getDatabase();

    if (route === 'GET /api/tasks') {
      return Response.json(await getTasks(db));
    }

    if (route === 'POST /api/reset') {
      await db.sql`UPDATE tasks SET status = starting_status`;
      return Response.json(await getTasks(db));
    }

    const match = path.match(/^\/api\/tasks\/([^/]+)$/);
    if (match && ['GET', 'PUT'].includes(req.method)) {
      return await handleTask(req, db, match[1]);
    }

    return sendError(404, 'API endpoint not found');
  } catch (err) {
    console.error(err);
    return sendError(500, 'Something went wrong on the server');
  }
};

export const config = { path: '/api/*' };
