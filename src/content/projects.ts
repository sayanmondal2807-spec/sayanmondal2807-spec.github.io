export interface Project {
  id: string;
  name: string;
  summary: string;
  points: string[];
  stack: string[];
}

/** The two main surfaces of OQSHA, each shown with an interactive demo. */
export const oqsha = {
  portal: {
    id: 'oqsha-portal',
    name: 'OQSHA Web Portal',
    summary:
      'A multi-tenant safety platform with 90+ lazy-loaded routes, integrated with .NET REST APIs backed by MySQL. My primary project.',
    points: [
      'Extend the configuration-driven form engine behind most newer modules with conditional rules, reject-reason prompts and image-based checks, all set up without code changes.',
      'Develop the Import & Export Center for record import, bulk export and PDF reports.',
      'Maintain role-based access and translations in 6 languages, with custom wording for 15+ organizations.',
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'PrimeNG', 'Vitest'],
  },
  mobile: {
    id: 'oqsha-mobile',
    name: 'OQSHA Mobile App',
    summary:
      'Android, iOS and web, with offline support for safety alerts, inspections, work permits and attendance.',
    points: [
      'Stopped duplicate work permits being created on slow networks.',
      'Upgraded the app to Angular 16 and Ionic 7.',
      'Built the Non-Conformance Report and Safety Committee Meeting modules, and asset and attendance QR flows.',
    ],
    stack: ['Ionic', 'Angular', 'Capacitor', 'Cordova'],
  },
} satisfies Record<string, Project>;

export const otherProjects: Omit<Project, 'points'>[] = [
  {
    id: 'oqsha-admin',
    name: 'OQSHA Admin Dashboard',
    summary:
      'Built module creation, cloning and setup management, with independent web and mobile configurations.',
    stack: ['Angular', 'TypeScript'],
  },
  {
    id: 'arknote',
    name: 'ArkNote',
    summary:
      'Built the web portal from its first screens, including dynamic forms, calendar and dashboard (130+ merged changes).',
    stack: ['Angular', 'TypeScript', 'REST APIs'],
  },
  {
    id: 'betaal',
    name: 'Betaal (Project Estimation Tool)',
    summary:
      'Worked on the proposal screens, including the proposal table, API-driven dropdowns and form validation.',
    stack: ['React.js', 'TypeScript', 'React Bootstrap', 'Axios'],
  },
  {
    id: 'tgm',
    name: 'TGM: Guild Contractor App',
    summary:
      'Developed and maintained the UI and Firebase push notifications, updated the Android SDK and fixed a memory leak.',
    stack: ['Ionic', 'Angular', 'Cordova', 'Firebase'],
  },
  {
    id: 'merlin-pinestem',
    name: 'Merlin and Pinestem V-2.0',
    summary:
      'Led front-end development on Merlin, a client project, and set up Pinestem V-2.0 from scratch. Both were completed ahead of schedule.',
    stack: ['Angular', 'TypeScript', 'REST APIs'],
  },
  {
    id: 'nextjs-blog',
    name: 'Next.js Blog and Dashboard',
    summary:
      'Personal project, in progress. Uses the App Router with nested layouts, Server and Client Components, and cached server-side data fetching.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS'],
  },
];

/** Carried over from the previous portfolio. Only the source links are kept. */
export const practiceBuilds = [
  { name: 'Food ordering app', repo: 'FoodOrdering-React' },
  { name: 'Netflix clone', repo: 'react-netflix' },
  { name: 'Amazon clone', repo: 'react-amazon' },
  { name: 'WhatsApp clone', repo: 'whatsapp-clone' },
  { name: 'Slack clone', repo: 'slack-clone' },
  { name: 'Spotify clone', repo: 'react-spotify' },
  { name: 'YouTube clone', repo: 'Youtube-Clone' },
  { name: 'Twitter clone', repo: 'twitter-clone' },
  { name: 'Facebook clone', repo: 'React-Facebook' },
];
