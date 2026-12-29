import { API_URL, TOKEN_STORAGE_KEY, USER_STORAGE_KEY, getAuthHeaders, getApiUrl, API_ENDPOINTS } from "./config"

// Define types based on your Seafarer collection
export interface Seafarer {
  id: string
  documentNo: string
  shipName: string
  shipOwner: string
  shipIMO: string
  shipGRT: string
  grossTonnage: string
  callSign: string
  portRegistry: string
  securityStartDate: string
  securityEndDate: string
  insurerAddress: string
  dateNREntry: string
  additionalDocs?: {
    docNo: string
    docName: string
  }[]
}

export interface AuthResponse {
  token: string
  user: {
    id: string
    email: string
    role: string
  }
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: string
  updatedAt: string
}

export interface ContactResponse {
  id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: string
}

// Get token from localStorage
const getToken = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(TOKEN_STORAGE_KEY)
  }
  return null
}

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return !!getToken()
}

// Get current user
export const getCurrentUser = () => {
  if (typeof window !== "undefined") {
    const userStr = localStorage.getItem(USER_STORAGE_KEY)
    return userStr ? JSON.parse(userStr) : null
  }
  return null
}

// Set token and user
export const setAuth = (token: string, user: any): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_STORAGE_KEY, token)
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
  }
}

// Logout user
export const logoutUser = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    localStorage.removeItem(USER_STORAGE_KEY)
  }
}

// Mock data for development
const mockDocuments: Seafarer[] = [
  {
    id: "1",
    documentNo: "DOC001",
    shipName: "Ocean Explorer",
    shipOwner: "Maritime Corp",
    shipIMO: "IMO1234567",
    shipGRT: "50000",
    grossTonnage: "45000",
    callSign: "CALL001",
    portRegistry: "Port of New York",
    securityStartDate: "2024-01-01",
    securityEndDate: "2024-12-31",
    insurerAddress: "123 Insurance St, NY",
    dateNREntry: "2024-01-15",
    additionalDocs: [
      { docNo: "CERT001", docName: "Safety Certificate" },
      { docNo: "CERT002", docName: "Insurance Certificate" },
    ],
  },
  {
    id: "2",
    documentNo: "DOC002",
    shipName: "Atlantic Voyager",
    shipOwner: "Shipping Ltd",
    shipIMO: "IMO2345678",
    shipGRT: "75000",
    grossTonnage: "70000",
    callSign: "CALL002",
    portRegistry: "Port of Miami",
    securityStartDate: "2024-02-01",
    securityEndDate: "2025-01-31",
    insurerAddress: "456 Marine Ave, FL",
    dateNREntry: "2024-02-10",
    additionalDocs: [{ docNo: "CERT003", docName: "Environmental Certificate" }],
  },
  {
    id: "3",
    documentNo: "DOC003",
    shipName: "Pacific Star",
    shipOwner: "Global Shipping Inc",
    shipIMO: "IMO3456789",
    shipGRT: "60000",
    grossTonnage: "55000",
    callSign: "CALL003",
    portRegistry: "Port of Los Angeles",
    securityStartDate: "2024-03-01",
    securityEndDate: "2023-12-31", // Expired document for testing
    insurerAddress: "789 Harbor Blvd, CA",
    dateNREntry: "2024-03-05",
    additionalDocs: [
      { docNo: "CERT004", docName: "Navigation Certificate" },
      { docNo: "CERT005", docName: "Radio Certificate" },
    ],
  },
  {
    id: "4",
    documentNo: "SAL001",
    shipName: "Salina Express",
    shipOwner: "Salina Shipping Co",
    shipIMO: "IMO4567890",
    shipGRT: "40000",
    grossTonnage: "38000",
    callSign: "SAL001",
    portRegistry: "Port of Hamburg",
    securityStartDate: "2024-01-01",
    securityEndDate: "2024-11-30",
    insurerAddress: "456 Marine Insurance St, Hamburg",
    dateNREntry: "2024-01-20",
    additionalDocs: [{ docNo: "CERT006", docName: "European Safety Certificate" }],
  },
  {
    id: "5",
    documentNo: "SAL002",
    shipName: "Salerno Carrier",
    shipOwner: "Mediterranean Lines",
    shipIMO: "IMO5678901",
    shipGRT: "65000",
    grossTonnage: "62000",
    callSign: "SAL002",
    portRegistry: "Port of Naples",
    securityStartDate: "2024-02-15",
    securityEndDate: "2025-02-14",
    insurerAddress: "789 Italian Marine Insurance, Naples",
    dateNREntry: "2024-02-20",
    additionalDocs: [
      { docNo: "CERT007", docName: "Mediterranean Safety Certificate" },
      { docNo: "CERT008", docName: "Cargo Handling Certificate" },
    ],
  },
]

