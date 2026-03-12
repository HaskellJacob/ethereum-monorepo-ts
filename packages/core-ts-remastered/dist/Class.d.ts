import * as T from 'lib/type';
interface ClassInternalKeys {
    readonly Class: unique symbol;
    readonly ctor: unique symbol;
    readonly id: unique symbol;
    readonly superClasses: unique symbol;
}
declare const ClassInternalKeys: ClassInternalKeys;
declare let _: ClassInternalKeys;
declare namespace Class {
    type TInstance<TClass> = TClass extends Class<infer TInstance, T.Any> ? TInstance : never;
    type TArgs<TClass> = TClass extends Class<T.Any, infer TArgs> ? TArgs : never;
    interface Instance {
    }
    interface Constructor<TInstance extends Instance, TArgs extends T.Any[]> {
        (this: TInstance, ...args: TArgs): TInstance | void;
    }
    interface Mixin<TInstance extends Instance = Instance> extends Class<TInstance, []> {
    }
    type Prototype<TInstance extends Instance, TArgs extends T.Any[]> = TInstance & {
        constructor: Class<TInstance, TArgs>;
    };
    type e<TClasses extends Class[]> = T.Any.IntersectUnion<TClasses[number] extends infer TClass ? TClass extends any ? Class.TInstance<TClass> : never : never>;
    type b = e<Class[]>;
    type Intersect<TClasses extends Class[]> = (Class<T.Any.Cast<T.Any.IntersectUnion<TClasses[number] extends infer TClass ? TClass extends any ? Class.TInstance<TClass> : never : never>, Instance>>);
    interface Transformer<TClass extends Class = Class<T.Any>> {
        <TSubClass extends TClass>(Class: TSubClass): TSubClass;
    }
}
interface Class<TInstance extends Instance = Instance, TArgs extends T.Any[] = T.Any[]> {
    new (...args: TArgs): TInstance;
    (this: TInstance, ...args: TArgs): TInstance | void;
    prototype: Class.Prototype<TInstance, TArgs>;
    [_.Class]: true;
    [_.ctor]: Constructor<TInstance, TArgs>;
    [_.id]: symbol;
    [_.superClasses]: Class[];
    Class: <TInternalKey extends keyof (typeof _)>(this: this, key: TInternalKey) => this[(typeof _)[TInternalKey]];
    invoke: (this: Class<TInstance, TArgs>, thisArg: TInstance) => void;
    isInvoked: (this: Class<TInstance, TArgs>, thisArg: TInstance) => T.Bool;
    clone: (this: this) => [other: this][0];
}
declare class Class<TInstance extends Instance, TArgs extends T.Any[]> {
    constructor(ctor: Constructor<TInstance, TArgs>);
    static extend: <TSuperClasses extends Class<Instance, any[]>[]>(...superClasses: TSuperClasses) => <TInstance_1 extends T.Any.Cast<T.Any.IntersectUnion<TSuperClasses[number] extends infer TClass ? TClass extends any ? Class.TInstance<TClass> : never : never>, Instance>, TArgs_1 extends any[]>(ctor: Constructor<TInstance_1, TArgs_1>) => (...ctorArgs: { [I in keyof TSuperClasses]: (args: TArgs_1) => Class.TArgs<TSuperClasses[I]>; }) => Class<TInstance_1, TArgs_1>;
    static override: <TInstance_1 extends Instance, TArgs_1 extends any[], TKey extends keyof TInstance_1>(aClass: Class<TInstance_1, TArgs_1>, key: TKey) => (transform: TInstance_1[TKey] extends T.Function<any[], any> ? (method: TInstance_1[TKey]) => TInstance_1[TKey] : never) => Class<TInstance_1, TArgs_1>;
    static clone: <TInstance_1 extends Instance, TArgs_1 extends any[]>(From: Class<TInstance_1, TArgs_1>, To: Class<TInstance_1, TArgs_1>) => void;
    static mixin: <TMixinClasses extends Class.Mixin<Instance>[]>(...mixinClasses: TMixinClasses) => <TSuperClass extends Class<Instance, any[]>>(superClass: TSuperClass) => Class<Class.TInstance<Class.Intersect<TMixinClasses>> & Class.TInstance<TSuperClass>, Class.TArgs<TSuperClass>>;
    static es6ify_transformer: <TClassES6s extends (new (...args: T.Any[]) => T.Any)[]>(...ClassES6s: TClassES6s) => (transformer: Class.Transformer) => <TClass extends T.Any.IntersectUnion<TClassES6s[number]>>(Class: TClass) => TClass;
}
import Instance = Class.Instance;
import Constructor = Class.Constructor;
export { Class };
export default Class;
