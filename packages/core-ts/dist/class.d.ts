import { $Fn } from 'lib/function';
import * as T from 'lib/type';
interface $ClassSymbols {
    readonly Class: unique symbol;
    readonly ctr: unique symbol;
    readonly id: unique symbol;
}
declare const $ClassSymbols: $ClassSymbols;
declare let _: $ClassSymbols;
interface $Interface {
}
interface $Constructor<TInterface extends $Interface, TArgs extends T.Tuple> {
    (this: TInterface, ...args: TArgs): TInterface | void;
}
declare namespace $Class {
    type TInterface<TClass> = TClass extends $Class<infer TInterface, T.Any> ? TInterface : never;
    type TArgs<TClass> = TClass extends $Class<T.Any, infer TArgs> ? TArgs : never;
    type Prototype<TInterface extends $Interface, TArgs extends T.Tuple> = TInterface & {
        constructor: $Class<TInterface, TArgs>;
    };
    type Intersect<TClasses extends $Class[]> = ($Class<T.Any.Cast<T.Any.IntersectUnion<TClasses[number] extends infer TClass ? TClass extends any ? $Class.TInterface<TClass> : never : never>, $Interface>>);
}
interface $Class<A extends $Interface = $Interface, TArgs extends T.Tuple = T.Tuple> {
    new (...args: TArgs): A;
    (...args: TArgs): A | void;
    prototype: $Class.Prototype<A, TArgs>;
    [_.Class]: true;
    [_.ctr]: $Constructor<A, TArgs>;
    [_.id]: symbol;
    $Class: <TPrivateKey extends keyof (typeof _)>(this: this, key: TPrivateKey) => this[(typeof _)[TPrivateKey]];
    $call: (this: $Class<A, TArgs>, thisArg: A) => void;
    $isCalled: (this: $Class<A, TArgs>, thisArg: A) => boolean;
}
declare class $Class<A, TArgs extends T.Tuple> {
    constructor(ctr: $Constructor<A, TArgs>);
    static extend: (<TSuperClasses extends $Class[]>(...$superClasses: TSuperClasses) => <A extends $Class.TInterface<$Class.Intersect<TSuperClasses>>, TArgs extends T.Tuple>($class: $Class<A, TArgs>) => (...ctrArgs: {
        [I in keyof TSuperClasses]: (args: TArgs) => $Class.TArgs<TSuperClasses[I]>;
    }) => $Class<A, TArgs>);
    static override: <TFn extends $Fn>(fn: TFn) => (define: ($super: TFn) => TFn) => TFn;
    static mixin: (<TSuperClass extends $Class>($superClass: TSuperClass) => <TClass extends $Class<$Interface, []>>($class: TClass) => $Class<$Class.TInterface<TSuperClass> & $Class.TInterface<TClass>, $Class.TArgs<TSuperClass>>);
}
declare let $ES6Class: (<A extends $Interface>() => <TClass extends new (...args: T.Any[]) => T.Any, TStatic extends T.Object.Record>($class: TClass, $static: TStatic) => TClass & TStatic & $Class<A, T.Any[]>);
export { $Class, $Interface, $Constructor, $ES6Class, };
