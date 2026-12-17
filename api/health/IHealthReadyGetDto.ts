import { HealthStatus } from './HealthStatus';

export interface IHealthDependency {
    operation: string;
    elapsedMs: number;
    checkedAt?: number;
    error?: string;
    status?: number;
}

export interface IHealthReadyGetDtoResponse {
    status: HealthStatus;
    generation?: {
        isClosed: boolean;
        manualClosed: boolean;
        deploymentId: string | null;
        closedAt: string | null;
    };
    warnings?: Array<string>;
    checks?: Array<IHealthDependency>;
}
