import { HealthStatus } from './HealthStatus';

export interface IHealthDependency {
    operation: string;
    elapsedMs: number;
    checkedAt?: number;
    error?: string;
    status?: number;
}

export interface IHealthProviderBalance {
    provider: string;
    checkedAt: number;
    lastSuccessAt?: number;
    balanceUsd?: number;
    error?: string;
}

export interface IHealthReadyGetDtoResponse {
    providerBalances?: Array<IHealthProviderBalance>;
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
