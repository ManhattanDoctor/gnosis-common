import { TransportEvent } from "@ts-core/common";
import { IGroupEventDto } from "./IGroupEventDto";

export class GroupInvitationsChangedEvent extends TransportEvent<IGroupEventDto> {
    public static readonly NAME = 'GroupInvitationsChangedEvent';

    constructor(data: IGroupEventDto) {
        super(GroupInvitationsChangedEvent.NAME, data);
    }
}
