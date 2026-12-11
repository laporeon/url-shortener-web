import axios from 'axios'

const apiMessageKeyMap: Record<string, string> = {
  'Invalid URL format. Please provide a valid URL (e.g., https://example.com).': 'invalidUrl',
  'Expiration date must be a future date (format: yyyy-MM-dd).': 'futureDateRequired',
  'URL is required.': 'urlRequired'
}

const fieldFallbackKeyMap: Record<string, string> = {
  originalUrl: 'invalidUrl',
  expirationDate: 'futureDateRequired'
}

const keyPriority = ['urlRequired', 'invalidUrl', 'futureDateRequired']

interface ApiFieldError {
  field: string
  message: string
}

interface ApiErrorBody {
  type?: string
  message?: string
  errors?: ApiFieldError[]
}

export interface ParsedApiError {
  fields: Record<string, string>
  general?: string
}

export function getErrorKey(apiMessage: string): string | undefined {
  return apiMessageKeyMap[apiMessage]
}

export function parseApiError(error: unknown): ParsedApiError {
  if (!axios.isAxiosError<ApiErrorBody>(error)) return { fields: {}, general: 'unexpected' }

  if (!error.response) return { fields: {}, general: 'network' }

  const { status, data } = error.response

  if (status === 400 && data?.type === 'VALIDATION_ERROR' && Array.isArray(data.errors)) {
    const fields: Record<string, string> = {}

    for (const { field, message } of data.errors) {
      const key = getErrorKey(message) ?? fieldFallbackKeyMap[field]
      if (!key) continue

      const current = fields[field]
      if (!current || keyPriority.indexOf(key) < keyPriority.indexOf(current)) {
        fields[field] = key
      }
    }

    if (Object.keys(fields).length > 0) return { fields }
  }

  return { fields: {}, general: status >= 500 ? 'serverError' : 'unexpected' }
}
