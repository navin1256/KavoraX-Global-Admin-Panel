import { useState, computed } from '#imports'
import type { NavItem, NavGroup } from '~/types/admin'

export const useAdminNav = () => {
  const isMobileNavOpen = useState<boolean>('admin-mobile-nav', () => false)

  const toggleMobileNav = () => {
    isMobileNavOpen.value = !isMobileNavOpen.value
  }

  const closeMobileNav = () => {
    isMobileNavOpen.value = false
  }

  const openMobileNav = () => {
    isMobileNavOpen.value = true
  }

  const navGroups: NavGroup[] = [
    {
      title: 'Overview',
      items: [
        {
          name: 'Dashboard',
          to: '/admin',
          icon: 'LayoutDashboard'
        }
      ]
    },
    {
      title: 'Management',
      items: [
        {
          name: 'Products',
          to: '/admin/products',
          icon: 'Package'
        },
        {
          name: 'Solutions',
          to: '/admin/solutions',
          icon: 'Workflow'
        },
        {
          name: 'Industries',
          to: '/admin/industries',
          icon: 'Building2'
        },
        {
          name: 'Pricing',
          to: '/admin/pricing',
          icon: 'CreditCard'
        },
        {
          name: 'Demo Leads',
          to: '/admin/leads',
          icon: 'Users',
          badge: '44',
          badgeVariant: 'emerald'
        },
        {
          name: 'Contact Inquiries',
          to: '/admin/enquiries',
          icon: 'Mail',
          badge: '18',
          badgeVariant: 'amber'
        },
        {
          name: 'Website Content',
          to: '/admin/content',
          icon: 'FileText'
        },
        {
          name: 'Media Library',
          to: '/admin/media',
          icon: 'Image'
        }
      ]
    },
    {
      title: 'System',
      items: [
        {
          name: 'Settings',
          to: '/admin/settings',
          icon: 'Settings'
        },
        {
          name: 'Help / Docs',
          to: '/admin/settings',
          icon: 'HelpCircle'
        }
      ]
    }
  ]

  const navItems = computed<NavItem[]>(() => navGroups.flatMap(group => group.items))

  return {
    isMobileNavOpen,
    toggleMobileNav,
    closeMobileNav,
    openMobileNav,
    navGroups,
    navItems: navItems.value
  }
}

