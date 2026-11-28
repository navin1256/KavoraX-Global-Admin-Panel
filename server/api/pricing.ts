import { defineEventHandler, readBody, getQuery, createError } from 'h3'
import { readDataFile, writeDataFile } from '../utils/storage'
import type { PricingPlan } from '~/types/admin'

const DEFAULT_PLANS: PricingPlan[] = [
  {
    id: 'tier-1',
    name: 'Departmental Foundation',
    tagline: 'Focused Scale for Independent Business Units',
    badge: 'Focused Scale',
    price: 'Custom Scope',
    interval: 'Annual Engagement',
    targetAudience: 'Single business units coordinating discrete operational workflows.',
    latency: '< 15ms Regional',
    concurrency: 'Standard Tier (10,000 req/s)',
    governance: 'Role-Based Access (RBAC) & Single IdP',
    deployment: 'Single-Cluster Dedicated VPC / SaaS',
    features: [
      'Core Operations Platform workflow routing',
      'Automated handoff & task tracking',
      'Standard telemetry dashboard & export',
      'Single Identity Provider (IdP) integration',
      'Business hours SLA support (99.9%)'
    ],
    status: 'Active'
  },
  {
    id: 'tier-2',
    name: 'Cross-Enterprise Operations',
    tagline: 'Multi-Department Scale with Live Telemetry',
    badge: 'Most Popular',
    price: 'Custom Scope',
    interval: 'Annual Engagement',
    targetAudience: 'Multi-department enterprises synchronizing operations and cloud toolchains.',
    latency: '< 6ms Multi-Region',
    concurrency: 'High Concurrency Active-Active (50,000 req/s)',
    governance: 'Zero-Trust Token Enforced & SOC2 Audit',
    deployment: 'Multi-Region High Availability Cluster',
    features: [
      'Everything in Departmental Foundation',
      'Cross-functional automated pipeline coordination',
      'Real-time streaming telemetry with anomaly flags',
      'Enterprise Vector Mesh gateway access',
      'Dedicated Customer Success Architect',
      '24/7 mission-critical SLA (99.99%)'
    ],
    status: 'Active'
  },
  {
    id: 'tier-3',
    name: 'Global Distributed Grid',
    tagline: 'Mission-Critical Scale for Sovereign Enterprises',
    badge: 'Mission-Critical',
    price: 'Custom Scope',
    interval: 'Multi-Year Contract',
    targetAudience: 'Multinational or sovereign entities requiring air-gapped support & custom protocol bridges.',
    latency: 'Sub-millisecond Edge Mesh',
    concurrency: 'Federated Global Mesh (Unlimited)',
    governance: 'Cryptographic Audit Trails & GxP/FedRAMP',
    deployment: 'Sovereign Cloud / Hybrid On-Premises Enclave',
    features: [
      'Everything in Cross-Enterprise Operations',
      'Air-gapped and hybrid on-premises deployments',
      'Sovereign cryptographic sentry & HSM keys',
      'Custom ERP & proprietary protocol bridges',
      'Direct engineering team escalation channel',
      'Financial penalty-backed 99.999% SLA'
    ],
    status: 'Active'
  }
]

export default defineEventHandler(async (event) => {
  const method = event.node.req.method
  const plans = readDataFile<PricingPlan[]>('pricing.json', DEFAULT_PLANS)

  if (method === 'GET') {
    return plans
  }

  if (method === 'POST') {
    const body = await readBody<Partial<PricingPlan>>(event)
    if (!body.name) {
      throw createError({ statusCode: 400, message: 'Pricing plan name is required.' })
    }

    const newPlan: PricingPlan = {
      id: `tier-${Date.now()}`,
      name: body.name.trim(),
      tagline: body.tagline?.trim() || 'Enterprise Tier',
      badge: body.badge?.trim() || '',
      price: body.price?.trim() || 'Custom Scope',
      interval: body.interval?.trim() || 'Annual Engagement',
      targetAudience: body.targetAudience?.trim() || '',
      latency: body.latency?.trim() || '< 10ms',
      concurrency: body.concurrency?.trim() || 'Enterprise Concurrency',
      governance: body.governance?.trim() || 'Role-Based Access Control',
      deployment: body.deployment?.trim() || 'Dedicated Cloud',
      features: body.features || [],
      status: (body.status as any) || 'Active'
    }

    plans.push(newPlan)
    writeDataFile('pricing.json', plans)
    return newPlan
  }

  if (method === 'PUT') {
    const body = await readBody<PricingPlan>(event)
    if (!body.id) {
      throw createError({ statusCode: 400, message: 'Plan ID is required for update.' })
    }

    const index = plans.findIndex(p => p.id === body.id)
    if (index === -1) {
      throw createError({ statusCode: 404, message: 'Plan not found.' })
    }

    plans[index] = {
      ...plans[index],
      ...body
    }

    writeDataFile('pricing.json', plans)
    return plans[index]
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    const id = query.id as string
    if (!id) {
      throw createError({ statusCode: 400, message: 'Plan ID is required for deletion.' })
    }

    const index = plans.findIndex(p => p.id === id)
    if (index === -1) {
      throw createError({ statusCode: 404, message: 'Plan not found.' })
    }

    const removed = plans.splice(index, 1)[0]
    writeDataFile('pricing.json', plans)
    return { success: true, removedId: id, name: removed ? removed.name : '' }
  }

  throw createError({ statusCode: 405, message: 'Method Not Allowed' })
})

