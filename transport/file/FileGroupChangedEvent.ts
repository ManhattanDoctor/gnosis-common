import { TransportEvent } from '@ts-core/common';
import { IFileEventDto } from './IFileEventDto';

export class FileGroupChangedEvent extends TransportEvent<IFileGroupChangedEventDto> {
    // --------------------------------------------------------------------------
    //
    //  Public Static Properties
    //
    // --------------------------------------------------------------------------

    public static readonly NAME = 'FileGroupChangedEvent';

    // --------------------------------------------------------------------------
    //
    //  Constructor
    //
    // --------------------------------------------------------------------------

    public constructor(data: IFileGroupChangedEventDto) {
        super(FileGroupChangedEvent.NAME, data);
    }
}
export interface IFileGroupChangedEventDto extends IFileEventDto {
    groupId: number;
}
