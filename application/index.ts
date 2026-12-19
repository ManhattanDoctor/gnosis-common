/** Client-reported attribution only. Never use as proof of identity, ownership or pricing. */
export interface IApplicationContext {
    id: string;
    source?: IApplicationSource;
}

export interface IApplicationSource {
    id: string;
    version?: number;
}
