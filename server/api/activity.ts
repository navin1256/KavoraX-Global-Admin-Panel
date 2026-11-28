import { defineEventHandler, readBody } from 'h3'
import { readDataFile, writeDataFile } from '../utils/storage'
import type { ActivityItem } from '~/types/admin'

const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'ACT-201',
    action: 'received enterprise demo request from',
    target: 'Acme Federal Cloud Corp',
    user: 'Inbound Portal',
    timeAgo: '14 minutes ago',
    type: 'enquiry',
    timestamp: new Date(Date.now() - 14 * 60 * 1000).toISOString()
  },
  {
    id: 'ACT-200',
    action: 'scheduled solution briefing with',
    target: 'Apex Global Logistics Corp',
    user: 'Platform Admin',
    timeAgo: '42 minutes ago',
    type: 'solution',
    timestamp: new Date(Date.now() - 42 * 60 * 1000).toISOString()
  },
  {
    id: 'ACT-199',
    action: 'updated SKU parameters on',
    target: 'KavoraX Core Platform Engine',
    user: 'Platform Admin',
    timeAgo: '2 hours ago',
    type: 'product',
    timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString()
  },
  {
    id: 'ACT-198',
    action: 'published updated content section on',
    target: 'Homepage Hero & Telemetry Metrics',
    user: 'Content Editor',
    timeAgo: '4 hours ago',
    type: 'content',
    timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString()
  },
  {
    id: 'ACT-197',
    action: 'verified PostgreSQL database synchronization for',
    target: 'Production Telemetry Cluster',
    user: 'System Monitor',
    timeAgo: '6 hours ago',
    type: 'system',
    timestamp: new Date(Date.now() - 6 * 3600 * 1000).toISOString()
  }
]

export default defineEventHandler(async (event) => {
  const method = event.node.req.method
  const activities = readDataFile<ActivityItem[]>('activity.json', INITIAL_ACTIVITIES)

  if (method === 'GET') {
    return activities
  }

  if (method === 'POST') {
    const body = await readBody<Partial<ActivityItem>>(event)
    const newActivity: ActivityItem = {
      id: `ACT-${Date.now().toString().slice(-4)}`,
      action: body.action || 'performed administrative update on',
      target: body.target || 'System',
      user: body.user || 'Platform Admin',
      timeAgo: 'Just now',
      type: body.type || 'system',
      timestamp: new Date().toISOString()
    }

    activities.unshift(newActivity)
    if (activities.length > 50) activities.pop()
    writeDataFile('activity.json', activities)
    return newActivity
  }
})

