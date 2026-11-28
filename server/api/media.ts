import { defineEventHandler, readBody, getQuery, createError } from 'h3'
import fs from 'node:fs'
import path from 'node:path'
import { readDataFile, writeDataFile } from '../utils/storage'
import type { MediaItem } from '~/types/admin'

const PUBLIC_IMAGES_DIR = path.resolve(process.cwd(), 'public/images')

const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'med-1',
    name: 'Architectural Workspace',
    fileName: 'architectural-workspace.webp',
    url: '/images/architectural-workspace.webp',
    size: 57884,
    mimeType: 'image/webp',
    dimensions: '1920 × 1080',
    folder: 'Architecture',
    uploadedAt: '2026-10-26',
    usedIn: ['Products Hub', 'Operations Platform']
  },
  {
    id: 'med-2',
    name: 'Executive Briefing',
    fileName: 'executive-briefing.webp',
    url: '/images/executive-briefing.webp',
    size: 63208,
    mimeType: 'image/webp',
    dimensions: '1920 × 1080',
    folder: 'Briefings',
    uploadedAt: '2026-10-26',
    usedIn: ['About Page', 'Telemetry Fabric']
  },
  {
    id: 'med-3',
    name: 'FinTech Headquarters',
    fileName: 'fintech-headquarters.webp',
    url: '/images/fintech-headquarters.webp',
    size: 169628,
    mimeType: 'image/webp',
    dimensions: '1920 × 1080',
    folder: 'Finance',
    uploadedAt: '2026-10-26',
    usedIn: ['Financial Services Vertical', 'Business Analytics']
  },
  {
    id: 'med-4',
    name: 'Global Connectivity',
    fileName: 'global-connectivity.webp',
    url: '/images/global-connectivity.webp',
    size: 228872,
    mimeType: 'image/webp',
    dimensions: '1920 × 1080',
    folder: 'Network',
    uploadedAt: '2026-10-26',
    usedIn: ['Enterprise Connectivity', 'Sovereign Sentry']
  },
  {
    id: 'med-5',
    name: 'Healthcare Diagnostics',
    fileName: 'healthcare-diagnostics.webp',
    url: '/images/healthcare-diagnostics.webp',
    size: 145976,
    mimeType: 'image/webp',
    dimensions: '1920 × 1080',
    folder: 'Healthcare',
    uploadedAt: '2026-10-26',
    usedIn: ['Healthcare Vertical']
  },
  {
    id: 'med-6',
    name: 'Logistics Terminal',
    fileName: 'logistics-terminal.webp',
    url: '/images/logistics-terminal.webp',
    size: 254424,
    mimeType: 'image/webp',
    dimensions: '1920 × 1080',
    folder: 'Logistics',
    uploadedAt: '2026-10-26',
    usedIn: ['Supply Chain Vertical', 'Neural Mesh']
  },
  {
    id: 'med-7',
    name: 'Technology Infrastructure',
    fileName: 'tech-infrastructure.webp',
    url: '/images/tech-infrastructure.webp',
    size: 165666,
    mimeType: 'image/webp',
    dimensions: '1920 × 1080',
    folder: 'Infrastructure',
    uploadedAt: '2026-10-26',
    usedIn: ['Core Platform Engine', 'Public Sector']
  }
]

export default defineEventHandler(async (event) => {
  const method = event.node.req.method
  const mediaList = readDataFile<MediaItem[]>('media.json', INITIAL_MEDIA)

  if (method === 'GET') {
    return mediaList
  }

  if (method === 'POST') {
    const body = await readBody<any>(event)
    
    // Check for base64 file upload or metadata insertion
    if (body.fileData && body.fileName) {
      const allowedExts = ['.png', '.jpg', '.jpeg', '.webp', '.svg']
      const ext = path.extname(body.fileName).toLowerCase()
      if (!allowedExts.includes(ext)) {
        throw createError({ statusCode: 400, message: `Invalid file type. Allowed: ${allowedExts.join(', ')}` })
      }

      // Check file size (max 5MB in base64: ~6.8MB)
      const base64Data = body.fileData.replace(/^data:image\/\w+;base64,/, '')
      const buffer = Buffer.from(base64Data, 'base64')
      if (buffer.length > 5 * 1024 * 1024) {
        throw createError({ statusCode: 400, message: 'File size exceeds maximum 5MB limit.' })
      }

      // Sanitize filename
      const safeName = `${Date.now()}-${body.fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}`
      const targetPath = path.join(PUBLIC_IMAGES_DIR, safeName)
      
      if (!fs.existsSync(PUBLIC_IMAGES_DIR)) {
        fs.mkdirSync(PUBLIC_IMAGES_DIR, { recursive: true })
      }

      fs.writeFileSync(targetPath, buffer)

      const mimeType = body.mimeType || (ext === '.svg' ? 'image/svg+xml' : `image/${ext.replace('.', '')}`)

      const newItem: MediaItem = {
        id: `med-${Date.now()}`,
        name: body.name || body.fileName.replace(/\.[^/.]+$/, ''),
        fileName: safeName,
        url: `/images/${safeName}`,
        size: buffer.length,
        mimeType,
        dimensions: body.dimensions || '1920 × 1080',
        folder: body.folder || 'Uploads',
        uploadedAt: new Date().toISOString().split('T')[0] ?? '',
        usedIn: []
      }

      mediaList.unshift(newItem)
      writeDataFile('media.json', mediaList)
      return newItem
    }

    throw createError({ statusCode: 400, message: 'Invalid media upload payload.' })
  }

  if (method === 'DELETE') {
    const query = getQuery(event)
    const id = query.id as string
    if (!id) {
      throw createError({ statusCode: 400, message: 'Media ID is required for deletion.' })
    }

    const index = mediaList.findIndex(m => m.id === id)
    if (index === -1) {
      throw createError({ statusCode: 404, message: 'Media item not found.' })
    }

    const removed = mediaList.splice(index, 1)[0]
    
    // Optionally delete disk file if generated
    if (removed && removed.fileName && removed.fileName.startsWith('1')) {
      const diskPath = path.join(PUBLIC_IMAGES_DIR, removed.fileName)
      if (fs.existsSync(diskPath)) {
        try {
          fs.unlinkSync(diskPath)
        } catch (e) {
          console.warn('Failed to delete file on disk:', e)
        }
      }
    }

    writeDataFile('media.json', mediaList)
    return { success: true, removedId: id, name: removed ? removed.name : '' }
  }

  throw createError({ statusCode: 405, message: 'Method Not Allowed' })
})

