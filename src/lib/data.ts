import type { NavLink, Feature, Testimonial, PricingPlan, Stat, FAQ } from '@/types';

export const navLinks: NavLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export const features: Feature[] = [
  {
    icon: 'Zap',
    title: 'Lightning-Fast Automation',
    description: 'Automate repetitive tasks with our no-code workflow builder. Connect 200+ apps and trigger actions in milliseconds.',
    color: 'text-yellow-400',
  },
  {
    icon: 'Users',
    title: 'Real-Time Collaboration',
    description: 'Work together seamlessly with live cursors, comments, and version history. Your team stays in sync, always.',
    color: 'text-brand-400',
  },
  {
    icon: 'BarChart3',
    title: 'Advanced Analytics',
    description: 'Gain deep insights with AI-powered analytics dashboards. Track performance, spot trends, and make data-driven decisions.',
    color: 'text-emerald-400',
  },
  {
    icon: 'Shield',
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption, SSO, and granular role-based access controls for total peace of mind.',
    color: 'text-accent-400',
  },
  {
    icon: 'Plug',
    title: '200+ Integrations',
    description: 'Connect with your favorite tools — Slack, GitHub, Jira, Salesforce, and hundreds more. Your stack, unified.',
    color: 'text-orange-400',
  },
  {
    icon: 'Cpu',
    title: 'AI Co-Pilot',
    description: 'Let our built-in AI suggest optimizations, write automations, and surface anomalies before they become problems.',
    color: 'text-cyan-400',
  },
];

export const stats: Stat[] = [
  { value: '50K', label: 'Teams worldwide', suffix: '+' },
  { value: '99.99', label: 'Uptime SLA', suffix: '%' },
  { value: '2.4B', label: 'Tasks automated', suffix: '+' },
  { value: '4.9', label: 'Average rating', suffix: '★' },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'Head of Engineering',
    company: 'Prismatic AI',
    avatar: 'SC',
    quote: 'NexaFlow cut our deployment pipeline time by 70%. The automation builder is genuinely magical — our devs actually enjoy setting up workflows now.',
    rating: 5,
  },
  {
    name: 'Marcus Rivera',
    role: 'CTO',
    company: 'Orbit Labs',
    avatar: 'MR',
    quote: 'We evaluated 8 platforms before choosing NexaFlow. The AI co-pilot alone is worth the price — it caught a critical bottleneck we had missed for months.',
    rating: 5,
  },
  {
    name: 'Priya Nair',
    role: 'VP of Product',
    company: 'Veloxa',
    avatar: 'PN',
    quote: 'Real-time collaboration changed how our entire product org works. No more conflicting spreadsheets or lost context. NexaFlow is our single source of truth.',
    rating: 5,
  },
  {
    name: 'James Okafor',
    role: 'Director of Operations',
    company: 'Streamline Co.',
    avatar: 'JO',
    quote: "The analytics dashboard surfaced patterns we couldn't see before. ROI was clear within the first 30 days — our exec team is obsessed.",
    rating: 5,
  },
  {
    name: 'Lena Fischer',
    role: 'Founder & CEO',
    company: 'Flowcraft',
    avatar: 'LF',
    quote: "As a small team, NexaFlow gives us the leverage of a company 10x our size. We ship features weekly instead of monthly. It's been transformative.",
    rating: 5,
  },
  {
    name: 'David Park',
    role: 'Engineering Lead',
    company: 'Helix Systems',
    avatar: 'DP',
    quote: 'The 200+ integrations meant zero custom glue code. We connected our entire stack in an afternoon. The team was blown away by how seamless it was.',
    rating: 5,
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    price: 0,
    yearlyPrice: 0,
    description: 'Perfect for individuals and small projects getting started.',
    features: [
      'Up to 3 team members',
      '500 tasks / month',
      '10 integrations',
      'Basic analytics',
      'Community support',
      '5 GB storage',
    ],
    highlighted: false,
    cta: 'Get Started Free',
  },
  {
    name: 'Pro',
    price: 49,
    yearlyPrice: 39,
    description: 'For growing teams that need more power and collaboration.',
    features: [
      'Up to 25 team members',
      '50,000 tasks / month',
      'All 200+ integrations',
      'Advanced analytics',
      'Priority email support',
      '100 GB storage',
      'AI Co-Pilot (beta)',
      'Custom workflows',
    ],
    highlighted: true,
    cta: 'Start Free Trial',
  },
  {
    name: 'Enterprise',
    price: 149,
    yearlyPrice: 119,
    description: 'For large organizations requiring security and scale.',
    features: [
      'Unlimited team members',
      'Unlimited tasks',
      'All 200+ integrations',
      'AI Co-Pilot (full access)',
      'Dedicated support & SLA',
      'Unlimited storage',
      'SSO & SAML',
      'Custom contracts & invoicing',
      'SOC 2 Type II reports',
    ],
    highlighted: false,
    cta: 'Contact Sales',
  },
];

export const faqs: FAQ[] = [
  {
    question: 'How does the free trial work?',
    answer: 'Start with a 14-day free trial on any paid plan — no credit card required. You get full access to every feature. At the end of your trial, pick the plan that fits best or continue with the free Starter tier.',
  },
  {
    question: 'Can I change my plan later?',
    answer: 'Absolutely. Upgrade, downgrade, or cancel at any time. Changes take effect at the start of your next billing cycle, and we pro-rate any unused time.',
  },
  {
    question: 'What integrations does NexaFlow support?',
    answer: 'We natively support 200+ integrations including Slack, GitHub, Jira, Salesforce, HubSpot, Notion, Zapier, and many more. Our API and webhooks let you connect anything else.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Security is our top priority. NexaFlow is SOC 2 Type II certified, uses end-to-end AES-256 encryption, and stores data in ISO 27001-certified data centers. We never sell your data.',
  },
  {
    question: 'Do you offer discounts for nonprofits or startups?',
    answer: 'Yes! We offer 50% discounts for verified nonprofits and early-stage startups (under $1M ARR). Reach out to our team with proof and we will set you up.',
  },
  {
    question: 'What kind of support do you provide?',
    answer: 'Starter users get community forums. Pro users get priority email support with < 4-hour response SLA. Enterprise customers get a dedicated success manager and 24/7 phone support.',
  },
];

export const steps = [
  {
    number: '01',
    title: 'Connect Your Stack',
    description: 'Link your existing tools in minutes using our one-click integrations. No engineering resources needed.',
  },
  {
    number: '02',
    title: 'Design Your Workflows',
    description: 'Use our visual drag-and-drop builder to automate tasks, approvals, and notifications across your entire stack.',
  },
  {
    number: '03',
    title: 'Collaborate & Ship',
    description: 'Invite your team, assign tasks in real time, and watch productivity metrics climb week over week.',
  },
];
