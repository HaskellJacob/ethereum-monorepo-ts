//https://github.com/microsoft/TypeScript/issues/32917
//https://stackoverflow.com/questions/47464913/intersection-of-mapped-types

type StringPermutations<T extends string, U extends string = T> =
    T extends any ? (T | `${T} ${StringPermutations<Exclude<U, T>>}`) : never;

    type Values<T> = T[keyof T];

    type VerticalProperties = 'left' | 'center' | 'right';
    type HorizontalProperties = 'top' | 'middle' | 'bottom';
    
    type Directions = Values<Values<{[V in VerticalProperties]: {[H in HorizontalProperties]: {[K in V | H]: boolean}}}>>;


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
 type Permutations<T extends readonly any[]> =
 T['length'] extends 0 | 1
   ? T // if T only has one permutation, just return it
   : {
     // put each member of T first in an array, and concatenate the permutations of T without that member
     [K in Indices<T>]: [T[K], ...Permutations<ExcludeElement<T, T[K]>>]
   }[Indices<T>]; // get the union of all permutations starting with each element of T

/** Removes the first instance of `T` from `A`. */
type ExcludeElement<A extends readonly any[], T extends any> =
 A extends readonly [infer H, ...infer R]
   ? H extends T ? T extends H
     ? R // we've found T; just return what's left
     : [H, ...ExcludeElement<R, T>] : [H, ...ExcludeElement<R, T>] // H is not our T
   : A;

type As = [1, 2, 3, 4, 5];
type X = Permutations<As>;
type S = Exclude<keyof [], (string | symbol)> & (1 | 2 | 3);
const x: X = [5, 1, 4, 2, 3];
type KeysToValues<T, Keys extends (keyof T)[]> = {
  [Index in keyof Keys]: Keys[Index] extends keyof T ? T[Keys[Index]] : never;
};

type Test = KeysToValues<
  {foo: number, bar: string, baz: boolean},
  ['baz', 'foo']
>;

//////////
type ArrayKeys = keyof any[];
type Indices<T> = Exclude<keyof T, ArrayKeys>;
type NumberIndices<T extends {length: number}> = Exclude<Partial<T>["length"], T['length']> & number;
type Indices0<T extends {length: number}> = Cast<`${NumberIndices<T>}`, keyof T>;
type t0ds = Indices0<[string, number]>;

type t0 = NumberIndices<[string, number]>;
class FormArray<T extends [any, ...any[]]> {
  constructor(public value: T) {}

  get<I extends Indices<T>>(index: I): T[I] {
    return this.value[index];
  }
  get_<I extends NumberIndices<T>>(index: I): T[I] {
    return this.value[index];
  }
}
new FormArray([3, 4, 1]).get_(2)

type GetKeys<U> = U extends Record<infer K, any> ? K : never
type UnionToIntersection<U extends object> = {
   [K in GetKeys<U>]: U extends Record<K, infer T> ? T : never
}