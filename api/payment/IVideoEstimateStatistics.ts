export enum VideoEstimateMode {
    TEXT = 'text',
    IMAGE = 'image',
    VIDEO = 'video'
}

export enum VideoEstimateReason {
    SOURCE_DURATION = 'SOURCE_DURATION',
    EXTERNAL_VIDEO = 'EXTERNAL_VIDEO',
    REFERENCE_TYPE = 'REFERENCE_TYPE',
    TARIFF = 'TARIFF',
    OPTIONS = 'OPTIONS',
    ERROR = 'ERROR'
}

export interface IVideoEstimateStatistics {
    model: string;
    mode: VideoEstimateMode;
    provider: string;
    reasons: Record<VideoEstimateReason, number>;
    starts: number;
    estimated: number;
    compared: number;
    meanError: string | null;
}
