// =====================================================
// TechBridge Intern Dashboard (Task 7)
// The dashboard is now connected to a backend API
// (Node.js + Express). The task data is NOT stored in this
// file any more. It is requested from the server with fetch().
//
//   GET  /api/tasks        -> all tasks
//   GET  /api/tasks/:id    -> one task  (View Task)
//   PUT  /api/tasks/:id    -> update a task's status  (Mark as Completed)
//   POST /api/reset        -> restore the starting tasks
//   GET  /api/health       -> is the backend running?
// =====================================================


// ---------- 1. SETTINGS ----------

// A sample intern (the brief allows a sample name)
const internName = 'Alex';
const internTrack = 'Web Development';

const statusLabels = {
  'completed': 'Completed',
  'in-progress': 'In Progress',
  'not-started': 'Not Started'
};

const difficultyOrder = ['Beginner', 'Beginner → Intermediate', 'Intermediate'];

// Where is the backend API?
// - Page opened through the Express server (http://localhost:3000): use relative addresses.
// - Page opened as a file, or from another local server such as Live Server:
//   the backend is still on port 3000.
const isLocalDev = location.protocol === 'file:' ||
  location.hostname === 'localhost' ||
  location.hostname === '127.0.0.1';
const API_BASE = (isLocalDev && location.port !== '3000') ? 'http://localhost:3000' : '';

// How often the dashboard checks that the backend is still running (milliseconds)
// Online, each check uses a little of the hosting plan, so it checks once a minute there.
const healthCheckEvery = isLocalDev ? 5000 : 60000;

// Pages on this website that belong to some of the tasks (frontend knowledge)
const taskPages = {
  1: { url: 'index.html', label: 'Open the homepage' },
  2: { url: 'programs.html', label: 'Open the Programs page' },
  3: { url: 'tasks.html', label: 'Open the Internship Roadmap' },
  4: { url: 'tasks.html', label: 'Open the Internship Roadmap' },
  7: { url: 'dashboard.html', label: 'You are here' }
};

// Technology Explorer content
const technologies = [
  {
    id: 'nextjs',
    label: 'Next.js',
    group: 'frontend',
    tagline: 'A React framework',
    description: 'Next.js is a React framework for building full-stack web applications. It adds file-based routing, server-side rendering and static page generation on top of React, so pages can load quickly and be easy for search engines to find.',
    usedFor: [
      'Marketing websites and blogs that need to rank well in search',
      'E-commerce storefronts',
      'Web applications and dashboards built with React',
      'Projects that need pages and a small API in one place'
    ],
    learn: { url: 'https://nextjs.org', label: 'Visit nextjs.org' }
  },
  {
    id: 'vue',
    label: 'Vue.js',
    group: 'frontend',
    tagline: 'A progressive JavaScript framework',
    description: 'Vue.js is a JavaScript framework for building user interfaces. It is known for being approachable: you can add it to one part of an existing page, or use it to build a full single-page application.',
    usedFor: [
      'Interactive user interfaces and dashboards',
      'Single-page applications',
      'Adding interactivity to an existing website',
      'Full-stack projects when paired with Nuxt'
    ],
    learn: { url: 'https://vuejs.org', label: 'Visit vuejs.org' }
  },
  {
    id: 'angular',
    label: 'Angular',
    group: 'frontend',
    tagline: 'A TypeScript framework from Google',
    description: 'Angular is a TypeScript-based framework from Google for building large, well-structured web applications. It comes with routing, forms and tools for talking to servers already built in.',
    usedFor: [
      'Large business and enterprise applications',
      'Admin panels and internal tools',
      'Complex dashboards with many forms and pages',
      'Teams that want one consistent structure for a big project'
    ],
    learn: { url: 'https://angular.dev', label: 'Visit angular.dev' }
  },
  {
    id: 'backend',
    label: 'Backend',
    group: 'backend',
    tagline: 'The part that runs on a server',
    description: 'Backend development is building the part of a website that runs on a server, out of sight of the visitor. It stores data in a database, handles logins, applies the rules of the application and sends data to the frontend through an API.',
    usedFor: [
      'Storing and loading data, such as an intern’s task progress',
      'User accounts and logins',
      'Receiving form submissions',
      'Sending data to the frontend through an API'
    ],
    learn: { url: 'https://developer.mozilla.org/en-US/docs/Learn/Server-side/First_steps', label: 'Learn more on MDN' },
    // Only the Backend panel uses these two extras:
    connection: 'The frontend (HTML, CSS and JavaScript in the browser) asks the backend for data, usually with a fetch request. The backend replies, and the frontend shows the result to the user.',
    stack: [
      { name: 'Node.js', text: 'Runs JavaScript on the server, so one language can power both the frontend and the backend.', url: 'https://nodejs.org' },
      { name: 'Express.js', text: 'A minimal framework for Node.js used to build web servers and APIs.', url: 'https://expressjs.com' },
      { name: 'Django', text: 'A full-featured Python framework with many tools built in, such as user accounts and an admin panel.', url: 'https://www.djangoproject.com' },
      { name: 'Flask', text: 'A lightweight Python framework for small applications and APIs.', url: 'https://flask.palletsprojects.com' },
      { name: 'Laravel', text: 'A popular PHP framework with built-in tools for routing, databases and authentication.', url: 'https://laravel.com' },
      { name: '.NET', text: 'Microsoft’s platform for building web applications and APIs, most often with C#.', url: 'https://dotnet.microsoft.com' }
    ]
  }
];


