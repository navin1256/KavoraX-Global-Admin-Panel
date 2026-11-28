import { ref } from 'vue'
import { useApiClient } from '~/composables/useApiClient'
import type { MediaItem } from '~/types/admin'

export const useMediaApi = () => {
  const { internalGet, internalPost, internalDelete } = useApiClient()
  const mediaItems = ref<MediaItem[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const fetchMedia = async () => {
    isLoading.value = true
    error.value = null
    try {
      mediaItems.value = await internalGet<MediaItem[]>('/media')
      return mediaItems.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch media assets.'
      return []
    } finally {
      isLoading.value = false
    }
  }

  const uploadMedia = async (
    payloadOrName: string | { fileName: string; fileData: string; mimeType?: string; folder?: string },
    possibleData?: string
  ): Promise<MediaItem> => {
    let payload: { fileName: string; fileData: string; mimeType: string; folder?: string }
    if (typeof payloadOrName === 'string') {
      payload = {
        fileName: payloadOrName,
        fileData: possibleData || '',
        mimeType: 'image/webp',
        folder: 'Uploads'
      }
    } else {
      payload = {
        fileName: payloadOrName.fileName,
        fileData: payloadOrName.fileData,
        mimeType: payloadOrName.mimeType || 'image/webp',
        folder: payloadOrName.folder || 'Uploads'
      }
    }
    const uploaded = await internalPost<MediaItem>('/media', payload)
    mediaItems.value.unshift(uploaded)
    return uploaded
  }

  const deleteMedia = async (id: string): Promise<boolean> => {
    await internalDelete('/media', { id })
    mediaItems.value = mediaItems.value.filter(m => m.id !== id)
    return true
  }

  return {
    mediaItems,
    mediaList: mediaItems,
    isLoading,
    error,
    fetchMedia,
    uploadMedia,
    deleteMedia
  }
}

