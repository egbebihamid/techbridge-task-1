// =====================================================
// TechBridge Challenge Hub (Task 5)
// Browse challenges, filter them by track and difficulty,
// search by name, and open a popup with more information.
// =====================================================


// ---------- 1. DATA ----------
// Every challenge is an OBJECT. All of them live in one ARRAY.
// The page is drawn from this data, so adding a new challenge
// only means adding a new object here.

const difficultyOrder = ['Beginner', 'Intermediate', 'Advanced'];

const trackNames = {
  'data-analytics': 'Data Analytics',
  'web-development': 'Web Development'
};

const challenges = [

  // ----- DATA ANALYTICS -----
  {
    id: 'sales-analysis',
    title: 'Monthly Sales Analysis',
    track: 'data-analytics',
    difficulty: 'Beginner',
    time: '3–4 hours',
    description: 'Analyze a small sales dataset to find out which products and months perform best.',
    outcome: 'A clean spreadsheet with a summary table and two charts showing monthly sales performance.',
    objective: 'Clean a small sales dataset, then use formulas and a Pivot Table to find the best-selling products and the strongest months.',
    skills: ['Data cleaning', 'Spreadsheet formulas', 'Pivot Tables', 'Basic charts'],
    tools: ['Google Sheets or Excel'],
    produce: [
      'A cleaned sales dataset',
      'A Pivot Table summarizing sales by month and product',
      'Two charts and a short written summary of what you found'
    ]
  },
  {
    id: 'expense-analysis',
    title: 'Expense Analysis',
    track: 'data-analytics',
    difficulty: 'Beginner',
    time: '3–4 hours',
    description: 'Organize a list of business expenses and discover where the money goes.',
    outcome: 'A summary showing total spending by category and the three biggest cost areas.',
    objective: 'Sort expenses into categories, calculate totals, and spot the categories that cost the most.',
    skills: ['Data cleaning', 'SUM and SUMIF formulas', 'Sorting and filtering', 'Charts'],
    tools: ['Google Sheets or Excel'],
    produce: [
      'A categorized expense sheet',
      'A table of totals by category',
      'A chart and a three-sentence summary of the biggest costs'
    ]
  },
  {
    id: 'business-dashboard',
    title: 'Business Dashboard',
    track: 'data-analytics',
    difficulty: 'Intermediate',
    time: '5–6 hours',
    description: 'Turn business data into a one-page dashboard that a manager can read at a glance.',
    outcome: 'A simple dashboard presenting the key figures and trends of the company’s monthly performance.',
    objective: 'Combine cleaned data, Pivot Tables and charts into a dashboard that answers the main questions a manager would ask.',
    skills: ['Pivot Tables', 'Data visualization', 'Dashboard layout', 'Business-focused analysis'],
    tools: ['Excel or Google Sheets'],
    produce: [
      'A dashboard page with three or four key figures',
      'At least two charts that show trends',
      'A short list of recommendations based on the data'
    ]
  },
  {
    id: 'customer-analysis',
    title: 'Customer Analysis',
    track: 'data-analytics',
    difficulty: 'Intermediate',
    time: '5–6 hours',
    description: 'Use SQL to learn who the customers are and how much they spend.',
    outcome: 'A set of SQL queries and a short report on the most valuable groups of customers.',
    objective: 'Query customer and order tables to group customers and measure how much each group spends.',
    skills: ['SQL SELECT and WHERE', 'JOIN', 'GROUP BY', 'COUNT, SUM and AVG'],
    tools: ['SQLite or an online SQL editor', 'Google Sheets or Excel for the report'],
    produce: [
      'Five or more SQL queries that answer business questions',
      'A results table for each query',
      'A short report explaining your findings'
    ]
  },
  {
    id: 'churn-analysis',
    title: 'Customer Churn Analysis',
    track: 'data-analytics',
    difficulty: 'Advanced',
    time: '8–10 hours',
    description: 'Find out why customers leave and which customers are most at risk of leaving.',
    outcome: 'A report with SQL results, charts and clear recommendations for keeping customers.',
    objective: 'Combine SQL and spreadsheet analysis across related tables to find the patterns behind customers who stopped buying.',
    skills: ['SQL joins and aggregations', 'Data wrangling', 'XLOOKUP', 'Data visualization', 'Writing recommendations'],
    tools: ['SQLite or an online SQL editor', 'Google Sheets or Excel'],
    produce: [
      'A combined dataset built from at least two related tables',
      'SQL queries that measure churn',
      'Charts and a one-page summary with recommendations'
    ]
  },

  // ----- WEB DEVELOPMENT -----
  {
    id: 'landing-page',
    title: 'Responsive Landing Page',
    track: 'web-development',
    difficulty: 'Beginner',
    time: '3–4 hours',
    description: 'Build a one-page website for a product or event that looks good on any screen.',
    outcome: 'A responsive landing page with a hero section, a features section and a call-to-action button.',
    objective: 'Structure a page with semantic HTML and style it with CSS so it adapts to phones, tablets and desktops.',
    skills: ['HTML', 'CSS', 'Flexbox or Grid', 'Media queries'],
    tools: ['A code editor', 'A web browser'],
    produce: [
      'An index.html file and a style.css file',
      'A hero section, a features section and a footer',
      'A layout that works on both mobile and desktop'
    ]
  },
  {
    id: 'contact-form',
    title: 'Contact Form',
    track: 'web-development',
    difficulty: 'Beginner',
    time: '2–3 hours',
    description: 'Design a clear, friendly contact form with helpful labels and styling.',
    outcome: 'A styled, accessible contact form with name, email and message fields.',
    objective: 'Build a form with labels, inputs and a submit button, and make it easy to use on any device.',
    skills: ['HTML forms', 'Labels and accessibility', 'CSS styling', 'Responsive layout'],
    tools: ['A code editor', 'A web browser'],
    produce: [
      'A form with at least four fields',
      'Styled hover and focus states',
      'A layout that is comfortable to use on a phone'
    ]
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    track: 'web-development',
    difficulty: 'Intermediate',
    time: '5–6 hours',
    description: 'Create a personal portfolio that introduces you and shows off your projects.',
    outcome: 'A multi-section portfolio with navigation, an about section and project cards.',
    objective: 'Plan and build a small multi-section website that presents who you are and what you have built.',
    skills: ['HTML structure', 'CSS layout', 'Navigation', 'Responsive design', 'Git and GitHub'],
    tools: ['A code editor', 'A web browser', 'GitHub'],
    produce: [
      'A portfolio site with navigation and at least three sections',
      'Project cards that link to your work',
      'Your code pushed to a GitHub repository'
    ]
  },
  {
    id: 'product-page',
    title: 'Product Page',
    track: 'web-development',
    difficulty: 'Intermediate',
    time: '5–6 hours',
    description: 'Build an online-store style product page with an image gallery and product details.',
    outcome: 'A product page with a clickable image gallery, product details and an add-to-cart style button.',
    objective: 'Use CSS layouts and a little JavaScript to present a product clearly on any screen size.',
    skills: ['CSS Grid', 'Flexbox', 'JavaScript basics', 'Responsive images'],
    tools: ['A code editor', 'A web browser'],
    produce: [
      'A product page layout with a title, price and description',
      'A gallery that changes the main image when a thumbnail is clicked',
      'A responsive design for phones and desktops'
    ]
  },
  {
    id: 'quiz-app',
    title: 'Interactive Quiz App',
    track: 'web-development',
    difficulty: 'Advanced',
    time: '8–10 hours',
    description: 'Build a quiz that asks questions, checks the answers and shows a final score.',
    outcome: 'A working quiz website with instant feedback, a final score and a restart button.',
    objective: 'Use JavaScript to store questions in arrays and objects, respond to clicks and update the page.',
    skills: ['JavaScript arrays and objects', 'DOM manipulation', 'Event listeners', 'Conditional logic', 'Tracking a score'],
    tools: ['A code editor', 'A web browser and its developer tools'],
    produce: [
      'A quiz with at least eight questions',
      'Right and wrong answer feedback',
      'A final score screen with a restart option'
    ]
  }
];


