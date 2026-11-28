import { defineEventHandler, readBody, getQuery, createError } from 'h3'
import { readDataFile, writeDataFile } from '../utils/storage'

export interface CrmMetadata {
  id: string | number
  type: 'lead' | 'inquiry'
  status?: string
  assignedTo?: string
  notes?: string
  preferredDate?: string
  timeSlot?: string
  updatedAt?: string
  history?: Array<{ action: string; timestamp: string; user: string }>
}

export default defineEventHandler(async (event) => {
  const method = event.node.req.method
  const metadataMap = readDataFile<Record<string, CrmMetadata>>('crm-metadata.json', {})

  if (method === 'GET') {
    const query = getQuery(event)
    const key = query.key as string
    if (key) {
      return metadataMap[key] || null
    }
    return metadataMap
  }

  if (method === 'POST' || method === 'PATCH') {
    const body = await readBody<CrmMetadata>(event)
    if (!body.id || !body.type) {
      throw createError({ statusCode: 400, message: 'ID and type (lead/inquiry) are required.' })
    }

    const key = `${body.type}-${body.id}`
    const existing = metadataMap[key] || {
      id: body.id,
      type: body.type,
      history: []
    }

    const updatedHistory = existing.history || []
    if (body.status && body.status !== existing.status) {
      updatedHistory.unshift({
        action: `Status updated to ${body.status}`,
        timestamp: new Date().toISOString(),
        user: 'Platform Admin'
      })
    }
    if (body.assignedTo && body.assignedTo !== existing.assignedTo) {
      updatedHistory.unshift({
        action: `Assigned to ${body.assignedTo}`,
        timestamp: new Date().toISOString(),
        user: 'Platform Admin'
      })
    }
    if (body.notes && body.notes !== existing.notes) {
      updatedHistory.unshift({
        action: `Internal note added`,
        timestamp: new Date().toISOString(),
        user: 'Platform Admin'
      })
    }

    const updated: CrmMetadata = {
      ...existing,
      ...body,
      updatedAt: new Date().toISOString(),
      history: updatedHistory
    }

    metadataMap[key] = updated
    writeDataFile('crm-metadata.json', metadataMap)
    return updated
  }

  throw createError({ statusCode: 405, message: 'Method Not Allowed' })
})

