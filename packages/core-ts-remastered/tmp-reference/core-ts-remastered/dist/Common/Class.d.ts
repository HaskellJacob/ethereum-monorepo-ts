import * as T from 'lib/Type';
interface ClassSymbols {
    readonly Class: unique symbol;
    readonly inherit: unique symbol;
}
declare const ClassSymbols: ClassSymbols;
declare let _: ClassSymbols;
declare namespace Class {
    type TInterface<TClass> = TClass extends Class<infer TInterface, T.Any> ? TInterface : never;
    type TArgs<TClass> = TClass extends Class<T.Any, infer TArgs> ? TArgs : never;
    type Interface = T.Object<{}>;
    interface ConstructorFunction<TInterface extends Class.Interface, TArgs extends T.Tuple = T.Tuple> {
        (this: TInterface & {
            [_.Class]?: TInterface;
        }, ...args: TArgs): TInterface | void;
    }
    type Prototype<TInterface extends Class.Interface, TArgs extends T.Tuple> = TInterface & {
        constructor: Class<TInterface, TArgs>;
    };
    type Intersect<TClasses extends Class[]> = (Class<T.Any.IntersectUnion<TClasses[number] extends infer TClass ? TClass extends any ? Class.TInterface<TClass> : never : never> & Class.Interface> & {});
}
interface Class<TInterface = Class.Interface, TArgs extends T.Tuple = T.Tuple> {
    new (...args: TArgs): TInterface;
    (...args: TArgs): void;
    prototype: Class.Prototype<TInterface, TArgs>;
    [_.inherit]: (prototype: TInterface) => T.Object.Partial<TInterface>;
    extend: (<TSuperClasses extends Class[]>(this: Class<TInterface, TArgs>, ...SuperClasses: TSuperClasses) => ((...makeSuperArgs: {
        [I in keyof TSuperClasses]: (args: TArgs) => Class.TArgs<TSuperClasses[I]>;
    }) => Class<Class.TInterface<Class.Intersect<TSuperClasses>> & TInterface, TArgs>));
    clone: () => this;
    mutate: (this: this, callback: (ThisClass: this) => void) => this;
}
declare class Class<TInterface, TArgs extends T.Tuple> {
    constructor(constructorFn: Class.ConstructorFunction<TInterface, TArgs>, inherit?: Class<TInterface, TArgs>[typeof _['inherit']]);
    static extend: (<TSuperClasses extends Class[]>(...SuperClasses: TSuperClasses) => <TInterface extends Class.TInterface<Class.Intersect<TSuperClasses>>, TArgs extends T.Tuple>(makeClass: (...SuperClasses: TSuperClasses) => Class<TInterface, TArgs>) => Class<TInterface, TArgs>);
    /** deprecated */
    static mixin: (<TSuperClasses extends Class[]>(...SuperClasses: TSuperClasses) => <TInterface extends Class.TInterface<Class.Intersect<TSuperClasses>>, TArgs extends T.Tuple>(Class: Class<TInterface, TArgs>) => Class<TInterface, TArgs>);
}
export { Class, ClassSymbols };
