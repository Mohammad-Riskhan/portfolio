/**
 * Project content. Rules for editing:
 * - `features` lists only what exists in the source code today.
 * - Anything not built yet goes in `planned`, which is always labelled as planned.
 * - `repos` must be public, non-empty repositories.
 */
export const projects = [
  {
    slug: 'deskpilot',
    name: 'DeskPilot',
    kind: 'Multi-tenant customer support platform',
    status: { label: 'Live', tone: 'live' },
    summary:
      'A help desk that many companies share. Customers raise tickets, and agents, team leaders and admins answer them, with deadlines, live updates and AI help in English, Sinhala and Tamil.',
    description:
      'DeskPilot is a multi-tenant help desk built with Spring Boot, PostgreSQL and React: SLA timers, live updates, AI help and automated deployment.',
    stack: ['Java 17', 'Spring Boot 4.2', 'PostgreSQL', 'React 19', 'TypeScript', 'Spring Security', 'JWT', 'Flyway', 'WebSocket (STOMP)', 'Claude API', 'TanStack Query', 'Tailwind CSS', 'GitHub Actions'],
    live: { url: 'https://deskpilot.riskhan.me', label: 'Open the live demo', note: 'The sign-in page has a demo login for every role.' },
    repos: [
      { url: 'https://github.com/Mohammad-Riskhan/desk-pilot-backend', label: 'Backend on GitHub' },
      { url: 'https://github.com/Mohammad-Riskhan/desk-pilot-frontend', label: 'Frontend on GitHub' },
    ],
    problem:
      'Complaints arrive by phone, email and social media. Nobody can see which ones are still waiting, customers repeat themselves to each new person, and managers cannot measure response times. DeskPilot gives each company one isolated place to handle them.',
    roles: [
      { name: 'Customer', detail: 'Raises tickets with files, follows their status and rates the service.' },
      { name: 'Support agent', detail: 'Works a live queue, replies to customers and leaves internal notes.' },
      { name: 'Team leader', detail: 'Reassigns tickets, watches deadlines and reads reports and the audit log.' },
      { name: 'Company administrator', detail: 'Manages staff, categories, deadlines and company settings.' },
    ],
    features: [
      {
        title: 'Tickets',
        items: [
          'Tickets with priorities and file attachments',
          'A conversation on each ticket, with internal notes customers never see',
          'Automatic assignment to the available agent with the fewest open tickets',
        ],
      },
      {
        title: 'Deadlines and updates',
        items: [
          'Response and resolution targets for each priority',
          'A warning at 80% of the target and automatic escalation when it is missed',
          'New tickets and messages appear without refreshing the page',
        ],
      },
      {
        title: 'AI help, using the Claude API',
        items: [
          'Suggested category and priority, and a flag for unhappy customers',
          'Thread summaries and reply drafts in English, Sinhala and Tamil',
          'An agent checks every draft. Nothing is sent automatically.',
        ],
      },
      {
        title: 'Control',
        items: [
          'Reports with CSV export, and customer ratings',
          'An audit log that cannot be edited or deleted in the app',
          'The whole interface in English, Sinhala and Tamil',
        ],
      },
    ],
    architecture: [
      { name: 'React app', detail: 'TanStack Query hooks fetch data. A STOMP connection refreshes them when something changes.' },
      { name: 'JWT filter', detail: 'Reads the user and company from the token, then loads the role from the database.' },
      { name: 'Controllers', detail: 'Check the role with method security and validate DTOs.' },
      { name: 'Services', detail: 'Pass the company to every query. A scheduled job checks deadlines every minute.' },
      { name: 'PostgreSQL', detail: 'Flyway migrations. Every company-owned row carries a tenant ID.' },
    ],
    decisions: [
      {
        title: 'Every query carries the company',
        body: 'The company comes from the signed-in user, and every repository query filters by it. A ticket from another company answers 404, as if it did not exist, instead of 403.',
      },
      {
        title: 'Fair assignment that a team leader can explain',
        body: 'A new ticket goes to the available agent for its category with the fewest open tickets. Agents switch their availability on and off, so nobody gets work while they are away.',
      },
      {
        title: 'AI suggests, people decide',
        body: 'Triage runs in the background, so creating a ticket never waits for the AI. Drafts are never sent automatically, and the app still works without an API key.',
      },
      {
        title: 'A deploy that puts itself back',
        body: 'GitHub Actions runs the tests against PostgreSQL, then deploys over SSH with a key that can only run one deploy script. If the new version does not answer, the server restores the old one.',
      },
    ],
    testing:
      '83 backend tests cover sign-in, tickets, assignment, deadlines, notifications, reports, the audit log, settings and the AI client. They run against PostgreSQL in GitHub Actions before every deployment, and the last run passed in December 2026.',
    improvements: [
      'Add tests to the frontend, which has none yet.',
      'Undo database migrations when a deploy fails. Today only the application goes back to the old version.',
    ],
    shots: [
      { file: 'deskpilot-ticket', alt: 'DeskPilot ticket marked open, escalated and unhappy customer, with the conversation, reply box, draft reply button and an overdue first response', caption: 'An escalated ticket with AI summary and reply draft buttons' },
      { file: 'deskpilot-queue', alt: 'DeskPilot agent ticket queue listing four tickets with status, priority and time left before each deadline', caption: 'Agent queue with deadlines' },
      { file: 'deskpilot-reports', alt: 'DeskPilot reports page with tickets created and resolved, SLA met, average response time, rating and a daily chart', caption: 'Reports for team leaders, with CSV export' },
    ],
  },
  {
    slug: 'omnipos',
    name: 'OmniPOS',
    kind: 'Multi-tenant cloud point of sale',
    status: { label: 'Live', tone: 'live' },
    summary:
      'Lets many shops share one system without seeing each other’s data. Owners manage stock and staff, cashiers sell, and a platform admin manages subscriptions.',
    description:
      'OmniPOS is a multi-tenant cloud point of sale built with React, Spring Boot and MySQL: tenant isolation, batch stock and role-based access.',
    stack: ['Java 17', 'Spring Boot 3.4', 'Spring Security', 'JWT', 'Spring Data JPA', 'MySQL', 'React 19', 'Tailwind CSS', 'Vite'],
    live: { url: 'https://pos.riskhan.me', label: 'Open the live app', note: 'The live app opens at a sign-in page.' },
    repos: [{ url: 'https://github.com/Mohammad-Riskhan/POS-system', label: 'Source on GitHub' }],
    problem:
      'A small shop needs to know what is on the shelf, what each delivery cost and who sold what. Running a separate installation for every shop is expensive to maintain, so OmniPOS is designed to host many businesses in one deployment and keep their data apart.',
    features: [
      {
        title: 'Platform admin',
        items: [
          'Register, edit, suspend and remove businesses',
          'Create subscription plans and assign them to a business',
          'See each business’s subscription history',
        ],
      },
      {
        title: 'Business owner',
        items: [
          'Manage products, suppliers, stock batches and cashier accounts',
          'See revenue, recent orders and low-stock items',
          'Review past orders and their receipts',
        ],
      },
      {
        title: 'Cashier',
        items: [
          'Search products, build a cart and take cash, card or QR payment types',
          'Add a customer or sell to a walk-in',
          'Print a receipt with an invoice number that belongs to that shop',
        ],
      },
    ],
    architecture: [
      { name: 'React app', detail: 'Routes are guarded by role. Axios attaches the token to each request.' },
      { name: 'JWT filter', detail: 'Verifies the token, then reloads the user so a disabled account loses access.' },
      { name: 'Controllers', detail: 'Check the role with method security and pass DTOs, never entities.' },
      { name: 'Services', detail: 'Hold the business rules, tenant checks and transactions.' },
      { name: 'MySQL', detail: 'One shared schema. Tenant-owned tables carry a business ID.' },
    ],
    decisions: [
      {
        title: 'The server decides which shop you belong to',
        body: 'The business ID comes from the signed-in user, not from the request. Services then compare it with the owner of every item, batch, customer and order they load, so changing an ID in a request does not open another shop’s data.',
      },
      {
        title: 'Stock lives in batches, not in one number',
        body: 'Each delivery is stored with its own quantity, price, supplier and date. A sale draws from the oldest batch first and records which batch every unit came from. A composite index supports that lookup.',
      },
      {
        title: 'A sale is one transaction',
        body: 'Stock checks, deductions, order lines and the total are saved together. If any product is short, nothing is sold and the cashier sees how many are available.',
      },
      {
        title: 'Invoice numbers belong to each shop',
        body: 'Every business starts at INV-0001. A unique constraint on business and reference stops two orders in the same shop from sharing a number.',
      },
    ],
    improvements: [
      'Lock batch rows during checkout, so two cashiers cannot sell the same last unit.',
      'Replace Hibernate’s automatic schema updates with Flyway migrations, as Yummy POS and the payroll system do.',
      'Add checkout tests. The current tests cover subscriptions, CORS and application start-up.',
    ],
    shots: [
      { file: 'omnipos-terminal', alt: 'OmniPOS billing terminal with a product grid on the left and an invoice cart totalling LKR 2,930.00 on the right', caption: 'Cashier terminal with stock counts and the cart' },
      { file: 'omnipos-owner', alt: 'OmniPOS business owner dashboard showing revenue, orders, low-stock alerts and recent transactions', caption: 'Owner dashboard with low-stock alerts' },
      { file: 'omnipos-subscriptions', alt: 'OmniPOS platform admin page listing three subscription plans and tenant counts', caption: 'Subscription plans, managed by the platform admin' },
    ],
  },
  {
    slug: 'yummy-pos',
    name: 'Yummy POS',
    kind: 'Restaurant point of sale',
    status: { label: 'Live', tone: 'live' },
    summary:
      'Tables, kitchen tickets, recipes, bills and reports for one restaurant. Sending a dish to the kitchen takes its ingredients out of stock.',
    description:
      'Yummy POS is a restaurant point of sale built with Spring Boot, MySQL and React: recipe-based stock, kitchen tickets, row locking and API tests.',
    stack: ['Java 17', 'Spring Boot 4.2', 'Spring Security', 'Flyway', 'MySQL', 'React 19', 'TanStack Query', 'Formik', 'shadcn/ui', 'Tailwind CSS', 'GitHub Actions'],
    live: { url: 'https://yummy.riskhan.me', label: 'Open the website', note: 'Signing in needs a staff account. There is no public demo login yet.' },
    repos: [
      { url: 'https://github.com/Mohammad-Riskhan/yummy-hotel-backend/tree/development', label: 'Backend on GitHub' },
      { url: 'https://github.com/Mohammad-Riskhan/yummy-hotel/tree/development', label: 'Frontend on GitHub' },
    ],
    problem:
      'A restaurant sells dishes but buys ingredients. Counting plates sold does not say how much chicken is left or what a kottu really costs. Yummy POS links every dish to a recipe. It is designed to run offline on a single Windows PC.',
    features: [
      {
        title: 'Front of house',
        items: [
          'Dine-in, takeaway and delivery orders, with a table overview',
          'Kitchen tickets that print only the newly sent lines',
          'Void a sent line or cancel an order, with a reason',
        ],
      },
      {
        title: 'Menu and stock',
        items: [
          'Recipes per portion, with cost and gross profit for each dish',
          'Purchases that update the average ingredient cost',
          'Wastage, adjustments, low-stock list and a full movement history',
        ],
      },
      {
        title: 'Bills and reports',
        items: [
          'Discounts that need a manager’s approval',
          'Payments, printed bills and refunds',
          'A dashboard and reports with print and CSV export',
        ],
      },
      {
        title: 'Access',
        items: [
          'Admin, manager and cashier roles',
          'Forced password change at first sign-in',
          'Account lock after five wrong passwords',
        ],
      },
    ],
    architecture: [
      { name: 'React pages', detail: 'Pages arrange feature components. Nothing in the UI calls Axios directly.' },
      { name: 'Query hooks', detail: 'TanStack Query owns server data and refreshes what each action changed.' },
      { name: 'REST API', detail: 'Controllers validate DTOs and check roles.' },
      { name: 'Services', detail: 'One service owns every stock change and writes a movement record for it.' },
      { name: 'MySQL', detail: 'Flyway migrations define the schema. Hibernate only validates it.' },
    ],
    decisions: [
      {
        title: 'Stock moves when the kitchen gets the order',
        body: 'Ingredients are used when cooking starts, not when the bill is paid. Deducting at that point keeps the low-stock warning honest during service.',
      },
      {
        title: 'Old orders keep their old prices',
        body: 'The name, price, recipe and ingredient cost are copied onto the order line. Changing the menu tomorrow does not rewrite yesterday’s profit.',
      },
      {
        title: 'Rows are locked in a fixed order',
        body: 'The order is locked first, then ingredients by ID. Two orders that share ingredients queue up instead of deadlocking or overwriting each other’s stock.',
      },
      {
        title: 'The access token stays in memory',
        body: 'Short-lived access tokens never touch localStorage. The refresh token is an HttpOnly, SameSite=Strict cookie that the server can revoke.',
      },
    ],
    testing:
      '76 API tests run against a real MySQL database and cover sign-in, users, menu, stock, orders, payments and reports. GitHub Actions runs them before every deployment, and the last run passed in December 2026.',
    improvements: ['Add component tests to the frontend, which has none yet.', 'Offer a public demo login with sample data.'],
    shots: [
      { file: 'yummy-order', alt: 'Yummy POS order screen for Table 1 with a menu grid and two lines already sent to the kitchen', caption: 'Table order with lines sent to the kitchen' },
      { file: 'yummy-movements', alt: 'Yummy POS stock movement list showing ingredient changes, remaining stock and the order that caused each one', caption: 'Every ingredient change names the order behind it' },
      { file: 'yummy-tables', alt: 'Yummy POS table overview with six tables, two of them occupied', caption: 'Table overview' },
    ],
  },
  {
    slug: 'payroll',
    name: 'Payroll System',
    kind: 'Sri Lankan payroll and HR',
    status: { label: 'Live', tone: 'live' },
    summary:
      'Calculates EPF, ETF, APIT tax, overtime and no-pay from dated rules, and refuses to recalculate a month that has been locked.',
    description:
      'A Sri Lankan payroll system built with Spring Boot, MySQL and React: EPF, ETF and APIT calculation, dated statutory rules and locked payroll runs.',
    stack: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'Hibernate Envers', 'Flyway', 'MySQL', 'React 19', 'Vite', 'GitHub Actions'],
    live: { url: 'https://payroll.riskhan.me', label: 'Open the live app', note: 'The live app opens at a sign-in page with a demo login.' },
    repos: [{ url: 'https://github.com/Mohammad-Riskhan/payroll-system', label: 'Source on GitHub' }],
    problem:
      'Sri Lankan payroll combines provident fund contributions, progressive income tax, overtime and unpaid leave. The rates change over time, but a payslip from last year must still show last year’s numbers.',
    features: [
      {
        title: 'Calculation',
        items: [
          'EPF, ETF and progressive APIT tax',
          'Overtime, no-pay days, allowances and loan instalments',
          'An itemised payslip for each employee',
        ],
      },
      {
        title: 'HR records',
        items: ['Employees, departments and designations', 'Attendance and overtime', 'Leave requests and staff loans'],
      },
      {
        title: 'Control',
        items: [
          'Six roles, from super admin to employee',
          'Monthly EPF contribution report and bank transfer file',
          'Audit history for key records',
        ],
      },
    ],
    architecture: [
      { name: 'React app', detail: 'Screens for staff, attendance, payroll runs, rules and reports.' },
      { name: 'REST API', detail: 'JWT sign-in with role checks on each endpoint.' },
      { name: 'Payroll engine', detail: 'Collects attendance, overtime, components and loans for each employee.' },
      { name: 'Statutory strategy', detail: 'An interface that isolates the Sri Lankan formulas from the engine.' },
      { name: 'MySQL', detail: 'Flyway schema with dated rule rows and audit tables.' },
    ],
    decisions: [
      {
        title: 'Rates are data, not code',
        body: 'Each rate is stored with the date it takes effect. The engine asks for the rule that applied at the end of the pay period, so a new rate is a new row rather than a new release.',
      },
      {
        title: 'Formulas sit behind an interface',
        body: 'The engine depends on a calculation strategy. The formulas can be tested without a database and could be replaced for another country.',
      },
      {
        title: 'A locked month stays locked',
        body: 'A draft run can be recalculated freely. Once it is locked, the service rejects any attempt to calculate it again.',
      },
      {
        title: 'Money is never a double',
        body: 'Amounts use BigDecimal with explicit half-up rounding, so totals do not drift by a cent.',
      },
    ],
    testing:
      '52 tests cover the statutory calculations, sign-in, locked records, leave, salary components, employee self-service, validation, the audit trail and concurrent requests. GitHub Actions runs them before every deployment, and the last run passed in December 2026.',
    improvements: [
      'Add tests to the frontend screens.',
      'Make the number of working days configurable. It is fixed at 22.',
    ],
    shots: [
      { file: 'payroll-rules', alt: 'Payroll statutory rules page listing EPF, ETF and APIT values with their effective dates', caption: 'Statutory rules with effective dates' },
    ],
  },
]

/** Smaller work that does not need a case study. */
export const smallerProjects = [
  {
    slug: 'student-management',
    name: 'Student Management API',
    detail: 'A layered Spring Boot service: create, read, update and delete for student records, tested with Postman.',
    stack: ['Java 17', 'Spring Boot', 'Spring Data JPA', 'MySQL'],
    repo: 'https://github.com/Mohammad-Riskhan/student-management-system',
  },
  {
    slug: 'study-planner',
    name: 'Study Planner',
    detail: 'An early mobile prototype for subjects, tasks and exams. Storage is not connected and the app code is not published yet.',
    stack: ['React Native', 'Expo', 'TypeScript'],
  },
]

export const getProject = (slug) => projects.find((project) => project.slug === slug)

const names = Object.fromEntries([...projects, ...smallerProjects].map(({ slug, name }) => [slug, name]))
export const projectName = (slug) => names[slug]
