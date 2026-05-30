import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

export function formatDateTime(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function priorityColor(priority: string) {
  const map: Record<string, string> = {
    p1_emergency: 'text-red-400 bg-red-400/10',
    p2_urgent: 'text-orange-400 bg-orange-400/10',
    p3_high: 'text-yellow-400 bg-yellow-400/10',
    p4_normal: 'text-blue-400 bg-blue-400/10',
    p5_low: 'text-gray-400 bg-gray-400/10',
    p6_planned: 'text-green-400 bg-green-400/10',
  }
  return map[priority] || 'text-gray-400 bg-gray-400/10'
}

export function priorityLabel(priority: string) {
  const map: Record<string, string> = {
    p1_emergency: 'Emergency',
    p2_urgent: 'Urgent',
    p3_high: 'High',
    p4_normal: 'Normal',
    p5_low: 'Low',
    p6_planned: 'Planned',
  }
  return map[priority] || priority
}

export function statusColor(status: string) {
  const map: Record<string, string> = {
    open: 'text-blue-400 bg-blue-400/10',
    assigned: 'text-purple-400 bg-purple-400/10',
    in_progress: 'text-yellow-400 bg-yellow-400/10',
    on_hold: 'text-orange-400 bg-orange-400/10',
    under_review: 'text-cyan-400 bg-cyan-400/10',
    closed: 'text-green-400 bg-green-400/10',
    cancelled: 'text-gray-400 bg-gray-400/10',
    active: 'text-green-400 bg-green-400/10',
    pending: 'text-yellow-400 bg-yellow-400/10',
    expired: 'text-red-400 bg-red-400/10',
  }
  return map[status] || 'text-gray-400 bg-gray-400/10'
}

export function roleLabel(role: string) {
  const map: Record<string, string> = {
    owner: 'Owner',
    manager: 'Manager',
    security: 'Security',
    maintenance: 'Maintenance',
    staff: 'Staff',
    external_vendor: 'External Vendor',
    viewer: 'Viewer',
  }
  return map[role] || role
}
