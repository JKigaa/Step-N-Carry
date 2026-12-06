/*
# SkillBridge: seed sample course content and starter opportunities

1. Seed Data
- modules + lessons for 3 flagship courses (Full-Stack Web Development, Python Programming, Data Analysis with Excel and SQL): each gets 2 modules with 3 lessons (mix of video and text).
- One quiz per seeded course with 3 multiple-choice questions each.
- 6 published opportunity listings across job, internship, attachment, graduate and freelance types.

2. Notes
- Inserts are idempotent using NOT EXISTS guards keyed on course slug / opportunity title, so re-running never duplicates.
- Sample video URLs point to public sample videos; real trainers replace these in Stage 4 content management.
*/

INSERT INTO modules (course_id, title, summary, position)
SELECT c.id, m.title, m.summary, m.position
FROM (VALUES
  ('full-stack-web-development', 'Getting Started with Web Development', 'How the web works, tooling setup and your first page.', 1),
  ('full-stack-web-development', 'Building Interfaces with React', 'Components, state and building your first app.', 2),
  ('python-programming', 'Python Foundations', 'Values, variables, control flow and functions.', 1),
  ('python-programming', 'Working with Data and APIs', 'Files, JSON and consuming web APIs.', 2),
  ('data-analysis-excel-sql', 'Excel for Analysis', 'Cleaning data, pivot tables and charts.', 1),
  ('data-analysis-excel-sql', 'SQL Essentials', 'Queries, joins and aggregation.', 2)
) AS m(slug, title, summary, position)
JOIN courses c ON c.slug = m.slug
WHERE NOT EXISTS (
  SELECT 1 FROM modules x WHERE x.course_id = c.id AND x.title = m.title
);

INSERT INTO lessons (module_id, title, lesson_type, video_url, content, position, duration_minutes)
SELECT mo.id, l.title, l.lesson_type, l.video_url, l.content, l.position, l.duration_minutes
FROM (VALUES
  ('Getting Started with Web Development', 'How the web works', 'video', 'https://www.w3schools.com/html/mov_bbb.mp4', NULL, 1, 12),
  ('Getting Started with Web Development', 'Setting up your development environment', 'text', NULL, 'In this lesson you will install and configure the essential tools: a modern browser, VS Code and Node.js. Follow the steps for your operating system and verify each installation from a terminal before moving on.', 2, 15),
  ('Getting Started with Web Development', 'Your first HTML page', 'video', 'https://www.w3schools.com/html/mov_bbb.mp4', NULL, 3, 14),
  ('Building Interfaces with React', 'Thinking in components', 'video', 'https://www.w3schools.com/html/mov_bbb.mp4', NULL, 1, 16),
  ('Building Interfaces with React', 'State and events', 'text', NULL, 'State is data that changes over time in your interface. In this lesson you learn how React components respond to user events by updating state, and how to structure that flow so your app stays predictable as it grows.', 2, 18),
  ('Building Interfaces with React', 'Project: build a task board', 'text', NULL, 'Apply what you have learned: build a small task board with columns, add and remove tasks, and persist them during the session. This project becomes part of your portfolio.', 3, 25),
  ('Python Foundations', 'Values, variables and types', 'video', 'https://www.w3schools.com/html/mov_bbb.mp4', NULL, 1, 13),
  ('Python Foundations', 'Control flow and loops', 'text', NULL, 'Programs make decisions. This lesson covers if statements, for and while loops, and how to combine them to express real logic in Python, with worked examples you can run yourself.', 2, 17),
  ('Python Foundations', 'Functions and modules', 'video', 'https://www.w3schools.com/html/mov_bbb.mp4', NULL, 3, 15),
  ('Working with Data and APIs', 'Reading and writing files', 'text', NULL, 'Learn to open, read, write and close files in Python safely, including handling CSV and JSON formats that dominate day-to-day data work.', 1, 16),
  ('Working with Data and APIs', 'Consuming a web API', 'video', 'https://www.w3schools.com/html/mov_bbb.mp4', NULL, 2, 18),
  ('Working with Data and APIs', 'Project: a live currency checker', 'text', NULL, 'Build a small command-line tool that fetches live exchange rates from a public API and converts amounts. This project anchors everything from the module.', 3, 28),
  ('Excel for Analysis', 'Cleaning messy data', 'video', 'https://www.w3schools.com/html/mov_bbb.mp4', NULL, 1, 14),
  ('Excel for Analysis', 'Pivot tables deep dive', 'text', NULL, 'Pivot tables are the fastest way to summarise data in Excel. This lesson walks through building them step by step on a real sales dataset, including grouping, filters and calculated fields.', 2, 20),
  ('Excel for Analysis', 'Charts that tell the story', 'video', 'https://www.w3schools.com/html/mov_bbb.mp4', NULL, 3, 12),
  ('SQL Essentials', 'Your first SELECT queries', 'video', 'https://www.w3schools.com/html/mov_bbb.mp4', NULL, 1, 15),
  ('SQL Essentials', 'Joins and relationships', 'text', NULL, 'Real databases split data across related tables. This lesson teaches inner and outer joins with clear diagrams and practice queries against a sample store database.', 2, 22),
  ('SQL Essentials', 'Aggregation and grouping', 'video', 'https://www.w3schools.com/html/mov_bbb.mp4', NULL, 3, 14)
) AS l(module_title, title, lesson_type, video_url, content, position, duration_minutes)
JOIN modules mo ON mo.title = l.module_title
WHERE NOT EXISTS (
  SELECT 1 FROM lessons x WHERE x.module_id = mo.id AND x.title = l.title
);

