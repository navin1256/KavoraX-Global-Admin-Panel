import { ref } from 'vue'
import { useApiClient } from '~/composables/useApiClient'
import type { ActivityItem } from '~/types/admin'

export const useActivityApi = () => {
  const { internalGet, internalPost } = useApiClient()
  const activities = ref<ActivityItem[]>([])
  const isLoading = ref(false)

  const fetchActivities = async () => {
    isLoading.value = true
    try {
      activities.value = await internalGet<ActivityItem[]>('/activity')
      return activities.value
    } catch (e) {
      return []
    } finally {
      isLoading.value = false
    }
  }

  const logActivity = async (action: string, target: string, type: ActivityItem['type'], user: string = 'Platform Admin') => {
    try {
      const item = await internalPost<ActivityItem>('/activity', { action, target, type, user })
      activities.value.unshift(item)
      return item
    } catch (e) {
      console.warn('Failed to log administrative activity:', e)
      return null
    }
  }

  return {
    activities,
    isLoading,
    fetchActivities,
    logActivity
  }
}

