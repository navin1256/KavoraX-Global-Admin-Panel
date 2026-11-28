import { defineEventHandler, readBody, createError } from 'h3'
import { readDataFile, writeDataFile } from '../utils/storage'

export interface WebsiteSectionContent {
  id: string
  title: string
  slug: string
  path: string
  status: 'Published' | 'Draft' | 'Scheduled'
  lastUpdated: string
  headline: string
  subline: string
  ctaText: string
  ctaLink: string
  metaTitle: string
  metaDescription: string
  contentFields: Record<string, string>
}

const DEFAULT_CONTENT: Record<string, WebsiteSectionContent> = {
  home: {
    id: 'sec-home',
    title: 'Homepage',
    slug: 'home',
    path: '/',
    status: 'Published',
    lastUpdated: '2026-10-28',
    headline: 'Enterprise Cloud Solutions and Business Infrastructure',
    subline: 'Build, deploy, and manage scalable cloud applications and business services with security, high reliability, and dedicated support.',
    ctaText: 'Schedule a Demo',
    ctaLink: '/demo',
    metaTitle: 'KavoraX Global | Enterprise Cloud Systems',
    metaDescription: 'Secure cloud infrastructure, enterprise software, and scalable technology solutions for modern businesses.',
    contentFields: {
      heroBadge: 'Enterprise Platform',
      proofStat1: '99.9% Uptime',
      proofStat2: 'Global Edge Network',
      proofStat3: '24/7 Enterprise Support',
      proofStat4: 'Full Data Encryption'
    }
  },
  about: {
    id: 'sec-about',
    title: 'About Page',
    slug: 'about',
    path: '/about',
    status: 'Published',
    lastUpdated: '2026-10-25',
    headline: 'Building Reliable Technology for Modern Businesses',
    subline: 'We help organizations scale operations with robust cloud platforms, data management, and dedicated engineering support.',
    ctaText: 'Learn More',
    ctaLink: '/contact',
    metaTitle: 'About Us | KavoraX Global',
    metaDescription: 'Learn about KavoraX Global, our mission, leadership, and enterprise technology services.',
    contentFields: {
      teamStat: '150+ Engineers',
      countriesStat: '28 Countries',
      certifications: 'ISO 27001, SOC 2 Type II, GDPR'
    }
  },
  products: {
    id: 'sec-products',
    title: 'Products Page',
    slug: 'products',
    path: '/products',
    status: 'Published',
    lastUpdated: '2026-10-20',
    headline: 'Enterprise Products & Cloud Infrastructure',
    subline: 'Explore our complete suite of cloud services, business analytics, and automation tools designed for reliability and scale.',
    ctaText: 'View Documentation',
    ctaLink: '/docs',
    metaTitle: 'Products & Platforms | KavoraX Global',
    metaDescription: 'Browse enterprise products including core platforms, analytics, and security tools.',
    contentFields: {
      featuredCategory: 'Core Platform',
      productCount: '12 Active Services'
    }
  },
  solutions: {
    id: 'sec-solutions',
    title: 'Solutions Page',
    slug: 'solutions',
    path: '/solutions',
    status: 'Published',
    lastUpdated: '2026-10-22',
    headline: 'Industry Solutions Tailored to Your Needs',
    subline: 'Explore specialized deployment architectures designed for financial services, healthcare, logistics, and government sectors.',
    ctaText: 'Explore Solutions',
    ctaLink: '/solutions',
    metaTitle: 'Solutions Architecture | KavoraX Global',
    metaDescription: 'Deploy pre-configured architectures for multi-cloud, on-premises, and hybrid enterprise environments.',
    contentFields: {
      primaryVertical: 'Financial Services & Public Sector',
      complianceLevel: 'Enterprise Tier'
    }
  },
  pricing: {
    id: 'sec-pricing',
    title: 'Pricing Page',
    slug: 'pricing',
    path: '/pricing',
    status: 'Published',
    lastUpdated: '2026-10-27',
    headline: 'Simple, Transparent Pricing',
    subline: 'Choose the right plan for your business with clear terms, predictable costs, and flexible billing options.',
    ctaText: 'Contact Sales',
    ctaLink: '/contact',
    metaTitle: 'Pricing Plans | KavoraX Global',
    metaDescription: 'Transparent pricing for enterprise cloud infrastructure and dedicated support plans.',
    contentFields: {
      annualDiscount: '20% Annual Discount',
      trialPeriod: '14-Day Free Evaluation'
    }
  },
  contact: {
    id: 'sec-contact',
    title: 'Contact Page',
    slug: 'contact',
    path: '/contact',
    status: 'Published',
    lastUpdated: '2026-10-29',
    headline: 'Get in Touch with Our Team',
    subline: 'Speak with our enterprise solutions team to learn more about our platform, services, and integration options.',
    ctaText: 'Send Message',
    ctaLink: '#contact-form',
    metaTitle: 'Contact Sales & Support | KavoraX Global',
    metaDescription: 'Reach KavoraX Global for enterprise sales inquiries, partnerships, and technical support.',
    contentFields: {
      supportEmail: 'support@kavorax.com',
      salesEmail: 'sales@kavorax.com',
      officeHours: 'Monday – Friday, 8:00 AM – 6:00 PM'
    }
  },
  demo: {
    id: 'sec-demo',
    title: 'Demo Request Page',
    slug: 'demo',
    path: '/demo',
    status: 'Published',
    lastUpdated: '2026-10-29',
    headline: 'Schedule a Platform Demo',
    subline: 'Experience KavoraX in action with a guided walkthrough tailored to your organization’s technical and business goals.',
    ctaText: 'Book Walkthrough',
    ctaLink: '#demo-booking-form',
    metaTitle: 'Book a Live Demo | KavoraX Global',
    metaDescription: 'Schedule a tailored walkthrough with a solutions architect.',
    contentFields: {
      demoDuration: '30 Minutes',
      presenterRole: 'Senior Solutions Engineer'
    }
  }
}

export default defineEventHandler(async (event) => {
  const method = event.method

  if (method === 'GET') {
    const stored = readDataFile<Record<string, WebsiteSectionContent>>('content.json', DEFAULT_CONTENT)
    return Object.values(stored)
  }

  if (method === 'PUT') {
    const body = await readBody<WebsiteSectionContent>(event)
    if (!body || !body.slug) {
      throw createError({ statusCode: 400, message: 'Valid section with slug required' })
    }

    const current = readDataFile<Record<string, WebsiteSectionContent>>('content.json', DEFAULT_CONTENT)
    body.lastUpdated = new Date().toISOString().slice(0, 10)
    current[body.slug] = body
    writeDataFile('content.json', current)
    return body
  }

  throw createError({ statusCode: 405, message: 'Method Not Allowed' })
})
