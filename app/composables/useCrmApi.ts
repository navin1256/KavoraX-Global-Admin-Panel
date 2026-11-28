import { useApiClient } from '~/composables/useApiClient'
import type { CrmMetadata } from '~~/server/api/crm'

export const useCrmApi = () => {
  const { internalGet, internalPost } = useApiClient()

  const getMetadata = async (type: 'lead' | 'inquiry', id: string | number): Promise<CrmMetadata | null> => {
    try {
      return await internalGet<CrmMetadata>(`/crm`, { key: `${type}-${id}` })
    } catch (e) {
      return null
    }
  }

  const updateMetadata = async (data: CrmMetadata): Promise<CrmMetadata> => {
    return await internalPost<CrmMetadata>(`/crm`, data)
  }

  return {
    getMetadata,
    updateMetadata
  }
}

