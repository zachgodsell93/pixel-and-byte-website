import type { StaticImageData } from 'next/image'

import logo from '@/images/logo-bw-long.png'
import mark from '@/images/logo-bw.png'
import logoAnthropic from '@/images/logos/Anthropic.png'
import logoEinstein from '@/images/logos/Eisntein.png'
import logoElevenLabs from '@/images/logos/elevenlabs.png'
import logoGemini from '@/images/logos/Gemini.png'
import logoMake from '@/images/logos/Make.png'
import logoN8n from '@/images/logos/N8N.png'
import logoOpenAI from '@/images/logos/OpenAI.png'
import logoRelevance from '@/images/logos/relevance.png'
import aboutImage from '@/images/meeting.jpg'

export type ButtonLink = {
  label: string
  href: string
}

export type NavItem = ButtonLink & {
  kind?: 'link' | 'cta'
}

export type FooterColumn = {
  title: string
  links: ButtonLink[]
}

export type Stat = {
  value: string
  label: string
}

export type PlatformLogo = {
  name: string
  image: StaticImageData
}

export type ContactOption = {
  label: string
  value: string
  href: string
  icon: 'mail' | 'calendar' | 'map' | 'roadmap'
}

export const siteConfig = {
  name: 'Pixel & Byte',
  legalName: 'Pixel and Byte Pty Ltd',
  tagline: 'AI agents, workflows, and custom software for Australian SMEs.',
  baseUrl: 'https://pixelandbyte.com.au',
  email: 'zach@pixelandbyte.com.au',
  location: 'Gold Coast, Queensland',
  serving: 'SMEs across Australia and remote-first businesses worldwide',
  logo,
  mark,
  announcement: {
    text: 'Now taking on new AI builds for Q3 2026.',
    href: '/contact',
  },
  primaryCta: {
    label: 'Book a strategy call',
    href: '/contact',
  },
  secondaryCta: {
    label: 'Send a message',
    href: '/contact',
  },
} as const

