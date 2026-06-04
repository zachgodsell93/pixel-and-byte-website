export type WorkItem = {
  title: string
  tags: string[]
  description: string
  outcome: string
}

export const workItems: WorkItem[] = [
  {
    title: 'AI MVP sprint',
    tags: ['AI', 'MVP'],
    description:
      'Turned a rough product idea into a working AI-powered MVP with the first user flow, backend logic, and model integration.',
    outcome: 'Built fast enough to test the concept with real users.',
  },
  {
    title: 'SaaS web app',
    tags: ['Web app', 'Development'],
    description:
      'Built a full-stack app with authentication, dashboards, data workflows, and admin tools for a growing service business.',
    outcome: 'Moved the team from spreadsheets into a focused operating system.',
  },
  {
    title: 'AI support assistant',
    tags: ['AI systems', 'Chat'],
    description:
      'Created a grounded assistant that answers product and service questions using approved business content and escalation rules.',
    outcome: 'Faster responses without losing control of sensitive requests.',
  },
  {
    title: 'Mobile workflow app',
    tags: ['Mobile', 'Operations'],
    description:
      'Designed a mobile-first workflow for field and operations teams that needed quick actions away from the desk.',
    outcome: 'A cleaner way to capture work, trigger follow-ups, and reduce admin.',
  },
  {
    title: 'No-code to custom migration',
    tags: ['Scale', 'Migration'],
    description:
      'Replanned a validated prototype into a custom architecture with clearer data, permissions, and product logic.',
    outcome: 'Kept the learning from the MVP while removing tool limits.',
  },
  {
    title: 'Automation layer',
    tags: ['Automation', 'Integrations'],
    description:
      'Connected CRMs, forms, documents, and internal tools into repeatable workflows with AI steps where useful.',
    outcome: 'Less manual handoff work and a better foundation for new product features.',
  },
]
