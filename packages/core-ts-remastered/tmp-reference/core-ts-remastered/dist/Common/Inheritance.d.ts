declare type Key = string | number | symbol;
interface Inheritance<TInterface extends {} = {}, TKeys extends Key = never> {
}
declare namespace Inheritance {
    type TInterface<TInteritance> = TInteritance extends Inheritance<infer TInterface, any> ? TInterface : never;
    type TKeys<TInteritance> = TInteritance extends Inheritance<any, infer TKeys> ? TKeys : never;
}
declare type Cast<A, B> = A extends B ? A : B;
declare const Symbol0: unique symbol;
declare const Symbol1: unique symbol;
interface A {
    a: 1;
    a0: 3;
    [Symbol0]: undefined;
}
interface B {
    b: 2;
    a1: 2;
    [Symbol1]: undefined;
}
interface C extends B {
    c: 3;
}
interface D extends C {
    d: 4;
}
declare type Inherit<TInheritance extends Inheritance, TInterface extends {}> = (TInheritance extends never ? never : Inheritance.TKeys<TInheritance> & keyof TInterface extends never ? Inheritance<Inheritance.TInterface<TInheritance> & TInterface, Inheritance.TKeys<TInheritance> | keyof TInterface> : never);
declare type I = Inheritance;
declare type I0 = Inherit<I, A>;
declare type I1 = Inherit<I0, B>;
declare type I2 = Inherit<I1, D>;
declare type s = Omit<C, keyof B>;
