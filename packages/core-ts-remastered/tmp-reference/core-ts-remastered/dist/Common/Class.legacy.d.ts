import { UnionToIntersection } from 'lib/Type/Common';
interface Constructor<TClass extends {}, TArgs extends any[] = any[]> {
    (this: TClass, ...args: TArgs): void;
}
declare namespace Constructor {
    type Class<TConstructor> = TConstructor extends Constructor<infer TClass, any> ? TClass : never;
}
declare namespace Class {
    type Class<TClass> = TClass extends ClassAlias<infer TClass, any> ? TClass : never;
    type Args<TClass> = TClass extends ClassAlias<any, infer TArgs> ? TArgs : never;
    interface Constructor<TClass extends {} = {}, TArgs extends any[] = any[]> {
        new (...args: TArgs): TClass;
        (...args: TArgs): void;
        prototype: Class.Prototype<TClass, TArgs>;
        inherit: (prototype: TClass) => Partial<TClass>;
        shallowInherit: (prototype: TClass) => Partial<TClass>;
    }
    namespace Constructor {
        type Class<TConstructor> = TConstructor extends Class.Constructor<infer TClass, any> ? TClass : never;
    }
    type Prototype<TClass extends {}, TArgs extends any[]> = TClass & {
        constructor: ClassAlias<TClass, TArgs>;
    };
    type Intersect<TClasses extends ClassAlias[]> = (UnionToIntersection<TClasses[number] extends infer TSuperClass ? TSuperClass extends any ? Class.Class<TSuperClass> : never : never> & {});
}
declare type IntersectSuperClasses<TSuperClasses extends Class[]> = (UnionToIntersection<TSuperClasses[number] extends infer TSuperClass ? TSuperClass extends any ? Class.Class<TSuperClass> : never : never> & {});
declare type ClassAlias<TClass extends {} = {}, TArgs extends any[] = any[]> = Class<TClass, TArgs>;
interface Class<TClass extends {} = {}, TArgs extends any[] = any[]> extends Class.Constructor<TClass, TArgs> {
    extend_0: <TSuperClasses extends Class[]>(this: Class<TClass, TArgs>, ...SuperClasses: TSuperClasses) => ((...superArgs: {
        [I in keyof TSuperClasses]: Class.Args<TSuperClasses[I]>;
    }) => Class<TClass & IntersectSuperClasses<TSuperClasses>, TArgs>);
    extend_1: <TSuperClasses extends Class[]>(this: Class<TClass, TArgs>, ...SuperClasses: TSuperClasses) => ((...makeSuperArgs: {
        [I in keyof TSuperClasses]: (args: TArgs) => Class.Args<TSuperClasses[I]>;
    }) => Class<TClass & IntersectSuperClasses<TSuperClasses>, TArgs>);
    extend_2: <TSuperClasses extends Class[]>(this: Class<TClass, TArgs>, ...SuperClasses: TSuperClasses) => ((...makeSuperArgs: {
        [I in keyof TSuperClasses]: (args: TArgs) => Class.Args<TSuperClasses[I]>;
    }) => Class<TClass, TArgs> & UnionToIntersection<TSuperClasses[number]>);
    extend: <TSuperClasses extends Class[]>(this: Class<TClass, TArgs>, ...SuperClasses: TSuperClasses) => ((...makeSuperArgs: {
        [I in keyof TSuperClasses]: (args: TArgs) => Class.Args<TSuperClasses[I]>;
    }) => TSuperClasses['length'] extends 0 ? never : TSuperClasses['length'] extends 1 ? this & Class<Class.Class<TSuperClasses[0]>> : this & Class<IntersectSuperClasses<TSuperClasses> & {}>);
}
declare class Class<TClass extends {}, TArgs extends any[]> {
    constructor(constructor: Constructor<TClass, TArgs>, inherit?: (prototype: TClass) => Partial<TClass>);
    static extend: (<TSuperClasses extends Class[]>(...SuperClasses: TSuperClasses) => <TClass extends {} & UnionToIntersection<TSuperClasses[number] extends infer TSuperClass ? TSuperClass extends any ? Class.Class<TSuperClass> : never : never>, TArgs extends any[]>(Class: Class<TClass, TArgs>) => Class<TClass, TArgs>);
}
export { Class, Constructor };
