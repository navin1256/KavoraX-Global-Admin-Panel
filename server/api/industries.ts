import { defineEventHandler, readBody, getQuery, createError } from 'h3'
import { readDataFile, writeDataFile } from '../utils/storage'
import type { IndustryItem } from '~/types/admin'

const DEFAULT_INDUSTRIES: IndustryItem[] = [
  {
    id: 'ind-1',
    name: 'Financial Services & FinTech',
    verticalCode: 'BFSI-01',
    complianceStandard: 'PCI-DSS v4.0 / SOC2 Type II',
    activePlaybooks: 12,
    status: 'Active',
    description: 'High-throughput transactional integrity, cryptographic tokenization, and audited regulatory reporting for modern financial institutions.',
    associatedSolutions: ['Business Analytics & Intelligence', 'Sovereign Cloud & Security Mesh'],
    associatedProducts: ['KX-ENG-01', 'KX-SEC-09'],
    imageUrl: '/images/fintech-headquarters.webp'
  },
  {
    id: 'ind-2',
    name: 'Healthcare & Life Sciences',
    verticalCode: 'HLTH-03',
    complianceStandard: 'HIPAA / HITECH / GxP',
    activePlaybooks: 8,
    status: 'Active',
    description: 'De-identified patient telemetry streams, deterministic clinical trial analytics, and zero-trust data compartmentalization.',
    associatedSolutions: ['Operations Platform', 'Business Analytics & Intelligence'],
    associatedProducts: ['KX-VEC-04', 'KX-TEL-11'],
    imageUrl: '/images/healthcare-diagnostics.webp'
  },
  {
    id: 'ind-3',
    name: 'Supply Chain & Logistics',
    verticalCode: 'LOG-07',
    complianceStandard: 'ISO 28000 / C-TPAT',
    activePlaybooks: 15,
    status: 'Active',
    description: 'Multi-terminal freight synchronization, real-time inventory tracking, and distributed route intelligence.',
    associatedSolutions: ['Operations Platform', 'Enterprise Connectivity & Integration'],
    associatedProducts: ['KX-INV-02', 'KX-POS-01'],
    imageUrl: '/images/logistics-terminal.webp'
  },
  {
    id: 'ind-4',
    name: 'Retail & Enterprise Commerce',
    verticalCode: 'RETL-02',
    complianceStandard: 'GDPR / CCPA / ISO 27001',
    activePlaybooks: 18,
    status: 'Active',
    description: 'Omnichannel inventory reconciliation, low-latency POS transaction routing, and customer loyalty telemetry.',
    associatedSolutions: ['Operations Platform'],
    associatedProducts: ['KX-POS-01', 'KX-INV-02'],
    imageUrl: '/images/architectural-workspace.webp'
  },
  {
    id: 'ind-5',
    name: 'Government & Public Infrastructure',
    verticalCode: 'GOV-09',
    complianceStandard: 'FedRAMP High / StateRAMP',
    activePlaybooks: 6,
    status: 'Active',
    description: 'Sovereign public cloud enclaves, air-gapped identity verification, and multi-agency secure communication protocols.',
    associatedSolutions: ['Sovereign Cloud & Security Mesh', 'Enterprise Connectivity & Integration'],
    associatedProducts: ['KX-SEC-09', 'KX-ENG-01'],
    imageUrl: '/images/tech-infrastructure.webp'
  }
]

export default defineEventHandler(async (event) => {
  const method = event.node.req.method
  const industries = readDataFile<IndustryItem[]>('industries.json', DEFAULT_INDUSTRIES)

  if (method === 'GET') {
    return industries
  }

  if (method === 'POST') {
    const body = await readBody<Partial<IndustryItem>>(event)
    if (!body.name || !body.verticalCode) {
      throw createError({ statusCode: 400, message: 'Industry name and vertical code are required.' })
    }

    const newIndustry: IndustryItem = {
      id: `ind-${Date.now()}`,
      name: body.name.trim(),
      verticalCode: body.verticalCode.trim().toUpperCase(),
      complianceStandard: body.complianceStandard || 'ISO 27001',
      activePlaybooks: Number(body.activePlaybooks) || 1,
      status: (body.status as any) || 'Active',
      description: body.description?.trim() || '',
      associatedSolutions: body.associatedSolutions || [],
      associatedProducts: body.associatedProducts || [],
      imageUrl: body.imageUrl || '/images/global-connectivity.webp'
    }

    industries.unshift(newIndustry)
    writeDataFile('industries.json', industries)
    return newIndustry
  }

  if (method === 'PUT') {
    const body = await readBody<IndustryItem>(event)
    if (!body.id) {
      throw createError({ statusCode: 400, message: 'Industry ID is required for update.' })
    }

    const index = industries.findIndex(i => i.id === body.id)
    if (index === -1) {
      throw createError({ statusCode: 404, message: 'Industry not found.' })
    }

    industries[index] = {
      ...industries[index],
      ...body
    }

    writeDataFile('industries.json', industries)
    return industries[index]
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    const id = query.id as string
    if (!id) {
      throw createError({ statusCode: 400, message: 'Industry ID is required for deletion.' })
    }

    const index = industries.findIndex(i => i.id === id)
    if (index === -1) {
      throw createError({ statusCode: 404, message: 'Industry not found.' })
    }

    const removed = industries.splice(index, 1)[0]
    writeDataFile('industries.json', industries)
    return { success: true, removedId: id, name: removed ? removed.name : '' }
  }

  throw createError({ statusCode: 405, message: 'Method Not Allowed' })
})

