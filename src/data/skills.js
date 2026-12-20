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
      skill('SQL', 'working', 'yummy-pos', 'payroll'),
      skill('TypeScript', 'learning', 'study-planner'),
    ],
  },
  {
    title: 'Backend',
    skills: [
      skill('Spring Boot', 'core', 'omnipos', 'yummy-pos', 'payroll', 'student-management'),
      skill('Spring Security and JWT', 'working', 'omnipos', 'yummy-pos', 'payroll'),
      skill('Spring Data JPA and Hibernate', 'working', 'omnipos', 'yummy-pos', 'payroll'),
      skill('REST API design', 'working', 'omnipos', 'yummy-pos', 'payroll'),
    ],
  },
  {
    title: 'Frontend',
    skills: [
      skill('React', 'core', 'omnipos', 'yummy-pos', 'payroll'),
      skill('HTML and CSS', 'working', 'omnipos', 'yummy-pos', 'payroll'),
      skill('Tailwind CSS', 'working', 'omnipos', 'yummy-pos'),
      skill('TanStack Query', 'working', 'yummy-pos'),
      skill('Formik and Yup', 'working', 'yummy-pos'),
      skill('React Native with Expo', 'learning', 'study-planner'),
    ],
  },
  {
    title: 'Databases',
    skills: [
      skill('MySQL', 'core', 'omnipos', 'yummy-pos', 'payroll', 'student-management'),
      skill('Flyway migrations', 'working', 'yummy-pos', 'payroll'),
      skill('Transactions and row locking', 'working', 'yummy-pos'),
    ],
  },
  {
    title: 'Software engineering',
    skills: [
      skill('Layered architecture', 'working', 'omnipos', 'yummy-pos', 'payroll'),
      skill('Multi-tenant data isolation', 'working', 'omnipos'),
      skill('API and unit testing with JUnit', 'working', 'yummy-pos', 'payroll'),
    ],
  },
  {
    title: 'Tools',
    skills: [
      skill('Git and GitHub', 'core', 'omnipos', 'yummy-pos', 'payroll', 'student-management'),
      skill('Maven', 'working', 'omnipos', 'yummy-pos', 'payroll'),
      skill('Vite and ESLint', 'working', 'yummy-pos', 'payroll'),
      skill('Postman', 'working', 'student-management'),
    ],
  },
  {
    title: 'Cloud and DevOps',
    skills: [
      skill('Cloudflare and custom domains', 'working', 'omnipos'),
      skill('Docker', 'learning', 'omnipos'),
      skill('GitHub Actions', 'learning', 'portfolio'),
    ],
  },
  {
    title: 'AI',
    skills: [
      skill('AI-assisted development with Claude Code', 'working', 'yummy-pos', 'portfolio'),
      skill('AI features for support tickets', 'learning', 'deskpilot'),
    ],
  },
]
