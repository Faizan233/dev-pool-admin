// Re-export shim — single source of truth is @shared/

// Types — most from shared
export type { UserRole, UserStatus, User } from '@shared/types';
export type { OrderStatus, PaymentStatus, Order } from '@shared/types';
export type { AnalyticsData, ContentType, ContentStatus, Banner, SystemNotification, FAQ } from '@shared/types';

// Admin's TagCategory and SystemTag — keep local definition since admin requires
// fields (slug, icon, color, usageCount, dates) that are optional in the shared type.
export type TagCategory = 'issue' | 'feature' | 'poolType' | 'equipment' | 'service';

export interface SystemTag {
  id: string;
  name: string;
  slug: string;
  displayName: string;
  category: TagCategory;
  icon: string;
  color: string;
  usageCount: number;
  createdAt: string;
  updatedAt: string;
}

// Data — import from shared, cast admin tags to local SystemTag
import { mockAdminTags as _mockAdminTags } from '@shared/data';

export const mockTags: SystemTag[] = _mockAdminTags as unknown as SystemTag[];

export { currentAdmin, adminDashboardStats, availableIcons, availableColors } from '@shared/data';
export { mockUsers, mockOrders, analyticsData } from '@shared/data';
export { mockBanners } from '@shared/data';
export { mockSystemNotifications as mockNotifications } from '@shared/data';
export { mockAdminFAQs as mockFAQs } from '@shared/data';

// Bookings & Services & Providers
export { mockCustomerBookings, mockProviderBookings } from '@shared/data';
export { mockServices } from '@shared/data';
export { mockProviders } from '@shared/data';
export type { BookingCustomer, BookingProvider } from '@shared/types';
export type { BookingStatus } from '@shared/types';
export type { ServiceFull, Provider } from '@shared/types';

// Subscriptions
export { subscriptionPlans } from '@shared/data';

// Estimates
export { mockEstimates, mockQuoteRequests } from '@shared/data';

// Configurator
export {
  poolModels,
  floorTypes,
  linerColors,
  borderTypes,
  borderColors,
  pavingTypes,
  pavingColors,
  lightingOptions,
  equipmentOptions,
  locationOptions
} from '@shared/data';

// Marketplace
export { mockMarketplaceProducts, equipmentCategories } from '@shared/data';
export { SYSTEM_TAGS } from '@shared/data';
export type { MarketplaceProduct, EquipmentCategory } from '@shared/types';
