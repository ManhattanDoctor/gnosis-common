import type { ICoinRateListDto, ICoinRateListDtoResponse, ICoinRateAddDto } from './coin';
import type { IBillingRuleListDto, IBillingRuleListDtoResponse, IBillingRuleAddDto, IBillingRuleEditDto } from './coin';
import { Action } from '../action';
import { IActionListDto, IActionListDtoResponse } from './action';
import { StatisticsGroup, IManagementPaymentTransactionStatisticsGetDto, IPaymentTransactionStatisticsGetDto, IPaymentTransactionStatisticsGetDtoResponse, PaymentTransactionStatistics } from './payment';
import { IGroupPaymentTransactionStatisticsGetDto, IGroupPaymentTransactionStatisticsGetDtoResponse } from './group';
import { IOpenIdResource, OpenIdResources, OpenIdTokenUndefinedError, OpenIdTokenRefreshableTransport, IOpenIdTokenRefreshableManager, IOpenIdTokenRefreshable } from '@ts-core/openid-common';
import { IFileDownloadGetDtoResponse } from './file';
import { IArtifactListDto, IArtifactListDtoResponse } from './artifact';
import { IFileTextGetDtoResponse } from './file/IFileTextGetDto';
import { IAiToolConnection } from '../ai/IAiToolConnection';

import { TransportHttp, TransformUtil, ILogger, LoggerLevel, TraceUtil } from '@ts-core/common';
import { IOAuthPopUpDto } from '@ts-core/oauth';
import { IInitDto, IInitDtoResponse, ILoginDto, ILoginDtoResponse } from './login';
import { IUserGetDtoResponse, IUserEditDto, IUserEditDtoResponse, UserUID, IUserListDto, IUserListDtoResponse } from './user';
import { ITaskEstimateDto, ITaskEstimateDtoResponse, ITaskApiResponse, ITaskDto, ITaskProgress, ITaskTaskResponse } from './task';
import { IAiModelGetDtoResponse, IAiModelGetDto, IAiModelListDto, IAiModelListDtoResponse, IAiModelEditDto, IAiModelRecordListDto, IAiModelRecordListDtoResponse } from './ai'
import { IConversationPatchDto, IConversationPatchDtoResponse, IConversationAddDto, IConversationAddDtoResponse, IConversationEditDto, IConversationEditDtoResponse, IConversationGetDtoResponse, IConversationListDto, IConversationListDtoResponse, IConversationMessageAddDto, IConversationMessageAddDtoResponse, IConversationMessageListDto, IConversationMessageListDtoResponse } from './conversation';
import { IPaymentTransactionRefundDto, IPaymentListDto, IPaymentListDtoResponse, IPaymentTransactionListDto, IPaymentTransactionListDtoResponse } from './payment';
import { CoinStatusGetDtoResponse, ICoinAccountsGetDtoResponse, ICoinBalanceEditDto, ICoinBalanceAddDto, ICoinBalanceAddDtoResponse, ICoinStatusGetDto } from './coin';
import { IFileTagListDto, IFileTagListDtoResponse, IFileBufferAddDto, IFileAddDtoResponse, IFileListDto, IFileListDtoResponse, IFileGetDtoResponse, IFileContentVectorSearchDtoResponse, IFileContentVectorSearchDto, IFileContentVectorSplitDtoResponse, IFileContentAnonymizeDto, IFileContentAnonymizeDtoResponse, IFileContentDeanonymizeDto, IFileContentDeanonymizeDtoResponse, IFileContentVectorGetDtoResponse, IFileEditDto, IFileEditDtoResponse, IFileLinkAddDto, IFileDirectoryAddDto, IFileContentVectorAddDto, IFileContentVectorSplitDto } from './file';
import { Conversation, ConversationMessage } from '../conversation';
import { Payment, PaymentTransaction } from '../payment';
import { AI_MODEL_TIMEOUT, AiModelRecord, AiModel, IAiModelReference, IAiModelDescription, IAiImageModelReference, IAiImageModelDescription } from '../ai';
import { AiConversationTaskResponse, IAiTaskProgress, IAiTaskCost } from '../ai/task';
import { File } from '../file';
import { User, UserToken } from '../user';
import { IContentGetDto } from './content';
import type { IHealthLiveGetDtoResponse, IHealthReadyGetDtoResponse, IHealthStandGetDtoResponse } from './health';
import { IConfigGetDtoResponse } from './config';
import * as _ from 'lodash';
import { IAgentAddDto, IAgentAddDtoResponse, IAgentEditDto, IAgentEditDtoResponse, IAgentGetDtoResponse, IAgentListDto, IAgentListDtoResponse } from './agent';
import { IAgentGraphAddDto, IAgentGraphAddDtoResponse, IAgentGraphEditDto, IAgentGraphEditDtoResponse, IAgentGraphGetDtoResponse, IAgentGraphListDto, IAgentGraphListDtoResponse, IAgentGraphRunDto, IAgentGraphRunDtoResponse, IAgentGraphResumeDto, IAgentGraphResumeDtoResponse, IAgentGraphRunGetDtoResponse, IAgentGraphRunListDto, IAgentGraphRunListDtoResponse } from './agentGraph';
import { Agent, AgentGraph, AgentGraphRun } from '../agent';
import { IMcpServerAddDto, IMcpServerAddDtoResponse, IMcpServerEditDto, IMcpServerEditDtoResponse, IMcpServerGetDtoResponse, IMcpServerListDto, IMcpServerListDtoResponse } from './mcpServer';
import { McpServer } from '../mcp';
import { IUserTokenAddDto, IUserTokenAddDtoResponse, IUserTokenEditDto, IUserTokenEditDtoResponse, IUserTokenGetDtoResponse, IUserTokenListDto, IUserTokenListDtoResponse } from './userToken';
import { IToolConvertDto, IToolConvertDtoResponse } from './tool';
import { IGroupInvitationEditDto, IGroupInvitationAddDto, IGroupAddDto, IGroupAddDtoResponse, IGroupEditDto, IGroupEditDtoResponse, IGroupGetDtoResponse, IGroupListDtoResponse, IGroupBudgetAddDto, IGroupMemberAddDto, IGroupMemberAddDtoResponse, IGroupMemberEditDto, IGroupMemberEditDtoResponse } from './group';
import { Group, GroupInvitation } from '../group';

