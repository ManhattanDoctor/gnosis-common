import type { IApplicationContext } from '../../application';
import { ITraceable } from '@ts-core/common';
import { ApiProperty, ApiPropertyOptional } from '@ts-core/swagger';
import { Type } from 'class-transformer';
import { IAiModelReference } from '../../ai';
import { CoinId, ICoinAmount, TimePeriod } from '../../coin';

export interface IPaymentTransactionStatisticsGetDto extends ITraceable {
    from: Date;
    to: Date;
    period: TimePeriod;
}

export interface IManagementPaymentTransactionStatisticsGetDto extends IPaymentTransactionStatisticsGetDto {
    userId?: number;
    groupId?: number;
    application?: IApplicationContext;
}

export class StatisticsGroup {
    // --------------------------------------------------------------------------
    //
    //  Properties
    //
    // --------------------------------------------------------------------------

    @ApiProperty()
    public id: number;

    @ApiProperty()
    public name: string;
}

export class PaymentTransactionStatisticsTotal {
    // --------------------------------------------------------------------------
    //
    //  Properties
    //
    // --------------------------------------------------------------------------

    @ApiProperty()
    public amount: string;

    @ApiProperty()
    public transactionCount: number;
}

export class PaymentTransactionStatisticsInterval extends PaymentTransactionStatisticsTotal {
    // --------------------------------------------------------------------------
    //
    //  Properties
    //
    // --------------------------------------------------------------------------

    @ApiProperty({ type: Date })
    @Type(() => Date)
    public date: Date;
}

export class PaymentTransactionStatisticsUser extends PaymentTransactionStatisticsTotal {
    // --------------------------------------------------------------------------
    //
    //  Properties
    //
    // --------------------------------------------------------------------------

    @ApiProperty()
    public userId: number;
}

export interface IManagementModelStatistics {
    model: string;
    starts: number;
    errors: number;
    amount: string;
    providerCost?: string | null;
    marginPercent?: string | null;
}

export interface IManagementDashboard {
    registrations: number;
    activeUsers: number;
    starts: number;
    errors: number;
    models: Array<IManagementModelStatistics>;
}

export class PaymentTransactionStatisticsModel {
    // --------------------------------------------------------------------------
    //
    //  Properties
    //
    // --------------------------------------------------------------------------

    @ApiPropertyOptional({ type: 'object', properties: { provider: { type: 'string' }, model: { type: 'string' } } })
    public reference?: IAiModelReference;

    @ApiProperty()
    public amount: string;

    @ApiPropertyOptional()
    public providerCost?: string | null;
}

export class PaymentTransactionStatistics extends PaymentTransactionStatisticsTotal implements ICoinAmount {
    // --------------------------------------------------------------------------
    //
    //  Properties
    //
    // --------------------------------------------------------------------------

    @ApiProperty()
    public charged: string;

    @ApiProperty()
    public refunded: string;

    @ApiPropertyOptional()
    public providerCost?: string | null;

    @ApiPropertyOptional({ type: 'object', additionalProperties: true })
    public dashboard?: IManagementDashboard;

    @ApiProperty({ enum: CoinId })
    public coinId: CoinId;

    @ApiProperty({ type: PaymentTransactionStatisticsInterval, isArray: true })
    @Type(() => PaymentTransactionStatisticsInterval)
    public intervals: Array<PaymentTransactionStatisticsInterval>;

    @ApiProperty({ type: PaymentTransactionStatisticsModel, isArray: true })
    public models: Array<PaymentTransactionStatisticsModel>;

    @ApiPropertyOptional({ type: PaymentTransactionStatisticsUser, isArray: true })
    public users?: Array<PaymentTransactionStatisticsUser>;
}

export type IPaymentTransactionStatisticsGetDtoResponse = Array<PaymentTransactionStatistics>;
