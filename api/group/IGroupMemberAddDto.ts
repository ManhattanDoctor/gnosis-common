import { ICoinAmountLimit } from '../../coin/CoinAmountLimit';
import { ITraceable } from '@ts-core/common';
import { GroupMember, GroupMemberRole } from '../../group';

export interface IGroupMemberAddDto extends ITraceable {
    groupId: number;
    userId: number;
    role?: GroupMemberRole;
    limit?: ICoinAmountLimit | null;
}

export type IGroupMemberAddDtoResponse = GroupMember;
