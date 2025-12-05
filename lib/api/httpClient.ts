import { API_BASE_URL, API_TIMEOUT } from '@/config/constants'
import type { ApiError } from '@/types'

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

interface RequestConfig {
  headers?: Record<string, string>
  params?: Record<string, string | number | boolean>
  signal?: AbortSignal
  timeout?: number
}

async function createApiError(response: Response): Promise<ApiError> {
  let message = `HTTP Error ${response.status}`
  
  try {
    const body = await response.json()
    message = body.message || body.error || message
  } catch {
    message = response.statusText || message
  }

  return {
    message,
    status: response.status,
    code: `HTTP_${response.status}`,
  }
}

function buildUrl(endpoint: string, params?: Record<string, string | number | boolean>): string {
  const url = new URL(`${API_BASE_URL}${endpoint}`)
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value))
    })
  }
  
  return url.toString()
}

function createTimeoutSignal(timeout: number): { signal: AbortSignal; clear: () => void } {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)
  
  return {
    signal: controller.signal,
    clear: () => clearTimeout(timeoutId),
  }
}

async function request<T>(
  method: HttpMethod,
  endpoint: string,
  data?: unknown,
  config?: RequestConfig
): Promise<T> {
  const url = buildUrl(endpoint, config?.params)
  const timeout = config?.timeout ?? API_TIMEOUT
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...config?.headers,
  }

  const timeoutHandler = createTimeoutSignal(timeout)
  
  const fetchConfig: RequestInit = {
    method,
    headers,
    signal: config?.signal ?? timeoutHandler.signal,
  }

  if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
    fetchConfig.body = JSON.stringify(data)
  }

  try {
    const response = await fetch(url, fetchConfig)
    timeoutHandler.clear()

    if (!response.ok) {
      const error = await createApiError(response)
      throw error
    }

    if (response.status === 204) {
      return {} as T
    }

    return response.json()
  } catch (error) {
    timeoutHandler.clear()
    
    if ((error as ApiError).status) {
      throw error
    }

    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw {
        message: 'Network error. Please check your internet connection.',
        status: 0,
        code: 'NETWORK_ERROR',
      } as ApiError
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw {
        message: 'Request timed out. Please try again.',
        status: 0,
        code: 'TIMEOUT_ERROR',
      } as ApiError
    }

    throw {
      message: 'An unexpected error occurred.',
      status: 0,
      code: 'UNKNOWN_ERROR',
    } as ApiError
  }
}

export const httpClient = {
  get<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return request<T>('GET', endpoint, undefined, config)
  },

  post<T>(endpoint: string, data?: unknown, config?: RequestConfig): Promise<T> {
    return request<T>('POST', endpoint, data, config)
  },

  put<T>(endpoint: string, data?: unknown, config?: RequestConfig): Promise<T> {
    return request<T>('PUT', endpoint, data, config)
  },

  patch<T>(endpoint: string, data?: unknown, config?: RequestConfig): Promise<T> {
    return request<T>('PATCH', endpoint, data, config)
  },

  delete<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return request<T>('DELETE', endpoint, undefined, config)
  },
}
