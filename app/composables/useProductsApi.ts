import { ref } from 'vue'
import { useApiClient } from '~/composables/useApiClient'
import type { ProductItem } from '~/types/admin'

export const useProductsApi = () => {
  const { internalGet, internalPost, internalPut, internalDelete } = useApiClient()
  const products = ref<ProductItem[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const fetchProducts = async () => {
    isLoading.value = true
    error.value = null
    try {
      products.value = await internalGet<ProductItem[]>('/products')
      return products.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch products catalog.'
      return []
    } finally {
      isLoading.value = false
    }
  }

  const createProduct = async (product: Partial<ProductItem>): Promise<ProductItem> => {
    const created = await internalPost<ProductItem>('/products', product)
    products.value.unshift(created)
    return created
  }

  const updateProduct = async (product: ProductItem): Promise<ProductItem> => {
    const updated = await internalPut<ProductItem>('/products', product)
    const index = products.value.findIndex(p => p.id === product.id)
    if (index !== -1) {
      products.value[index] = updated
    }
    return updated
  }

  const deleteProduct = async (id: string): Promise<boolean> => {
    await internalDelete('/products', { id })
    products.value = products.value.filter(p => p.id !== id)
    return true
  }

  const toggleStatus = async (id: string): Promise<ProductItem | null> => {
    const item = products.value.find(p => p.id === id)
    if (!item) return null
    const newStatus = item.status === 'Active' ? 'Draft' : 'Active'
    return await updateProduct({ ...item, status: newStatus })
  }

  return {
    products,
    isLoading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    toggleStatus
  }
}

