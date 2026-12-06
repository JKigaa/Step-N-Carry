/*
# SkillBridge Stage 1: seed categories, trainers and courses

1. Seed Data
- `course_categories`: 10 initial categories (Technology and Digital Skills, Software Development, AI and Automation, Digital Marketing, Business and Entrepreneurship, Finance and Administration, Communication and Professional Skills, Creative and Design Skills, Data Analysis and Management, Career Development and Remote Work).
- `trainers`: 4 professional trainer profiles.
- `courses`: 12 published courses across the categories, mixing free and paid, all levels, with real stock photography, learning outcomes and requirements.

2. Notes
- All inserts are idempotent: rows are matched on their unique slug/name with ON CONFLICT DO NOTHING, so re-running the migration never duplicates data.
- Prices are in Kenyan Shillings (price_kes). Free courses have price 0.
*/

INSERT INTO course_categories (name, slug, description, icon) VALUES
('Technology and Digital Skills', 'technology-digital-skills', 'Core digital literacy, cloud tools and workplace technology.', 'MonitorSmartphone'),
('Software Development', 'software-development', 'Web, mobile and software engineering from beginner to advanced.', 'Code2'),
('Artificial Intelligence and Automation', 'ai-automation', 'Applied AI, machine learning basics and workflow automation.', 'BrainCircuit'),
('Digital Marketing', 'digital-marketing', 'Social media, SEO, content and performance marketing.', 'Megaphone'),
('Business and Entrepreneurship', 'business-entrepreneurship', 'Starting, running and growing a business.', 'Briefcase'),
('Finance and Administration', 'finance-administration', 'Bookkeeping, financial literacy and office administration.', 'Landmark'),
('Communication and Professional Skills', 'communication-professional-skills', 'Business writing, public speaking and workplace communication.', 'MessagesSquare'),
('Creative and Design Skills', 'creative-design', 'Graphic design, UX fundamentals and creative tools.', 'Palette'),
('Data Analysis and Management', 'data-analysis', 'Spreadsheets, SQL, dashboards and data-driven decisions.', 'BarChart3'),
('Career Development and Remote Work', 'career-development', 'CV writing, interviews, freelancing and thriving remotely.', 'Globe2')
ON CONFLICT (name) DO NOTHING;

INSERT INTO trainers (full_name, title, bio, country, avatar_url) VALUES
('Amara Okonkwo', 'Senior Software Engineer and Lead Trainer',
 'Amara has spent over a decade building software for banks and startups across Africa and Europe. She leads our software development track and mentors hundreds of junior developers every year.', 'Nigeria',
 'https://images.pexels.com/photos/9064790/pexels-photo-9064790.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('David Kimani', 'Data Analytics Consultant',
 'David helps organisations turn raw data into decisions. He has trained analysts in banking, health and government, and specialises in practical, hands-on data skills.', 'Kenya',
 'https://images.pexels.com/photos/36712861/pexels-photo-36712861.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('Sarah Achieng', 'Digital Marketing Strategist',
 'Sarah has grown brands across East and West Africa through social media, search and content marketing. Her courses focus on skills you can apply the same week you learn them.', 'Kenya',
 'https://images.pexels.com/photos/8423388/pexels-photo-8423388.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('Michael Owusu', 'Business and Finance Trainer',
 'Michael is a chartered accountant turned entrepreneur who has supported more than 200 small businesses. He teaches finance, administration and entrepreneurship with real case studies.', 'Ghana',
 'https://images.pexels.com/photos/1367269/pexels-photo-1367269.jpeg?auto=compress&cs=tinysrgb&h=650&w=940')
ON CONFLICT (full_name) DO NOTHING;