// ---------- 2. VARIABLES ----------
// The filters the visitor has chosen right now.
const filters = {
  track: 'all',
  difficulty: 'all',
  search: ''
};


// ---------- 3. PAGE ELEMENTS ----------
const grid = document.getElementById('challenge-grid');
const countEl = document.getElementById('hub-count');
const noResults = document.getElementById('no-results');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('challenge-search');
const resetButtons = document.querySelectorAll('[data-reset]');

const modal = document.getElementById('challenge-modal');
const modalBadge = document.getElementById('modal-badge');
const modalLevel = document.getElementById('modal-level');
const modalTime = document.getElementById('modal-time');
const modalTitle = document.getElementById('modal-title');
const modalLead = document.getElementById('modal-lead');
const modalObjective = document.getElementById('modal-objective');
const modalSkills = document.getElementById('modal-skills');
const modalTools = document.getElementById('modal-tools');
const modalProduce = document.getElementById('modal-produce');
const modalOutcome = document.getElementById('modal-outcome');


// ---------- 4. HELPER FUNCTIONS ----------

// "data-analytics" -> "ch-da", anything else -> "ch-wd" (used for the track color)
function trackClass(track) {
  if (track === 'data-analytics') {
    return 'ch-da';
  }
  return 'ch-wd';
}

// "Beginner" -> 1, "Intermediate" -> 2, "Advanced" -> 3
function levelNumber(difficulty) {
  return difficultyOrder.indexOf(difficulty) + 1;
}

// The track label, for example the green "Data Analytics" tag
function trackBadge(challenge) {
  return `<span class="track-badge">${trackNames[challenge.track]}</span>`;
}

// The difficulty label with its little bar meter
function levelChip(challenge) {
  return `<span class="level-chip lvl-${levelNumber(challenge.difficulty)}">
    <span class="meter" aria-hidden="true"><i></i><i></i><i></i></span>${challenge.difficulty}
  </span>`;
}

