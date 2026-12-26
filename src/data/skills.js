/**
 * Every skill names the projects that prove it (`usedIn` holds project slugs).
 * A skill with no project behind it does not belong on the site.
 */
export const LEVELS = {
  core: 'Core skills',
  working: 'Working knowledge',
  learning: 'Currently learning',
}

const skill = (name, level, ...usedIn) => ({ name, level, usedIn })

export const skillGroups = [
  {
    title: 'Programming languages',
    skills: [
      skill('Java', 'core', 'omnipos', 'yummy-pos', 'payroll', 'student-management'),
      skill('JavaScript', 'core', 'omnipos', 'yummy-pos', 'payroll'),
      skill('SQL', 'working', 'deskpilot', 'yummy-pos', 'payroll'),
      skill('TypeScript', 'working', 'deskpilot', 'study-planner'),
    ],
  },
  {
    title: 'Backend',
    skills: [
      skill('Spring Boot', 'core', 'deskpilot', 'omnipos', 'yummy-pos', 'payroll', 'student-management'),
      skill('Spring Security and JWT', 'working', 'deskpilot', 'omnipos', 'yummy-pos', 'payroll'),
      skill('Spring Data JPA and Hibernate', 'working', 'deskpilot', 'omnipos', 'yummy-pos', 'payroll'),
      skill('REST API design', 'working', 'deskpilot', 'omnipos', 'yummy-pos', 'payroll'),
      skill('Real-time updates with WebSocket (STOMP)', 'working', 'deskpilot'),
    ],
  },
  {
    title: 'Frontend',
    skills: [
      skill('React', 'core', 'deskpilot', 'omnipos', 'yummy-pos', 'payroll'),
      skill('HTML and CSS', 'working', 'omnipos', 'yummy-pos', 'payroll'),
      skill('Tailwind CSS', 'working', 'deskpilot', 'omnipos', 'yummy-pos'),
      skill('TanStack Query', 'working', 'deskpilot', 'yummy-pos'),
      skill('Formik and Yup', 'working', 'yummy-pos'),
      skill('React Native with Expo', 'learning', 'study-planner'),
    ],
  },
  {
    title: 'Databases',
    skills: [
      skill('MySQL', 'core', 'omnipos', 'yummy-pos', 'payroll', 'student-management'),
      skill('PostgreSQL', 'working', 'deskpilot'),
      skill('Flyway migrations', 'working', 'deskpilot', 'yummy-pos', 'payroll'),
      skill('Transactions and row locking', 'working', 'yummy-pos'),
    ],
  },
  {
    title: 'Software engineering',
    skills: [
      skill('Layered architecture', 'working', 'omnipos', 'yummy-pos', 'payroll'),
      skill('Multi-tenant data isolation', 'working', 'deskpilot', 'omnipos'),
      skill('API and unit testing with JUnit', 'working', 'deskpilot', 'yummy-pos', 'payroll'),
    ],
  },
  {
    title: 'Tools',
    skills: [
      skill('Git and GitHub', 'core', 'deskpilot', 'omnipos', 'yummy-pos', 'payroll', 'student-management'),
      skill('Maven', 'working', 'omnipos', 'yummy-pos', 'payroll'),
      skill('Vite and ESLint', 'working', 'yummy-pos', 'payroll'),
      skill('Postman', 'working', 'student-management'),
    ],
  },
  {
    title: 'Cloud and DevOps',
    skills: [
      skill('CI/CD pipelines with GitHub Actions', 'working', 'deskpilot', 'payroll', 'yummy-pos', 'portfolio'),
      skill('Deployment to AWS EC2 with Nginx and HTTPS', 'working', 'deskpilot', 'payroll', 'yummy-pos', 'omnipos'),
      skill('Linux basics: Ubuntu, shell commands, systemd and SSH', 'working', 'deskpilot', 'payroll', 'yummy-pos'),
      skill('Cloudflare and custom domains', 'working', 'deskpilot', 'omnipos'),
      skill('Docker', 'learning', 'omnipos'),
    ],
  },
  {
    title: 'AI',
    skills: [
      skill('AI-assisted development with Claude Code', 'working', 'yummy-pos', 'portfolio'),
      skill('Claude API integration', 'working', 'deskpilot'),
    ],
  },
]
