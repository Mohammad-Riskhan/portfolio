/** The three layers shared by the built projects, explained with OmniPOS. */
export const layers = [
  {
    name: 'Screen',
    tool: 'React',
    tone: 'light',
    purpose: 'What people see and click.',
    example: 'In OmniPOS, the cashier searches products, builds a cart and prints a receipt.',
  },
  {
    name: 'Rules',
    tool: 'Spring Boot',
    tone: 'dark',
    purpose: 'What is allowed, and what happens next.',
    example: 'In OmniPOS, the server checks who is signed in and which shop they belong to before it touches any stock.',
  },
  {
    name: 'Data',
    tool: 'MySQL',
    tone: 'lilac',
    purpose: 'What is remembered.',
    example: 'In OmniPOS, every delivery is saved with its own quantity, price and date.',
  },
]
