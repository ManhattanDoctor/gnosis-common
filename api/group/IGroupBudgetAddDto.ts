import { ITraceable } from '@ts-core/common';

/** Исходный кошелёк перевода владельца */
export enum GroupBudgetSource {
    PERSONAL = 'PERSONAL',
    GROUP = 'GROUP',
}

/** Перевод между личным счётом владельца и бюджетом группы. Сумма указывается в рублях. */
export interface IGroupBudgetAddDto extends ITraceable {
    groupId: number;
    amount: string;
    source: GroupBudgetSource;
}
