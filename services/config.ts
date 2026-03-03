// PayloadCMS API Configuration
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://oceaniek.onrender.com"

// Token storage keys
export const TOKEN_STORAGE_KEY = "payload_auth_token"
export const USER_STORAGE_KEY = "payload_auth_user"

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: "/api/users/login",
  LOGOUT: "/api/users/logout",
  ME: "/api/users/me",
  
  // Documents (Seafarer) - uses "add-documents" slug from PayloadCMS
  DOCUMENTS: "/api/add-documents",
  DOCUMENTS_SEARCH: "/api/add-documents",
  
  // Contacts - uses "contact" slug from PayloadCMS
  CONTACTS: "/api/contact",
  
  // Media
  MEDIA: "/api/media",
}

// Helper to get full API URL
export const getApiUrl = (endpoint: string): string => {
  return `${API_URL}${endpoint}`
}

// Get auth headers with token
export const getAuthHeaders = (): Record<string, string> => {
  const token = typeof window !== "undefined" ? localStorage.getItem(TOKEN_STORAGE_KEY) : null
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }
  return headers
}

// Simple check without causing CORS issues
export const checkApiConnection = async (): Promise<boolean> => {
  try {
    const response = await fetch(getApiUrl(API_ENDPOINTS.ME), {
      method: "GET",
      headers: getAuthHeaders(),
    })
    return response.ok
  } catch (error) {
    return false
  }
}
