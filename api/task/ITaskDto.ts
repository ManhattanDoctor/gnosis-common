import type { IApplicationContext } from '../../application';
import { ITraceable } from "@ts-core/common";
import { IAiTaskCost } from "../../ai/task";
import { AiModelConsumption, AiModel, AiModelDetails, AiModelOptions, IAiVideoSubmitResponse } from "../../ai";
import { IAiImageTask, AiImageTaskProgress, AiImageTaskResponse, IAiTextTask, AiSttTaskResponse, AiSttTaskProgress, AiTextTaskProgress, AiTextTaskResponse, IAiTtsTask, AiTtsTaskProgress, AiTtsTaskResponse, IAiConversationTask, AiConversationTaskProgress, AiConversationTaskResponse, IAiSttTask, IAiVideoTask } from "../../ai/task";
import { IPayer } from "../../group";
import { File, IFileOutputSettings } from '../../file';

export interface ITaskDto<T extends ITaskTask = ITaskTask, M extends ITaskModel = ITaskModel, O extends ITaskOptions = ITaskOptions> extends ITraceable {
    application?: IApplicationContext;
    task: T;
    model: M;
    options: O;
    // Источник оплаты: личный баланс (по умолчанию) либо кошелёк группы
    payer?: IPayer;
    /** Save image results on the server; video results are already stored. */
    isSaveResult?: boolean;
    fileOutput?: IFileOutputSettings;
}

export type ITaskModel = AiModel;
export type ITaskOptions = AiModelOptions;
export type ITaskDetails = AiModelDetails;
export type ITaskConsumption = AiModelConsumption;

export type ITaskTask = IAiTextTask | IAiImageTask | IAiTtsTask | IAiSttTask | IAiConversationTask | IAiVideoTask;
export type ITaskProgress = AiTextTaskProgress | AiImageTaskProgress | AiTtsTaskProgress | AiSttTaskProgress | AiConversationTaskProgress;
export interface ITaskApiResponse<T = ITaskTaskResponse> {
    result: T;
    cost: IAiTaskCost;
    /** Present when isSaveResult was requested for an image or video task. */
    files?: Array<File>;
}

export type ITaskTaskResponse = AiTextTaskResponse | AiImageTaskResponse | AiTtsTaskResponse | AiSttTaskResponse | AiConversationTaskResponse | IAiVideoSubmitResponse;
export type ITaskDtoResponse = ITaskApiResponse;
