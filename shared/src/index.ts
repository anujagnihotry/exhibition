export type UserRole = "SUPER_ADMIN" | "VENDOR" | "VISITOR";
export type VendorStatus = "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";
export type SubscriptionTier = "FREE" | "PREMIUM";
export type AnalyticsEventType = "BOOTH_VISIT" | "PRODUCT_VIEW" | "LEAD_CREATED" | "APPOINTMENT_BOOKED";

export const roles = {
  SUPER_ADMIN: "SUPER_ADMIN",
  VENDOR: "VENDOR",
  VISITOR: "VISITOR"
} as const;

export const vendorStatuses = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
  SUSPENDED: "SUSPENDED"
} as const;

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}
