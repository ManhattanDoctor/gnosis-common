import { ITraceable } from '@ts-core/common';

/** Источник пополнения бюджета группы */
export enum GroupBudgetSource {
    // Перевод администратором группы со своего личного баланса
    PERSONAL = 'PERSONAL',
}

/** Перевод с личного счёта в бюджет группы. Сумма указывается в рублях. */
export interface IGroupBudgetAddDto extends ITraceable {
    groupId: number;
    amount: string;
    source: GroupBudgetSource;
}