INSERT INTO assessments (course_id, title, type, description, pass_score, position)
SELECT c.id, a.title, a.type, a.description, a.pass_score, a.position
FROM (VALUES
  ('full-stack-web-development', 'Web Foundations Quiz', 'quiz', 'Check your understanding of how the web, HTML and tooling fit together.', 60, 1),
  ('python-programming', 'Python Basics Quiz', 'quiz', 'Test your grasp of variables, control flow and functions.', 60, 1),
  ('data-analysis-excel-sql', 'Data Analysis Fundamentals Quiz', 'quiz', 'Confirm your knowledge of data cleaning, pivots and core SQL.', 60, 1)
) AS a(slug, title, type, description, pass_score, position)
JOIN courses c ON c.slug = a.slug
WHERE NOT EXISTS (
  SELECT 1 FROM assessments x WHERE x.course_id = c.id AND x.title = a.title
);

INSERT INTO quiz_questions (assessment_id, question, options, correct_index, position)
SELECT asmt.id, q.question, q.options::jsonb, q.correct_index, q.position
FROM (VALUES
  ('Web Foundations Quiz', 'What does HTML stand for in web development?', '["HyperText Markup Language","High-Tech Modern Language","HyperTransfer Markup Logic","Home Tool Markup Language"]', 0, 1),
  ('Web Foundations Quiz', 'Which tool runs JavaScript outside the browser?', '["Node.js","Photoshop","Excel","Nginx"]', 0, 2),
  ('Web Foundations Quiz', 'What is a React component?', '["A reusable piece of user interface","A database table","A web server","A CSS file"]', 0, 3),
  ('Python Basics Quiz', 'Which keyword defines a function in Python?', '["def","function","fun","define"]', 0, 1),
  ('Python Basics Quiz', 'What data type is the result of: 3 / 2 in Python 3?', '["float","int","str","bool"]', 0, 2),
  ('Python Basics Quiz', 'Which loop runs at least once regardless of its condition?', '["None; while and for both check first","while","for","do-while (Python has none)"]', 0, 3),
  ('Data Analysis Fundamentals Quiz', 'Which Excel feature summarises data by categories?', '["Pivot table","Spell check","Word count","Slide master"]', 0, 1),
  ('Data Analysis Fundamentals Quiz', 'Which SQL clause filters rows after grouping?', '["HAVING","WHERE","ORDER BY","LIMIT"]', 0, 2),
  ('Data Analysis Fundamentals Quiz', 'What does a JOIN do in SQL?', '["Combines rows from related tables","Deletes duplicate rows","Creates a backup","Sorts a single table"]', 0, 3)
) AS q(title, question, options, correct_index, position)
JOIN assessments asmt ON asmt.title = q.title
WHERE NOT EXISTS (
  SELECT 1 FROM quiz_questions x WHERE x.assessment_id = asmt.id AND x.question = q.question
);

