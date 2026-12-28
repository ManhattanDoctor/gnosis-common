/** Client-reported attribution only. Never use as proof of identity, ownership or pricing. */
export interface IApplicationContext {
    id: string;
    source?: IApplicationSource;
    /** Optional application data for the output file. Not part of billing attribution. */
    data?: Record<string, unknown>;
}

export interface IApplicationSource {
    id: string;
    version?: number;
}
