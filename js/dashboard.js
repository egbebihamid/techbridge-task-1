// =====================================================
// TechBridge Intern Dashboard (Task 6)
// - Shows the intern's progress through the 8 internship tasks
// - Lets the intern mark tasks as completed, filter them and view details
// - Technology Explorer: Next.js, Vue.js, Angular and Backend
// Everything is drawn by JavaScript from the data below.
// =====================================================


// ---------- 1. DATA ----------

// A sample intern (the brief allows a sample name)
const internName = 'Alex';
const internTrack = 'Web Development';

const statusLabels = {
  'completed': 'Completed',
  'in-progress': 'In Progress',
  'not-started': 'Not Started'
};

const difficultyOrder = ['Beginner', 'Beginner → Intermediate', 'Intermediate'];

// The 8 internship tasks. Each task is an OBJECT inside this ARRAY.
// "status" is the value that changes when the intern completes a task.
const internTasks = [
  {
    number: 1,
    title: 'Build the TechBridge Homepage',
    day: 1,
    difficulty: 'Beginner',
    description: 'Create the first version of the TechBridge website using HTML and CSS.',
    status: 'completed',
    page: { url: 'index.html', label: 'Open the homepage' }
  },
  {
    number: 2,
    title: 'Build the TechBridge Programs Experience',
    day: 4,
    difficulty: 'Beginner',
    description: 'Create a Programs experience presenting TechBridge’s available learning programs.',
    status: 'completed',
    page: { url: 'programs.html', label: 'Open the Programs page' }
  },
  {
    number: 3,
    title: 'Build the Internship Tasks Experience',
    day: 8,
    difficulty: 'Beginner → Intermediate',
    description: 'Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.',
    status: 'completed',
    page: { url: 'tasks.html', label: 'Open the Internship Roadmap' }
  },
  {
    number: 4,
    title: 'Build an Interactive Internship Roadmap',
    day: 11,
    difficulty: 'Beginner → Intermediate',
    description: 'Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.',
    status: 'completed',
    page: { url: 'tasks.html', label: 'Open the Internship Roadmap' }
  },
  {
    number: 5,
    title: 'Build the Intern Registration Experience',
    day: 15,
    difficulty: 'Intermediate',
    description: 'Create a professional registration and onboarding interface for TechBridge interns.',
    status: 'completed',
    page: null
  },
  {
    number: 6,
    title: 'Build the Task Submission System',
    day: 19,
    difficulty: 'Intermediate',
    description: 'Create an interface through which interns can prepare and submit their task work.',
    status: 'in-progress',
    page: null
  },
  {
    number: 7,
    title: 'Build the Intern Dashboard',
    day: 22,
    difficulty: 'Intermediate',
    description: 'Create a dashboard where an intern can view their profile, progress, tasks and submissions.',
    status: 'not-started',
    page: { url: 'dashboard.html', label: 'You are here' }
  },
  {
    number: 8,
    title: 'Build the Complete TechBridge Internship Platform',
    day: 26,
    difficulty: 'Intermediate',
    description: 'Combine the different components created during the internship into a complete TechBridge platform.',
    status: 'not-started',
    page: null
  }
];

// Remember the starting statuses so "Reset progress" can restore them
const startingStatuses = internTasks.map(function (task) {
  return task.status;
});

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
const storageKey = 'techbridge-dashboard-progress';
let currentFilter = 'all';        // which status filter is selected
let currentTechId = 'nextjs';     // which technology is shown
let toastTimer = null;


// ---------- 3. PAGE ELEMENTS ----------
const internNameEl = document.getElementById('intern-name');
const internTrackEl = document.getElementById('intern-track');
const internStatusEl = document.getElementById('intern-status');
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

const taskModal = document.getElementById('task-modal');
const toast = document.getElementById('toast');

const techTabs = document.querySelectorAll('.tech-tab');
const techPanel = document.getElementById('tech-panel');


// ---------- 4. HELPER FUNCTIONS ----------

// How many tasks have a given status?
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

// If nothing is "In Progress", start the next task that has not been started.
function ensureCurrentTask() {
  const hasCurrent = getCurrentTask();

  if (!hasCurrent) {
    const next = internTasks.find(function (task) {
      return task.status === 'not-started';
    });

    if (next) {
      next.status = 'in-progress';
    }
  }
}

function meterMarkup(difficulty) {
  const level = difficultyOrder.indexOf(difficulty) + 1;
  return '<span class="level-chip lvl-' + level + '"><span class="meter" aria-hidden="true"><i></i><i></i><i></i></span>' + difficulty + '</span>';
}


// ---------- 5. SAVING PROGRESS (Local Storage) ----------
function saveProgress() {
  const saved = {};

  internTasks.forEach(function (task) {
    saved[task.number] = task.status;
  });

  try {
    localStorage.setItem(storageKey, JSON.stringify(saved));
  } catch (error) {
    // Storage can be blocked. The dashboard still works, it just will not remember.
  }
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(storageKey);

    if (!raw) {
      return;
    }

    const saved = JSON.parse(raw);

    internTasks.forEach(function (task) {
      const savedStatus = saved[task.number];

      // Only accept a status we know about
      if (savedStatus in statusLabels) {
        task.status = savedStatus;
      }
    });
  } catch (error) {
    // If the saved data is damaged, ignore it and use the starting statuses.
  }
}


