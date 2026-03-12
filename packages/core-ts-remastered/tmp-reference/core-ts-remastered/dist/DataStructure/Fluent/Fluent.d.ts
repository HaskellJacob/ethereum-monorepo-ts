import * as T from 'lib/Type';
import * as C from 'lib/Common';
interface FluentSymbols {
    readonly Fluent: unique symbol;
    readonly echoName: unique symbol;
}
declare const FluentSymbols: FluentSymbols;
declare let _: FluentSymbols;
declare namespace Fluent {
    interface Class {
        [_.Fluent]: true;
    }
    interface Template<TFluent extends Fluent.Class> extends Fluent.Class {
        Fluent: <TName extends keyof (typeof _)>(this: TFluent, name: TName) => Fluent[(typeof _)[TName]];
        fluent: <TFunction extends T.Function>(this: TFluent, method: TFunction) => (...args: T.Function.Args<TFunction>) => TFluent;
        bind: <TFunction extends T.Function>(this: TFluent, method: TFunction) => (...args: T.Function.Args<TFunction>) => T.Function.Ret<TFunction>;
    }
    type Constructor = C.Class<Fluent> & C.Class<{}, []>;
    interface Static {
        isCanonical: (target: T.Any) => target is Fluent;
    }
    namespace Base {
        interface Template<TFluent extends Fluent.Class = Fluent> extends Fluent.Class {
            newFluent: () => Fluent;
        }
    }
    interface Base extends Base.Template {
    }
}
interface Fluent extends Fluent.Template<Fluent>, Fluent.Base {
    [_.echoName]: (this: Fluent) => void;
}
declare let FluentMixin: C.Mixin<C.Class<Fluent, any[]>, C.Class<Fluent.Base, any[]>>;
declare let Fluent: C.Class<Fluent, any[]> & C.Class<{}, []> & Fluent.Static;
export { Fluent, FluentMixin, FluentSymbols };