INSERT INTO opportunities (title, organisation, opportunity_type, country, city, arrangement, description, requirements, compensation, currency, deadline, apply_instructions, apply_url, is_published)
SELECT o.title, o.organisation, o.opportunity_type, o.country, o.city, o.arrangement, o.description, o.requirements::jsonb, o.compensation, o.currency, o.deadline::date, o.apply_instructions, o.apply_url, true
FROM (VALUES
  ('Junior Web Developer','Savannah Digital','job','Kenya','Nairobi','hybrid','Join a growing digital agency building websites and web apps for clients in retail, health and education. You will work with React on the front end and Node.js on the back end under senior mentorship.','["Portfolio with at least 2 projects","Knowledge of JavaScript and React","Strong communication skills"]','KSh 80,000 to 110,000 monthly','KES','2027-02-28','Send your CV and portfolio link with the subject Junior Web Developer.','https://example.com/apply/savannah-junior-dev'),
  ('Data Analyst (Graduate Programme)','Pesa Financial Services','graduate','Kenya','Nairobi','on-site','A structured 12-month graduate programme for early-career analysts. Rotations across retail banking data, risk and customer analytics, with a permanent offer for top graduates.','["Degree in any quantitative or computing field","SQL and Excel skills","Eagerness to learn financial data"]','KSh 70,000 monthly stipend','KES','2027-01-31','Apply online with CV and transcript. Shortlisted candidates complete a short SQL exercise.','https://example.com/apply/pesa-graduate'),
  ('Digital Marketing Intern','Bloom Brands','internship','Nigeria','Lagos','hybrid','Support our social media and content team for a 6-month paid internship. Ideal for someone who has completed a digital marketing course and wants agency experience.','["Completed coursework in digital marketing","Good writing skills","Familiarity with Canva or similar tools"]','NGN 100,000 monthly stipend','NGN','2027-03-15','Email CV with a short note on a campaign you admire and why.','https://example.com/apply/bloom-intern'),
  ('Freelance Content Writer (Remote)','Global Skills Exchange','freelance','United Kingdom',NULL,'remote','Ongoing freelance writing work for education and career-development content. Flexible hours, paid per article, open to writers worldwide with strong English.','["Portfolio of published writing","Excellent English grammar","Reliable internet"]','USD 60 to 120 per article','USD',NULL,'Submit two writing samples through the application form.','https://example.com/apply/gse-writer'),
  ('Industrial Attachment: IT Support','Rift Valley Health Network','attachment','Kenya','Nakuru','on-site','A 3-month attachment for students requiring practical industrial attachment credit. Rotate across helpdesk, networking and systems support in a hospital IT department.','["Currently enrolled in an IT or computing diploma or degree","Attachment letter from institution","Willingness to learn in a healthcare setting"]','KSh 15,000 monthly allowance','KES','2027-01-15','Send attachment letter, CV and student ID through the portal.','https://example.com/apply/rvhn-attachment'),
  ('Remote Customer Success Associate','Horizon SaaS','job','South Africa','Cape Town','remote','Be the voice of our product to customers across time zones. Solve problems, run onboarding calls and keep customers successful. Fully remote within compatible timezones.','["2+ years customer-facing experience","Excellent written and spoken English","Comfort with software tools and dashboards"]','ZAR 30,000 to 38,000 monthly','ZAR','2027-02-10','Apply with CV and a short video introduction.','https://example.com/apply/horizon-csa')
) AS o(title, organisation, opportunity_type, country, city, arrangement, description, requirements, compensation, currency, deadline, apply_instructions, apply_url)
WHERE NOT EXISTS (
  SELECT 1 FROM opportunities x WHERE x.title = o.title AND x.organisation = o.organisation
);
