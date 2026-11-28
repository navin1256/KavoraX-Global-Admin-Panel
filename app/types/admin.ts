export interface NavItem {
  name: string
  to: string
  icon: string
  badge?: string
  badgeVariant?: 'emerald' | 'amber' | 'slate'
}

export interface NavGroup {
  title: string
  items: NavItem[]
}

export interface StatMetric {
  id: string
  label: string
  value: string
  change?: string
  trend?: 'up' | 'down' | 'neutral'
  icon: string
  description?: string
}

export interface ActivityItem {
  id: string
  action: string
  target: string
  user: string
  timeAgo: string
  type: 'product' | 'solution' | 'enquiry' | 'content' | 'system'
  timestamp?: string
}

export interface ProductItem {
  id: string
  name: string
  code: string
  category: string
  tier: 'Core' | 'Enterprise' | 'Sovereign' | 'Enterprise Standard' | 'Mission Critical' | 'Sovereign Cloud' | 'Developer Sandbox' | string
  status: 'Active' | 'Draft' | 'Archived'
  updatedAt: string
  description: string
  features?: string[]
  benefits?: string[]
  imageUrl?: string
  seoTitle?: string
  seoDescription?: string
}

export interface SolutionItem {
  id: string
  title: string
  slug: string
  targetSector: string
  deploymentModel: 'Dedicated Cloud' | 'Hybrid Edge' | 'On-Premises' | 'Multi-Region'
  status: 'Active' | 'Draft' | 'In Review'
  lastModified: string
  updatedAt?: string
  overview: string
  features?: string[]
  benefits?: string[]
  associatedIndustries?: string[]
  imageUrl?: string
}

export interface IndustryItem {
  id: string
  name: string
  verticalCode: string
  complianceStandard: string
  compliance?: string
  activePlaybooks: number
  status: 'Active' | 'Under Review'
  description?: string
  associatedSolutions?: string[]
  associatedProducts?: string[]
  imageUrl?: string
}

export interface PricingPlan {
  id: string
  name: string
  tagline: string
  badge?: string
  price: string
  interval: string
  targetAudience: string
  features: string[]
  status: 'Active' | 'Custom Only'
  latency?: string
  concurrency?: string
  governance?: string
  deployment?: string
}

export interface EnquiryItem {
  id: string
  requesterName: string
  organization: string
  email: string
  interest: string
  date: string
  status: 'New' | 'In Review' | 'Responded' | 'Archived'
  priority: 'High' | 'Normal'
  message: string
  assignedTo?: string
  notes?: string
}

export interface ContentPageItem {
  id: string
  title: string
  slug: string
  path: string
  lastUpdated: string
  status: 'Published' | 'Draft' | 'Scheduled'
  sectionsCount: number
  headline?: string
  subline?: string
  metaTitle?: string
  metaDescription?: string
}

export interface MediaItem {
  id: string
  name: string
  fileName: string
  url: string
  size: number
  mimeType: string
  format?: string
  dimensions?: string
  folder?: string
  uploadedAt: string
  usedIn?: string[]
}
