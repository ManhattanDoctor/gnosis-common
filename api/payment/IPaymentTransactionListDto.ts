import { ITraceable, IPaginable, IPagination } from '@ts-core/common';
import { CoinId } from '../../coin';
import { PaymentTransaction } from '../../payment';

export interface IPaymentTransactionListDto extends IPaginable<PaymentTransaction>, ITraceable {
    scope?: 'mine';
    direction?: 'expense' | 'income';
    coinId?: CoinId;
    from?: Date;
}

export interface IPaymentTransactionListDtoResponse extends IPagination<PaymentTransaction> {}
