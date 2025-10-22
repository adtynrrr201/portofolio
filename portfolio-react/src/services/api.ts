export type ApiError = {
  message: string
  code: string
  fields?: Record<string, string[]>
}

export type ApiResponse<T = unknown> = {
  data?: T
  error?: ApiError
  success: boolean
}

// Using environment variable with type safety
const API_BASE_URL = import.meta.env.VITE_API_URL

export class ApiService {
  private static async request<T>(
    method: 'GET' | 'POST',
    url: string,
    body?: unknown
  ): Promise<ApiResponse<T>> {
    try {
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
      }

      if (body) {
        options.body = JSON.stringify(body)
      }

      const res = await fetch(`${API_BASE_URL}${url}`, options)
      const data = await res.json()

      if (!res.ok) {
        return {
          error: data.error || {
            message: 'Server error occurred',
            code: 'server_error',
          },
          success: false,
        }
      }

      return {
        data,
        success: true,
      }
    } catch {
      return {
        error: {
          message: 'Network error occurred',
          code: 'network_error',
        },
        success: false,
      }
    }
  }

  static async get<T>(url: string): Promise<ApiResponse<T>> {
    return this.request<T>('GET', url)
  }

  static async post<T>(url: string, data: unknown): Promise<ApiResponse<T>> {
    return this.request<T>('POST', url, data)
  }

  static async contact(data: {
    name: string
    email: string
    message: string
  }): Promise<ApiResponse<{ message: string }>> {
    return this.post('/contact/', data)
  }
}
