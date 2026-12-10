import { IPaginable, IPagination } from '@ts-core/common';
import { Action, ActionType } from '../../action';

export interface IActionListDto extends Pick<IPaginable<Action>, 'pageSize' | 'pageIndex'> {
    actorId?: number;
    userId?: number;
    groupId?: number;
    type?: ActionType;
    from?: Date;
    to?: Date;
}

export interface IActionListDtoResponse extends IPagination<Action> {}
