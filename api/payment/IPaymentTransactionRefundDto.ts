import { ITraceable } from '@ts-core/common';

export interface IPaymentTransactionRefundDto extends ITraceable {
    transactionId: number;
    reason: string;
}
