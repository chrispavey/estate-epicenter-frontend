import axios, { AxiosError, AxiosResponse } from 'axios'
import Cookies from 'js-cookie'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://estate-epicenter.onrender.com'

export const api = axios.create({
  baseURL: `${API_URL}/api/v1`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
})

// Attach access token to every request
api.interceptors.request.use((config) => {
  const token = Cookies.get('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401s — try to refresh, otherwise redirect to login
api.interceptors.response.use(
  (res: AxiosResponse) => res,
  async (error: AxiosError) => {
    const original = error.config as any
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      const refreshToken = Cookies.get('refresh_token')
      if (refreshToken) {
        try {
          const res = await axios.post(`${API_URL}/api/v1/auth/refresh`, {
            refresh_token: refreshToken,
          })
          const { access_token, refresh_token } = res.data
          Cookies.set('access_token', access_token, { expires: 1 })
          Cookies.set('refresh_token', refresh_token, { expires: 30 })
          original.headers.Authorization = `Bearer ${access_token}`
          return api(original)
        } catch {
          Cookies.remove('access_token')
          Cookies.remove('refresh_token')
          window.location.href = '/auth/login'
        }
      } else {
        window.location.href = '/auth/login'
      }
    }
    return Promise.reject(error)
  }
)

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authApi = {
  register: (data: RegisterRequest) => api.post('/auth/register', data),
  login: (data: LoginRequest) => api.post('/auth/login', data),
  refresh: (refresh_token: string) => api.post('/auth/refresh', { refresh_token }),
  logout: (refresh_token: string) => api.post('/auth/logout', { refresh_token }),
  me: () => api.get('/auth/me'),
  updateMe: (data: Partial<UpdateProfileRequest>) => api.patch('/auth/me', data),
}

// ── Estates ───────────────────────────────────────────────────────────────────
export const estatesApi = {
  create: (data: CreateEstateRequest) => api.post('/estates', data),
  listMine: () => api.get('/estates/mine'),
  listUnclaimed: () => api.get('/estates/unclaimed'),
  get: (id: string) => api.get(`/estates/${id}`),
  update: (id: string, data: Partial<CreateEstateRequest>) => api.patch(`/estates/${id}`, data),
  claim: (id: string) => api.post(`/estates/${id}/claim`),
  listMembers: (id: string) => api.get(`/estates/${id}/members`),
  removeMember: (estateId: string, userId: string) => api.delete(`/estates/${estateId}/members/${userId}`),
  sendInvite: (estateId: string, data: InviteRequest) => api.post(`/estates/${estateId}/invites`, data),
  listInvites: (estateId: string) => api.get(`/estates/${estateId}/invites`),
  revokeInvite: (estateId: string, inviteId: string) => api.delete(`/estates/${estateId}/invites/${inviteId}`),
  acceptInvite: (token: string) => api.post('/estates/invites/accept', { token }),
}

// ── Assets ────────────────────────────────────────────────────────────────────
export const assetsApi = {
  listProperties: (estateId: string) => api.get(`/estates/${estateId}/properties`),
  createProperty: (estateId: string, data: any) => api.post(`/estates/${estateId}/properties`, data),
  getProperty: (estateId: string, propId: string) => api.get(`/estates/${estateId}/properties/${propId}`),
  listAssets: (estateId: string, params?: any) => api.get(`/estates/${estateId}/assets`, { params }),
  createAsset: (estateId: string, data: any) => api.post(`/estates/${estateId}/assets`, data),
  getAsset: (estateId: string, assetId: string) => api.get(`/estates/${estateId}/assets/${assetId}`),
  updateAsset: (estateId: string, assetId: string, data: any) => api.patch(`/estates/${estateId}/assets/${assetId}`, data),
}

// ── Maintenance ───────────────────────────────────────────────────────────────
export const maintenanceApi = {
  listWorkOrders: (estateId: string, params?: any) => api.get(`/estates/${estateId}/maintenance/work-orders`, { params }),
  createWorkOrder: (estateId: string, data: any) => api.post(`/estates/${estateId}/maintenance/work-orders`, data),
  getWorkOrder: (estateId: string, woId: string) => api.get(`/estates/${estateId}/maintenance/work-orders/${woId}`),
  updateWorkOrder: (estateId: string, woId: string, data: any) => api.patch(`/estates/${estateId}/maintenance/work-orders/${woId}`, data),
  transition: (estateId: string, woId: string, data: any) => api.post(`/estates/${estateId}/maintenance/work-orders/${woId}/transition`, data),
  assign: (estateId: string, woId: string, params: any) => api.post(`/estates/${estateId}/maintenance/work-orders/${woId}/assign`, null, { params }),
}

// ── IoT ───────────────────────────────────────────────────────────────────────
export const iotApi = {
  listDevices: (estateId: string) => api.get(`/estates/${estateId}/iot/devices`),
  createDevice: (estateId: string, data: any) => api.post(`/estates/${estateId}/iot/devices`, data),
  listAlerts: (estateId: string, params?: any) => api.get(`/estates/${estateId}/iot/alerts`, { params }),
  acknowledgeAlert: (estateId: string, alertId: string, data?: any) => api.post(`/estates/${estateId}/iot/alerts/${alertId}/acknowledge`, data),
  resolveAlert: (estateId: string, alertId: string, data?: any) => api.post(`/estates/${estateId}/iot/alerts/${alertId}/resolve`, data),
}

// ── Financial ─────────────────────────────────────────────────────────────────
export const financialApi = {
  listBudgets: (estateId: string, params?: any) => api.get(`/estates/${estateId}/financial/budgets`, { params }),
  createBudget: (estateId: string, data: any) => api.post(`/estates/${estateId}/financial/budgets`, data),
  listVendors: (estateId: string) => api.get(`/estates/${estateId}/financial/vendors`),
  createVendor: (estateId: string, data: any) => api.post(`/estates/${estateId}/financial/vendors`, data),
  listInvoices: (estateId: string, params?: any) => api.get(`/estates/${estateId}/financial/invoices`, { params }),
  createInvoice: (estateId: string, data: any) => api.post(`/estates/${estateId}/financial/invoices`, data),
  listPurchaseOrders: (estateId: string) => api.get(`/estates/${estateId}/financial/purchase-orders`),
}

// ── Types ─────────────────────────────────────────────────────────────────────
export interface RegisterRequest {
  email: string
  password: string
  first_name: string
  last_name: string
  phone?: string
  timezone?: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface UpdateProfileRequest {
  first_name: string
  last_name: string
  phone: string
  timezone: string
}

export interface CreateEstateRequest {
  name: string
  description?: string
  country?: string
  timezone?: string
  currency?: string
}

export interface InviteRequest {
  invitee_email: string
  invitee_name?: string
  role: string
}
