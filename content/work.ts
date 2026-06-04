export type WorkItem = {
  title: string
  tags: string[]
  description: string
  outcome: string
}

export const workItems: WorkItem[] = [
  {
    title: 'Document-processing agent',
    tags: ['AI Agent', 'Document Processing', 'Operations'],
    description:
      'An agent that reads incoming documents, extracts the data that matters, and files it into the right systems — no person watching a screen.',
    outcome: 'Cut 20 hours a week of manual data entry.',
  },
  {
    title: 'Custom quoting tool',
    tags: ['Custom Software', 'Workflow', 'Sales'],
    description:
      'A purpose-built quoting tool that pulls live pricing, applies the rules, and generates a ready-to-send quote in a few clicks.',
    outcome: 'Turned a 2-day job into a 10-minute one.',
  },
  {
    title: 'AI support assistant',
    tags: ['AI Assistant', 'Customer Support', 'Integration'],
    description:
      'A grounded support assistant that answers inbound questions from approved content and escalates anything sensitive to a human.',
    outcome: 'Handles 60% of inbound questions automatically.',
  },
]
