// Single source of truth for identity, links and headline facts.
// All facts below are taken from the latest resume (Selvakumar_A_Resume.pdf).

export const profileData = {
  name: 'Selvakumar Arumugam',
  shortName: 'Selvakumar',
  initials: 'SA',
  title: 'Full-Stack Mobile Developer',
  currentRole: 'Software Developer',
  currentCompany: 'Vaanam Technologies',
  location: 'Tiruchirappalli, Tamil Nadu, India',
  email: 'selvakumararu1820@gmail.com',
  phoneDisplay: '+91 95246 15684',
  phoneHref: 'tel:+919524615684',
  linkedin: 'https://www.linkedin.com/in/selvakumar-arumugam2002',
  github: 'https://github.com/SelvakumarArumugam1820',
  resume: '/Selvakumar_A_Resume.pdf',
  resumeFileName: 'Selvakumar_A_Resume.pdf',

  coreStack: ['Flutter', 'Dart', 'C#', 'ASP.NET Core', 'React', 'PostgreSQL', 'SQL Server'],

  heroIntro:
    'I build production mobile and web applications with Flutter, ASP.NET Core and React, backed by clean REST APIs and well-tuned PostgreSQL and SQL Server databases.',

  summary: [
    'I am a Full-Stack Mobile Developer with over a year of professional experience at Vaanam Technologies, where I build and maintain production applications across Flutter, C#, ASP.NET Core, React, PostgreSQL and SQL Server.',
    'My work spans the full product path: designing REST APIs, building responsive Flutter and React interfaces, tuning SQL queries and resolving production issues. I work in Agile teams with Git-based workflows and care about software that is reliable, maintainable and pleasant to use.',
  ],

  stats: [
    { value: 50, suffix: '+', label: 'Production features shipped' },
    { value: 20, suffix: '+', label: 'REST APIs built & integrated' },
    { value: 100, suffix: '+', label: 'Bugs resolved across the stack' },
    { value: 30, suffix: '%', label: 'Faster average SQL response time' },
  ],

  certifications: [
    { name: 'Claude 101', issuer: 'Anthropic' },
    { name: 'Claude Code in Action', issuer: 'Anthropic' },
  ],
};
