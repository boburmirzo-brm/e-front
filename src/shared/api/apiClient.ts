const GENERIC_MESSAGE = "Xatolik yuz berdi. Keyinroq qayta urinib ko'ring"

const MESSAGE_BY_STATUS: Record<number, string> = {
  413: 'Fayl hajmi juda katta',
  429: "Urinishlar juda ko'p. Birozdan so'ng qayta urinib ko'ring",
}

export class ApiError extends Error {
  readonly status: number
  readonly code?: string

  constructor(status: number, message: string, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

const toApiError = async (response: Response): Promise<ApiError> => {
  const body: unknown = await response.json().catch(() => null)
  const { message, code } = (body ?? {}) as { message?: unknown; code?: unknown }

  return new ApiError(
    response.status,
    MESSAGE_BY_STATUS[response.status] ??
      // Only deliberate 4xx messages are meant for people. Validation errors
      // come as an array, and server errors are in English.
      (typeof message === 'string' && (response.status < 500 || response.status === 503)
        ? message
        : GENERIC_MESSAGE),
    typeof code === 'string' ? code : undefined,
  )
}

const request = async <T>(method: string, path: string, body?: object): Promise<T> => {
  const isFormData = body instanceof FormData
  let response: Response
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body && !isFormData ? { 'Content-Type': 'application/json' } : undefined,
      body: isFormData ? body : body && JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, "Serverga ulanib bo'lmadi")
  }

  if (!response.ok) throw await toApiError(response)
  return (response.status === 204 ? undefined : await response.json()) as T
}

export const apiClient = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: object) => request<T>('POST', path, body),
  patch: <T>(path: string, body: object) => request<T>('PATCH', path, body),
  delete: (path: string) => request<void>('DELETE', path),
}
