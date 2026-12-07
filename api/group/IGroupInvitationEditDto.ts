import { IGroupMemberEditDto } from './IGroupMemberEditDto';

export type IGroupInvitationEditDto = Pick<IGroupMemberEditDto, 'role' | 'limit'>;