// ---------- 2. VARIABLES ----------
let internTasks = [];            // filled with the tasks that come from the API
let loadState = 'loading';       // 'loading', 'ready' or 'error'
let backendOnline = null;        // null = not known yet, true = connected, false = offline
let currentFilter = 'all';       // which status filter is selected
let currentTechId = 'nextjs';    // which technology is shown
let toastTimer = null;
let modalRequest = 0;            // lets us ignore an old popup request


// ---------- 3. PAGE ELEMENTS ----------
const internNameEl = document.getElementById('intern-name');
const internTrackEl = document.getElementById('intern-track');
const internStatusEl = document.getElementById('intern-status');
const apiStatusEl = document.getElementById('api-status');
const currentTaskEl = document.getElementById('current-task');

const progressCount = document.getElementById('progress-count');
const progressPercent = document.getElementById('progress-percent');
const progressBar = document.getElementById('progress-bar');
const progressFill = document.getElementById('progress-fill');
const remainingText = document.getElementById('remaining-text');
const statTotal = document.getElementById('stat-total');
const statCompleted = document.getElementById('stat-completed');
const statRemaining = document.getElementById('stat-remaining');
const statPercent = document.getElementById('stat-percent');
const celebration = document.getElementById('celebration');
const resetButton = document.getElementById('reset-progress');

const filterButtons = document.querySelectorAll('.filter-btn');
const trackerGrid = document.getElementById('tracker-grid');
const trackerEmpty = document.getElementById('tracker-empty');
const trackerMessage = document.getElementById('tracker-message');

const taskModal = document.getElementById('task-modal');
const modalContent = document.getElementById('task-modal-content');
const modalMessage = document.getElementById('task-modal-message');
const modalMessageText = document.getElementById('task-modal-message-text');
const toast = document.getElementById('toast');

const techTabs = document.querySelectorAll('.tech-tab');
const techPanel = document.getElementById('tech-panel');


// ---------- 4. HELPER FUNCTIONS ----------

function countByStatus(status) {
  return internTasks.filter(function (task) {
    return task.status === status;
  }).length;
}

// 62.5 -> "62.5%"     50 -> "50%"
function formatPercent(value) {
  return Number(value.toFixed(1)) + '%';
}

function pad(number) {
  return String(number).padStart(2, '0');
}

