// =====================================================
// TechBridge: Interactive Internship Roadmap (Task 4)
// Lets visitors switch between the Data Analytics and
// Web Development internship tracks without reloading.
// =====================================================


// ---------- 1. DATA ----------
// Each track is an OBJECT. Its tasks are an ARRAY of OBJECTS.
// All the task information lives here, so the page can be
// rebuilt for any track by reading this data.

const internshipLength = 30; // the internship lasts 30 days

// The difficulty labels, in order from easiest to hardest.
// A label's position in this array tells us how hard it is.
const difficultyLevels = [
  'Beginner',
  'Beginner → Intermediate',
  'Intermediate'
];

const tracks = [
  {
    id: 'data-analytics',
    name: 'Data Analytics',
    summary: 'Working with data and extracting insights',
    tasks: [
      {
        number: 1,
        title: 'Data Cleaning Basics',
        day: 1,
        description: 'Clean a messy dataset using Google Sheets or Excel. Identify and fix duplicate rows, blank cells, inconsistent formatting, and incorrect data types.',
        difficulty: 'Beginner'
      },
      {
        number: 2,
        title: 'Formulas & Pivot Tables',
        day: 4,
        description: 'Use spreadsheet formulas and Pivot Tables to answer questions and extract useful insights from a dataset.',
        difficulty: 'Beginner'
      },
      {
        number: 3,
        title: 'Data Visualization',
        day: 8,
        description: 'Create charts and a simple dashboard that communicate useful insights from a dataset.',
        difficulty: 'Beginner → Intermediate'
      },
      {
        number: 4,
        title: 'Introduction to SQL',
        day: 11,
        description: 'Practice basic SQL queries and use them to answer real-world questions about data.',
        difficulty: 'Beginner → Intermediate'
      },
      {
        number: 5,
        title: 'SQL Joins & Aggregations',
        day: 15,
        description: 'Use JOIN, GROUP BY and aggregate functions such as COUNT, SUM and AVG to analyze information across multiple tables.',
        difficulty: 'Intermediate'
      },
      {
        number: 6,
        title: 'Lookup Functions & Data Wrangling',
        day: 19,
        description: 'Use VLOOKUP or XLOOKUP to combine related datasets and handle data mismatches.',
        difficulty: 'Intermediate'
      },
      {
        number: 7,
        title: 'Mini Analysis Project',
        day: 22,
        description: 'Complete a small end-to-end analysis involving data cleaning, formulas, Pivot Tables, charts and recommendations.',
        difficulty: 'Intermediate'
      },
      {
        number: 8,
        title: 'Capstone Project',
        day: 26,
        description: 'Complete a larger project combining spreadsheet analysis and SQL using at least two related tables.',
        difficulty: 'Intermediate'
      }
    ]
  },
  {
    id: 'web-development',
    name: 'Web Development',
    summary: 'Designing and building websites and web applications',
    tasks: [
      {
        number: 1,
        title: 'Build the TechBridge Homepage',
        day: 1,
        description: 'Create the first version of the TechBridge website using HTML and CSS.',
        difficulty: 'Beginner'
      },
      {
        number: 2,
        title: 'Build the TechBridge Programs Experience',
        day: 4,
        description: 'Create a Programs experience presenting TechBridge’s available learning programs.',
        difficulty: 'Beginner'
      },
      {
        number: 3,
        title: 'Build the Internship Tasks Experience',
        day: 8,
        description: 'Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.',
        difficulty: 'Beginner → Intermediate'
      },
      {
        number: 4,
        title: 'Build an Interactive Internship Roadmap',
        day: 11,
        description: 'Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.',
        difficulty: 'Beginner → Intermediate'
      },
      {
        number: 5,
        title: 'Build the Intern Registration Experience',
        day: 15,
        description: 'Create a professional registration and onboarding interface for TechBridge interns.',
        difficulty: 'Intermediate'
      },
      {
        number: 6,
        title: 'Build the Task Submission System',
        day: 19,
        description: 'Create an interface through which interns can prepare and submit their task work.',
        difficulty: 'Intermediate'
      },
      {
        number: 7,
        title: 'Build the Intern Dashboard',
        day: 22,
        description: 'Create a dashboard where an intern can view their profile, progress, tasks and submissions.',
        difficulty: 'Intermediate'
      },
      {
        number: 8,
        title: 'Build the Complete TechBridge Internship Platform',
        day: 26,
        description: 'Combine the different components created during the internship into a complete TechBridge platform.',
        difficulty: 'Intermediate'
      }
    ]
  }
];


// ---------- 2. VARIABLES ----------
// The track the visitor is currently viewing.
let currentTrackId = 'web-development';

// Remembers whether the roadmap has been drawn at least once.
let hasRendered = false;


// ---------- 3. PAGE ELEMENTS ----------
const roadmap = document.getElementById('roadmap');
const panel = document.getElementById('roadmap-panel');
const tabs = document.querySelectorAll('.track-tab');
const viewingName = document.getElementById('viewing-name');
const viewingSummary = document.getElementById('viewing-summary');
const trackEl = document.getElementById('track');
const levelsEl = document.getElementById('levels');
const taskListEl = document.getElementById('task-list');


// ---------- 4. HELPER FUNCTIONS ----------

// Find a track object by its id. Returns undefined if there is none.
function getTrack(id) {
  return tracks.find(function (track) {
    return track.id === id;
  });
}

// Turn a difficulty label into a level number: 1, 2 or 3.
function getLevelNumber(difficulty) {
  return difficultyLevels.indexOf(difficulty) + 1;
}

