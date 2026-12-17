export const MAINTENANCE_NAMESPACE = 'maintenance';
export const MAINTENANCE_EVENT = 'MaintenanceChangedEvent';

export enum MaintenanceStatus {
    AVAILABLE = 'available',
    SCHEDULED = 'scheduled',
    MAINTENANCE = 'maintenance'
}

export interface IMaintenance {
    status: MaintenanceStatus;
    startsAt?: string;
}
