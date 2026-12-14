export enum BytePlusVideoModel {
    SEEDANCE_1_0_PRO = 'seedance-1-0-pro-250528',
    SEEDANCE_1_0_PRO_FAST = 'seedance-1-0-pro-fast-251015',
    SEEDANCE_2_0 = 'dreamina-seedance-2-0-260128',
    SEEDANCE_2_0_FAST = 'dreamina-seedance-2-0-fast-260128',
    SEEDANCE_2_0_MINI = 'dreamina-seedance-2-0-mini-260615',
    SEEDANCE_2_5 = 'dreamina-seedance-2-5-260628',
    SEEDANCE_2_5_FLASH = 'dreamina-seedance-2-5-flash-261115'
}

export interface IBytePlusVideoOptions {
    model: BytePlusVideoModel;
    resolution?: '480p' | '720p';
    duration?: number;
    aspectRatio?: string;
    prompt?: string;
}

export interface IBytePlusVideoConsumption {
    completionTokens: number;
}
