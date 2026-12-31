import type { IAiTaskCost } from '../../ai/task';
import type { IApplicationContext } from '../../application';
import { IAiToolConnection } from '../../ai/IAiToolConnection';
import { IFileOutputSettings, IFileReference } from '../../file';
import { IPayer } from '../../group/Payer';
import { ITraceable } from '@ts-core/common';
import { ConversationMessage, ConversationMessageRole } from '../../conversation';

export interface IConversationMessageAddDto extends ITraceable {
    application?: IApplicationContext;
    role: ConversationMessageRole;
    text: string;
    references?: Array<IFileReference>;
    history?: number;
    /** Предпочтения только текущего запуска; настройки беседы не изменяются. */
    settings?: IConversationRequestSettings;
}

export type IConversationMessageAddDtoResponse = ConversationMessage & { cost?: IAiTaskCost };

export interface IConversationRequestSettings {
    payer?: IPayer | null;
    fileOutput?: IFileOutputSettings;
    /** Дополнительные инструкции только текущего запуска, не текст сообщения. */
    instructions?: string;
    /** Отключает инструменты только для текущего сообщения. */
    isToolsDisabled?: boolean;
    /** Переопределяются только уже подключённые инструменты. */
    tools?: Array<IAiToolConnection>;
}
