import { ICoinAmountLimit } from '../../coin/CoinAmountLimit';
import { ITraceable } from '@ts-core/common';
import { GroupMember, GroupMemberRole } from '../../group';

export interface IGroupMemberEditDto extends ITraceable {
    id: number;
    role?: GroupMemberRole;
    limit?: ICoinAmountLimit | null;
}

export type IGroupMemberEditDtoResponse = GroupMember;
