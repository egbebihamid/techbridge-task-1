CREATE TABLE tasks (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('completed', 'in-progress', 'not-started')),
  starting_status TEXT NOT NULL,
  day INTEGER NOT NULL,
  difficulty TEXT NOT NULL
);

-- The starting tasks, copied from backend/data/tasks.json
INSERT INTO tasks (id, title, description, status, starting_status, day, difficulty) VALUES
  (1, 'Build the TechBridge Homepage', 'Create the first version of the TechBridge website using HTML and CSS.', 'completed', 'completed', 1, 'Beginner'),
  (2, 'Build the TechBridge Programs Experience', 'Create a Programs experience presenting TechBridge’s available learning programs.', 'completed', 'completed', 4, 'Beginner'),
  (3, 'Build the Internship Tasks Experience', 'Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.', 'completed', 'completed', 8, 'Beginner → Intermediate'),
  (4, 'Build an Interactive Internship Roadmap', 'Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.', 'completed', 'completed', 11, 'Beginner → Intermediate'),
  (5, 'Build the Intern Registration Experience', 'Create a professional registration and onboarding interface for TechBridge interns.', 'completed', 'completed', 15, 'Intermediate'),
  (6, 'Build the Task Submission System', 'Create an interface through which interns can prepare and submit their task work.', 'in-progress', 'in-progress', 19, 'Intermediate'),
  (7, 'Build the Intern Dashboard', 'Create a dashboard where an intern can view their profile, progress, tasks and submissions.', 'not-started', 'not-started', 22, 'Intermediate'),
  (8, 'Build the Complete TechBridge Internship Platform', 'Combine the different components created during the internship into a complete TechBridge platform.', 'not-started', 'not-started', 26, 'Intermediate');
