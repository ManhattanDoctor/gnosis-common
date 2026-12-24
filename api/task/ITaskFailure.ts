import { IPagination } from '@ts-core/common';

export enum TaskFailureType {
    IMAGE = 'IMAGE',
    VIDEO = 'VIDEO'
}

export enum TaskFailureReason {
    EMPTY_RESULT = 'EMPTY_RESULT',
    SAVE_FAILED = 'SAVE_FAILED',
    PROVIDER_ERROR = 'PROVIDER_ERROR',
    CANCELLED = 'CANCELLED',
    CONTENT_MODERATION = 'CONTENT_MODERATION',
    VIDEO_CONTENT_MODERATION = 'VIDEO_CONTENT_MODERATION',
    CONTENT_SIMILARITY = 'CONTENT_SIMILARITY',
    ADULT_CONTENT_RESTRICTED = 'ADULT_CONTENT_RESTRICTED'
}

export interface ITaskFailure {
    id: number;
    userId: number;
    type: TaskFailureType;
    model: string;
    reason: TaskFailureReason;
    createdDate: Date;
}

export interface ITaskFailureListDto {
    pageIndex: number;
    pageSize: number;
    from?: Date;
}

export interface ITaskFailureListDtoResponse extends IPagination<ITaskFailure> {}
