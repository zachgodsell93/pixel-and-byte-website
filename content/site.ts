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
  tagline: 'Apps and AI systems that actually ship.',
  baseUrl: 'https://pixelandbyte.com.au',
  email: 'zach@pixelandbyte.com.au',
  location: 'Gold Coast, Queensland',
  serving: 'Teams across Australia and remote-first businesses worldwide',
  logo,
  mark,
  announcement: {
    badge: 'New',
    text: 'Get your AI MVP built in 5 days for $2,000 flat.',
    href: '/mvp',
  },
  primaryCta: {
    label: 'Get Your MVP - $2k, 5 Days',
    href: '/mvp',
  },
  secondaryCta: {
    label: 'Book a call',
    href: '/contact',
  },
} as const

export const navigation: NavItem[] = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export const footerLinks: NavItem[] = [
  { label: 'Services', href: '/services' },
  { label: '$2k MVP', href: '/mvp' },
  { label: 'Process', href: '/process' },
  { label: 'Work', href: '/work' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/legal/privacy' },
  { label: 'Terms', href: '/legal/terms' },
]

export const hero = {
  title: 'Building apps and AI systems',
  titleAccent: 'that actually ship',
  subtitle:
    'A focused product studio for founders and operators who need useful software fast: web apps, mobile apps, AI MVPs, and systems that can keep scaling after launch.',
  ctas: [siteConfig.primaryCta, siteConfig.secondaryCta],
  stats: [
    { value: '10+', label: 'Years building' },
    { value: '$30M+', label: 'Volume handled' },
    { value: '20+', label: 'Products shipped' },
  ] satisfies Stat[],
}

export const platformStrip = {
  label: 'Built with',
  value: 'modern app and AI platforms your team can keep scaling',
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

export const about = {
  eyebrow: 'About',
  title: 'A focused app and AI product studio',
  image: aboutImage,
  intro:
    'Pixel & Byte builds useful software: web apps, mobile apps, AI agents, automations, and MVPs that can move from prototype to production without the usual agency bloat.',
  body:
    'The work spans product strategy, full-stack development, AI system design, rapid prototyping, and scale-ready rebuilds. You get direct technical execution, clear decisions, and a product that is built to be used.',
  details: [
    { label: 'Location', value: siteConfig.location },
    { label: 'Serving', value: siteConfig.serving },
    { label: 'Experience', value: '10+ years building apps and digital products' },
    { label: 'Focus', value: 'Web apps, mobile apps, AI MVPs, agents, and automation' },
    { label: 'Stack', value: 'Next.js, React, Node, OpenAI, Anthropic, n8n, Make, cloud tools' },
  ],
}

export const processSteps = [
  {
    title: 'Shape the idea',
    description:
      'We turn the product idea into a tight scope: core users, first workflow, must-have features, and the fastest path to proof.',
  },
  {
    title: 'Build the MVP',
    description:
      'We build the smallest useful version fast, using the right mix of product UI, backend logic, automation, and AI where it helps.',
  },
  {
    title: 'Ship and connect',
    description:
      'We connect the app to real data, APIs, payments, CRMs, AI models, and internal tools so it can be tested with real users.',
  },
  {
    title: 'Scale what works',
    description:
      'We improve the product after launch, harden the stack, and migrate prototypes into custom systems when traction is clear.',
  },
]

export const contactOptions: ContactOption[] = [
  {
    icon: 'mail',
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: 'calendar',
    label: '$2k MVP',
    value: 'Start the 5-day MVP sprint',
    href: '/mvp',
  },
  {
    icon: 'map',
    label: 'Location',
    value: siteConfig.location,
    href: '/contact',
  },
]

export const mvpOffer = {
  eyebrow: '$2k AI MVP',
  title: 'From idea to AI MVP in 5 days',
  subtitle:
    'A focused sprint for founders and operators who need a real working version quickly. Send the idea, lock the scope, and get a usable MVP for $2,000 flat.',
  outcomes: [
    'A working AI-powered MVP or product prototype',
    'A focused feature set built around the core user flow',
    'A clear next-step plan for testing, launch, or scaling',
  ],
  included: [
    'Product scope and user-flow planning',
    'Clickable app interface and working core logic',
    'AI integration where it creates real product value',
    'Launch handover and scale recommendations',
  ],
}