function findTask(number) {
  return internTasks.find(function (task) {
    return task.number === Number(number);
  });
}

// The task the intern is working on now: the first one "In Progress"
function getCurrentTask() {
  return internTasks.find(function (task) {
    return task.status === 'in-progress';
  });
}

// The overall internship status, worked out from the task statuses
function getInternshipStatus() {
  const completed = countByStatus('completed');

  if (completed === internTasks.length) {
    return 'completed';
  }
  if (completed === 0 && countByStatus('in-progress') === 0) {
    return 'not-started';
  }
  return 'in-progress';
}

function meterMarkup(difficulty) {
  const level = difficultyOrder.indexOf(difficulty) + 1;
  return '<span class="level-chip lvl-' + level + '"><span class="meter" aria-hidden="true"><i></i><i></i><i></i></span>' + difficulty + '</span>';
}


// ---------- 5. TALKING TO THE BACKEND (fetch) ----------

// Show "Backend Status: Connected" or "Offline"
function setBackendStatus(isOnline) {
  const changed = backendOnline !== isOnline;

  backendOnline = isOnline;
  apiStatusEl.dataset.state = isOnline ? 'online' : 'offline';
  apiStatusEl.textContent = 'Backend Status: ' + (isOnline ? 'Connected' : 'Offline');

  // The backend came back after an error: try loading the tasks again
  if (changed && isOnline && loadState === 'error') {
    loadTasks();
  }
}

// One function that sends every request to the API.
// It returns the JSON answer, or throws an Error if something goes wrong.
async function apiRequest(path, options) {
  let response;

  // 1) Could we reach the server at all?
  try {
    response = await fetch(API_BASE + path, options);
  } catch (error) {
    setBackendStatus(false);
    const offlineError = new Error('Could not reach the backend. Is the server running?');
    offlineError.offline = true;
    throw offlineError;
  }

  // 2) Did we get JSON back? (a static website with no API answers with a web page)
  let data = null;
  try {
    data = await response.json();
  } catch (error) {
    setBackendStatus(false);
    const notApiError = new Error('The backend did not answer with data.');
    notApiError.offline = true;
    throw notApiError;
  }

  setBackendStatus(true);

  // 3) Did the API say something went wrong? (for example 404: task not found)
  if (!response.ok) {
    const apiError = new Error((data && data.error) || 'The request failed.');
    apiError.status = response.status;
    throw apiError;
  }

  return data;
}

// GET /api/tasks: load every task.
// "quiet" means: refresh in the background, without the loading screen.
async function loadTasks(quiet) {
  if (!quiet) {
    loadState = 'loading';
    renderAll();
  }

  try {
    const tasksFromApi = await apiRequest('/api/tasks');

    // The API uses "id". The rest of this file calls it "number".
    internTasks = tasksFromApi.map(function (task) {
      return Object.assign({}, task, { number: task.id });
    });
    loadState = 'ready';
  } catch (error) {
    if (quiet) {
      showToast('Could not refresh the tasks from the backend.', true);
    } else {
      loadState = 'error';
    }
  }

  renderAll();
}

// Every few seconds, check that the backend is still running
function checkBackend() {
  if (document.hidden) {
    return;
  }

  apiRequest('/api/health').catch(function () {
    // setBackendStatus() has already shown "Offline"
  });
}

// PUT /api/tasks/:id: send a new status to the backend, then reload the tasks.
// Returns true when it worked.
async function saveStatus(task, newStatus, button) {
  if (button) {
    button.disabled = true;
    button.textContent = 'Saving...';
  }

  try {
    await apiRequest('/api/tasks/' + task.id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });

    await loadTasks(true);
    return true;
  } catch (error) {
    showToast(error.offline ? 'Could not update Task ' + task.id + '. ' + error.message : error.message, true);
    renderTasks();             // puts the button back to normal
    return false;
  }
}