export class Client extends OpenIdTokenRefreshableTransport {

    // --------------------------------------------------------------------------
    //
    //  Constructor
    //
    // --------------------------------------------------------------------------

    public constructor(logger: ILogger, token: IOpenIdTokenRefreshableManager | null, url?: string, level?: LoggerLevel) {
        super(logger, { method: 'get', isHandleError: true, isHandleLoading: true, headers: {} });

        this.token = token;
        if (!_.isNil(url)) {
            this.url = url;
        }
        if (!_.isNil(level)) {
            this.level = level;
        }
    }

    // --------------------------------------------------------------------------
    //
    //  Auth Methods
    //
    // --------------------------------------------------------------------------

    protected getRefreshable(): Promise<IOpenIdTokenRefreshable> {
        if (_.isNil(this.token?.refresh)) {
            throw new OpenIdTokenUndefinedError();
        }
        return this.call(OPEN_ID_REFRESH_URL, { data: { token: this.token.refresh.value }, method: 'post' });
    }

    protected isSkipCheckRefreshable(path: string): boolean {
        if (path === this.healthUrl + '/stand' || path === this.healthUrl + '/live' || path === this.healthUrl + '/ready') {
            return true;
        }
        return [LOGIN_URL, CONFIG_URL, OPEN_ID_REFRESH_URL, OPEN_ID_LOGOUT_URL, OAUTH_URL, 'api/locale'].some(item => path === item || path.startsWith(`${item}/`));
    }

    public logout(token: string): Promise<void> {
        return this.call(OPEN_ID_LOGOUT_URL, { data: { token }, method: 'post' });
    }

    public async login(data: ILoginDto): Promise<ILoginDtoResponse> {
        return this.call<ILoginDtoResponse, ILoginDto>(LOGIN_URL, { data: TraceUtil.addIfNeed(data), method: 'post' });
    }

    public async init(data?: IInitDto): Promise<IInitDtoResponse> {
        let item = await this.call<IInitDtoResponse, IInitDto>(INIT_URL, { data: TraceUtil.addIfNeed(data) });
        item.user = TransformUtil.toClass(User, item.user);
        return item;
    }

    public async openIdResourcesGet(): Promise<OpenIdResources> {
        let items = await this.call<Array<IOpenIdResource>>('api/openId/resources');
        return new Map(items.map(item => [item.name, item]));
    }

    public async configGet(): Promise<IConfigGetDtoResponse> {
        return this.call<IConfigGetDtoResponse, void>(CONFIG_URL);
    }

    // --------------------------------------------------------------------------
    //
    //  Health Methods
    //
    // --------------------------------------------------------------------------

    protected get healthUrl(): string {
        return PREFIX + 'health';
    }

    public async healthLiveGet(signal?: AbortSignal): Promise<IHealthLiveGetDtoResponse> {
        return this.call<IHealthLiveGetDtoResponse, void>(this.healthUrl + '/live', { signal });
    }

    public async healthReadyGet(signal?: AbortSignal): Promise<IHealthReadyGetDtoResponse> {
        return this.call<IHealthReadyGetDtoResponse, void>(this.healthUrl + '/ready', {
            signal, validateStatus: status => status === 200 || status === 503
        });
    }

    public async healthStandGet(signal?: AbortSignal): Promise<IHealthStandGetDtoResponse> {
        return this.call<IHealthStandGetDtoResponse, void>(this.healthUrl + '/stand', { signal }, { timeout: 35000 });
    }

    // --------------------------------------------------------------------------
    //
    //  User Methods
    //
    // --------------------------------------------------------------------------

    public async userGet(uid: UserUID): Promise<IUserGetDtoResponse> {
        let item = await this.call<IUserGetDtoResponse>(`${USER_URL}/${uid}`);
        return TransformUtil.toClass(User, item);
    }

