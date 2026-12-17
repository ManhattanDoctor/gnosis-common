import { IHealthDependency } from './IHealthReadyGetDto';

export interface IHealthStandCheck extends IHealthDependency {
    count?: number;
    skippedBy?: string;
    dependencies?: Array<IHealthDependency>;
}

export interface IHealthStandGetDtoResponse {
    site: string;
    checkedAt: number;
    warnings?: Array<string>;
    checks: Array<IHealthStandCheck>;
}