// ---------- 6. DRAWING THE PAGE (DOM manipulation) ----------

function renderWelcome() {
  internNameEl.textContent = internName;
  internTrackEl.textContent = internTrack + ' Intern';

  // CONDITIONAL: what to say depends on whether the tasks have loaded
  if (loadState === 'ready') {
    const status = getInternshipStatus();
    internStatusEl.textContent = 'Internship Status: ' + statusLabels[status];
    internStatusEl.dataset.status = status;
  } else {
    internStatusEl.textContent = 'Internship Status: ' + (loadState === 'loading' ? 'Loading...' : 'Unavailable');
    internStatusEl.dataset.status = 'not-started';
  }
}

// The card that shows the task the intern is working on
function renderCurrentTask() {
  if (loadState === 'loading') {
    currentTaskEl.innerHTML = `
      <span class="panel-label">Current task</span>
      <p class="muted-line">Loading your current task...</p>`;
    return;
  }

  if (loadState === 'error') {
    currentTaskEl.innerHTML = `
      <span class="panel-label">Current task</span>
      <p class="muted-line">Your current task is unavailable because the tasks could not be loaded.</p>`;
    return;
  }

  const task = getCurrentTask();

  if (task) {
    currentTaskEl.innerHTML = `
      <span class="panel-label">Current task</span>
      <span class="current-num">Task ${pad(task.number)} · Day ${task.day}</span>
      <h2>${task.title}</h2>
      <p>${task.description}</p>
      <button class="button button-primary" type="button" data-action="continue" data-number="${task.number}">
        Continue Task <span aria-hidden="true">→</span>
      </button>`;
  } else {
    currentTaskEl.innerHTML = `
      <span class="panel-label">Current task</span>
      <h2>All tasks completed</h2>
      <p>You have completed all ${internTasks.length} internship tasks. Well done!</p>
      <a class="button button-primary" href="challenges.html">Explore the Challenge Hub <span aria-hidden="true">→</span></a>`;
  }
}

// The progress numbers and the progress bar
function renderProgress() {
  // Until the tasks arrive there is nothing to count
  if (loadState !== 'ready') {
    const placeholder = loadState === 'loading' ? 'Loading...' : 'Unavailable';

    progressCount.textContent = placeholder;
    progressPercent.textContent = '—';
    progressFill.style.width = '0%';
    progressBar.setAttribute('aria-valuenow', '0');
    progressBar.setAttribute('aria-valuetext', 'Progress is not available');
    remainingText.textContent = '';
    statTotal.textContent = '—';
    statCompleted.textContent = '—';
    statRemaining.textContent = '—';
    statPercent.textContent = '—';
    celebration.hidden = true;
    return;
  }

  const total = internTasks.length;
  const completed = countByStatus('completed');
  const remaining = total - completed;
  const percent = total === 0 ? 0 : (completed / total) * 100;      // for example 5 / 8 * 100 = 62.5

  progressCount.textContent = completed + ' / ' + total + ' Tasks Completed';
  progressPercent.textContent = formatPercent(percent);
  progressFill.style.width = percent + '%';
  progressBar.setAttribute('aria-valuenow', String(Math.round(percent)));
  progressBar.setAttribute('aria-valuetext', formatPercent(percent) + ' complete');

  statTotal.textContent = total;
  statCompleted.textContent = completed;
  statRemaining.textContent = remaining;
  statPercent.textContent = formatPercent(percent);

  if (remaining === 0) {
    remainingText.textContent = 'No tasks remaining';
  } else if (remaining === 1) {
    remainingText.textContent = '1 Task Remaining';
  } else {
    remainingText.textContent = remaining + ' Tasks Remaining';
  }

  celebration.hidden = remaining !== 0;
}