// 1 -> "01"
function pad(number) {
  return String(number).padStart(2, '0');
}

// [1, 2] -> "Tasks 1–2"     [5, 6, 7, 8] -> "Tasks 5–8"
function formatTaskRange(numbers) {
  if (numbers.length === 1) {
    return 'Task ' + numbers[0];
  }
  return 'Tasks ' + numbers[0] + '–' + numbers[numbers.length - 1];
}

// The little bar meter that shows how hard a task is.
function meterMarkup() {
  return '<span class="meter" aria-hidden="true"><i></i><i></i><i></i></span>';
}


// ---------- 5. FUNCTIONS THAT DRAW THE PAGE (DOM manipulation) ----------

// The 30-day line with one numbered stop per task.
function renderTrackLine(track) {
  let html = '<div class="track-line" aria-hidden="true"></div>';

  track.tasks.forEach(function (task) {
    // Where the stop sits on the line, as a percentage of the 30 days
    const position = ((task.day - 1) / (internshipLength - 1)) * 100;
    const level = getLevelNumber(task.difficulty);

    html += `
      <a class="track-stop lvl-${level}" style="--pos: ${position.toFixed(2)}%"
         href="#task-${task.number}" aria-label="Task ${task.number}, Day ${task.day}">
        <span class="track-dot">${task.number}</span>
        <span class="track-day"><span class="d-long">Day </span>${task.day}</span>
      </a>`;
  });

  html += '<span class="track-end" aria-hidden="true">Day ' + internshipLength + '</span>';
  trackEl.innerHTML = html;
}

// The difficulty legend: which tasks sit at each difficulty level.
function renderLevels(track) {
  let html = '';

  difficultyLevels.forEach(function (label, index) {
    // Collect the numbers of this track's tasks at this level
    const numbers = track.tasks
      .filter(function (task) { return task.difficulty === label; })
      .map(function (task) { return task.number; });

    // Skip a level if this track has no task at it
    if (numbers.length === 0) {
      return;
    }

    html += `
      <div class="level lvl-${index + 1}">
        ${meterMarkup()}
        <strong>${label}</strong>
        <small>${formatTaskRange(numbers)}</small>
      </div>`;
  });

  levelsEl.innerHTML = html;
}

// One card for each of the 8 tasks.
function renderTasks(track) {
  let html = '';

  track.tasks.forEach(function (task, index) {
    const level = getLevelNumber(task.difficulty);

    html += `
      <li class="task lvl-${level}" id="task-${task.number}" style="--i: ${index}">
        <div class="task-day"><span>Day</span><strong>${pad(task.day)}</strong></div>
        <span class="task-rail" aria-hidden="true"></span>
        <article class="task-card">
          <div class="task-top">
            <span class="task-num">Task ${pad(task.number)}</span>
            <span class="level-chip">${meterMarkup()}${task.difficulty}</span>
          </div>
          <h3>${task.title}</h3>
          <p>${task.description}</p>
        </article>
      </li>`;
  });

  taskListEl.innerHTML = html;
}

// Highlight the selected track button and un-highlight the other.
function updateTabs() {
  tabs.forEach(function (tab) {
    const isSelected = tab.dataset.track === currentTrackId;

    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
  });

  panel.setAttribute('aria-labelledby', 'tab-' + currentTrackId);
}


// ---------- 6. THE MAIN FUNCTION: SHOW A TRACK ----------
function showTrack(id) {
  const track = getTrack(id);

  // CONDITIONAL LOGIC:
  // 1) Ignore ids that are not real tracks.
  if (!track) {
    return;
  }

  // 2) If this track is already on screen, there is nothing to change.
  if (hasRendered && id === currentTrackId) {
    return;
  }

  currentTrackId = id;
  hasRendered = true;

  // Tell the CSS which track is showing (it picks the track's color)
  roadmap.dataset.track = track.id;

  // "Currently Viewing" banner
  viewingName.textContent = track.name;
  viewingSummary.textContent = track.summary;

  updateTabs();
  renderTrackLine(track);
  renderLevels(track);
  renderTasks(track);

  // Replay the small slide-in animation
  panel.classList.remove('is-animating');
  void panel.offsetWidth;
  panel.classList.add('is-animating');
}

// Keep the web address in step with the selected track,
// so the link can be shared (for example tasks.html#data-analytics).
function updateAddress() {
  try {
    history.replaceState(null, '', '#' + currentTrackId);
  } catch (error) {
    // Some browsers block this on local files. The tracker still works.
  }
}


// ---------- 7. EVENT LISTENERS ----------

// Clicking a track button switches the track.
tabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    showTrack(tab.dataset.track);
    updateAddress();
  });

  // Left / right arrow keys move between the two buttons.
  tab.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }

    const buttons = Array.from(tabs);
    const position = buttons.indexOf(event.currentTarget);
    let next;

    if (event.key === 'ArrowRight') {
      next = (position + 1) % buttons.length;
    } else {
      next = (position - 1 + buttons.length) % buttons.length;
    }

    buttons[next].focus();
    buttons[next].click();
  });
});

// Browser back / forward between #data-analytics and #web-development.
window.addEventListener('hashchange', function () {
  showTrack(location.hash.slice(1));
});


// ---------- 8. START ----------
// If the address names a track (tasks.html#data-analytics), open that one.
// Otherwise show the default track.
const trackFromAddress = getTrack(location.hash.slice(1));

if (trackFromAddress) {
  showTrack(trackFromAddress.id);
  roadmap.scrollIntoView();
} else {
  showTrack(currentTrackId);
}