// Mock contact data
const mockContactMessages: ContactMessage[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@maritime.com",
    subject: "Document Verification Issue",
    message: "I'm having trouble verifying document DOC001. Could you please assist?",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah.j@shipping.co",
    subject: "Certificate Renewal",
    message: "Our ship certificate is expiring soon. What's the renewal process?",
    createdAt: "2024-01-14T14:20:00Z",
    updatedAt: "2024-01-14T14:20:00Z",
  },
  {
    id: "3",
    name: "Mike Chen",
    email: "m.chen@oceanfreight.com",
    subject: "New Ship Registration",
    message: "We need to register a new vessel. Please provide the required documentation.",
    createdAt: "2024-01-13T09:15:00Z",
    updatedAt: "2024-01-13T09:15:00Z",
  },
  {
    id: "4",
    name: "Emma Wilson",
    email: "emma.wilson@maritime.org",
    subject: "Compliance Question",
    message: "Question about international maritime compliance requirements for our fleet.",
    createdAt: "2024-01-12T16:45:00Z",
    updatedAt: "2024-01-12T16:45:00Z",
  },
]

// Contact form submission
export const submitContactForm = async (formData: ContactFormData): Promise<ContactResponse> => {
  try {
    const response = await fetch(getApiUrl(API_ENDPOINTS.CONTACTS), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })

    if (response.ok) {
      const data = await response.json()
      return data
    } else {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
  } catch (error) {
    console.error("[v0] Contact submission error:", error)
    throw error
  }
}

