import { ref } from 'vue'
import { useApiClient } from '~/composables/useApiClient'
import type { IndustryItem } from '~/types/admin'

export const useIndustriesApi = () => {
  const { internalGet, internalPost, internalPut, internalDelete } = useApiClient()
  const industries = ref<IndustryItem[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const fetchIndustries = async () => {
    isLoading.value = true
    error.value = null
    try {
      industries.value = await internalGet<IndustryItem[]>('/industries')
      return industries.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch industries.'
      return []
    } finally {
      isLoading.value = false
    }
  }

  const createIndustry = async (industry: Partial<IndustryItem>): Promise<IndustryItem> => {
    const created = await internalPost<IndustryItem>('/industries', industry)
    industries.value.unshift(created)
    return created
  }

  const updateIndustry = async (industry: IndustryItem): Promise<IndustryItem> => {
    const updated = await internalPut<IndustryItem>('/industries', industry)
    const index = industries.value.findIndex(i => i.id === industry.id)
    if (index !== -1) {
      industries.value[index] = updated
    }
    return updated
  }

  const deleteIndustry = async (id: string): Promise<boolean> => {
    await internalDelete('/industries', { id })
    industries.value = industries.value.filter(i => i.id !== id)
    return true
  }

  const toggleStatus = async (id: string): Promise<IndustryItem | null> => {
    const item = industries.value.find(i => i.id === id)
    if (!item) return null
    const newStatus = item.status === 'Active' ? 'Under Review' : 'Active'
    return await updateIndustry({ ...item, status: newStatus })
  }

  return {
    industries,
    isLoading,
    error,
    fetchIndustries,
    createIndustry,
    updateIndustry,
    deleteIndustry,
    toggleStatus
  }
}

