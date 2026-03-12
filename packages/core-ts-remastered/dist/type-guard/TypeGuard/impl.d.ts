import * as T from '@jacob-haskell-curry/core/type';
import '@jacob-haskell-curry/core/type-plus';
declare namespace TypeGuard {
    type Tag = T.String;
    interface FullTag {
        (depth: T.Int): T.Any[];
    }
    interface Validate {
        (target: T.Any): (resolve: (self: TypeGuard<T.Any>) => void, reject: (self: TypeGuard<T.Any>, err?: Error) => void, trNext: (next: () => void) => [next: () => void][0]) => void;
    }
    interface StackTrace {
        guard: TypeGuard<T.Any>;
        err?: Error;
    }
    type TValue<TTypeGuard> = TTypeGuard extends TypeGuard<infer TValue> ? TValue : never;
}
interface TypeGuard<T0 = T.Any> {
}
declare class TypeGuard<T0> {
    validate: TypeGuard.Validate;
    tag: TypeGuard.Tag;
    fullTag: TypeGuard.FullTag;
    parent: TypeGuard<T.Any> | null;
    constructor(validate: (self: TypeGuard<T0>) => TypeGuard.Validate, tag: TypeGuard.Tag, fullTag: TypeGuard.FullTag);
    exec(target: T.Any): (resolve: () => void, reject: (stackTrace: TypeGuard.StackTrace) => void) => void;
    guard(target: T.Any): target is T0;
    asyncGuard(target: T.Any): (onResolve: (target: T0) => void, onReject: (stackTrace: TypeGuard.StackTrace) => void) => void;
    path(): TypeGuard.Tag[];
    toString(): string;
    belong(parent: TypeGuard): this;
    own(...children: TypeGuard[]): this;
}
export { TypeGuard };
export default TypeGuard;
