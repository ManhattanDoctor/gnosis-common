import { ApiProperty, ApiPropertyOptional } from '@ts-core/swagger';
import { Type } from 'class-transformer';
import { ICoinAmountLimit } from '../coin';
import { GroupMemberRole } from '../group';

export enum ActionType {
    BILLING_RULE_ADDED = 'BILLING_RULE_ADDED',
    BILLING_RULE_CHANGED = 'BILLING_RULE_CHANGED',
    BILLING_RULE_REMOVED = 'BILLING_RULE_REMOVED',
    FILE_GROUP_ADDED = 'FILE_GROUP_ADDED',
    FILE_GROUP_REMOVED = 'FILE_GROUP_REMOVED',
    USER_TOKEN_ADDED = 'USER_TOKEN_ADDED',
    USER_TOKEN_CHANGED = 'USER_TOKEN_CHANGED',
    USER_TOKEN_REMOVED = 'USER_TOKEN_REMOVED',
    GROUP_ADDED = 'GROUP_ADDED',
    GROUP_CHANGED = 'GROUP_CHANGED',
    GROUP_REMOVED = 'GROUP_REMOVED',
    GROUP_MEMBER_ADDED = 'GROUP_MEMBER_ADDED',
    GROUP_MEMBER_CHANGED = 'GROUP_MEMBER_CHANGED',
    GROUP_MEMBER_REMOVED = 'GROUP_MEMBER_REMOVED',
    GROUP_INVITATION_ADDED = 'GROUP_INVITATION_ADDED',
    GROUP_INVITATION_CHANGED = 'GROUP_INVITATION_CHANGED',
    GROUP_INVITATION_REMOVED = 'GROUP_INVITATION_REMOVED',
    GROUP_INVITATION_ACCEPTED = 'GROUP_INVITATION_ACCEPTED',
    GROUP_BUDGET_TOPPED_UP = 'GROUP_BUDGET_TOPPED_UP',
    GROUP_BUDGET_WITHDRAWN = 'GROUP_BUDGET_WITHDRAWN',
    COIN_BALANCE_CORRECTED = 'COIN_BALANCE_CORRECTED',
}

export interface IActionSettings {
    percent?: string;
    description?: string;
    name?: string;
    expired?: Date;
    permissions?: Array<string>;
    role?: GroupMemberRole;
    limit?: ICoinAmountLimit;
}

export interface IActionDetails {
    billingRuleId?: number;
    billingGroupId?: number;
    previous?: IActionSettings;
    current?: IActionSettings;
    fileId?: number;
    fileName?: string;
    userTokenId?: number;
    invitationId?: number;
    email?: string;
    paymentTransactionId?: number;
    amount?: string;
    coinId?: string;
    reason?: string;
}

export class Action {
    // --------------------------------------------------------------------------
    //
    //  Properties
    //
    // --------------------------------------------------------------------------

    @ApiProperty()
    public id: number;

    @ApiProperty({ type: Date })
    @Type(() => Date)
    public date: Date;

    @ApiProperty({ enum: ActionType })
    public type: ActionType;

    @ApiPropertyOptional()
    public actorId?: number;

    @ApiPropertyOptional()
    public userId?: number;

    @ApiPropertyOptional()
    public groupId?: number;

    @ApiProperty()
    public details: IActionDetails;
}
