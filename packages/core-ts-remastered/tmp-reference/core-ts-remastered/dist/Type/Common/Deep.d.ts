declare type DeepMerge<T1, T2> = (T1 extends object ? (T2 extends object ? (MergeToOne<({
    [K in (keyof T2 & keyof T1 & RequiredKeys<T1 | T2>)]: DeepMerge<T1[K], T2[K]>;
} & {
    [K in (keyof T2 & keyof T1 & OptionalKeys<T1 | T2>)]?: DeepMerge<T1[K], T2[K]>;
} & {
    [K in Exclude<RequiredKeys<T1>, keyof T2>]: T1[K];
} & {
    [K in Exclude<OptionalKeys<T1>, keyof T2>]?: T1[K];
} & {
    [K in Exclude<RequiredKeys<T2>, keyof T1>]: T2[K];
} & {
    [K in Exclude<OptionalKeys<T2>, keyof T1>]?: T2[K];
})>) : (T1 extends object ? T2 : T1 | T2)) : (T2 extends object ? T1 : T1 | T2));
declare type MergeToOne<T> = (T extends object ? {
    [K in keyof T]: (K extends RequiredKeys<T> ? Exclude<T[K], undefined> : T[K]);
} : never);
declare type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Pick<T, K> ? never : K;
}[keyof T];
declare type OptionalKeys<T> = {
    [K in keyof T]-?: {} extends Pick<T, K> ? K : never;
}[keyof T];
declare type SubpropertyMerge<T> = (T extends (...args: infer A) => infer R ? ((...args: SubpropertyMerge<A>) => SubpropertyMerge<R>) : T extends object ? {
    [K in keyof T]: SubpropertyMerge<T[K]>;
} : T);
export { DeepMerge, SubpropertyMerge, };
/** https://github.com/microsoft/TypeScript/issues/44660 */ 
