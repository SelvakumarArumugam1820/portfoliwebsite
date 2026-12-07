export const projectsData = [
  {
    id: 'studiomart',
    title: 'StudioMart 2.0',
    category: 'Photography business management',
    context: 'Professional · Vaanam Technologies',
    role: 'Mobile & Backend Developer',
    featured: true,
    metric: { value: '2,500+', label: 'users in production' },
    description:
      'A production app that runs the day-to-day of photography businesses, from the first customer enquiry to the final invoice.',
    highlights: [
      'Built the customer, booking, quotation, order, invoice and report modules.',
      'Implemented the Flutter app, the .NET Web API endpoints and the PostgreSQL data layer.',
    ],
    modules: ['Customers', 'Bookings', 'Quotations', 'Orders', 'Invoices', 'Reports'],
    stack: ['Flutter', '.NET Web API', 'PostgreSQL', 'Git'],
  },
  {
    id: 'exam-portal',
    title: 'Max-E Online Exam Portal',
    category: 'Online examination platform',
    context: 'Professional · Vaanam Technologies',
    role: 'React Developer',
    featured: false,
    metric: { value: '500+', label: 'concurrent students' },
    description:
      'A web platform for conducting online examinations for large groups of students at the same time.',
    highlights: [
      'Built responsive React interfaces for the online examination experience.',
      'Integrated the React front end with .NET Web API services backed by SQL Server.',
    ],
    stack: ['React.js', '.NET Web API', 'SQL Server', 'Git'],
  },
  {
    id: 'material-portal',
    title: 'Student Material Portal',
    category: 'Academic resource sharing',
    context: 'Academic project',
    role: 'Full-Stack Developer',
    featured: false,
    metric: { value: '300+', label: 'students served' },
    description:
      'A web application for securely uploading and downloading study materials.',
    highlights: [
      'Configured authentication, file management and SQL Server integration for secure access.',
      'Built the server side in ASP.NET MVC and C#, with a responsive Bootstrap front end.',
    ],
    stack: ['ASP.NET MVC', 'C#', 'SQL Server', 'JavaScript', 'Bootstrap'],
  },
];
