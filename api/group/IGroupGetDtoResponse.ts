import { GroupMember } from '../../group';
import { IGroupListItem } from './IGroupListDtoResponse';

/** Карточка команды с составом, доступным запрашивающему пользователю. */
export interface IGroupGetDtoResponse extends IGroupListItem {
    members?: Array<GroupMember>;
}
