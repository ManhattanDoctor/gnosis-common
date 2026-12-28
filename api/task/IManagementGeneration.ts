import type { IPagination } from '@ts-core/common';
import type { IManagementTaskFailureListDto, TaskFailureReason } from './ITaskFailure';

export enum GenerationStatus {
    PROCESSING = 'PROCESSING',
    SUCCEEDED = 'SUCCEEDED',
    FAILED = 'FAILED',
    CANCELLED = 'CANCELLED'
}

export enum GenerationType {
    IMAGE = 'IMAGE',
    VIDEO = 'VIDEO',
    TEXT = 'TEXT',
    AUDIO = 'AUDIO',
    OTHER = 'OTHER'
}

export interface IManagementGenerationListDto extends IManagementTaskFailureListDto {
    model?: string;
    type?: GenerationType;
    status?: GenerationStatus;
}

export interface IManagementGeneration {
    operationId: string;
    userId: number | null;
    groupId?: number;
    createdDate: Date;
    model: string;
    type: GenerationType;
    status: GenerationStatus;
    reason?: TaskFailureReason;
    transactionId?: number;
    conversationTransactionId?: number;
    amount?: string;
    coinId?: string;
    fileIds?: Array<number>;
}

export interface IManagementGenerationListDtoResponse extends IPagination<IManagementGeneration> {}
