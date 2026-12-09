import { IPaymentTransactionStatisticsGetDto, IPaymentTransactionStatisticsGetDtoResponse } from '../payment/IPaymentTransactionStatisticsGetDto';

export interface IGroupPaymentTransactionStatisticsGetDto extends IPaymentTransactionStatisticsGetDto {
    userId?: number;
}

export type IGroupPaymentTransactionStatisticsGetDtoResponse = IPaymentTransactionStatisticsGetDtoResponse;