// The numbers on the filter buttons, and which one is selected
function renderFilters() {
  filterButtons.forEach(function (button) {
    const value = button.dataset.value;
    const countEl = button.querySelector('.count');

    if (loadState === 'ready') {
      countEl.textContent = value === 'all' ? internTasks.length : countByStatus(value);
    } else {
      countEl.textContent = '–';
    }

    button.setAttribute('aria-pressed', String(value === currentFilter));
  });
}

// One card for each task that matches the selected filter
function renderTasks() {

  // While loading, or if loading failed, show a message instead of the cards
  if (loadState === 'loading') {
    trackerMessage.className = 'tracker-message';
    trackerMessage.innerHTML = `
      <span class="spinner" aria-hidden="true"></span>
      <p class="message-title">Loading tasks...</p>`;
    trackerMessage.hidden = false;
    trackerGrid.hidden = true;
    trackerEmpty.hidden = true;
    return;
  }

  if (loadState === 'error') {
    trackerMessage.className = 'tracker-message is-error';
    trackerMessage.innerHTML = `
      <p class="message-title">Unable to load tasks.</p>
      <p>Please check your connection or try again.</p>
      <button class="button button-primary" type="button" data-action="retry">Try again</button>`;
    trackerMessage.hidden = false;
    trackerGrid.hidden = true;
    trackerEmpty.hidden = true;
    return;
  }

  trackerMessage.hidden = true;

  const visible = internTasks.filter(function (task) {
    return currentFilter === 'all' || task.status === currentFilter;
  });

  trackerGrid.innerHTML = visible.map(function (task) {
    // CONDITIONAL: completed tasks get "Undo", the others get "Mark as Completed"
    let actions;

    if (task.status === 'completed') {
      actions = `
        <button class="button button-outline" type="button" data-action="view" data-number="${task.number}" aria-haspopup="dialog">View Task</button>
        <button class="undo-btn" type="button" data-action="reopen" data-number="${task.number}">Undo</button>`;
    } else {
      actions = `
        <button class="button button-outline" type="button" data-action="view" data-number="${task.number}" aria-haspopup="dialog">View Task</button>
        <button class="button button-primary" type="button" data-action="complete" data-number="${task.number}">Mark as Completed</button>`;
    }

    return `
      <article class="task-tile is-${task.status}" data-number="${task.number}">
        <div class="tile-top">
          <span class="tile-num">Task ${pad(task.number)}</span>
          <span class="status-badge">${statusLabels[task.status]}</span>
        </div>
        <h3>${task.title}</h3>
        <p>${task.description}</p>
        <div class="tile-meta">
          <span>Day ${task.day}</span>
          ${meterMarkup(task.difficulty)}
        </div>
        <div class="tile-actions">${actions}</div>
      </article>`;
  }).join('');

  const emptyMessages = {
    'completed': 'No tasks completed yet. Mark a task as completed and it will appear here.',
    'in-progress': 'No tasks are in progress right now.',
    'not-started': 'Every task has been started. Nice work!',
    'all': 'There are no tasks to show.'
  };

  trackerEmpty.textContent = emptyMessages[currentFilter];
  trackerEmpty.hidden = visible.length > 0;
  trackerGrid.hidden = visible.length === 0;
}

// Redraw everything that depends on the tasks
function renderAll() {
  renderWelcome();
  renderCurrentTask();
  renderProgress();
  renderFilters();
  renderTasks();
}

// A small message at the bottom of the screen
function showToast(message, isError) {
  toast.textContent = message;
  toast.classList.toggle('toast-error', Boolean(isError));
  toast.classList.add('is-visible');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove('is-visible');
  }, 3200);
}


// ---------- 7. CHANGING A TASK'S STATUS (talks to the backend) ----------

async function markCompleted(number, button) {
  const task = findTask(number);

  if (!task || task.status === 'completed') {
    return;
  }

  const saved = await saveStatus(task, 'completed', button);

  if (!saved) {
    return;
  }

  // Flash the card that was just completed (if the filter still shows it)
  const card = trackerGrid.querySelector('[data-number="' + task.number + '"]');
  if (card) {
    card.classList.add('just-completed');
  }

  if (countByStatus('completed') === internTasks.length) {
    showToast('All ' + internTasks.length + ' tasks completed. Congratulations!');
  } else {
    showToast('Task ' + task.number + ' marked as completed');
  }
}

