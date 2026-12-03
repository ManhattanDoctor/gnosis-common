import { ITraceable } from '@ts-core/common';
import { CoinId } from '../../coin';

export interface ICoinBalanceAddDto extends ITraceable {
    userId: number;
    coinId: CoinId.RUB;
    amount: string;
    merchantId: string;
    merchantOperationId: string;
}

export interface ICoinBalanceAddDtoResponse {
    transactionId: number;
}
