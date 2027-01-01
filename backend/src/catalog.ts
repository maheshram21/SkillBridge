export const modules = [
  { id: 'sql', title: 'SQL query optimization', skill: 'SQL', description: 'Learn indexing, joins and execution plans.', url: 'https://www.postgresql.org/docs/current/indexes.html' },
  { id: 'rest', title: 'REST API design', skill: 'REST APIs', description: 'Practice HTTP methods and response codes.', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods' },
  { id: 'git', title: 'Version control with Git', skill: 'Git', description: 'Work with branches, commits and merging.', url: 'https://git-scm.com/book/en/v2' },
  { id: 'spring', title: 'Spring Boot fundamentals', skill: 'Spring Boot', description: 'Build and configure a Spring Boot service.', url: 'https://spring.io/guides/gs/rest-service/' },
  { id: 'python', title: 'Python programming', skill: 'Python', description: 'Practice Python functions and data structures.', url: 'https://docs.python.org/3/tutorial/' }
];
export const paths = [
  { title: 'Backend Software Engineer', skills: ['SQL','REST APIs','Git','Spring Boot'] },
  { title: 'Data & ML Engineer', skills: ['Python','SQL','Git'] },
  { title: 'Full Stack Developer', skills: ['REST APIs','Git','SQL'] }
];
export const quizzes = [
  { skill: 'SQL', questions: [
    { text: 'Which SQL clause filters grouped results?', options: ['WHERE','HAVING','ORDER BY','LIMIT'], correct: 1 },
    { text: 'What does a UNIQUE constraint prevent?', options: ['Null values in every database','Reading a table','Duplicate constrained values','Indexes'], correct: 2 },
    { text: 'Which operation combines matching rows from two tables?', options: ['JOIN','DROP','TRUNCATE','ROLLBACK'], correct: 0 }
  ] },
  { skill: 'Git', questions: [
    { text: 'Which command shows pending file changes?', options: ['git push','git status','git clone','git remote'], correct: 1 },
    { text: 'Which command records staged changes?', options: ['git fetch','git switch','git commit','git init'], correct: 2 },
    { text: 'Which command downloads remote references without merging?', options: ['git fetch','git merge','git add','git reset'], correct: 0 }
  ] },
  { skill: 'REST APIs', questions: [
    { text: 'Which status code commonly indicates successful resource creation?', options: ['200','201','404','500'], correct: 1 },
    { text: 'Which method is intended to retrieve a resource?', options: ['POST','DELETE','GET','PATCH'], correct: 2 },
    { text: 'Which response indicates missing or invalid authentication?', options: ['401','201','304','500'], correct: 0 }
  ] }
];