async function reopenTask(number, button) {
  const task = findTask(number);

  if (!task || task.status !== 'completed') {
    return;
  }

  const saved = await saveStatus(task, 'in-progress', button);

  if (saved) {
    showToast('Task ' + task.number + ' moved back to In Progress');
  }
}

// POST /api/reset: put the tasks back to how they started
async function resetProgress() {
  try {
    await apiRequest('/api/reset', { method: 'POST' });
    await loadTasks(true);
    showToast('Progress reset');
  } catch (error) {
    showToast(error.message, true);
  }
}


// ---------- 8. THE TASK DETAILS POPUP ----------

// The popup has three states: loading, error, or showing the task
function setModalState(state, message) {
  modalContent.hidden = state !== 'ready';
  modalMessage.hidden = state === 'ready';

  if (state === 'loading') {
    modalMessageText.textContent = 'Loading task...';
  } else if (state === 'error') {
    modalMessageText.textContent = message;
  }
}

// Put the task that came from the API into the popup
function fillModal(task) {
  taskModal.className = 'challenge-modal task-modal st-' + task.status;
  taskModal.dataset.number = task.id;

  document.getElementById('task-modal-status').textContent = statusLabels[task.status];
  document.getElementById('task-modal-num').textContent = 'Task ' + pad(task.id);
  document.getElementById('task-modal-title').textContent = task.title;
  document.getElementById('task-modal-description').textContent = task.description;
  document.getElementById('task-modal-day').textContent = 'Day ' + task.day + ' of 30';
  document.getElementById('task-modal-difficulty').innerHTML = meterMarkup(task.difficulty);

  document.getElementById('task-modal-complete').hidden = task.status === 'completed';

  // A link to the page for this task, when one exists on this website
  const pageLink = document.getElementById('task-modal-page');
  const page = taskPages[task.id];

  if (page) {
    pageLink.href = page.url;
    pageLink.firstChild.textContent = page.label + ' ';
    pageLink.hidden = false;
  } else {
    pageLink.hidden = true;
  }
}

// View Task: open the popup straight away, then ask the API for the task
async function openTask(number) {
  const thisRequest = ++modalRequest;

  taskModal.className = 'challenge-modal task-modal st-not-started';
  setModalState('loading');
  taskModal.scrollTop = 0;
  document.documentElement.classList.add('modal-open');

  if (!taskModal.open) {
    taskModal.showModal();
  }

  try {
    // GET /api/tasks/3
    const task = await apiRequest('/api/tasks/' + number);

    // The visitor may have opened another task meanwhile: ignore this old answer
    if (thisRequest !== modalRequest) {
      return;
    }

    fillModal(task);
    setModalState('ready');
  } catch (error) {
    if (thisRequest !== modalRequest) {
      return;
    }

    setModalState('error', error.offline
      ? 'Unable to load this task. ' + error.message
      : 'Unable to load this task. ' + error.message);
  }
}


