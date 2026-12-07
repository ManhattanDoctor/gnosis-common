import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@ts-core/swagger';
import { CoinAmountLimit, ICoinAmountLimit } from '../coin/CoinAmountLimit';
import { User } from '../user';

/**
 * Роль участника в группе. `ADMIN` управляет группой наравне с владельцем
 * (пополняет бюджет, добавляет участников, ставит лимиты); `MEMBER` только
 * тратит бюджет. У группы может быть несколько администраторов.
 */
export enum GroupMemberRole {
    ADMIN = 'ADMIN',
    MEMBER = 'MEMBER',
}

/**
 * Членство пользователя в группе. Связь «многие-ко-многим»: один человек состоит
 * в нескольких группах, у каждого членства своя роль и свой лимит. Запись создаёт
 * администратор группы напрямую — без приглашения и согласия участника (членство
 * даёт только привилегию тратить бюджет группы, ничего не отнимая).
 *
 * Индивидуальный предел расхода из бюджета группы задаётся в limit.value.
 */
export class GroupMember {
    @ApiProperty({ description: 'Group member ID' })
    id: number;

    @ApiProperty({ description: 'Group ID' })
    groupId: number;

    @ApiProperty({ description: 'Member user ID' })
    userId: number;

    @ApiProperty({ description: 'Member role', enum: GroupMemberRole })
    role: GroupMemberRole;

    @ApiPropertyOptional({ type: CoinAmountLimit })
    @Type(() => CoinAmountLimit)
    limit?: ICoinAmountLimit;

    @ApiProperty({ description: 'Creation date', type: Date })
    @Type(() => Date)
    createdDate: Date;

    @ApiPropertyOptional({ description: 'Member user, loaded for display' })
    @Type(() => User)
    user?: User;
}
