export const USER_ROLES = {
  ADMIN: "admin",
  RESIDENT: "resident",
  SECURITY: "security",
  MAINTENANCE: "maintenance",
} as const

export const MODULES = {
  DASHBOARD: "dashboard",
  FINANCE: "finance",
  SECURITY: "security",
  MAINTENANCE: "maintenance",
  RESERVATIONS: "reservations",
  COMMUNICATION: "communication",
  REPORTS: "reports",
  USERS: "users",
} as const

export const NOTIFICATION_TYPES = {
  INFO: "info",
  SUCCESS: "success",
  WARNING: "warning",
  ERROR: "error",
} as const

export const MAINTENANCE_PRIORITIES = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
  URGENT: "urgent",
} as const
