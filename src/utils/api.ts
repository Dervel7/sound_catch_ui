import { useApiStore } from '@/store'

interface RequestOptions {
  headers?: Record<string, string>
  body?: any
  params?: Record<string, string>
}

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
}

/**
 * Helper function to build URL with query parameters
 */
const buildURL = (baseURL: string, endpoint: string, params?: Record<string, string>): string => {
  const url = `${baseURL}${endpoint}`
  if (!params) return url
  
  const queryString = new URLSearchParams(params).toString()
  return queryString ? `${url}?${queryString}` : url
}

/**
 * Helper function to get default headers
 */
const getHeaders = (customHeaders?: Record<string, string>): Record<string, string> => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...customHeaders
  }
  
  // Add auth token if it exists
  const token = localStorage.getItem('authToken')
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  
  return headers
}

/**
 * Handle POST requests
 * @param endpoint - API endpoint (e.g., '/api/login')
 * @param data - Request body data
 * @param options - Additional request options
 * @returns ApiResponse object with success status, data, or error message
 */
export const handlePost = async <T = any>(
  endpoint: string,
  data?: any,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> => {
  const apiStore = useApiStore()
  const url = buildURL(apiStore.baseURL, endpoint, options.params)
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: getHeaders(options.headers),
      body: data ? JSON.stringify(data) : undefined
    })
    
    const responseData = await response.json()
    
    if (!response.ok) {
      return {
        success: false,
        error: responseData.message || `HTTP error! status: ${response.status}`
      }
    }
    
    return {
      success: true,
      data: responseData
    }
  } catch (error: any) {
    console.error('POST request failed:', error)
    return {
      success: false,
      error: error.message || 'Network error occurred'
    }
  }
}

/**
 * Handle GET requests
 * @param endpoint - API endpoint
 * @param options - Additional request options
 * @returns ApiResponse object with success status, data, or error message
 */
export const handleGet = async <T = any>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> => {
  const apiStore = useApiStore()
  const url = buildURL(apiStore.baseURL, endpoint, options.params)
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(options.headers)
    })
    
    const responseData = await response.json()
    
    if (!response.ok) {
      return {
        success: false,
        error: responseData.message || `HTTP error! status: ${response.status}`
      }
    }
    
    return {
      success: true,
      data: responseData
    }
  } catch (error: any) {
    console.error('GET request failed:', error)
    return {
      success: false,
      error: error.message || 'Network error occurred'
    }
  }
}

/**
 * Handle PATCH requests
 * @param endpoint - API endpoint
 * @param data - Request body data
 * @param options - Additional request options
 * @returns ApiResponse object with success status, data, or error message
 */
export const handlePatch = async <T = any>(
  endpoint: string,
  data?: any,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> => {
  const apiStore = useApiStore()
  const url = buildURL(apiStore.baseURL, endpoint, options.params)
  
  try {
    const response = await fetch(url, {
      method: 'PATCH',
      headers: getHeaders(options.headers),
      body: data ? JSON.stringify(data) : undefined
    })
    
    const responseData = await response.json()
    
    if (!response.ok) {
      return {
        success: false,
        error: responseData.message || `HTTP error! status: ${response.status}`
      }
    }
    
    return {
      success: true,
      data: responseData
    }
  } catch (error: any) {
    console.error('PATCH request failed:', error)
    return {
      success: false,
      error: error.message || 'Network error occurred'
    }
  }
}

/**
 * Handle DELETE requests
 * @param endpoint - API endpoint
 * @param options - Additional request options
 * @returns ApiResponse object with success status, data, or error message
 */
export const handleDelete = async <T = any>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> => {
  const apiStore = useApiStore()
  const url = buildURL(apiStore.baseURL, endpoint, options.params)
  
  try {
    const response = await fetch(url, {
      method: 'DELETE',
      headers: getHeaders(options.headers)
    })
    
    const responseData = await response.json()
    
    if (!response.ok) {
      return {
        success: false,
        error: responseData.message || `HTTP error! status: ${response.status}`
      }
    }
    
    return {
      success: true,
      data: responseData
    }
  } catch (error: any) {
    console.error('DELETE request failed:', error)
    return {
      success: false,
      error: error.message || 'Network error occurred'
    }
  }
}
