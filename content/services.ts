import type { StaticImageData } from 'next/image'

import agentsImage from '@/images/services/aichatbot.webp'
import automationImage from '@/images/services/aiautomationworkflow.jpeg'
import integrationsImage from '@/images/services/n8n-hubspot-stripe-sample-template.png'
import scaleImage from '@/images/services/aibi.webp'
import softwareImage from '@/images/laptop.jpg'
import strategyImage from '@/images/whiteboard.jpg'

export type Service = {
  slug: string
  title: string
  eyebrow: string
  shortDescription: string
  description: string
  image: StaticImageData
  tags: string[]
  outcomes: string[]
  sections: Array<{
    title: string
    description: string
  }>
}

export const services: Service[] = [
  {
    slug: 'ai-agents-assistants',
    eyebrow: 'Agents',
    title: 'AI Agents & Assistants',
    shortDescription:
      'Agents that handle real work — answering, qualifying, processing, and acting across your tools.',
    description:
      'We build custom AI agents and assistants that go beyond chat. They read documents, pull from your systems, make decisions, and take action — handling the work that used to need a person watching a screen.',
    image: agentsImage,
    tags: ['AI agents', 'Assistants', 'Tool use', 'Production'],
    outcomes: [
      'An agent shaped around a real task in your business, not a generic chatbot',
      'Connections to your CRM, inbox, documents, and internal tools',
      "Human review and fallback paths so it's safe to run in production",
    ],
    sections: [
      {
        title: 'Scope the job',
        description:
          'We define exactly what the agent should do, what it should never do, and where a human stays in the loop.',
      },
      {
        title: 'Build and connect',
        description:
          'We give it the tools, data, and memory it needs to be genuinely useful.',
      },
      {
        title: 'Harden for production',
        description:
          'Logging, evaluations, and guardrails so it holds up outside a demo.',
      },
    ],
  },
  {
    slug: 'workflow-automation',
    eyebrow: 'Automation',
    title: 'Workflow Automation',
    shortDescription:
      'Connect your apps and automate the manual work running in the background.',
    description:
      "The repetitive tasks that eat your team's week — moving data between tools, chasing approvals, generating reports, updating records — get automated so people can focus on the work that matters.",
    image: automationImage,
    tags: ['Workflows', 'Make', 'n8n', 'Integrations'],
    outcomes: [
      'Your existing tools connected into one smooth flow',
      'Manual, copy-paste tasks handled automatically',
      "Clear visibility into what's running and what it's saving you",
    ],
    sections: [
      {
        title: 'Map the process',
        description:
          'We trace how work actually moves through your business today.',
      },
      {
        title: 'Automate the busywork',
        description:
          'We build the workflows that remove the manual steps.',
      },
      {
        title: 'Monitor and refine',
        description:
          'We keep it reliable and improve it as your needs change.',
      },
    ],
  },
  {
    slug: 'ai-integrations',
    eyebrow: 'Integrations',
    title: 'AI Integrations',
    shortDescription:
      'Bring AI into the tools you already use — CRM, email, docs, support, operations.',
    description:
      "You don't always need new software. Often the win is adding AI to the systems you already run. We integrate AI directly into your stack so it shows up where your team already works.",
    image: integrationsImage,
    tags: ['CRM', 'APIs', 'Embedded AI', 'Adoption'],
    outcomes: [
      'AI features inside the tools your team already uses every day',
      'A clean integration that fits your existing data and permissions',
      'No "rip and replace" — we build on what you have',
    ],
    sections: [
      {
        title: 'Audit the stack',
        description:
          'We find where AI adds the most value in your current tools.',
      },
      {
        title: 'Integrate cleanly',
        description:
          'We connect models, data, and APIs without disrupting what works.',
      },
      {
        title: 'Roll out and train',
        description: 'We help your team actually adopt it.',
      },
    ],
  },
  {
    slug: 'custom-ai-software',
    eyebrow: 'Software',
    title: 'Custom AI Software',
    shortDescription: 'Web apps and platforms with AI built into the core.',
    description:
      'When off-the-shelf tools can\'t do what you need, we build it. Full-stack web apps, internal tools, and platforms designed around how your business runs — with AI built in from the start, not bolted on.',
    image: softwareImage,
    tags: ['Next.js', 'Full-stack', 'Platforms', 'AI-native'],
    outcomes: [
      'A polished product your team understands quickly',
      'Backend logic, data models, and APIs built around your workflow',
      'A foundation that scales well beyond the first release',
    ],
    sections: [
      {
        title: 'Design the flow',
        description:
          "We define the core user journey and cut everything that doesn't serve it.",
      },
      {
        title: 'Build full-stack',
        description:
          'Frontend, backend, auth, database, APIs, deployment — handled.',
      },
      {
        title: 'Launch and iterate',
        description:
          'We ship with the structure to test, learn, and grow.',
      },
    ],
  },
  {
    slug: 'ai-strategy-audit',
    eyebrow: 'Strategy',
    title: 'AI Strategy & Audit',
    shortDescription:
      'A clear map of where AI will actually pay off in your business.',
    description:
      "Not sure where to start? We'll look at how your business runs and show you exactly where AI saves time, cuts cost, or unlocks growth — and where it won't. Honest, practical, and tied to numbers.",
    image: strategyImage,
    tags: ['Audit', 'Roadmap', 'Prioritisation', 'Honest advice'],
    outcomes: [
      'A prioritised list of AI opportunities ranked by impact and effort',
      'Clear recommendations on what to build, buy, or skip',
      'A roadmap you can act on, with or without us',
    ],
    sections: [
      {
        title: 'Discover',
        description:
          'We learn how your business and team actually operate.',
      },
      {
        title: 'Identify',
        description:
          'We pinpoint the highest-value places to apply AI.',
      },
      {
        title: 'Recommend',
        description:
          'You get a clear, costed plan with a sensible first step.',
      },
    ],
  },
  {
    slug: 'scale-support',
    eyebrow: 'Scale',
    title: 'Scale & Support',
    shortDescription:
      'Harden what works, keep it running, and grow it as you do.',
    description:
      'A working system is the start, not the finish. We keep your AI builds reliable, improve them as you learn, and rebuild the parts that need to scale as your business grows.',
    image: scaleImage,
    tags: ['Reliability', 'Monitoring', 'Iteration', 'Growth'],
    outcomes: [
      'Ongoing reliability, monitoring, and improvements',
      'A clear path from quick build to robust, scalable system',
      'A partner who knows your stack and keeps it moving',
    ],
    sections: [
      {
        title: 'Stabilise',
        description: 'We harden the systems carrying real load.',
      },
      {
        title: 'Improve',
        description: 'We iterate based on real usage and results.',
      },
      {
        title: 'Scale',
        description: 'We rebuild and extend as your needs grow.',
      },
    ],
  },
]

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug)
}
