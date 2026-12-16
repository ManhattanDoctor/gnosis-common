import { HealthStatus } from './HealthStatus';

export interface IHealthDependency {
    operation: string;
    elapsedMs: number;
    error?: string;
    status?: number;
}

export interface IHealthReadyGetDtoResponse {
    status: HealthStatus;
    checks?: Array<IHealthDependency>;
}