// ---------- 9. TECHNOLOGY EXPLORER ----------
function renderTechnology(id) {
  const tech = technologies.find(function (item) {
    return item.id === id;
  });

  if (!tech) {
    return;
  }

  currentTechId = id;

  techTabs.forEach(function (tab) {
    const isSelected = tab.dataset.tech === id;
    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
  });
  techPanel.setAttribute('aria-labelledby', 'tech-tab-' + id);
  techPanel.className = 'tech-panel tone-' + tech.group;

  let html = `
    <div class="tech-main">
      <span class="tech-group">${tech.group === 'backend' ? 'Backend' : 'Frontend framework'}</span>
      <h3 class="tech-name">${tech.label}</h3>
      <p class="tech-tagline">${tech.tagline}</p>
      <p class="tech-desc">${tech.description}</p>
      <a class="button button-primary tech-learn" href="${tech.learn.url}" target="_blank" rel="noreferrer">
        ${tech.learn.label} <span aria-hidden="true">↗</span>
      </a>
    </div>
    <div class="tech-side">
      <h4>Commonly used for</h4>
      <ul class="produce-list">
        ${tech.usedFor.map(function (item) { return '<li>' + item + '</li>'; }).join('')}
      </ul>
    </div>`;

  // CONDITIONAL: only the Backend panel has the extra sections
  if (tech.id === 'backend') {
    html += `
    <div class="backend-extra">
      <h4>How the backend connects with the frontend</h4>
      <p>${tech.connection}</p>
      <div class="flow" aria-label="Browser to backend to database">
        <span class="flow-node">Frontend<small>in the browser</small></span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">API request</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">Backend<small>on a server</small></span>
        <span class="flow-arrow" aria-hidden="true">↔</span>
        <span class="flow-node">Database</span>
      </div>
      <h4>Backend technologies</h4>
      <div class="backend-grid">
        ${tech.stack.map(function (item) {
          return `
          <a class="backend-card" href="${item.url}" target="_blank" rel="noreferrer">
            <strong>${item.name} <span aria-hidden="true">↗</span></strong>
            <span>${item.text}</span>
          </a>`;
        }).join('')}
      </div>
    </div>`;
  }

  techPanel.innerHTML = html;
}



// ---------- 10. EVENT LISTENERS ----------

// Task cards: one listener handles View Task / Mark as Completed / Undo
trackerGrid.addEventListener('click', function (event) {
  const button = event.target.closest('[data-action]');

  if (!button) {
    return;
  }

  const action = button.dataset.action;
  const number = button.dataset.number;

  if (action === 'view') {
    openTask(number);
  } else if (action === 'complete') {
    markCompleted(number, button);
  } else if (action === 'reopen') {
    reopenTask(number, button);
  }
});

// "Try again" after an error
trackerMessage.addEventListener('click', function (event) {
  if (event.target.closest('[data-action="retry"]')) {
    loadTasks();
  }
});

// "Continue Task" in the current-task card
currentTaskEl.addEventListener('click', function (event) {
  const button = event.target.closest('[data-action="continue"]');

  if (button) {
    openTask(button.dataset.number);
  }
});

// Status filters (they filter the tasks that came from the API)
filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    currentFilter = button.dataset.value;
    renderFilters();
    renderTasks();
  });
});

resetButton.addEventListener('click', resetProgress);

// Task popup: complete from inside it, close it in several ways
document.getElementById('task-modal-complete').addEventListener('click', function () {
  const number = taskModal.dataset.number;
  taskModal.close();
  markCompleted(number);
});

taskModal.querySelectorAll('[data-close]').forEach(function (button) {
  button.addEventListener('click', function () {
    taskModal.close();
  });
});

taskModal.addEventListener('click', function (event) {
  if (event.target === taskModal) {
    taskModal.close();
  }
});

taskModal.addEventListener('close', function () {
  document.documentElement.classList.remove('modal-open');
});

// Technology Explorer buttons (the arrow keys move between them too)
techTabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    renderTechnology(tab.dataset.tech);
  });

  tab.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }

    const tabs = Array.from(techTabs);
    const position = tabs.indexOf(event.currentTarget);
    let next;

    if (event.key === 'ArrowRight') {
      next = (position + 1) % tabs.length;
    } else {
      next = (position - 1 + tabs.length) % tabs.length;
    }

    tabs[next].focus();
    tabs[next].click();
  });
});



// ---------- 11. START ----------
renderTechnology(currentTechId);
loadTasks();                                   // ask the backend for the tasks
setInterval(checkBackend, healthCheckEvery);   // keep "Backend Status" up to date
