import { ICoinAmount } from '../../coin';
import { ITaskModel, ITaskOptions, ITaskTask } from './ITaskDto';

export interface ITaskEstimateDto {
    model: ITaskModel;
    options: ITaskOptions;
    task?: ITaskTask;
}

export enum TaskEstimateStatus {
    FIXED = 'FIXED',
    ESTIMATED = 'ESTIMATED',
    UNAVAILABLE = 'UNAVAILABLE'
}

export type ITaskEstimateDtoResponse =
    | { status: TaskEstimateStatus.FIXED | TaskEstimateStatus.ESTIMATED; total: ICoinAmount }
    | { status: TaskEstimateStatus.UNAVAILABLE; total?: never };
