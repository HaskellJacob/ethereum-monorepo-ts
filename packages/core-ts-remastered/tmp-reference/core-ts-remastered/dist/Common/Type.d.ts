declare type StringPermutations<T extends string, U extends string = T> = T extends any ? (T | `${T} ${StringPermutations<Exclude<U, T>>}`) : never;
declare type Values<T> = T[keyof T];
declare type VerticalProperties = 'left' | 'center' | 'right';
declare type HorizontalProperties = 'top' | 'middle' | 'bottom';
declare type Directions = Values<Values<{
    [V in VerticalProperties]: {
        [H in HorizontalProperties]: {
            [K in V | H]: boolean;
        };
    };
}>>;
/**
 * @document Permutations.ts
 *
 * I wanted to figure out, just for the challenge of it, whether I could, given an array type `A`, produce a type that
 * matches any array with every element of `A` exactly once in any order.  I *love* abusing the TS typing engine.  It
 * insulted my mother once.
 */
/**
 * Returns an array type that includes every element of `T` exactly once in any order.
 *
 * Obviously this produces an `n!` number of matching arrays.  My computer took a few minutes to verify 9-length arrays.
 */
declare type Permutations<T extends readonly any[]> = T['length'] extends 0 | 1 ? T : {
    [K in Indices<T>]: [T[K], ...Permutations<ExcludeElement<T, T[K]>>];
}[Indices<T>];
/** Removes the first instance of `T` from `A`. */
declare type ExcludeElement<A extends readonly any[], T extends any> = A extends readonly [infer H, ...infer R] ? H extends T ? T extends H ? R : [H, ...ExcludeElement<R, T>] : [H, ...ExcludeElement<R, T>] : A;
declare type As = [1, 2, 3, 4, 5];
declare type X = Permutations<As>;
declare type S = Exclude<keyof [], (string | symbol)> & (1 | 2 | 3);
declare const x: X;
declare type KeysToValues<T, Keys extends (keyof T)[]> = {
    [Index in keyof Keys]: Keys[Index] extends keyof T ? T[Keys[Index]] : never;
};
declare type Test = KeysToValues<{
    foo: number;
    bar: string;
    baz: boolean;
}, [
    'baz',
    'foo'
]>;
declare type ArrayKeys = keyof any[];
declare type Indices<T> = Exclude<keyof T, ArrayKeys>;
declare type NumberIndices<T extends {
    length: number;
}> = Exclude<Partial<T>["length"], T['length']> & number;
declare type Indices0<T extends {
    length: number;
}> = Cast<`${NumberIndices<T>}`, keyof T>;
declare type t0ds = Indices0<[string, number]>;
declare type t0 = NumberIndices<[string, number]>;
declare class FormArray<T extends [any, ...any[]]> {
    value: T;
    constructor(value: T);
    get<I extends Indices<T>>(index: I): T[I];
    get_<I extends NumberIndices<T>>(index: I): T[I];
}
declare type GetKeys<U> = U extends Record<infer K, any> ? K : never;
declare type UnionToIntersection<U extends object> = {
    [K in GetKeys<U>]: U extends Record<K, infer T> ? T : never;
};
