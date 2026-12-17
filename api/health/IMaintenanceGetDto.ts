export enum MaintenanceStatus {
    AVAILABLE = 'available',
    SCHEDULED = 'scheduled',
    MAINTENANCE = 'maintenance'
}

export interface IMaintenanceGetDtoResponse {
    status: MaintenanceStatus;
    startsAt?: string;
}
