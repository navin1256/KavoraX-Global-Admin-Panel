import { ref } from 'vue'
import { useApiClient } from '~/composables/useApiClient'
import type { PricingPlan } from '~/types/admin'

export const usePricingApi = () => {
  const { internalGet, internalPost, internalPut, internalDelete } = useApiClient()
  const plans = ref<PricingPlan[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const fetchPlans = async () => {
    isLoading.value = true
    error.value = null
    try {
      plans.value = await internalGet<PricingPlan[]>('/pricing')
      return plans.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch pricing plans.'
      return []
    } finally {
      isLoading.value = false
    }
  }

  const createPlan = async (plan: Partial<PricingPlan>): Promise<PricingPlan> => {
    const created = await internalPost<PricingPlan>('/pricing', plan)
    plans.value.push(created)
    return created
  }

  const updatePlan = async (plan: PricingPlan): Promise<PricingPlan> => {
    const updated = await internalPut<PricingPlan>('/pricing', plan)
    const index = plans.value.findIndex(p => p.id === plan.id)
    if (index !== -1) {
      plans.value[index] = updated
    }
    return updated
  }

  const deletePlan = async (id: string): Promise<boolean> => {
    await internalDelete('/pricing', { id })
    plans.value = plans.value.filter(p => p.id !== id)
    return true
  }

  return {
    plans,
    isLoading,
    error,
    fetchPlans,
    createPlan,
    updatePlan,
    deletePlan
  }
}

