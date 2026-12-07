import {
  SiFlutter, SiDart, SiDotnet, SiReact, SiPostgresql, SiGit, SiGithub, SiPostman,
  SiFirebase, SiAndroidstudio, SiFigma, SiJavascript, SiPython, SiHtml5, SiCss3,
} from 'react-icons/si';
import { TbBrandCSharp, TbBrandVisualStudio, TbBrandVscode, TbSql } from 'react-icons/tb';
import { DiMsqlServer } from 'react-icons/di';

// Grouping and contents mirror the "Technical Skills" section of the resume.
export const skillGroups = [
  {
    id: 'mobile',
    title: 'Mobile & Frontend',
    blurb: 'Cross-platform apps and responsive web interfaces.',
    skills: [
      { name: 'Flutter', icon: SiFlutter, primary: true },
      { name: 'Dart', icon: SiDart, primary: true },
      { name: 'React', icon: SiReact },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss3 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    blurb: 'Service layers and REST APIs on the .NET platform.',
    skills: [
      { name: 'C#', icon: TbBrandCSharp, primary: true },
      { name: 'ASP.NET Core', icon: SiDotnet, primary: true },
      { name: '.NET', icon: SiDotnet },
      { name: 'Python', icon: SiPython },
    ],
  },
  {
    id: 'data',
    title: 'Databases',
    blurb: 'Relational data modelling and query optimization.',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, primary: true },
      { name: 'SQL Server', icon: DiMsqlServer, primary: true },
      { name: 'SQL', icon: TbSql },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Design',
    blurb: 'The everyday toolkit for building, testing and shipping.',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Postman', icon: SiPostman },
      { name: 'Firebase Console', icon: SiFirebase },
      { name: 'Android Studio', icon: SiAndroidstudio },
      { name: 'Visual Studio 2022', icon: TbBrandVisualStudio },
      { name: 'VS Code', icon: TbBrandVscode },
      { name: 'Figma', icon: SiFigma },
    ],
  },
];

export const concepts = ['OOP', 'REST APIs', 'Agile Development', 'Debugging', 'Unit Testing'];
