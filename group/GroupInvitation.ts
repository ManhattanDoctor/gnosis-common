import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@ts-core/swagger';
import { CoinAmountLimit, ICoinAmountLimit } from '../coin/CoinAmountLimit';
import { GroupMemberRole } from './GroupMember';

/** Ожидающее приглашение в группу по email. */
export class GroupInvitation {
    @ApiProperty({ description: 'Invitation ID' })
    id: number;

    @ApiProperty({ description: 'Group ID' })
    groupId: number;

    @ApiProperty({ description: 'Invited email address' })
    email: string;

    @ApiProperty({ description: 'User ID of the inviter' })
    invitedById: number;

    @ApiProperty({ description: 'Role granted on joining', enum: GroupMemberRole })
    role: GroupMemberRole;

    @ApiPropertyOptional({ type: CoinAmountLimit })
    @Type(() => CoinAmountLimit)
    limit?: ICoinAmountLimit;

    @ApiProperty({ description: 'Creation date', type: Date })
    @Type(() => Date)
    createdDate: Date;
}
