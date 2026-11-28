import { defineEventHandler, readBody, createError } from 'h3'
import { readDataFile, writeDataFile } from '../utils/storage'
import type { ProductItem } from '~/types/admin'

const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    name: 'KavoraX Core Platform Engine',
    code: 'KX-ENG-01',
    category: 'Core Platform',
    tier: 'Sovereign',
    status: 'Active',
    updatedAt: '2026-10-28',
    description: 'Autonomous microkernel orchestrating cloud compute pipelines with sub-millisecond dispatch.',
    features: ['Real-time telemetry stream', 'Zero-trust cryptographic isolation', 'Auto-scaling vector pipeline'],
    benefits: ['99.999% SLA availability', 'Single pane of glass operations', 'Zero data egress leak risk'],
    imageUrl: '/images/tech-infrastructure.webp',
    seoTitle: 'Core Platform Engine — KavoraX Global',
    seoDescription: 'Enterprise microkernel orchestrating scalable cloud pipelines.'
  },
  {
    id: 'prod-2',
    name: 'Enterprise Vector Mesh Gateway',
    code: 'KX-VEC-04',
    category: 'AI Infrastructure',
    tier: 'Enterprise',
    status: 'Active',
    updatedAt: '2026-10-25',
    description: 'High-throughput embeddings index with low-latency search and federated routing.',
    features: ['HNSW graph indexing', 'Hybrid BM25 + dense search', 'Multi-tenant tenant token partition'],
    benefits: ['10x faster query retrieval', 'Deterministic memory limits', 'Native GPU acceleration'],
    imageUrl: '/images/architectural-workspace.webp',
    seoTitle: 'Enterprise Vector Mesh — KavoraX Global',
    seoDescription: 'High-throughput vector search for autonomous AI agent pipelines.'
  },
  {
    id: 'prod-3',
    name: 'Sovereign Cloud Sentry',
    code: 'KX-SEC-09',
    category: 'Cloud Security',
    tier: 'Sovereign',
    status: 'Active',
    updatedAt: '2026-10-22',
    description: 'Continuous cryptographic perimeter and zero-trust policy engine enforcing RBAC.',
    features: ['Continuous token verification', 'Automated intrusion triage', 'Air-gapped deployment support'],
    benefits: ['Complete SOC2 & GxP compliance', 'Immutable audit logs', 'Zero-overhead policy enforcement'],
    imageUrl: '/images/global-connectivity.webp',
    seoTitle: 'Sovereign Cloud Sentry — KavoraX Global',
    seoDescription: 'Hardened security boundary for mission-critical enterprise workloads.'
  },
  {
    id: 'prod-4',
    name: 'Neural Mesh Edge Gateway',
    code: 'KX-EDG-02',
    category: 'AI Infrastructure',
    tier: 'Enterprise',
    status: 'Draft',
    updatedAt: '2026-10-18',
    description: 'Edge distributed agent coordination network for localized autonomous operations.',
    features: ['Offline edge sync', 'P2P consensus engine', 'Low-power ARM optimization'],
    benefits: ['Resilient to WAN disconnects', 'Local caching', 'Near-zero roundtrip latency'],
    imageUrl: '/images/logistics-terminal.webp',
    seoTitle: 'Neural Mesh Edge Gateway — KavoraX Global',
    seoDescription: 'Autonomous edge mesh connecting distributed retail and industrial endpoints.'
  },
  {
    id: 'prod-5',
    name: 'Telemetry & Observability Fabric',
    code: 'KX-TEL-11',
    category: 'Core Platform',
    tier: 'Core',
    status: 'Active',
    updatedAt: '2026-10-15',
    description: 'Real-time telemetry aggregator with OpenTelemetry compliance and live PostgreSQL persistence.',
    features: ['OpenTelemetry ingestion', 'Automated anomaly detection', 'Configurable retention policies'],
    benefits: ['Sub-second alert notification', 'Cost-effective long-term cold storage', 'Unified metrics & traces'],
    imageUrl: '/images/executive-briefing.webp',
    seoTitle: 'Telemetry & Observability — KavoraX Global',
    seoDescription: 'Full-stack enterprise observability and telemetry stream.'
  }
]

export default defineEventHandler(async (event) => {
  const method = event.node.req.method
  const products = readDataFile<ProductItem[]>('products.json', DEFAULT_PRODUCTS)

  if (method === 'GET') {
    return products
  }

  if (method === 'POST') {
    const body = await readBody<Partial<ProductItem>>(event)
    if (!body.name || !body.code) {
      throw createError({ statusCode: 400, message: 'Product name and SKU code are required.' })
    }

    const newProduct: ProductItem = {
      id: `prod-${Date.now()}`,
      name: body.name.trim(),
      code: body.code.trim().toUpperCase(),
      category: body.category || 'Core Platform',
      tier: (body.tier as any) || 'Enterprise',
      status: (body.status as any) || 'Active',
      updatedAt: new Date().toISOString().split('T')[0] ?? '',
      description: body.description?.trim() || '',
      features: body.features || [],
      benefits: body.benefits || [],
      imageUrl: body.imageUrl || '/images/tech-infrastructure.webp',
      seoTitle: body.seoTitle || `${body.name} — KavoraX Global`,
      seoDescription: body.seoDescription || body.description
    }

    products.unshift(newProduct)
    writeDataFile('products.json', products)
    return newProduct
  }

  if (method === 'PUT') {
    const body = await readBody<ProductItem>(event)
    if (!body.id) {
      throw createError({ statusCode: 400, message: 'Product ID is required for update.' })
    }

    const index = products.findIndex(p => p.id === body.id)
    if (index === -1) {
      throw createError({ statusCode: 404, message: 'Product not found.' })
    }

    products[index] = {
      ...products[index],
      ...body,
      updatedAt: new Date().toISOString().split('T')[0] ?? ''
    }

    writeDataFile('products.json', products)
    return products[index]
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    const id = query.id as string
    if (!id) {
      throw createError({ statusCode: 400, message: 'Product ID is required for deletion.' })
    }

    const index = products.findIndex(p => p.id === id)
    if (index === -1) {
      throw createError({ statusCode: 404, message: 'Product not found.' })
    }

    const removed = products.splice(index, 1)[0]
    writeDataFile('products.json', products)
    return { success: true, removedId: id, name: removed ? removed.name : '' }
  }

  throw createError({ statusCode: 405, message: 'Method Not Allowed' })
})

