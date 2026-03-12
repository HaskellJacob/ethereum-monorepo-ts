import * as T from 'lib/type';
import * as $ from 'lib/$';
import { CallMethod } from 'lib/data-structure/common';
import { Promise } from 'lib/data-structure/Promise/impl';
interface DeferredInternalKeys {
    readonly Deferred: unique symbol;
}
declare const DeferredInternalKeys: DeferredInternalKeys;
declare let _: DeferredInternalKeys;
type _ = typeof _;
declare namespace Deferred {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Deferred extends Deferred.Kind, T0> = KindToHKT<T0>[Deferred];
    interface Template<Deferred extends Deferred.Kind, T0> extends Deferred.Template.Super<Deferred, T0>, Deferred.Template.Mixin<Deferred, T0> {
    }
    namespace Template {
        interface Mixin<Deferred extends Deferred.Kind, T0> {
            [_.Deferred]: true;
            Deferred: CallMethod<(<TKey extends keyof Mixin<Deferred, T0>>(key: TKey) => Mixin<Deferred, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Deferred, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<Deferred, T0>;
            };
            constructor: $.Class<HKT<Deferred, T0>>;
            newDeferred: () => HKT<Deferred, T0>;
            /** overridden */
            new: () => HKT<Deferred, T0>;
            clone: () => HKT<Deferred, T0>;
            promise: Promise<T0, T.Any>;
            resolve: Promise.Resolve<T0, T.Any>;
            reject: Promise.Reject<T.Any>;
        }
        interface Super<Deferred extends Deferred.Kind, T0> {
            ctorArgs: () => [];
        }
    }
    namespace HKT {
        interface Static<Deferred extends Deferred.Kind, T0 = T.Any> {
            static: HKT.Static<Deferred, T0>;
            ES6: HKT.Static<Deferred, T0> & {
                new <T0>(): HKT<Deferred, T0>;
                (): void;
            };
            clone: () => Static<Deferred, T0>['ES6'];
            is: (target: T.Any) => target is HKT<Deferred, T.Any>;
            hof: Deferred.HigherOrderFunctions;
        }
        interface Constructor<Deferred extends Deferred.Kind> extends HKT.Static<Deferred> {
            <T0>(): $.Class<HKT<Deferred, T0>, []> & HKT.Static<Deferred, T0>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'Deferred'> {
    }
    interface Constructor extends HKT.Constructor<'Deferred'> {
    }
    interface Class extends Constructor {
        Super: <Deferred extends Deferred.Kind, T0>() => $.Class<Deferred.Template.Super<Deferred, T0>, []>;
    }
}
declare let DeferredMixin: <Deferred extends keyof Deferred.KindToHKT<any>, T0>() => $.Mixin<Deferred.Template.Mixin<Deferred, T0>, Deferred.Template.Super<Deferred, T0>>;
declare let Deferred: Deferred.Class;
interface Deferred<T0 = T.Any> {
}
interface Deferred<T0> extends Deferred.Template<'Deferred', T0> {
}
export { Deferred, DeferredMixin };
export default Deferred;
declare module 'lib/data-structure/Promise/Deferred/impl' {
    namespace Deferred {
        interface KindToHKT<T0> {
            'Deferred T0': Deferred<T0>;
            'Deferred': Deferred<T0>;
        }
    }
}