// ---------- 6. DRAWING THE PAGE (DOM manipulation) ----------

function renderWelcome() {
  const status = getInternshipStatus();

  internNameEl.textContent = internName;
  internTrackEl.textContent = internTrack + ' Intern';
  internStatusEl.textContent = 'Internship Status: ' + statusLabels[status];
  internStatusEl.dataset.status = status;
}

// The card that shows the task the intern is working on
function renderCurrentTask() {
  const task = getCurrentTask();

  // CONDITIONAL: a current task exists, or everything is finished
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
  const total = internTasks.length;
  const completed = countByStatus('completed');
  const remaining = total - completed;
  const percent = (completed / total) * 100;          // for example 5 / 8 * 100 = 62.5

  progressCount.textContent = completed + ' / ' + total + ' Tasks Completed';
  progressPercent.textContent = formatPercent(percent);
  progressFill.style.width = percent + '%';
  progressBar.setAttribute('aria-valuenow', String(Math.round(percent)));
  progressBar.setAttribute('aria-valuetext', formatPercent(percent) + ' complete');

  statTotal.textContent = total;
  statCompleted.textContent = completed;
  statRemaining.textContent = remaining;
  statPercent.textContent = formatPercent(percent);

  // CONDITIONAL: the wording changes with the number of tasks left
  if (remaining === 0) {
    remainingText.textContent = 'No tasks remaining';
  } else if (remaining === 1) {
    remainingText.textContent = '1 Task Remaining';
  } else {
    remainingText.textContent = remaining + ' Tasks Remaining';
  }

  // Celebration message when all tasks are done
  celebration.hidden = remaining !== 0;
}

// The numbers on the filter buttons, and which one is selected
function renderFilters() {
  filterButtons.forEach(function (button) {
    const value = button.dataset.value;
    const count = value === 'all' ? internTasks.length : countByStatus(value);

    button.querySelector('.count').textContent = count;
    button.setAttribute('aria-pressed', String(value === currentFilter));
  });
}

// One card for each task that matches the selected filter
function renderTasks() {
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

  // Message when the selected filter has no tasks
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

// Redraw everything that depends on the task statuses
function renderAll() {
  renderWelcome();
  renderCurrentTask();
  renderProgress();
  renderFilters();
  renderTasks();
}

// A small message at the bottom of the screen
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove('is-visible');
  }, 2800);
}


// ---------- 7. CHANGING A TASK'S STATUS ----------

function markCompleted(number) {
  const task = findTask(number);

  if (!task || task.status === 'completed') {
    return;
  }

  task.status = 'completed';
  ensureCurrentTask();
  saveProgress();
  renderAll();

  // Flash the card that was just completed (if the filter still shows it)
  const card = trackerGrid.querySelector('[data-number="' + task.number + '"]');
  if (card) {
    card.classList.add('just-completed');
  }

  // CONDITIONAL: a special message when the last task is done
  if (countByStatus('completed') === internTasks.length) {
    showToast('All ' + internTasks.length + ' tasks completed. Congratulations!');
  } else {
    showToast('Task ' + task.number + ' marked as completed');
  }
}

function reopenTask(number) {
  const task = findTask(number);

  if (!task || task.status !== 'completed') {
    return;
  }

  task.status = 'in-progress';
  saveProgress();
  renderAll();
  showToast('Task ' + task.number + ' moved back to In Progress');
}

function resetProgress() {
  internTasks.forEach(function (task, index) {
    task.status = startingStatuses[index];
  });

  try {
    localStorage.removeItem(storageKey);
  } catch (error) {
    // nothing to do
  }

  renderAll();
  showToast('Progress reset');
}


// ---------- 8. THE TASK DETAILS POPUP ----------
function openTask(number) {
  const task = findTask(number);

  if (!task) {
    return;
  }

  taskModal.className = 'challenge-modal task-modal st-' + task.status;
  taskModal.dataset.number = task.number;

  document.getElementById('task-modal-status').textContent = statusLabels[task.status];
  document.getElementById('task-modal-num').textContent = 'Task ' + pad(task.number);
  document.getElementById('task-modal-title').textContent = task.title;
  document.getElementById('task-modal-description').textContent = task.description;
  document.getElementById('task-modal-day').textContent = 'Day ' + task.day + ' of 30';
  document.getElementById('task-modal-difficulty').innerHTML = meterMarkup(task.difficulty);

  // Show the "Mark as Completed" button only if the task is not completed yet
  document.getElementById('task-modal-complete').hidden = task.status === 'completed';

  // A link to the page for this task, when one exists on this website
  const pageLink = document.getElementById('task-modal-page');
  if (task.page) {
    pageLink.href = task.page.url;
    pageLink.firstChild.textContent = task.page.label + ' ';
    pageLink.hidden = false;
  } else {
    pageLink.hidden = true;
  }

  taskModal.scrollTop = 0;
  document.documentElement.classList.add('modal-open');
  taskModal.showModal();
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
    markCompleted(number);
  } else if (action === 'reopen') {
    reopenTask(number);
  }
});

// "Continue Task" in the current-task card
currentTaskEl.addEventListener('click', function (event) {
  const button = event.target.closest('[data-action="continue"]');

  if (button) {
    openTask(button.dataset.number);
  }
});

// Status filters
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
loadProgress();          // use the saved progress, if there is any
ensureCurrentTask();
renderAll();
renderTechnology(currentTechId);