// Does one challenge pass ALL of the current filters?
function matchesFilters(challenge) {
  const trackOk = filters.track === 'all' || challenge.track === filters.track;
  const difficultyOk = filters.difficulty === 'all' || challenge.difficulty === filters.difficulty;

  const query = filters.search.trim().toLowerCase();
  const searchOk = query === '' || challenge.title.toLowerCase().includes(query);

  return trackOk && difficultyOk && searchOk;
}


// ---------- 5. DRAWING THE PAGE (DOM manipulation) ----------

// Draw the cards for the challenges that pass the filters.
function renderChallenges() {
  const visible = challenges.filter(matchesFilters);

  grid.innerHTML = visible.map(function (challenge, index) {
    return `
      <article class="challenge-card ${trackClass(challenge.track)}" style="--i: ${index}">
        <div class="ch-top">
          ${trackBadge(challenge)}
          ${levelChip(challenge)}
        </div>
        <h3>${challenge.title}</h3>
        <p class="ch-desc">${challenge.description}</p>
        <div class="ch-outcome">
          <span>Expected outcome</span>
          <p>${challenge.outcome}</p>
        </div>
        <button class="button button-outline ch-button" type="button"
                data-id="${challenge.id}" aria-haspopup="dialog">
          View Challenge <span aria-hidden="true">→</span>
        </button>
      </article>`;
  }).join('');

  // "Showing 4 of 10 challenges"
  countEl.textContent = 'Showing ' + visible.length + ' of ' + challenges.length + ' challenges';

  // CONDITIONAL: show the "no results" message only when nothing matches
  if (visible.length === 0) {
    noResults.hidden = false;
    grid.hidden = true;
  } else {
    noResults.hidden = true;
    grid.hidden = false;
  }

  // Replay the small slide-in animation
  grid.classList.remove('is-animating');
  void grid.offsetWidth;
  grid.classList.add('is-animating');
}

// Highlight the filter buttons that are currently selected.
function updateFilterButtons() {
  filterButtons.forEach(function (button) {
    const group = button.dataset.filter;      // "track" or "difficulty"
    const isSelected = filters[group] === button.dataset.value;
    button.setAttribute('aria-pressed', String(isSelected));
  });
}

// Put everything back to "All" and clear the search box.
function resetFilters() {
  filters.track = 'all';
  filters.difficulty = 'all';
  filters.search = '';
  searchInput.value = '';

  updateFilterButtons();
  renderChallenges();
}


// ---------- 6. THE CHALLENGE POPUP ----------

// Turn an array of words into little tags
function tagsMarkup(items) {
  return items.map(function (item) {
    return '<li>' + item + '</li>';
  }).join('');
}

function openChallenge(id) {
  const challenge = challenges.find(function (item) {
    return item.id === id;
  });

  // Do nothing if the id is not a real challenge
  if (!challenge) {
    return;
  }

  // The popup takes the track color (green or blue)
  modal.className = 'challenge-modal ' + trackClass(challenge.track);

  modalBadge.textContent = trackNames[challenge.track];
  modalLevel.className = 'level-chip lvl-' + levelNumber(challenge.difficulty);
  modalLevel.innerHTML = '<span class="meter" aria-hidden="true"><i></i><i></i><i></i></span>' + challenge.difficulty;
  modalTime.textContent = 'Estimated time: ' + challenge.time;
  modalTitle.textContent = challenge.title;
  modalLead.textContent = challenge.description;
  modalObjective.textContent = challenge.objective;
  modalSkills.innerHTML = tagsMarkup(challenge.skills);
  modalTools.innerHTML = tagsMarkup(challenge.tools);
  modalProduce.innerHTML = tagsMarkup(challenge.produce);
  modalOutcome.textContent = challenge.outcome;

  modal.scrollTop = 0;
  document.documentElement.classList.add('modal-open');   // stops the page behind from scrolling
  modal.showModal();
}


// ---------- 7. EVENT LISTENERS ----------

// Track and difficulty filter buttons
filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    filters[button.dataset.filter] = button.dataset.value;
    updateFilterButtons();
    renderChallenges();
  });
});

// Search box: filter while the visitor types
searchInput.addEventListener('input', function () {
  filters.search = searchInput.value;
  renderChallenges();
});

// Reset buttons
resetButtons.forEach(function (button) {
  button.addEventListener('click', resetFilters);
});

// "View Challenge" buttons. One listener on the grid handles every card.
grid.addEventListener('click', function (event) {
  const button = event.target.closest('[data-id]');

  if (button) {
    openChallenge(button.dataset.id);
  }
});

// Closing the popup: the close buttons...
modal.querySelectorAll('[data-close]').forEach(function (button) {
  button.addEventListener('click', function () {
    modal.close();
  });
});

// ...a click on the dark area outside the popup...
modal.addEventListener('click', function (event) {
  if (event.target === modal) {
    modal.close();
  }
});

// ...and always, however it was closed (also the Esc key):
modal.addEventListener('close', function () {
  document.documentElement.classList.remove('modal-open');
});


// ---------- 8. START ----------
updateFilterButtons();
renderChallenges();