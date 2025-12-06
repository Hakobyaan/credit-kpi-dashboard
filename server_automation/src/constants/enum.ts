export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  USER = 'user',
  EMPLOYEE_USER = 'employee_user',
}

export enum UserType {
  NONE = 'none',
  VENDOR = 'vendor',
  PLANNER = 'planner',
  VENDOR_EMPLOYEE = 'vendor_employee',
}

export enum ConversationType {
  PRIVATE = 'private',
  GROUP = 'group',
}

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
  NONE = 'none',
}

export enum BookingServiceStatus {
  RESERVED = 'reserved',
  BOOKED = 'booked',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
}

export enum BookingProcessType {
  NONE = 'none',
  IN_PROGRESS = 'in_progress',
  SERVED = 'served',
  CANCELLED = 'cancelled',
  UPCOMING = 'upcoming',
}

export enum EventStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
}

export enum NotificationType {
  // BOOKING_STATUS_UPDATE = 'BOOKING_STATUS_UPDATE',
  EVENT_REMINDER = 'EVENT_REMINDER',
  INVITED_TO_EVENT = 'INVITED_TO_EVENT',
  FOLDER_SHARED = 'FOLDER_SHARED',
  NEW_BOOKING = 'NEW_BOOKING',
  PORTFOLIO_REMINDER = 'PORTFOLIO_REMINDER',
}
