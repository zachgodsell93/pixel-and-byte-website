import type { StaticImageData } from 'next/image'

import analyticsImage from '@/images/services/aibi.webp'
import automationImage from '@/images/services/aiautomationworkflow.jpeg'
import chatbotImage from '@/images/services/aichatbot.webp'
import consultingImage from '@/images/whiteboard.jpg'
import mobileImage from '@/images/services/conversationalai.webp'
import webAppImage from '@/images/laptop.jpg'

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
    slug: 'web-applications',
    eyebrow: 'Apps',
    title: 'Web Applications',
    shortDescription:
      'Full-stack product development from first MVP to production platform.',
    description:
      'We design and build web apps with clean product flows, reliable backend logic, and the integrations needed to make the app useful from day one.',
    image: webAppImage,
    tags: ['Next.js', 'React', 'SaaS', 'Dashboards'],
    outcomes: [
      'A polished product interface users can understand quickly',
      'Backend logic, data models, and APIs built around the workflow',
      'A deployable foundation that can scale beyond the first release',
    ],
    sections: [
      {
        title: 'Product flow',
        description:
          'We define the core user journey, remove unnecessary screens, and build the first version around the action that matters.',
      },
      {
        title: 'Full-stack build',
        description:
          'We handle frontend, backend, authentication, database, APIs, and deployment so the app works as a complete product.',
      },
      {
        title: 'Launch path',
        description:
          'We ship with the structure needed for testing, iteration, analytics, and a clear next release.',
      },
    ],
  },
  {
    slug: 'ai-powered-systems',
    eyebrow: 'AI',
    title: 'AI-Powered Systems',
    shortDescription:
      'LLM features, agents, and automations that make apps smarter and teams faster.',
    description:
      'We build AI systems that plug into real products and workflows: chat, assistants, internal agents, document processing, voice, and decision support.',
    image: automationImage,
    tags: ['AI agents', 'LLMs', 'Automation', 'Tool use'],
    outcomes: [
      'AI features shaped around a real product or operational task',
      'Model, prompt, data, and tool connections designed as one system',
      'Human review and fallback paths for safer production use',
    ],
    sections: [
      {
        title: 'System design',
        description:
          'We decide where AI belongs, what it should never do, which tools it can use, and how outputs should be reviewed.',
      },
      {
        title: 'Model integration',
        description:
          'We connect OpenAI, Anthropic, voice, search, vector stores, CRMs, documents, and internal APIs where needed.',
      },
      {
        title: 'Operational polish',
        description:
          'We add logging, evaluations, error handling, and guardrails so the system is usable outside a demo.',
      },
    ],
  },
  {
    slug: 'ai-mvp-sprint',
    eyebrow: 'MVP',
    title: '$2k AI MVP Sprint',
    shortDescription:
      'A working AI MVP in 5 days for founders who need to test the idea now.',
    description:
      'We compress discovery, UX, build, and handover into a tight sprint that gives you a usable AI-powered MVP for $2,000 flat.',
    image: consultingImage,
    tags: ['$2k flat', '5 days', 'Prototype', 'Launch-ready'],
    outcomes: [
      'A focused product prototype built around the core user flow',
      'Working AI logic or automation where the product needs it',
      'Clear launch, testing, and scale recommendations after handover',
    ],
    sections: [
      {
        title: 'Day 1 scope',
        description:
          'We lock the problem, target user, must-have flow, and what will be left out of the first version.',
      },
      {
        title: 'Days 2-4 build',
        description:
          'We build the interface, core logic, AI workflow, and integrations needed to make the MVP usable.',
      },
      {
        title: 'Day 5 handover',
        description:
          'You get the working MVP, a walkthrough, and a practical recommendation for the next build step.',
      },
    ],
  },
  {
    slug: 'mobile-apps',
    eyebrow: 'Mobile',
    title: 'Mobile Apps',
    shortDescription:
      'Native-feeling mobile products for internal tools, customer apps, and AI workflows.',
    description:
      'We build mobile-first product experiences that keep the core workflow fast, focused, and easy to use on the move.',
    image: mobileImage,
    tags: ['Mobile UX', 'Customer apps', 'Internal tools', 'AI features'],
    outcomes: [
      'A mobile experience designed around the highest-frequency actions',
      'Backend and API connections that support the product workflow',
      'AI and automation features where they make the app more useful',
    ],
    sections: [
      {
        title: 'Mobile-first flow',
        description:
          'We design around the small-screen tasks users need to complete quickly, not desktop layouts squeezed into a phone.',
      },
      {
        title: 'Connected backend',
        description:
          'We connect accounts, data, notifications, payments, AI systems, and internal tools as needed.',
      },
      {
        title: 'Iteration-ready',
        description:
          'We keep the build lean so the app can evolve after real user feedback.',
      },
    ],
  },
  {
    slug: 'rapid-prototyping',
    eyebrow: 'Prototype',
    title: 'Rapid Prototyping',
    shortDescription:
      'Validate an idea quickly with the right mix of custom code, no-code, and AI.',
    description:
      'We help you move fast without pretending the prototype is the final product. The goal is to learn, test, and decide what deserves a stronger build.',
    image: chatbotImage,
    tags: ['No-code', 'Clickable demos', 'AI pilots', 'Validation'],
    outcomes: [
      'A prototype that makes the idea concrete',
      'Fast feedback from users, buyers, or internal stakeholders',
      'A clear decision on whether to scale, change, or stop',
    ],
    sections: [
      {
        title: 'Fast validation',
        description:
          'We choose the quickest credible build path for the question you need answered.',
      },
      {
        title: 'Realistic demo',
        description:
          'The prototype should feel real enough to test, sell, pitch, or align a team around the next step.',
      },
      {
        title: 'Scale decision',
        description:
          'We document what worked, what is fragile, and what needs custom development if the idea moves forward.',
      },
    ],
  },
  {
    slug: 'scale-migration',
    eyebrow: 'Scale',
    title: 'Scale & Migration',
    shortDescription:
      'Move from fragile prototypes or no-code tools into custom systems built for growth.',
    description:
      'When an MVP starts working, we help rebuild the right parts into a cleaner, faster, more reliable custom stack.',
    image: analyticsImage,
    tags: ['No-code migration', 'Refactors', 'Data', 'Performance'],
    outcomes: [
      'A clearer architecture for the next stage of growth',
      'Cleaner data, permissions, integrations, and product logic',
      'A path away from tool limits without losing what users already value',
    ],
    sections: [
      {
        title: 'Audit the current product',
        description:
          'We review what the prototype already proves, what breaks under load, and what should be rebuilt first.',
      },
      {
        title: 'Rebuild core systems',
        description:
          'We migrate the important workflows, data, and integrations into a custom stack designed for continued product work.',
      },
      {
        title: 'Keep shipping',
        description:
          'The migration plan protects active users while making the product easier to improve.',
      },
    ],
  },
]

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug)
}
