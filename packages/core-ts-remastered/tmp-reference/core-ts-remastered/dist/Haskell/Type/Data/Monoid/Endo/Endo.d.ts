import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as TypeClass from 'lib/Haskell/Type/Data/Monoid/Endo/TypeClass';
interface EndoSymbols {
    readonly Endo: unique symbol;
    readonly fn: unique symbol;
}
declare const EndoSymbols: EndoSymbols;
declare let _: EndoSymbols;
declare namespace Endo {
    interface Class {
        [_.Endo]: true;
    }
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Endo extends Endo.Kind, T0> = KindToHKT<T0>[Endo];
    interface Template<Endo extends Endo.Kind, T0> extends Endo.Class {
        Endo: <TName extends keyof (typeof _)>(this: HKT<Endo, T0>, name: TName) => Template<Endo, T0>[(typeof _)[TName]];
        [_.fn]: (_: T0) => T0;
        unwrap: (this: HKT<Endo, T0>) => (_: T0) => T0;
        apply: this['unwrap'];
    }
    namespace Base {
        interface Template<Endo extends Endo.Kind, T0> extends T.Object.Pick<Endo.Template<Endo, T0>, typeof _['Endo'] | typeof _['fn']> {
            newEndo: <T0>(fn?: (_: T0) => T0) => HKT<Endo, T0>;
        }
    }
    interface Base<T0> extends Base.Template<Endo.Kind, T0> {
    }
    type Constructor = <T0 = T.Any>() => C.Class<Endo<T0>> & C.Class<{}, [fn?: (_: T0) => T0]>;
    interface Static {
        apply: <T0>(_: Endo<T0>) => (_: T0) => T0;
        run: <T0>(_: T0) => (_: Endo<T0>) => T0;
        TypeClass: typeof TypeClass;
    }
}
interface Endo<T0> extends Endo.Template<'Data.Monoid.Endo', T0>, Endo.Base.Template<'Data.Monoid.Endo', T0> {
}
declare let EndoMixin: <T0 = any>() => C.Mixin<C.Class<Endo<T0>, any[]>, C.Class<Endo.Base<T0>, any[]>>;
declare let Endo: Endo.Constructor & Endo.Static;
export { Endo, EndoMixin, EndoSymbols };
declare module 'lib/Haskell/Type/Data/Monoid/Endo/Endo' {
    namespace Endo {
        interface KindToHKT<T0> {
            ['Data.Monoid.Endo']: Endo<T0>;
        }
    }
}
