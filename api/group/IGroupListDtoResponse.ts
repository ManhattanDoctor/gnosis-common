import { Group, GroupMember } from '../../group';

/** Команда в списке кошельков, включая членство текущего пользователя. */
export interface IGroupListItem extends Group {
    budget: string;
    memberCount: number;
    member?: GroupMember;
}

export type IGroupListDtoResponse = Array<IGroupListItem>;
