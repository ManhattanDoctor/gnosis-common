import { ApiProperty, ApiPropertyOptional } from '@ts-core/swagger';
import { TimePeriod } from './TimePeriod';

export interface ICoinAmountLimit {
    value: string;
    period?: TimePeriod;
}

/** Денежный лимит. При заданной сумме отсутствие периода означает лимит за всё время. */
export class CoinAmountLimit implements ICoinAmountLimit {
    @ApiProperty({ description: 'Spending limit as a decimal string' })
    public value: string;

    @ApiPropertyOptional({ enum: TimePeriod, description: 'Reset period, omitted for a lifetime limit' })
    public period?: TimePeriod;
}
