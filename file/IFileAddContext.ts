import type { IApplicationContext } from '../application';
import { IFileGeneration, FileGenerationDto } from './IFileGeneration';
import { ApiPropertyOptional } from '@ts-core/swagger';

/** Defaults for newly created results. Undefined inherits; null directory means root; [] clears tags. */
export interface IFileOutputSettings {
    groupId?: number | null;
    directory?: string | null;
    tags?: Array<string>;
}

export enum FileOriginKind {
    UPLOAD = 'UPLOAD',
    GENERATION = 'GENERATION',
    PROCESSING = 'PROCESSING',
}

export interface IVideoGenerationSettings {
    isEditing?: boolean;
    model: string;
    duration?: number;
    aspectRatio?: string;
    size?: string;
    referenceMode?: 'frames' | 'references';
}

export interface IVideoGenerationTrace {
    requested: IVideoGenerationSettings;
    submitted: IVideoGenerationSettings;
    actual?: { duration?: number; aspectRatio?: string };
}

export interface IVideoResultWarnings {
    aspectRatio?: { expected: string; actual: string; sourceFrame?: boolean };
    duration?: { expected: number; actual: number; supportedDurations?: Array<number> };
}

/** Immutable creation provenance. IDs remain historical references if a source is deleted. */
export interface IFileOrigin {
    application?: IApplicationContext;
    kind: FileOriginKind;
    generation?: IFileGeneration;
    videoTrace?: IVideoGenerationTrace;
    videoWarnings?: IVideoResultWarnings;
    operationId?: string;
    groupFallback?: boolean;
    directoryFallback?: boolean;
    sourceFileIds?: Array<number>;
}

export interface IFileAddContext extends IFileOutputSettings {
    /** Internal file reservation, persisted with a background job; not a public input. */
    reservationId?: string;
    /** Читаемое имя результата; не является ключом объекта в хранилище. */
    name?: string;
    origin?: IFileOrigin;
}

export class FileOutputSettingsDto implements IFileOutputSettings {
    @ApiPropertyOptional({ type: Number, nullable: true })
    public groupId?: number | null;

    @ApiPropertyOptional({ type: String, nullable: true, description: 'UID directory path; null means root' })
    public directory?: string | null;

    @ApiPropertyOptional({ type: [String], description: 'Tags for new results; an empty array means no tags' })
    public tags?: Array<string>;
}

export class FileOriginDto implements IFileOrigin {
    @ApiPropertyOptional({ type: Object, description: 'Unverified application and source supplied at launch' })
    public application?: IApplicationContext;

    @ApiPropertyOptional({ type: FileGenerationDto, description: 'Immutable validated request for this generated file; absent on older files' })
    public generation?: IFileGeneration;

    @ApiPropertyOptional({ type: Object, description: 'Requested, submitted and measured video settings' })
    public videoTrace?: IVideoGenerationTrace;

    @ApiPropertyOptional({ type: Object, description: 'Differences between requested and measured video properties' })
    public videoWarnings?: IVideoResultWarnings;

    @ApiPropertyOptional({ description: 'Requested team became unavailable before saving' })
    public groupFallback?: boolean;

    @ApiPropertyOptional({ description: 'Requested folder disappeared; generated result was saved in root' })
    public directoryFallback?: boolean;

    @ApiPropertyOptional({ enum: FileOriginKind })
    public kind: FileOriginKind;

    @ApiPropertyOptional({ description: 'Creation operation identifier' })
    public operationId?: string;

    @ApiPropertyOptional({ type: [Number], description: 'Historical input file identifiers' })
    public sourceFileIds?: Array<number>;
}
