import { IPaginable, IPagination } from '@ts-core/common';
import { CoinId } from '../../coin/CoinId';

export interface IBillingRuleEditDto {
    percent: string;
    description?: string;
}

export interface IBillingRuleAddDto extends IBillingRuleEditDto {
    userId?: number;
    groupId?: number;
}

export interface IBillingRule extends IBillingRuleAddDto {
    id: number;
    modelId?: number;
    createdDate: Date;
    updatedDate: Date;
}

export interface IBillingRuleListDto extends IPaginable<IBillingRule> {}
export interface IBillingRuleListDtoResponse extends IPagination<IBillingRule> {}

export interface IBillingRuleSnapshot {
    version: 1;
    markupRuleId?: number;
    markupPercent: string;
    adjustmentRuleId?: number;
    adjustmentPercent: string;
}

export interface IBillingCalculation extends IBillingRuleSnapshot {
    coinId: CoinId;
    baseAmount: string;
    retailAmount: string;
    amount: string;
}
