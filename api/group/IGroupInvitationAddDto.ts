import { GroupInvitation } from '../../group';

export interface IGroupInvitationAddDto extends Pick<GroupInvitation, 'groupId' | 'email' | 'limit'> {
    role?: GroupInvitation['role'];
}
