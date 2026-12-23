import type { IPaginable, IPagination } from '@ts-core/common';
import type { CoinRate } from '../../coin/CoinRate';

export interface ICoinRateAddDto {
    previousId: number;
    value: string;
    description?: string;
}

export type ICoinRateListDto = Pick<IPaginable<CoinRate>, 'pageSize' | 'pageIndex'>;
export interface ICoinRateListDtoResponse extends IPagination<CoinRate> {}
