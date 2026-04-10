// Re-export shim — single source of truth is @shared/
export type { Zone, Partner, CommissionStructure } from '@shared/types';
export { mockZones, mockPartners } from '@shared/data';
export { calculateCommission, getZonePartner, getPartnerZones, getActiveZones, getAvailableZones } from '@shared/utils';