export const navigation: NavItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const footerColumns: FooterColumn[] = [
  {
    title: 'Services',
    links: [
      { label: 'AI Agents & Assistants', href: '/services/ai-agents-assistants' },
      { label: 'Workflow Automation', href: '/services/workflow-automation' },
      { label: 'AI Integrations', href: '/services/ai-integrations' },
      { label: 'Custom AI Software', href: '/services/custom-ai-software' },
      { label: 'AI Strategy & Audit', href: '/services/ai-strategy-audit' },
      { label: 'Scale & Support', href: '/services/scale-support' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Process', href: '/process' },
      { label: 'Work', href: '/work' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/legal/privacy' },
      { label: 'Terms', href: '/legal/terms' },
    ],
  },
]

export const footer = {
  tagline: 'AI agents, workflows, and custom software for Australian SMEs.',
  bottomLine: 'Built with care, shipped to last.',
}

export const hero = {
  badge: 'AI development partner',
  title: 'AI that actually works',
  titleAccent: 'for your business.',
  subtitle:
    'We build the agents, workflows, integrations, and custom software that put AI to work across your whole business — from the first idea to a system your team uses every day.',
  microcopy:
    'Booking for Q3 2026 · Based on the Gold Coast, working Australia-wide.',
  ctas: [
    { label: 'Book a strategy call', href: '/contact' },
    { label: 'See our work', href: '/work' },
  ] satisfies ButtonLink[],
  stats: [
    { value: '10+', label: 'Years building software' },
    { value: '$30M+', label: 'Volume handled by our systems' },
    { value: '20+', label: 'Products shipped' },
  ] satisfies Stat[],
}

export const pillars = {
  eyebrow: 'What we do',
  title: 'Three ways we put AI to work.',
  items: [
    {
      title: 'AI Agents & Assistants',
      description:
        'Custom agents that handle real work: answering customers, qualifying leads, processing documents, and taking action across your tools — not just chat.',
    },
    {
      title: 'Workflows & Automation',
      description:
        "We connect your apps and automate the busywork. The repetitive, manual, copy-paste tasks that eat your team's week get handled in the background.",
    },
    {
      title: 'Custom AI Software',
      description:
        "When off-the-shelf won't cut it, we build it. Web apps, internal tools, and platforms with AI built into the core — designed around how your business actually runs.",
    },
  ],
}

export const platformStrip = {
  label: 'Platforms',
  value: 'Built on the platforms you can trust and scale on.',
  logos: [
    { name: 'OpenAI', image: logoOpenAI },
    { name: 'Anthropic', image: logoAnthropic },
    { name: 'Gemini', image: logoGemini },
    { name: 'Make', image: logoMake },
    { name: 'N8N', image: logoN8n },
    { name: 'Relevance AI', image: logoRelevance },
    { name: 'ElevenLabs', image: logoElevenLabs },
    { name: 'Einstein', image: logoEinstein },
  ] satisfies PlatformLogo[],
}

export const whyUs = {
  eyebrow: 'Why Pixel & Byte',
  title: 'Most SMEs know AI can help. Few know where to start.',
  body: "There's a flood of AI tools and not enough people who can turn them into something useful for a real business. We're the partner who bridges that gap. We find where AI saves you time or makes you money, build it properly, and hand you something your team will actually use — not another tool that gets abandoned after a week.",
  points: [
    {
      title: 'We start with the outcome, not the tech.',
      description:
        "Every build begins with a business problem worth solving. If AI isn't the right answer, we'll tell you.",
    },
    {
      title: 'We build to last.',
      description:
        'No fragile demos. We ship systems with the guardrails, logging, and fallbacks needed to run in production.',
    },
    {
      title: 'You work with the builder.',
      description:
        'No account managers, no handoffs. You talk directly to the person writing the code.',
    },
  ],
}

export const servicesOverview = {
  eyebrow: 'Services',
  title: 'From one workflow to a full AI rollout.',
  cardCta: 'Explore services',
}

export const selectedWork = {
  eyebrow: 'Selected work',
  title: 'Real systems, running in real businesses.',
}

export const about = {
  eyebrow: 'About',
  title: 'An AI development studio, built close to the work.',
  image: aboutImage,
  intro:
    'Pixel & Byte is an AI-native development studio. We build agents, workflows, integrations, and custom software that bring AI into every corner of a business — and we build it to be used, not just demoed.',
  body: [
    "We're based on the Gold Coast and work with small and mid-sized businesses across Australia. SMEs are where AI makes the biggest difference fastest: less red tape, faster decisions, and real problems that the right system can solve in weeks, not years. Most of these businesses don't need a research lab. They need someone who understands the technology and the day-to-day reality of running a company — and can connect the two.",
    "That's the whole point of the studio. The work spans AI strategy, full-stack development, agent and workflow design, integrations, and scale-ready rebuilds. You get direct technical execution, clear decisions, and software that's built to last — without the layers and overhead of a traditional agency.",
  ],
  pullQuote:
    'Pixel & Byte is intentionally focused: fewer handoffs, clearer accountability, and build decisions made by the people closest to the technical work.',
  details: [
    { label: 'Location', value: siteConfig.location },
    { label: 'Serving', value: siteConfig.serving },
    { label: 'Experience', value: '10+ years building software and digital products' },
    { label: 'Focus', value: 'AI agents, workflows, integrations, and custom software' },
    {
      label: 'Stack',
      value: 'Next.js, React, Node, OpenAI, Anthropic, n8n, Make, Relevance AI, cloud tools',
    },
  ],
  principles: {
    eyebrow: 'Principles',
    title: 'How we build.',
    items: [
      {
        title: 'Outcome first.',
        description:
          'We start with a business result worth chasing, then choose the technology — not the other way around.',
      },
      {
        title: 'Ship early, ship real.',
        description:
          'A working system in week three beats a perfect plan in month six.',
      },
      {
        title: 'Production, not demos.',
        description:
          'Logging, guardrails, human review, and fallbacks come standard.',
      },
      {
        title: 'No bloat.',
        description: 'One team, close to the work, accountable end to end.',
      },
    ],
  },
}

export const processOverview = {
  eyebrow: 'How we work',
  title: 'A straight path from idea to working system.',
  intro:
    'No drawn-out discovery phases or 80-page decks. We find the opportunity, build the first version fast, and grow what works.',
  closingLine: 'Most first builds are live within weeks, not months.',
}

export const processSteps = [
  {
    title: 'Find the opportunity',
    description:
      'We start with your business, not the tech. We map where AI can save time, cut cost, or make money — and agree on the first thing worth building.',
  },
  {
    title: 'Build the first version',
    description:
      'We build the smallest useful version fast, using the right mix of agents, automation, integrations, and custom code. You see value early, before the big spend.',
  },
  {
    title: 'Connect and deploy',
    description:
      'We wire it into your real tools, data, and team — CRMs, inboxes, documents, payments, internal systems — so it works in the real world, not just a demo.',
  },
  {
    title: 'Scale what works',
    description:
      'We harden the stack, add the guardrails, and grow the system as results come in. What started as one workflow becomes part of how your business runs.',
  },
]

export const closingCta = {
  title:
    'Book a call today — by next week, AI is doing real work in your business.',
  subtitle:
    "Tell us where your team loses time. We'll show you what's possible.",
}

export const contactOptions: ContactOption[] = [
  {
    icon: 'mail',
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: 'calendar',
    label: 'Book a strategy call',
    value: 'Pick a time that suits you',
    href: '/contact',
  },
  {
    icon: 'map',
    label: 'Location',
    value: 'Gold Coast, QLD · Australia-wide',
    href: '/contact',
  },
]
