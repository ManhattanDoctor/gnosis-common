import { IPagination } from '@ts-core/common';
import type { IPayer } from '../../group';

export enum TaskFailureType {
    TASK = 'TASK',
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

export interface IManagementTaskFailure extends Omit<ITaskFailure, 'userId'> {
    userId: number | null;
    operationId: string;
    payer: IPayer;
    rub?: string | null;
    usd?: string | null;
}

export interface IManagementTaskFailureListDto extends ITaskFailureListDto {
    to?: Date;
    userId?: number;
    groupId?: number;
    operationId?: string;
}

export interface IManagementTaskFailureListDtoResponse extends IPagination<IManagementTaskFailure> {}
