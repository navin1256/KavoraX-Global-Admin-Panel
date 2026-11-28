import { ref } from 'vue'
import { useApiClient } from '~/composables/useApiClient'
import type { SolutionItem } from '~/types/admin'

export const useSolutionsApi = () => {
  const { internalGet, internalPost, internalPut, internalDelete } = useApiClient()
  const solutions = ref<SolutionItem[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const fetchSolutions = async () => {
    isLoading.value = true
    error.value = null
    try {
      solutions.value = await internalGet<SolutionItem[]>('/solutions')
      return solutions.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch solutions.'
      return []
    } finally {
      isLoading.value = false
    }
  }

  const createSolution = async (solution: Partial<SolutionItem>): Promise<SolutionItem> => {
    const created = await internalPost<SolutionItem>('/solutions', solution)
    solutions.value.unshift(created)
    return created
  }

  const updateSolution = async (solution: SolutionItem): Promise<SolutionItem> => {
    const updated = await internalPut<SolutionItem>('/solutions', solution)
    const index = solutions.value.findIndex(s => s.id === solution.id)
    if (index !== -1) {
      solutions.value[index] = updated
    }
    return updated
  }

  const deleteSolution = async (id: string): Promise<boolean> => {
    await internalDelete('/solutions', { id })
    solutions.value = solutions.value.filter(s => s.id !== id)
    return true
  }

  const toggleStatus = async (id: string): Promise<SolutionItem | null> => {
    const item = solutions.value.find(s => s.id === id)
    if (!item) return null
    const newStatus = item.status === 'Active' ? 'Draft' : 'Active'
    return await updateSolution({ ...item, status: newStatus })
  }

  return {
    solutions,
    isLoading,
    error,
    fetchSolutions,
    createSolution,
    updateSolution,
    deleteSolution,
    toggleStatus
  }
}

