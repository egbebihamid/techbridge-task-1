// =====================================================
// TechBridge Task Management API (Task 7)
// A small backend built with Node.js and Express.
//
//   GET  /api/tasks        -> all tasks
//   GET  /api/tasks/:id    -> one task
//   PUT  /api/tasks/:id    -> update a task's status
//   POST /api/reset        -> put the tasks back to their starting state
//   GET  /api/health       -> is the server running?
//
// The server also serves the frontend, so you can open
// http://localhost:3000/dashboard.html
// =====================================================

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// The only statuses a task is allowed to have
const VALID_STATUSES = ['completed', 'in-progress', 'not-started'];


// ---------- 1. LOAD THE TASK DATA ----------
// tasks.json is read once when the server starts and kept in memory.
// Changes (like marking a task as completed) live in memory only,
// so restarting the server brings the tasks back to the file's values.
const dataFile = path.join(__dirname, 'data', 'tasks.json');
const startingTasks = JSON.parse(fs.readFileSync(dataFile, 'utf-8'));

let tasks = structuredClone(startingTasks);


// ---------- 2. MIDDLEWARE ----------

// Understand JSON sent in a request body (needed for PUT)
app.use(express.json({ limit: '10kb' }));

// Allow the frontend to call this API even when the page was opened
// from another place (a file, or Live Server on port 5500).
app.use(function (req, res, next) {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, PUT, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');

  // Browsers send an OPTIONS "preflight" request before a PUT
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// Show each request in the terminal, which helps when testing
app.use('/api', function (req, res, next) {
  console.log(req.method + ' ' + req.originalUrl);
  next();
});


// ---------- 3. HELPER FUNCTIONS ----------

// Find a task by id. Returns undefined when there is no such task.
function findTask(id) {
  return tasks.find(function (task) {
    return task.id === id;
  });
}

// An id in the address must be a whole number such as 3 (not "abc" or "3.5")
function parseId(value) {
  return /^\d+$/.test(value) ? Number(value) : null;
}

// Keep one task "In Progress": if none is, start the next one not started.
function startNextTaskIfNeeded() {
  const hasCurrent = tasks.some(function (task) {
    return task.status === 'in-progress';
  });

  if (!hasCurrent) {
    const next = tasks.find(function (task) {
      return task.status === 'not-started';
    });

    if (next) {
      next.status = 'in-progress';
    }
  }
}


// ---------- 4. API ENDPOINTS ----------

// Is the backend running? (used by the dashboard's "Backend Status")
app.get('/api/health', function (req, res) {
  res.json({ status: 'ok' });
});

// GET /api/tasks  ->  every task
app.get('/api/tasks', function (req, res) {
  res.json(tasks);
});

// GET /api/tasks/:id  ->  one task, for example GET /api/tasks/3
app.get('/api/tasks/:id', function (req, res) {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({ error: 'Task id must be a whole number' });
  }

  const task = findTask(id);

  if (!task) {
    return res.status(404).json({ error: 'Task ' + id + ' was not found' });
  }

  res.json(task);
});

// PUT /api/tasks/:id  ->  update a task's status
// The request body must look like:  { "status": "completed" }
app.put('/api/tasks/:id', function (req, res) {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({ error: 'Task id must be a whole number' });
  }

  const task = findTask(id);

  if (!task) {
    return res.status(404).json({ error: 'Task ' + id + ' was not found' });
  }

  const status = req.body ? req.body.status : undefined;

  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      error: 'Status must be one of: ' + VALID_STATUSES.join(', ')
    });
  }

  task.status = status;
  startNextTaskIfNeeded();

  res.json(task);
});

// POST /api/reset  ->  restore the starting tasks (handy for testing)
app.post('/api/reset', function (req, res) {
  tasks = structuredClone(startingTasks);
  res.json(tasks);
});

// Any other /api address does not exist
app.use('/api', function (req, res) {
  res.status(404).json({ error: 'API endpoint not found' });
});


// ---------- 5. SERVE THE FRONTEND ----------
app.use(express.static(path.join(__dirname, '..', 'frontend')));


// ---------- 6. ERROR HANDLING ----------
// Catches mistakes such as a request body that is not valid JSON
app.use(function (err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'The request body is not valid JSON' });
  }

  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server' });
});


// ---------- 7. START THE SERVER ----------
app.listen(PORT, function () {
  console.log('TechBridge server running at http://localhost:' + PORT);
  console.log('Dashboard:  http://localhost:' + PORT + '/dashboard.html');
  console.log('API:        http://localhost:' + PORT + '/api/tasks');
});
