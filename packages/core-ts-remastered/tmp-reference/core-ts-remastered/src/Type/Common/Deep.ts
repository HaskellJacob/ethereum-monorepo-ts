type DeepMerge<T1, T2> = (
  T1 extends object ? (
    T2 extends object ? (
      MergeToOne<(
        { [K in (keyof T2 & keyof T1 & RequiredKeys<T1 | T2>)]: DeepMerge<T1[K], T2[K]> }
        & { [K in (keyof T2 & keyof T1 & OptionalKeys<T1 | T2>)]?: DeepMerge<T1[K], T2[K]> }

        & { [K in Exclude<RequiredKeys<T1>, keyof T2>]: T1[K] }
        & { [K in Exclude<OptionalKeys<T1>, keyof T2>]?: T1[K] }

        & { [K in Exclude<RequiredKeys<T2>, keyof T1>]: T2[K] }
        & { [K in Exclude<OptionalKeys<T2>, keyof T1>]?: T2[K] }
      )>
    ) : (
      T1 extends object ? T2 : T1 | T2
    )
  ) : (
    T2 extends object ? T1 : T1 | T2
  )
);

type MergeToOne<T> = (
  T extends object ? { [K in keyof T]: (
    K extends RequiredKeys<T> ? Exclude<T[K], undefined> : T[K]
  )} : never
)

type RequiredKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? never : K }[keyof T];
type OptionalKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? K : never }[keyof T];

type SubpropertyMerge<T> = (
  T extends (...args: infer A) => infer R ? 
  ((...args: SubpropertyMerge<A>) => SubpropertyMerge<R>) :
  T extends object ? 
  { [K in keyof T]: SubpropertyMerge<T[K]> } : 
  T
);

type SubpropertyMerge_0<T> = (
  T extends (...args: infer A) => infer R ? (
    (...args: A) =>  R
  ): (
    T extends object ? (
      T extends string | number | ((...args: any) => any) | symbol | boolean ? T
      : { [K in keyof T]: SubpropertyMerge_0<T[K]> }
    ) : T
  )
);

type SubpropertyMerge_2<T> = (
  T extends object ? (
    T extends string | number | ((...args: any) => any) | symbol | boolean ? T
    : { [K in keyof T]: SubpropertyMerge_2<T[K]> }
  ) : T
);

export {
  DeepMerge,
  SubpropertyMerge,
}
/** https://github.com/microsoft/TypeScript/issues/44660 */