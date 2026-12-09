import { ITraceable } from '@ts-core/common';
import { ApiProperty, ApiPropertyOptional } from '@ts-core/swagger';
import { Type } from 'class-transformer';
import { AiModel, IAiModelReference } from '../../ai';
import { CoinId, ICoinAmount, TimePeriod } from '../../coin';

export interface IPaymentTransactionStatisticsGetDto extends ITraceable {
    from: Date;
    to: Date;
    period: TimePeriod;
}

export class PaymentTransactionStatisticsTotal {
    @ApiProperty()
    public amount: string;

    @ApiProperty()
    public transactionCount: number;
}

export class PaymentTransactionStatisticsInterval extends PaymentTransactionStatisticsTotal {
    @ApiProperty({ type: Date })
    @Type(() => Date)
    public date: Date;
}

export class PaymentTransactionStatisticsUser extends PaymentTransactionStatisticsTotal {
    @ApiProperty()
    public userId: number;
}

export class PaymentTransactionStatisticsModel {
    @ApiPropertyOptional({ type: 'object', properties: { provider: { type: 'string', enum: Object.values(AiModel) }, model: { type: 'string' } } })
    public reference?: IAiModelReference;

    @ApiProperty()
    public amount: string;
}

export class PaymentTransactionStatistics extends PaymentTransactionStatisticsTotal implements ICoinAmount {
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