    public async userEdit(data: IUserEditDto): Promise<IUserEditDtoResponse> {
        let item = await this.call<IUserEditDtoResponse, IUserEditDto>(`${USER_URL}/${data.uid}`, { method: 'put', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(User, item);
    }

    public async managementUserGet(uid: UserUID): Promise<IUserGetDtoResponse> {
        let item = await this.call<IUserGetDtoResponse>(`${MANAGEMENT_USER_URL}/${uid}`);
        return TransformUtil.toClass(User, item);
    }

    public async managementMcpServerList(data: IMcpServerListDto): Promise<IMcpServerListDtoResponse> {
        return this.call<IMcpServerListDtoResponse, IMcpServerListDto>('api/management/mcpServer', { data });
    }

    public async managementMcpServerGet(id: number): Promise<IMcpServerGetDtoResponse> {
        let item = await this.call<IMcpServerGetDtoResponse>(`api/management/mcpServer/${id}`);
        return TransformUtil.toClass(McpServer, item);
    }

    public async userSearch(value: string): Promise<Array<User>> {
        let items = await this.call<Array<User>>(`${USER_SEARCH_URL}/${!_.isNil(value) ? value : ''}`);
        return TransformUtil.toClassMany(User, items);
    }

    // --------------------------------------------------------------------------
    //
    //  Conversation Methods
    //
    // --------------------------------------------------------------------------

    public async conversationAdd(data: IConversationAddDto): Promise<IConversationAddDtoResponse> {
        let item = await this.call<IConversationAddDtoResponse, IConversationAddDto>(CONVERSATION_URL, { method: 'post', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(Conversation, item);
    }

    /** Includes the safe error of the latest execution, when available. */
    public async conversationGet(id: number): Promise<IConversationGetDtoResponse> {
        let item = await this.call<IConversationGetDtoResponse>(`${CONVERSATION_URL}/${id}`);
        return TransformUtil.toClass(Conversation, item);
    }

    public async conversationEdit(data: IConversationEditDto): Promise<IConversationEditDtoResponse> {
        let item = await this.call<IConversationEditDtoResponse, IConversationEditDto>(`${CONVERSATION_URL}/${data.id}`, { method: 'put', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(Conversation, item);
    }

    public async conversationPatch(data: IConversationPatchDto): Promise<IConversationPatchDtoResponse> {
        let item = await this.call<IConversationPatchDtoResponse, IConversationPatchDto>(`${CONVERSATION_URL}/${data.id}`, { method: 'patch', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(Conversation, item);
    }

    public async conversationRemove(id: number): Promise<void> {
        return this.call<void, void>(`${CONVERSATION_URL}/${id}`, { method: 'delete' });
    }

    public async conversationList(data: IConversationListDto): Promise<IConversationListDtoResponse> {
        let item = await this.call<IConversationListDtoResponse, IConversationListDto>(CONVERSATION_URL, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(Conversation, item.items);
        return item;
    }

    public async conversationCheck(id: number, isHandleError?: boolean): Promise<AiConversationTaskResponse> {
        return this.call<AiConversationTaskResponse, void>(`${CONVERSATION_URL}/${id}/check`, { method: 'post', isHandleError });
    }

    public async conversationClear(id: number): Promise<void> {
        return this.call<void, void>(`${CONVERSATION_URL}/${id}/clear`, { method: 'post' });
    }

    public async conversationCancel(id: number): Promise<void> {
        return this.call<void, void>(`${CONVERSATION_URL}/${id}/cancel`, { method: 'post' });
    }

    /** settings применяются только к этому запуску и не изменяют настройки беседы. */
    /** settings управляет только этим запуском: isToolsDisabled или один tools[].isRequired. */
    public async conversationMessageAdd(id: number, data: IConversationMessageAddDto): Promise<IConversationMessageAddDtoResponse> {
        let item = await this.call<IConversationMessageAddDtoResponse, IConversationMessageAddDto>(`${CONVERSATION_URL}/${id}/message`, { method: 'post', data: TraceUtil.addIfNeed(data) }, { timeout: AI_MODEL_TIMEOUT });
        return TransformUtil.toClass(ConversationMessage, item);
    }

    public async conversationMessageList(data?: IConversationMessageListDto): Promise<IConversationMessageListDtoResponse> {
        let item = await this.call<IConversationMessageListDtoResponse, IConversationMessageListDto>(`${CONVERSATION_URL}/${data.conditions.conversationId}/message`, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(ConversationMessage, item.items);
        return item;
    }

    public async conversationMessageRemove(id: number, messageId: number): Promise<void> {
        return this.call<void, void>(`${CONVERSATION_URL}/${id}/message/${messageId}`, { method: 'delete' });
    }

    //--------------------------------------------------------------------------
    //
    // 	Coin Methods
    //
    //--------------------------------------------------------------------------

    public async coinStatusGet(data?: ICoinStatusGetDto): Promise<CoinStatusGetDtoResponse> {
        let item = await this.call<CoinStatusGetDtoResponse>(`${COIN_URL}/status`, { data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(CoinStatusGetDtoResponse, item);
    }

    public async coinAccountsGet(uid: UserUID): Promise<ICoinAccountsGetDtoResponse> {
        return this.call<ICoinAccountsGetDtoResponse>(`${COIN_URL}/${uid}/accounts`);
    }

    public async coinBalanceAdd(data: ICoinBalanceAddDto): Promise<ICoinBalanceAddDtoResponse> {
        return this.call<ICoinBalanceAddDtoResponse, ICoinBalanceAddDto>(`${COIN_URL}/balance/add`, { data: TraceUtil.addIfNeed(data), method: 'post' });
    }

    public async coinBalanceEdit(data: ICoinBalanceEditDto): Promise<void> {
        return this.call<void, ICoinBalanceEditDto>(`${COIN_URL}/balance`, { data: TraceUtil.addIfNeed(data), method: 'post' });
    }

    public async coinBalanceEditStatus(data: ICoinBalanceEditDto & { traceId: string }): Promise<{ applied: boolean }> {
        return this.call<{ applied: boolean }, ICoinBalanceEditDto>(`${COIN_URL}/balance/status`, { data, method: 'post' });
    }

    //--------------------------------------------------------------------------
    //
    // 	Payment Methods
    //
    //--------------------------------------------------------------------------

    public async paymentList(data?: IPaymentListDto): Promise<IPaymentListDtoResponse> {
        let item = await this.call<IPaymentListDtoResponse, IPaymentListDto>(PAYMENT_URL, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(Payment, item.items);
        return item;
    }

    public async paymentTransactionRefund(data: IPaymentTransactionRefundDto): Promise<PaymentTransaction> {
        const item = await this.call<PaymentTransaction, IPaymentTransactionRefundDto>(`${PAYMENT_TRANSACTION_URL}/refund`, { data: TraceUtil.addIfNeed(data), method: 'post' });
        return TransformUtil.toClass(PaymentTransaction, item);
    }

    public async paymentTransactionList(data?: IPaymentTransactionListDto): Promise<IPaymentTransactionListDtoResponse> {
        let item = await this.call<IPaymentTransactionListDtoResponse, IPaymentTransactionListDto>(PAYMENT_TRANSACTION_URL, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(PaymentTransaction, item.items);
        return item;
    }

    public async managementPaymentTransactionStatisticsGet(data: IManagementPaymentTransactionStatisticsGetDto): Promise<IPaymentTransactionStatisticsGetDtoResponse> {
        let items = await this.call<IPaymentTransactionStatisticsGetDtoResponse, IManagementPaymentTransactionStatisticsGetDto>(MANAGEMENT_PAYMENT_STATISTICS_URL, { data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClassMany(PaymentTransactionStatistics, items);
    }

    public async managementStatisticsGroupSearch(value: string): Promise<Array<StatisticsGroup>> {
        return this.call<Array<StatisticsGroup>>(`${MANAGEMENT_PAYMENT_STATISTICS_URL}/groups/${encodeURIComponent(value)}`);
    }

    public async paymentTransactionStatisticsGet(data: IPaymentTransactionStatisticsGetDto): Promise<IPaymentTransactionStatisticsGetDtoResponse> {
        let items = await this.call<IPaymentTransactionStatisticsGetDtoResponse, IPaymentTransactionStatisticsGetDto>(`${PAYMENT_TRANSACTION_URL}/statistics`, { data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClassMany(PaymentTransactionStatistics, items);
    }

    // --------------------------------------------------------------------------
    //
    //  Agent Methods
    //
    // --------------------------------------------------------------------------

    public async agentAdd(data: IAgentAddDto): Promise<IAgentAddDtoResponse> {
        let item = await this.call<IAgentAddDtoResponse, IAgentAddDto>(`${AGENT_URL}`, { data: TraceUtil.addIfNeed(data), method: 'post' });
        return TransformUtil.toClass(Agent, item);
    }

    public async agentEdit(data: IAgentEditDto): Promise<IAgentEditDtoResponse> {
        let item = await this.call<IAgentEditDtoResponse, IAgentEditDto>(`${AGENT_URL}/${data.id}`, { method: 'put', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(Agent, item);
    }

    public async agentList(data?: IAgentListDto): Promise<IAgentListDtoResponse> {
        let item = await this.call<IAgentListDtoResponse, IAgentListDto>(`${AGENT_URL}`, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(Agent, item.items);
        return item;
    }

    public async agentGet(id: number): Promise<IAgentGetDtoResponse> {
        let item = await this.call<IAgentGetDtoResponse, number>(`${AGENT_URL}/${id}`);
        return TransformUtil.toClass(Agent, item);
    }

    public async agentRemove(id: number): Promise<void> {
        return this.call<void, number>(`${AGENT_URL}/${id}`, { method: 'delete' });
    }

    // --------------------------------------------------------------------------
    //
    //  Mcp Server Methods
    //
    // --------------------------------------------------------------------------

    public async mcpServerAdd(data: IMcpServerAddDto): Promise<IMcpServerAddDtoResponse> {
        let item = await this.call<IMcpServerAddDtoResponse, IMcpServerAddDto>(`${MCP_SERVER_URL}`, { data: TraceUtil.addIfNeed(data), method: 'post' });
        return TransformUtil.toClass(McpServer, item);
    }

    public async mcpServerEdit(data: IMcpServerEditDto): Promise<IMcpServerEditDtoResponse> {
        let item = await this.call<IMcpServerEditDtoResponse, IMcpServerEditDto>(`${MCP_SERVER_URL}/${data.id}`, { method: 'put', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(McpServer, item);
    }

    public async mcpServerList(data?: IMcpServerListDto): Promise<IMcpServerListDtoResponse> {
        let item = await this.call<IMcpServerListDtoResponse, IMcpServerListDto>(`${MCP_SERVER_URL}`, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(McpServer, item.items);
        return item;
    }

    public async mcpServerGet(id: number): Promise<IMcpServerGetDtoResponse> {
        let item = await this.call<IMcpServerGetDtoResponse, number>(`${MCP_SERVER_URL}/${id}`);
        return TransformUtil.toClass(McpServer, item);
    }

    public async mcpServerRemove(id: number): Promise<void> {
        return this.call<void, number>(`${MCP_SERVER_URL}/${id}`, { method: 'delete' });
    }

    // --------------------------------------------------------------------------
    //
    //  User Token Methods
    //
    // --------------------------------------------------------------------------

    public async userTokenAdd(data: IUserTokenAddDto): Promise<IUserTokenAddDtoResponse> {
        let item = await this.call<IUserTokenAddDtoResponse, IUserTokenAddDto>(`${USER_TOKEN_URL}`, { data: TraceUtil.addIfNeed(data), method: 'post' });
        return TransformUtil.toClass(UserToken, item);
    }

    public async userTokenEdit(data: IUserTokenEditDto): Promise<IUserTokenEditDtoResponse> {
        let item = await this.call<IUserTokenEditDtoResponse, IUserTokenEditDto>(`${USER_TOKEN_URL}/${data.id}`, { method: 'put', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(UserToken, item);
    }

    public async userTokenList(data?: IUserTokenListDto): Promise<IUserTokenListDtoResponse> {
        let item = await this.call<IUserTokenListDtoResponse, IUserTokenListDto>(`${USER_TOKEN_URL}`, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(UserToken, item.items);
        return item;
    }

    public async userTokenGet(id: number): Promise<IUserTokenGetDtoResponse> {
        let item = await this.call<IUserTokenGetDtoResponse, number>(`${USER_TOKEN_URL}/${id}`);
        return TransformUtil.toClass(UserToken, item);
    }

    public async userTokenRemove(id: number): Promise<void> {
        return this.call<void, number>(`${USER_TOKEN_URL}/${id}`, { method: 'delete' });
    }

    // --------------------------------------------------------------------------
    //
    //  Group Methods
    //
    // --------------------------------------------------------------------------

    public async groupAdd(data: IGroupAddDto): Promise<IGroupAddDtoResponse> {
        let item = await this.call<IGroupAddDtoResponse, IGroupAddDto>(`${GROUP_URL}`, { data: TraceUtil.addIfNeed(data), method: 'post' });
        return TransformUtil.toClass(Group, item);
    }

    public async groupEdit(data: IGroupEditDto): Promise<IGroupEditDtoResponse> {
        let item = await this.call<IGroupEditDtoResponse, IGroupEditDto>(`${GROUP_URL}/${data.id}`, { method: 'put', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(Group, item);
    }

    /** Группы, доступные пользователю для оплаты: где он владелец или участник, с остатком бюджета */
    public async groupList(): Promise<IGroupListDtoResponse> {
        return this.call<IGroupListDtoResponse>(`${GROUP_URL}`);
    }

    public async groupGet(id: number): Promise<IGroupGetDtoResponse> {
        return this.call<IGroupGetDtoResponse, number>(`${GROUP_URL}/${id}`);
    }

    public async groupPaymentTransactionStatisticsGet(groupId: number, data: IGroupPaymentTransactionStatisticsGetDto): Promise<IGroupPaymentTransactionStatisticsGetDtoResponse> {
        let items = await this.call<IGroupPaymentTransactionStatisticsGetDtoResponse, IGroupPaymentTransactionStatisticsGetDto>(`${GROUP_URL}/${groupId}/paymentTransaction/statistics`, { data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClassMany(PaymentTransactionStatistics, items);
    }

    public async groupRemove(id: number): Promise<void> {
        return this.call<void, number>(`${GROUP_URL}/${id}`, { method: 'delete' });
    }

    /** Перевод между кошельками группы и её владельца */
    public async groupBudgetAdd(data: IGroupBudgetAddDto): Promise<void> {
        return this.call<void, IGroupBudgetAddDto>(`${GROUP_URL}/${data.groupId}/budget`, { data: TraceUtil.addIfNeed(data), method: 'post' });
    }

    public async groupInvitationAdd(data: IGroupInvitationAddDto): Promise<void> {
        return this.call(`${GROUP_URL}/${data.groupId}/invitation`, { method: 'post', data });
    }

    public async groupInvitationList(groupId: number): Promise<Array<GroupInvitation>> {
        let items = await this.call<Array<GroupInvitation>>(`${GROUP_URL}/${groupId}/invitation`);
        return items.map(item => TransformUtil.toClass(GroupInvitation, item));
    }

    public async groupInvitationEdit(groupId: number, id: number, data: IGroupInvitationEditDto): Promise<void> {
        return this.call(`${GROUP_URL}/${groupId}/invitation/${id}`, { method: 'put', data });
    }

    public async groupInvitationRemove(groupId: number, id: number): Promise<void> {
        return this.call(`${GROUP_URL}/${groupId}/invitation/${id}`, { method: 'delete' });
    }

    public async groupMemberAdd(data: IGroupMemberAddDto): Promise<IGroupMemberAddDtoResponse> {
        return this.call<IGroupMemberAddDtoResponse, IGroupMemberAddDto>(`${GROUP_URL}/${data.groupId}/member`, { data: TraceUtil.addIfNeed(data), method: 'post' });
    }

    public async groupMemberEdit(data: IGroupMemberEditDto): Promise<IGroupMemberEditDtoResponse> {
        return this.call<IGroupMemberEditDtoResponse, IGroupMemberEditDto>(`${GROUP_URL}/member/${data.id}`, { data: TraceUtil.addIfNeed(data), method: 'put' });
    }

    public async groupMemberRemove(id: number): Promise<void> {
        return this.call<void, number>(`${GROUP_URL}/member/${id}`, { method: 'delete' });
    }

    // --------------------------------------------------------------------------
    //
    //  Agent Graph Methods
    //
    // --------------------------------------------------------------------------

    public async agentGraphAdd(data: IAgentGraphAddDto): Promise<IAgentGraphAddDtoResponse> {
        let item = await this.call<IAgentGraphAddDtoResponse, IAgentGraphAddDto>(`${AGENT_GRAPH_URL}`, { data: TraceUtil.addIfNeed(data), method: 'post' });
        return TransformUtil.toClass(AgentGraph, item);
    }

    public async agentGraphEdit(data: IAgentGraphEditDto): Promise<IAgentGraphEditDtoResponse> {
        let item = await this.call<IAgentGraphEditDtoResponse, IAgentGraphEditDto>(`${AGENT_GRAPH_URL}/${data.id}`, { method: 'put', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(AgentGraph, item);
    }

    public async agentGraphList(data?: IAgentGraphListDto): Promise<IAgentGraphListDtoResponse> {
        let item = await this.call<IAgentGraphListDtoResponse, IAgentGraphListDto>(`${AGENT_GRAPH_URL}`, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(AgentGraph, item.items);
        return item;
    }

    public async agentGraphGet(id: number): Promise<IAgentGraphGetDtoResponse> {
        let item = await this.call<IAgentGraphGetDtoResponse, number>(`${AGENT_GRAPH_URL}/${id}`);
        return TransformUtil.toClass(AgentGraph, item);
    }

    public async agentGraphRemove(id: number): Promise<void> {
        return this.call<void, number>(`${AGENT_GRAPH_URL}/${id}`, { method: 'delete' });
    }

    // --------------------------------------------------------------------------
    //
    //  Agent Graph Run Methods
    //
    // --------------------------------------------------------------------------

    public async agentGraphRun(id: number, data: IAgentGraphRunDto): Promise<IAgentGraphRunDtoResponse> {
        let item = await this.call<IAgentGraphRunDtoResponse, IAgentGraphRunDto>(`${AGENT_GRAPH_URL}/${id}/run`, { method: 'post', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(AgentGraphRun, item);
    }

    public async agentGraphRunResume(session: string, data: IAgentGraphResumeDto): Promise<IAgentGraphResumeDtoResponse> {
        let item = await this.call<IAgentGraphResumeDtoResponse, IAgentGraphResumeDto>(`${AGENT_GRAPH_RUN_URL}/${session}/resume`, { method: 'post', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(AgentGraphRun, item);
    }

    public async agentGraphRunGet(session: string): Promise<IAgentGraphRunGetDtoResponse> {
        let item = await this.call<IAgentGraphRunGetDtoResponse, string>(`${AGENT_GRAPH_RUN_URL}/${session}`);
        return TransformUtil.toClass(AgentGraphRun, item);
    }

    public async agentGraphRunList(data?: IAgentGraphRunListDto): Promise<IAgentGraphRunListDtoResponse> {
        let item = await this.call<IAgentGraphRunListDtoResponse, IAgentGraphRunListDto>(`${AGENT_GRAPH_RUN_URL}`, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(AgentGraphRun, item.items);
        return item;
    }

    public async agentGraphRunCancel(session: string): Promise<void> {
        return this.call<void, string>(`${AGENT_GRAPH_RUN_URL}/${session}`, { method: 'delete' });
    }

    public async agentGraphRunRemove(session: string): Promise<void> {
        return this.call<void, string>(`${AGENT_GRAPH_RUN_URL}/${session}/remove`, { method: 'delete' });
    }

    // --------------------------------------------------------------------------
    //
    //  File Methods
    //
    // --------------------------------------------------------------------------

    public async fileLinkAdd(data: IFileLinkAddDto): Promise<IFileAddDtoResponse> {
        let item = await this.call<IFileAddDtoResponse, IFileLinkAddDto>(`${FILE_LINK_URL}`, { data: TraceUtil.addIfNeed(data), method: 'post' });
        item = TransformUtil.toClass(File, item);
        return item;
    }

    public async fileBufferAdd(data: IFileBufferAddDto): Promise<IFileAddDtoResponse> {
        let item = await this.call<IFileAddDtoResponse, IFileBufferAddDto>(`${FILE_BUFFER_URL}`, { data: TraceUtil.addIfNeed(data), method: 'post' });
        item = TransformUtil.toClass(File, item);
        return item;
    }

    public async fileDirectoryAdd(data: IFileDirectoryAddDto): Promise<IFileAddDtoResponse> {
        let item = await this.call<IFileAddDtoResponse, IFileDirectoryAddDto>(`${FILE_DIRECTORY_URL}`, { data: TraceUtil.addIfNeed(data), method: 'post' });
        item = TransformUtil.toClass(File, item);
        return item;
    }

    public async artifactList(data?: IArtifactListDto): Promise<IArtifactListDtoResponse> {
        let item = await this.call<IArtifactListDtoResponse, IArtifactListDto>(ARTIFACT_URL, { data: TraceUtil.addIfNeed(data) });
        for (let artifact of item.items) {
            artifact.createdDate = new Date(artifact.createdDate);
            artifact.activityDate = new Date(artifact.activityDate);
        }
        return item;
    }

    public async fileTagList(data?: IFileTagListDto): Promise<IFileTagListDtoResponse> {
        return this.call<IFileTagListDtoResponse, IFileTagListDto>(FILE_TAG_URL, { data: TraceUtil.addIfNeed(data) });
    }

    public async fileList(data?: IFileListDto): Promise<IFileListDtoResponse> {
        let item = await this.call<IFileListDtoResponse, IFileListDto>(`${FILE_URL}`, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(File, item.items);
        return item;
    }

    public async fileDownloadGet(id: number): Promise<IFileDownloadGetDtoResponse> {
        return this.call<IFileDownloadGetDtoResponse, number>(`${FILE_URL}/${id}/download`);
    }

    public async fileContentGet(id: number): Promise<ArrayBuffer> {
        return this.call<ArrayBuffer, number>(`${FILE_URL}/${id}/content`, { responseType: 'arraybuffer' });
    }

    public async fileTextGet(id: number): Promise<IFileTextGetDtoResponse> {
        return this.call<IFileTextGetDtoResponse, number>(`${FILE_URL}/${id}/text`);
    }

    public async fileGet(id: number): Promise<IFileGetDtoResponse> {
        let item = await this.call<IFileGetDtoResponse, number>(`${FILE_URL}/${id}`);
        return TransformUtil.toClass(File, item);
    }

    public async fileEdit(data: IFileEditDto): Promise<IFileEditDtoResponse> {
        let item = await this.call<IFileEditDtoResponse, IFileEditDto>(`${FILE_URL}/${data.id}`, { method: 'put', data: TraceUtil.addIfNeed(data) });
        return TransformUtil.toClass(File, item);
    }

    public async fileGroupAdd(id: number, groupId: number): Promise<void> {
        return this.call<void>(`${FILE_URL}/${id}/group/${groupId}`, { method: 'put' });
    }

    public async fileGroupRemove(id: number, groupId: number): Promise<void> {
        return this.call<void>(`${FILE_URL}/${id}/group/${groupId}`, { method: 'delete' });
    }

    public async fileRemove(id: number): Promise<void> {
        return this.call<void, number>(`${FILE_URL}/${id}`, { method: 'delete' });
    }

    public async fileContentVectorAdd(data: IFileContentVectorAddDto): Promise<void> {
        return this.call<void, IFileContentVectorAddDto>(`${FILE_CONTENT_VECTOR_URL}`, { method: 'post', data: TraceUtil.addIfNeed(data) }, { timeout: AI_MODEL_TIMEOUT });
    }

    public async fileContentVectorGet(id: number): Promise<IFileContentVectorGetDtoResponse> {
        return this.call<IFileContentVectorGetDtoResponse, number>(`${FILE_CONTENT_VECTOR_URL}/${id}/content`, { method: 'get' }, { timeout: AI_MODEL_TIMEOUT });
    }

    public async fileContentVectorSplit(data: IFileContentVectorSplitDto): Promise<IFileContentVectorSplitDtoResponse> {
        return this.call<IFileContentVectorSplitDtoResponse, IFileContentVectorSplitDto>(`${FILE_CONTENT_VECTOR_URL}/split`, { method: 'post', data: TraceUtil.addIfNeed(data) }, { timeout: AI_MODEL_TIMEOUT });
    }

    public async fileContentVectorSearch(data: IFileContentVectorSearchDto): Promise<IFileContentVectorSearchDtoResponse> {
        return this.call<IFileContentVectorSearchDtoResponse, IFileContentVectorSearchDto>(`${FILE_CONTENT_VECTOR_URL}/search`, { data: TraceUtil.addIfNeed(data) }, { timeout: AI_MODEL_TIMEOUT });
    }

    public async fileContentVectorRemove(id: number): Promise<void> {
        return this.call<void, number>(`${FILE_CONTENT_VECTOR_URL}/${id}`, { method: 'delete' }, { timeout: AI_MODEL_TIMEOUT });
    }

    public async fileContentAnonymize(data: IFileContentAnonymizeDto): Promise<IFileContentAnonymizeDtoResponse> {
        return this.call<IFileContentAnonymizeDtoResponse, IFileContentAnonymizeDto>(`${FILE_CONTENT_ANONYMIZE_URL}`, { method: 'post', data: TraceUtil.addIfNeed(data) }, { timeout: AI_MODEL_TIMEOUT });
    }

    public async fileContentDeanonymize(data: IFileContentDeanonymizeDto): Promise<IFileContentDeanonymizeDtoResponse> {
        return this.call<IFileContentDeanonymizeDtoResponse, IFileContentDeanonymizeDto>(`${FILE_CONTENT_ANONYMIZE_URL}/deanonymize`, { method: 'post', data: TraceUtil.addIfNeed(data) }, { timeout: AI_MODEL_TIMEOUT });
    }

    // --------------------------------------------------------------------------
    //
    //  Task Methods
    //
    // --------------------------------------------------------------------------

    public async task<V extends ITaskTaskResponse = ITaskTaskResponse>(data: ITaskDto, timeout: number = AI_MODEL_TIMEOUT): Promise<ITaskApiResponse<V>> {
        return this.call<ITaskApiResponse<V>, ITaskDto>(TASK_URL, { data: TraceUtil.addIfNeed(data), method: 'post' }, { timeout });
    }

    public async taskEstimate(data: ITaskEstimateDto): Promise<ITaskEstimateDtoResponse> {
        return this.call<ITaskEstimateDtoResponse, ITaskEstimateDto>(`${TASK_URL}/estimate`, { data, method: 'post' });
    }

    public async taskCost(operationId: string): Promise<IAiTaskCost> {
        return this.call<IAiTaskCost>(`${TASK_URL}/cost/${encodeURIComponent(operationId)}`, { method: 'get', isHandleError: false });
    }

    public async taskAbort(session: string, isHandleError: boolean = false): Promise<void> {
        return this.call<void, void>(`${TASK_URL}/${session}`, { method: 'delete', isHandleError });
    }

    public async taskProgress(session: string, isHandleError: boolean = false): Promise<IAiTaskProgress<ITaskProgress>> {
        return this.call<IAiTaskProgress<ITaskProgress>>(`${TASK_URL}/${session}`, { method: 'get', isHandleError });
    }

    // --------------------------------------------------------------------------
    //
    //  Ai Model
    //
    // --------------------------------------------------------------------------

    public async aiToolSettingsValidate(data: IAiToolConnection): Promise<IAiToolConnection> {
        return this.call<IAiToolConnection, IAiToolConnection>(`${AI_MODELS_URL}/tool-settings/validate`, { method: 'post', data });
    }

    public async aiModelList(data?: IAiModelListDto): Promise<IAiModelListDtoResponse> {
        return this.call<IAiModelListDtoResponse>(AI_MODELS_URL, { data });
    }

    public async coinRateList(data?: ICoinRateListDto): Promise<ICoinRateListDtoResponse> {
        return this.call<ICoinRateListDtoResponse>(COIN_RATE_URL, { data });
    }

    public async coinRateAdd(data: ICoinRateAddDto): Promise<void> {
        await this.call(COIN_RATE_URL, { method: 'post', data });
    }

    public async billingRuleList(data?: IBillingRuleListDto): Promise<IBillingRuleListDtoResponse> {
        return this.call<IBillingRuleListDtoResponse>(BILLING_RULE_URL, { data });
    }

    public async billingRuleAdd(data: IBillingRuleAddDto): Promise<void> {
        await this.call(BILLING_RULE_URL, { method: 'post', data });
    }

    public async billingRuleEdit(id: number, data: IBillingRuleEditDto): Promise<void> {
        await this.call(`${BILLING_RULE_URL}/${id}`, { method: 'put', data });
    }

    public async billingRuleRemove(id: number): Promise<void> {
        await this.call(`${BILLING_RULE_URL}/${id}`, { method: 'delete' });
    }

    public async aiModelRecordList(data?: IAiModelRecordListDto): Promise<IAiModelRecordListDtoResponse> {
        const page = await this.call<IAiModelRecordListDtoResponse>(AI_MODEL_MANAGEMENT_URL, { data });
        page.items = TransformUtil.toClassMany(AiModelRecord, page.items);
        return page;
    }

    public async aiModelEdit(data: IAiModelEditDto): Promise<AiModelRecord> {
        const { id, ...changes } = data;
        const item = await this.call<AiModelRecord>(`${AI_MODEL_MANAGEMENT_URL}/${id}`, { method: 'put', data: changes });
        return TransformUtil.toClass(AiModelRecord, item);
    }

    public async aiModelDescriptionGet(data: IAiModelReference): Promise<IAiModelDescription> {
        return this.call<IAiModelDescription, IAiModelReference>(`${AI_MODELS_URL}/details`, { data });
    }

    public async aiImageModelList(): Promise<Array<IAiImageModelDescription>> {
        return this.call<Array<IAiImageModelDescription>>(AI_IMAGE_MODEL_URL);
    }

    public async aiImageModelGet(data: IAiImageModelReference): Promise<IAiImageModelDescription> {
        return this.call<IAiImageModelDescription, IAiImageModelReference>(`${AI_IMAGE_MODEL_URL}/details`, { data });
    }

    public async aiModelGet(data: IAiModelGetDto): Promise<IAiModelGetDtoResponse> {
        return this.call<IAiModelGetDtoResponse, IAiModelGetDto>(`${AI_MODEL_URL}/${data.name}`, { data: TraceUtil.addIfNeed(data) });
    }

    //--------------------------------------------------------------------------
    //
    // 	Tool Methods
    //
    //--------------------------------------------------------------------------

    public async toolConvert<T = File | string>(data: IToolConvertDto): Promise<T> {
        let { output } = await this.call<IToolConvertDtoResponse<T>, IToolConvertDto>(`${TOOL_URL}/convert`, { data, method: 'post' }, { timeout: AI_MODEL_TIMEOUT });
        return !_.isString(output) ? TransformUtil.toClass(File, output) as T : output;
    }

    // --------------------------------------------------------------------------
    //
    //  Management Methods
    //
    // --------------------------------------------------------------------------

    public async managementActionList(data?: IActionListDto): Promise<IActionListDtoResponse> {
        let page = await this.call<IActionListDtoResponse, IActionListDto>(MANAGEMENT_ACTION_URL, { data });
        page.items = TransformUtil.toClassMany(Action, page.items);
        return page;
    }

    public async groupActionList(groupId: number, data?: IActionListDto): Promise<IActionListDtoResponse> {
        let page = await this.call<IActionListDtoResponse, IActionListDto>(`${GROUP_URL}/${groupId}/action`, { data });
        page.items = TransformUtil.toClassMany(Action, page.items);
        return page;
    }

    public async managementUserList(data?: IUserListDto): Promise<IUserListDtoResponse> {
        let item = await this.call<IUserListDtoResponse, IUserListDto>(`${MANAGEMENT_USER_URL}`, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(User, item.items);
        return item;
    }

    public async managementFileList(data?: IFileListDto): Promise<IFileListDtoResponse> {
        let item = await this.call<IFileListDtoResponse, IFileListDto>(`${MANAGEMENT_FILE_URL}`, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(File, item.items);
        return item;
    }

    public async managementConversationList(data?: IConversationListDto): Promise<IConversationListDtoResponse> {
        let item = await this.call<IConversationListDtoResponse, IConversationListDto>(MANAGEMENT_CONVERSATION_URL, { data: TraceUtil.addIfNeed(data) });
        item.items = TransformUtil.toClassMany(Conversation, item.items);
        return item;
    }

    // --------------------------------------------------------------------------
    //
    //  Other Methods
    //
    // --------------------------------------------------------------------------

    public async oauth(state: string): Promise<IOAuthPopUpDto> {
        return this.call<IOAuthPopUpDto>(`${OAUTH_URL}/${state}`, { data: TraceUtil.addIfNeed({}) });
    }

    public async locale(project: string, locale: string, version?: string): Promise<any> {
        return this.call<any>(`${LOCALE_URL}/${project}/${locale}`, { data: { version } });
    }

    public async contentGet(idOrUrl: string | number): Promise<string> {
        return this.call<string, IContentGetDto>(`${CONTENT_URL}`, { data: { idOrUrl } });
    }

    //--------------------------------------------------------------------------
    //
    // 	Public Properties
    //
    //--------------------------------------------------------------------------

    public get oauthRedirectUrl(): string {
        return `${this.url}${OAUTH_URL}`;
    }
}

const PREFIX = 'api/';

export const TOOL_URL = PREFIX + 'tool';
export const TASK_URL = PREFIX + 'task';
export const USER_URL = PREFIX + 'user';
export const USER_TOKEN_URL = PREFIX + 'userToken';
export const OAUTH_URL = PREFIX + 'oauth';
export const AGENT_URL = PREFIX + 'agent';
export const MCP_SERVER_URL = PREFIX + 'mcpServer';
export const GROUP_URL = PREFIX + 'group';
export const AGENT_GRAPH_URL = PREFIX + 'agentGraph';
export const AGENT_GRAPH_RUN_URL = PREFIX + 'agentGraphRun';
export const LOCALE_URL = PREFIX + 'locale';
export const CONTENT_URL = PREFIX + 'content';
export const AI_MODELS_URL = PREFIX + 'aimodels';
export const AI_MODEL_MANAGEMENT_URL = PREFIX + 'management/aimodel';
export const AI_IMAGE_MODEL_URL = PREFIX + 'aiimagemodel';
export const AI_MODEL_URL = PREFIX + 'aimodel';
export const CONVERSATION_URL = PREFIX + 'conversation';

export const USER_SEARCH_URL = PREFIX + 'userSearch';

export const ARTIFACT_URL = PREFIX + 'artifact';
export const FILE_URL = PREFIX + 'file';
export const FILE_LINK_URL = PREFIX + 'fileLink';
export const FILE_BUFFER_URL = PREFIX + 'fileBuffer';
export const FILE_TAG_URL = PREFIX + 'fileTag';
export const FILE_DIRECTORY_URL = PREFIX + 'fileDirectory';
export const FILE_CONTENT_VECTOR_URL = PREFIX + 'fileContentVector';
export const FILE_CONTENT_ANONYMIZE_URL = PREFIX + 'fileContentAnonymize';

export const OPEN_AI_FILE_URL = PREFIX + 'openAi/file';
export const OPEN_AI_AGENT_URL = PREFIX + 'openAi/agent';

export const COIN_URL = PREFIX + 'coin';
export const COIN_RATE_URL = COIN_URL + '/rate';
export const BILLING_RULE_URL = COIN_URL + '/billingRule';
export const PAYMENT_URL = PREFIX + 'payment';
export const PAYMENT_TRANSACTION_URL = PREFIX + 'paymentTransaction';

export const HEALTH_STAND_URL = 'health/stand';
export const CONFIG_URL = PREFIX + 'config';
export const INIT_URL = PREFIX + 'init';
export const LOGIN_URL = PREFIX + 'login';
export const LOGOUT_URL = PREFIX + 'logout';

export const MANAGEMENT_GENERATION_URL = PREFIX + 'management/generation';
export const MANAGEMENT_TASK_FAILURE_URL = PREFIX + 'management/task/failure';
export const MANAGEMENT_PAYMENT_STATISTICS_URL = PREFIX + 'management/paymentTransaction/statistics';
export const MANAGEMENT_ACTION_URL = PREFIX + 'management/action';
export const MANAGEMENT_USER_URL = PREFIX + 'management/user';
export const MANAGEMENT_FILE_URL = PREFIX + 'management/file';
export const MANAGEMENT_CONVERSATION_URL = PREFIX + 'management/conversation';


export const OPEN_ID_REFRESH_URL = 'api/openId/getTokenByRefreshToken';
export const OPEN_ID_LOGOUT_URL = 'api/openId/logoutByRefreshToken';
