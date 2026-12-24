export const profile = {
  name: 'Sayan Mondal',
  title: 'Frontend Developer',
  email: 'sayanmondal2807@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sayan-mondal-9145731ba',
  github: 'https://github.com/rgnSayan',
  resume: './Sayan-Mondal-Resume.pdf',
  intro:
    'I build web and mobile products with Angular, TypeScript and Ionic, and have worked with React.js. I am currently a Software Engineer at Osmosys, working on OQSHA, a workplace-safety platform used by 30+ clients.',
  about: [
    'I am a top contributor to OQSHA, with 1,000+ code changes merged. I built the offline support that keeps its users working without a network, I maintain its CI/CD pipelines, and I guide junior developers on the team.',
    'I also work directly with clients on requirements and technology choices. As a personal project I am building a blog and dashboard in Next.js, and I am currently learning ASP.NET Core and C#.',
  ],
  location: 'Durgapur, India. Open to relocate to Hyderabad or Bengaluru',
  stats: [
    { value: 5, label: 'Years of experience' },
    { value: 30, label: 'Clients using OQSHA' },
    { value: 1000, label: 'Code changes merged' },
    { value: 600, label: 'Of those linked to tracked bugs' },
  ],
} as const;

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
