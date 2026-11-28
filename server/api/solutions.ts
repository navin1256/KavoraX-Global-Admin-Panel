import { defineEventHandler, readBody, getQuery, createError } from 'h3'
import { readDataFile, writeDataFile } from '../utils/storage'
import type { SolutionItem } from '~/types/admin'

const DEFAULT_SOLUTIONS: SolutionItem[] = [
  {
    id: 'sol-1',
    title: 'Operations Platform',
    slug: 'operations-platform',
    targetSector: 'Core Operations',
    deploymentModel: 'Multi-Region',
    status: 'Active',
    lastModified: '2026-10-28',
    overview: 'Engineered to streamline business workflows, eliminate operational friction, and coordinate mission-critical activities across distributed teams.',
    features: ['Workflow automation', 'Cross-functional handoffs', 'Policy-governed task execution', 'Live telemetry monitoring'],
    benefits: ['40% reduction in operational friction', 'Unified visibility across departments', 'Zero manual spreadsheet reconciliations'],
    associatedIndustries: ['Supply Chain & Logistics', 'Retail & Enterprise Commerce'],
    imageUrl: '/images/architectural-workspace.webp'
  },
  {
    id: 'sol-2',
    title: 'Business Analytics & Intelligence',
    slug: 'business-analytics',
    targetSector: 'Intelligence & Reporting',
    deploymentModel: 'Dedicated Cloud',
    status: 'Active',
    lastModified: '2026-10-25',
    overview: 'Unified telemetry aggregator turning unstructured distributed operational data into actionable executive insights with real-time dashboards.',
    features: ['Automated trend forecasts', 'Custom KPI aggregation', 'Row-level access controls', 'Direct SQL & REST export'],
    benefits: ['Real-time executive decision intelligence', 'Historical multi-year trend analysis', 'Proactive bottleneck discovery'],
    associatedIndustries: ['Financial Services & FinTech', 'Healthcare & Life Sciences'],
    imageUrl: '/images/fintech-headquarters.webp'
  },
  {
    id: 'sol-3',
    title: 'Enterprise Connectivity & Integration',
    slug: 'enterprise-connectivity',
    targetSector: 'Infrastructure & APIs',
    deploymentModel: 'Hybrid Edge',
    status: 'Active',
    lastModified: '2026-10-20',
    overview: 'Secure protocol bridge interconnecting legacy ERP systems, modern cloud pipelines, and distributed edge sensors into a cohesive data fabric.',
    features: ['Sub-millisecond data routing', 'Built-in schema validation', 'High availability active-active clustering', 'Zero-trust mTLS encryption'],
    benefits: ['Seamless migration from legacy monoliths', 'Elimination of point-to-point spaghetti code', 'Automated retry and dead-letter queues'],
    associatedIndustries: ['Supply Chain & Logistics', 'Government & Public Infrastructure'],
    imageUrl: '/images/global-connectivity.webp'
  },
  {
    id: 'sol-4',
    title: 'Sovereign Cloud & Security Mesh',
    slug: 'sovereign-cloud',
    targetSector: 'Security & Compliance',
    deploymentModel: 'On-Premises',
    status: 'Active',
    lastModified: '2026-10-15',
    overview: 'Isolated cryptographic enclave for highly regulated environments requiring full data residency, air-gapped support, and continuous auditability.',
    features: ['Air-gapped operation support', 'Cryptographic hardware keys (HSM)', 'Automated audit trail generation', 'Sovereign data fencing'],
    benefits: ['Guaranteed jurisdictional sovereignty', 'Exceeds SOC2 Type II & ISO 27001 requirements', 'Immutable non-repudiation records'],
    associatedIndustries: ['Financial Services & FinTech', 'Government & Public Infrastructure'],
    imageUrl: '/images/tech-infrastructure.webp'
  }
]

export default defineEventHandler(async (event) => {
  const method = event.node.req.method
  const solutions = readDataFile<SolutionItem[]>('solutions.json', DEFAULT_SOLUTIONS)

  if (method === 'GET') {
    return solutions
  }

  if (method === 'POST') {
    const body = await readBody<Partial<SolutionItem>>(event)
    if (!body.title) {
      throw createError({ statusCode: 400, message: 'Solution title is required.' })
    }

    const newSolution: SolutionItem = {
      id: `sol-${Date.now()}`,
      title: body.title.trim(),
      slug: (body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).replace(/^-|-$/g, ''),
      targetSector: body.targetSector || 'General Enterprise',
      deploymentModel: (body.deploymentModel as any) || 'Dedicated Cloud',
      status: (body.status as any) || 'Active',
      lastModified: new Date().toISOString().split('T')[0] ?? '',
      overview: body.overview?.trim() || '',
      features: body.features || [],
      benefits: body.benefits || [],
      associatedIndustries: body.associatedIndustries || [],
      imageUrl: body.imageUrl || '/images/architectural-workspace.webp'
    }

    solutions.unshift(newSolution)
    writeDataFile('solutions.json', solutions)
    return newSolution
  }

  if (method === 'PUT') {
    const body = await readBody<SolutionItem>(event)
    if (!body.id) {
      throw createError({ statusCode: 400, message: 'Solution ID is required for update.' })
    }

    const index = solutions.findIndex(s => s.id === body.id)
    if (index === -1) {
      throw createError({ statusCode: 404, message: 'Solution not found.' })
    }

    solutions[index] = {
      ...solutions[index],
      ...body,
      lastModified: new Date().toISOString().split('T')[0] ?? ''
    }

    writeDataFile('solutions.json', solutions)
    return solutions[index]
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    const id = query.id as string
    if (!id) {
      throw createError({ statusCode: 400, message: 'Solution ID is required for deletion.' })
    }

    const index = solutions.findIndex(s => s.id === id)
    if (index === -1) {
      throw createError({ statusCode: 404, message: 'Solution not found.' })
    }

    const removed = solutions.splice(index, 1)[0]
    writeDataFile('solutions.json', solutions)
    return { success: true, removedId: id, title: removed ? removed.title : '' }
  }

  throw createError({ statusCode: 405, message: 'Method Not Allowed' })
})