INSERT INTO courses (title, slug, description, outcomes, requirements, category_id, trainer_id, thumbnail_url, duration_hours, level, price_kes, language, is_featured, is_published, rating, students_count) VALUES
('Full-Stack Web Development with React and Node.js',
 'full-stack-web-development',
 'Build complete, production-ready web applications from front to back. You will learn modern JavaScript, React, REST APIs, databases and deployment by building real projects, ending the course with a portfolio employers can inspect.',
 '["Build responsive user interfaces with React","Design and build REST APIs with Node.js","Model data in relational and document databases","Deploy full applications to the cloud","Apply Git and code review workflows"]'::jsonb,
 '["Basic computer literacy","Reliable internet access","No prior programming experience required, it helps if you have some"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='software-development'), (SELECT id FROM trainers WHERE full_name='Amara Okonkwo'),
 'https://images.pexels.com/photos/1181279/pexels-photo-1181279.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 42, 'Intermediate', 12500, 'English', true, true, 4.9, 1840),

('Python Programming from Zero to Professional',
 'python-programming',
 'Start from absolute zero and become a confident Python programmer. This course covers the language core, working with files and APIs, and automation scripts you can use at work immediately.',
 '["Write clean, idiomatic Python","Automate repetitive computer tasks","Consume web APIs and process data","Structure small and medium Python projects"]'::jsonb,
 '["A laptop with any modern operating system","No programming background needed"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='software-development'), (SELECT id FROM trainers WHERE full_name='Amara Okonkwo'),
 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 30, 'Beginner', 9500, 'English', true, true, 4.8, 2630),

('Introduction to Artificial Intelligence for Professionals',
 'ai-for-professionals',
 'A practical, non-mathematical introduction to artificial intelligence. Understand what AI can and cannot do, evaluate AI tools for your organisation, and learn to automate everyday workflows responsibly.',
 '["Explain core AI concepts in plain language","Evaluate AI tools for business use cases","Automate routine workflows with AI assistants","Apply AI ethics and data privacy principles"]'::jsonb,
 '["General professional experience","No coding required"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='ai-automation'), (SELECT id FROM trainers WHERE full_name='Amara Okonkwo'),
 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 12, 'Beginner', 0, 'English', true, true, 4.7, 5410),

('Data Analysis with Excel and SQL',
 'data-analysis-excel-sql',
 'Master the two most requested tools in the job market. Learn to clean, analyse and visualise data in Excel, then take the same skills further with SQL, the language of databases.',
 '["Clean and reshape messy datasets","Build pivot tables and dashboards in Excel","Write SQL queries from basics to joins and aggregations","Present analysis that drives decisions"]'::jsonb,
 '["Comfortable using a computer","No prior data experience needed"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='data-analysis'), (SELECT id FROM trainers WHERE full_name='David Kimani'),
 'https://images.pexels.com/photos/7947754/pexels-photo-7947754.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 25, 'Beginner', 7500, 'English', true, true, 4.8, 3120),

('Data Visualisation and Dashboard Design',
 'data-visualisation',
 'Learn to tell stories with data. This course covers chart selection, dashboard layout and the visual design principles that make analytics understandable to executives and clients.',
 '["Choose the right chart for any dataset","Design clear, honest dashboards","Build an analytics portfolio piece","Communicate insights to non-technical audiences"]'::jsonb,
 '["Basic Excel or spreadsheet knowledge"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='data-analysis'), (SELECT id FROM trainers WHERE full_name='David Kimani'),
 'https://images.pexels.com/photos/669613/pexels-photo-669613.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 18, 'Intermediate', 8900, 'English', false, true, 4.6, 980),

('Digital Marketing Strategy and Social Media Growth',
 'digital-marketing-strategy',
 'Plan and execute marketing that actually moves numbers. Cover strategy, content calendars, paid and organic social, email marketing and analytics, all built around a real campaign you design during the course.',
 '["Build a complete marketing strategy","Grow and engage an audience on social platforms","Plan content calendars and campaigns","Read analytics and improve performance"]'::jsonb,
 '["No marketing background required"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='digital-marketing'), (SELECT id FROM trainers WHERE full_name='Sarah Achieng'),
 'https://images.pexels.com/photos/7710141/pexels-photo-7710141.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 22, 'Beginner', 8500, 'English', true, true, 4.7, 2210),

('Search Engine Optimisation Essentials',
 'seo-essentials',
 'Understand how search engines rank pages and how to earn that ranking honestly. Keyword research, on-page optimisation, technical basics and content strategy in one focused course.',
 '["Run keyword research with free tools","Optimise pages for search intent","Fix common technical SEO issues","Plan content that ranks and converts"]'::jsonb,
 '["Familiarity with websites and browsing"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='digital-marketing'), (SELECT id FROM trainers WHERE full_name='Sarah Achieng'),
 'https://images.pexels.com/photos/6476785/pexels-photo-6476785.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 14, 'Intermediate', 6500, 'English', false, true, 4.5, 760),

('Entrepreneurship Bootcamp: From Idea to First Customers',
 'entrepreneurship-bootcamp',
 'Turn an idea into a working business. Validate demand, price correctly, find your first customers and set up the basic financial controls that keep a small business alive past year one.',
 '["Validate a business idea quickly and cheaply","Price products and services profitably","Acquire your first ten customers","Manage basic cash flow and records"]'::jsonb,
 '["A business idea or early-stage business"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='business-entrepreneurship'), (SELECT id FROM trainers WHERE full_name='Michael Owusu'),
 'https://images.pexels.com/photos/30688593/pexels-photo-30688593.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 20, 'Beginner', 0, 'English', false, true, 4.6, 1870),

('Bookkeeping and Financial Management for Small Business',
 'bookkeeping-small-business',
 'Keep clean books and understand what your numbers are saying. Records, invoicing, tax readiness and the monthly financial routine every small business owner should run.',
 '["Maintain accurate business records","Prepare and understand key financial statements","Manage invoices, payments and petty cash","Get ready for tax compliance"]'::jsonb,
 '["Basic numeracy","Own or plan to run a small business (recommended)"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='finance-administration'), (SELECT id FROM trainers WHERE full_name='Michael Owusu'),
 'https://images.pexels.com/photos/7433839/pexels-photo-7433839.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 16, 'Beginner', 5500, 'English', false, true, 4.5, 640),

('Professional Communication and Business Writing',
 'professional-communication',
 'Write emails, reports and proposals that get read and answered. Also covers presentation skills, meeting etiquette and communicating across cultures in international teams.',
 '["Write clear, professional emails and reports","Structure persuasive proposals","Present confidently to groups","Navigate cross-cultural workplace communication"]'::jsonb,
 '["Working proficiency in English"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='communication-professional-skills'), (SELECT id FROM trainers WHERE full_name='Sarah Achieng'),
 'https://images.pexels.com/photos/5212666/pexels-photo-5212666.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 10, 'Beginner', 0, 'English', false, true, 4.4, 1540),

('Graphic Design Fundamentals with Free Tools',
 'graphic-design-fundamentals',
 'Design professional graphics without expensive software. Visual hierarchy, colour, typography and layout, practiced with free industry tools through guided projects: posters, social posts and simple brand kits.',
 '["Apply core principles of visual design","Create posters, social media graphics and simple brand assets","Work confidently with free design tools","Build a small design portfolio"]'::jsonb,
 '["A computer is helpful but a phone works for most lessons","No design experience needed"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='creative-design'), (SELECT id FROM trainers WHERE full_name='Sarah Achieng'),
 'https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 15, 'Beginner', 4900, 'English', false, true, 4.5, 1150),

('Remote Work Skills and Freelancing Success',
 'remote-work-freelancing',
 'Everything you need to work remotely or freelance for clients anywhere in the world. Productivity, communication, finding clients, pricing your work and getting paid internationally.',
 '["Set up a productive remote working routine","Find and win freelance clients globally","Price and scope freelance work","Receive international payments"]'::jsonb,
 '["Marketable skill or strong willingness to learn one"]'::jsonb,
 (SELECT id FROM course_categories WHERE slug='career-development'), (SELECT id FROM trainers WHERE full_name='Michael Owusu'),
 'https://images.pexels.com/photos/5905961/pexels-photo-5905961.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
 12, 'Beginner', 4500, 'English', false, true, 4.6, 990)
ON CONFLICT (slug) DO NOTHING;
