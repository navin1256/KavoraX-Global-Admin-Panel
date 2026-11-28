import { ref } from 'vue'
import { useApiClient } from '~/composables/useApiClient'
import type { WebsiteSectionContent } from '~~/server/api/content'

export const useContentApi = () => {
  const { internalGet, internalPut } = useApiClient()
  const sections = ref<WebsiteSectionContent[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const fetchContent = async () => {
    isLoading.value = true
    error.value = null
    try {
      sections.value = await internalGet<WebsiteSectionContent[]>('/content')
      return sections.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch content sections.'
      return []
    } finally {
      isLoading.value = false
    }
  }

  const updateSection = async (section: WebsiteSectionContent): Promise<WebsiteSectionContent> => {
    const updated = await internalPut<WebsiteSectionContent>('/content', section)
    const index = sections.value.findIndex(s => s.slug === section.slug)
    if (index !== -1) {
      sections.value[index] = updated
    }
    return updated
  }

  return {
    sections,
    isLoading,
    error,
    fetchContent,
    updateSection
  }
}