// Fetch contact messages (for admin panel)
export const fetchContactMessages = async (): Promise<ContactMessage[]> => {
  try {
    const response = await fetch(getApiUrl(API_ENDPOINTS.CONTACTS), {
      method: "GET",
      headers: getAuthHeaders(),
    })

    if (response.ok) {
      const data = await response.json()
      return data.docs || data
    } else {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
  } catch (error) {
    console.error("[v0] Fetch contacts error:", error)
    throw error
  }
}

// Delete contact message (admin only)
export const deleteContactMessage = async (id: string): Promise<void> => {
  try {
    const response = await fetch(`${API_URL}${API_ENDPOINTS.CONTACTS}/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
  } catch (error) {
    console.error("[v0] Delete contact error:", error)
    throw error
  }
}

const fetchDocumentsFromUrl = async (url: string): Promise<Seafarer[]> => {
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  })

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  const data = await response.json()
  return Array.isArray(data.docs) ? data.docs : []
}

// PUBLIC Document verification (no authentication required)
export const findDocumentsByQuery = async (query: string): Promise<Seafarer[]> => {
  const trimmed = query.trim()
  if (!trimmed) return []

  const encodedQuery = encodeURIComponent(trimmed)
  const exactMatches = await fetchDocumentsFromUrl(
    `${API_URL}${API_ENDPOINTS.DOCUMENTS}?where[documentNo][equals]=${encodedQuery}&limit=1`,
  )
  if (exactMatches.length > 0) {
    return exactMatches
  }

  const matches = await fetchDocumentsFromUrl(
    `${API_URL}${API_ENDPOINTS.DOCUMENTS}?where[or][0][documentNo][contains]=${encodedQuery}&where[or][1][shipName][contains]=${encodedQuery}&where[or][2][shipIMO][contains]=${encodedQuery}&limit=50`,
  )

  const lowerQuery = trimmed.toLowerCase()
  const caseInsensitiveExact = matches.filter(
    (doc) => doc.documentNo?.toLowerCase() === lowerQuery,
  )
  if (caseInsensitiveExact.length > 0) {
    return caseInsensitiveExact
  }

  return matches
}

export const fetchDocumentByNo = async (documentNo: string): Promise<Seafarer> => {
  try {
    const docs = await findDocumentsByQuery(documentNo)
    if (docs.length > 0) {
      const lowerQuery = documentNo.trim().toLowerCase()
      return docs.find((doc) => doc.documentNo?.toLowerCase() === lowerQuery) || docs[0]
    }
    throw new Error("Document not found")
  } catch (error) {
    console.error("[v0] Fetch document by number error:", error)
    throw error
  }
}

// Fetch document by ID (for admin panel)
export const fetchDocumentById = async (id: string): Promise<Seafarer> => {
  try {
    const url = `${API_URL}${API_ENDPOINTS.DOCUMENTS}/${id}`
    const response = await fetch(url, {
      method: "GET",
      headers: getAuthHeaders(),
    })

    if (response.ok) {
      const data = await response.json()
      return data
    }
    throw new Error(`HTTP error! status: ${response.status}`)
  } catch (error) {
    console.error("[v0] Fetch document by ID error:", error)
    throw error
  }
}

// PUBLIC Search documents (no authentication required)
export const searchDocuments = async (query: string): Promise<Seafarer[]> => {
  try {
    const encodedQuery = encodeURIComponent(query)
    const searchUrl = `${API_URL}${API_ENDPOINTS.DOCUMENTS_SEARCH}?where[or][0][shipName][contains]=${encodedQuery}&where[or][1][documentNo][contains]=${encodedQuery}&where[or][2][shipOwner][contains]=${encodedQuery}&limit=20`
    
    const response = await fetch(searchUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (response.ok) {
      const data = await response.json()
      if (data.docs && Array.isArray(data.docs)) {
        return data.docs
      }
      return []
    }
    throw new Error(`HTTP error! status: ${response.status}`)
  } catch (error) {
    console.error("[v0] Search documents error:", error)
    throw error
  }
}

// Document services with authentication (for admin panel)
export const fetchDocuments = async (): Promise<Seafarer[]> => {
  try {
    const response = await fetch(`${API_URL}${API_ENDPOINTS.DOCUMENTS}?limit=100`, {
      method: "GET",
      headers: getAuthHeaders(),
    })

    if (response.ok) {
      const data = await response.json()
      return data.docs || []
    }
    throw new Error(`HTTP error! status: ${response.status}`)
  } catch (error) {
    console.error("[v0] Fetch documents error:", error)
    throw error
  }
}

export const createDocument = async (document: Omit<Seafarer, "id">): Promise<Seafarer> => {
  try {
    const response = await fetch(`${API_URL}${API_ENDPOINTS.DOCUMENTS}`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(document),
    })

    if (response.ok) {
      return await response.json()
    }
    throw new Error(`HTTP error! status: ${response.status}`)
  } catch (error) {
    console.error("[v0] Create document error:", error)
    throw error
  }
}

export const updateDocument = async (id: string, document: Partial<Seafarer>): Promise<Seafarer> => {
  try {
    const response = await fetch(`${API_URL}${API_ENDPOINTS.DOCUMENTS}/${id}`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(document),
    })

    if (response.ok) {
      return await response.json()
    }
    throw new Error(`HTTP error! status: ${response.status}`)
  } catch (error) {
    console.error("[v0] Update document error:", error)
    throw error
  }
}

export const deleteDocument = async (id: string): Promise<void> => {
  try {
    const response = await fetch(`${API_URL}${API_ENDPOINTS.DOCUMENTS}/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
  } catch (error) {
    console.error("[v0] Delete document error:", error)
    throw error
  }
}

// Dashboard statistics
export const fetchDashboardStats = async (): Promise<any> => {
  try {
    // Fetch documents first
    const documents = await fetchDocuments()
    
    // Calculate expiring documents (within 30 days)
    const thirtyDaysFromNow = new Date()
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30)

    const expiringDocs = documents.filter((doc) => {
      const endDate = new Date(doc.securityEndDate)
      return endDate <= thirtyDaysFromNow && endDate >= new Date()
    })

    // Fetch contact messages
    let totalMessages = 0
    try {
      const messages = await fetchContactMessages()
      totalMessages = messages.length
    } catch (error) {
      console.error("[v0] Error fetching contact messages:", error)
    }

    return {
      totalDocuments: documents.length,
      expiringDocuments: expiringDocs.length,
      totalContacts: totalMessages,
      recentDocuments: documents.slice(0, 5),
    }
  } catch (error) {
    console.error("[v0] Dashboard stats error:", error)
    throw error
  }
}
