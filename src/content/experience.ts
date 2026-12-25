export const job = {
  title: 'Software Engineer',
  previousTitle: 'Associate Software Engineer',
  company: 'Osmosys Software Solutions',
  dates: 'Nov 2021 – Present',
  place: 'Remote',
  award: {
    name: 'Quarterly Award',
    period: 'April – June 2026',
    detail:
      'For completing a significant OQSHA task on time, with good feedback from the client and my supervisor.',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7493412211542007809/',
  },
  highlights: [
    {
      lead: '1,000+ code changes merged',
      detail:
        'Top contributor to the OQSHA mobile app and among the top three on its web portal. More than 600 of those changes are linked to tracked bugs. OQSHA is the company’s flagship product.',
    },
    {
      lead: 'GitLab CI/CD pipelines maintained',
      detail: 'I fix failures in Android builds, dependency caching and deployment.',
    },
    {
      lead: 'Junior developers guided',
      detail:
        'I guide juniors in a team of 30+, and use Claude Code for AI-assisted coding, review and testing.',
    },
    {
      lead: 'Promoted for consistent delivery',
      detail: 'I work directly with clients on requirements and technology choices.',
    },
  ],
} as const;
