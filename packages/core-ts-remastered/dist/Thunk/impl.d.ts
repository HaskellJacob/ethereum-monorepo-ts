import * as T from 'lib/type';
import * as $ from 'lib/$1';
import { CallMethod } from 'lib/data-structure/common';
interface ThunkInternalKeys {
    readonly Thunk: unique symbol;
    readonly thunk: unique symbol;
}
declare const ThunkInternalKeys: ThunkInternalKeys;
declare let _: ThunkInternalKeys;
type _ = typeof _;
declare namespace Thunk {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Thunk extends Thunk.Kind, T0> = KindToHKT<T0>[Thunk];
    namespace HKT {
        type Maybe<Thunk extends Thunk.Kind, T0> = T0 | HKT<Thunk, T0>;
        interface Resolve<T0 = void> {
            (value: T0): void;
        }
        interface Reject {
            (reason: T.Any): void;
        }
        interface Next {
            (): void;
        }
        interface Cont<Thunk extends Thunk.Kind, T0> {
            (acc: T0): HKT.Maybe<Thunk, T0>;
        }
        interface Generator<Thunk extends Thunk.Kind, TArgs extends T.Any[], TState, TAcc> {
            (..._: [...TArgs, [state: TState][0]?, [acc: TAcc][0]?, [cont: HKT.Cont<Thunk, TAcc>][0]?, [brk: T.Bool][0]?]): HKT<Thunk, TAcc>;
        }
    }
    interface Template<Thunk extends Thunk.Kind, T0> extends Thunk.Template.Super<Thunk, T0>, Thunk.Template.Mixin<Thunk, T0> {
    }
    namespace Template {
        interface Mixin<Thunk extends Thunk.Kind, T0> {
            [_.Thunk]: true;
            [_.thunk]: () => Thunk.HKT.Maybe<Thunk, T0>;
            Thunk: CallMethod<(<TKey extends keyof Mixin<Thunk, T0>>(key: TKey) => Mixin<Thunk, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Thunk, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<Thunk>;
            };
            constructor: $.Class<HKT<Thunk, T0>>;
            newThunk: (thunk: () => HKT.Maybe<Thunk, T0>) => HKT<Thunk, T0>;
            /** overridden */
            new: (thunk: () => HKT.Maybe<Thunk, T0>) => HKT<Thunk, T0>;
            clone: () => HKT<Thunk, T0>;
            begin: () => HKT.Maybe<Thunk, T0>;
            evaluate: () => HKT.Maybe<Thunk, T0>;
            next: this['evaluate'];
            evaluateAll: ((args: {
                resolve: HKT.Resolve<T0>;
                reject: HKT.Reject;
                onNext: (next: HKT.Next, reject: HKT.Reject) => void;
                onResolve: (resolve: HKT.Resolve, reject: HKT.Reject, value: T0) => void;
            }) => void);
            end: this['evaluateAll'];
        }
        interface Super<Thunk extends Thunk.Kind, T0> {
            ctorArgs: () => [thunk: () => HKT.Maybe<Thunk, T0>];
        }
    }
    namespace HKT {
        interface Static<Thunk extends Thunk.Kind> {
            static: HKT.Static<Thunk>;
            ES6: HKT.Static<Thunk> & {
                new <T0>(thunk: () => HKT.Maybe<Thunk, T0>): HKT<Thunk, T0>;
                <T0>(thunk: HKT.Maybe<Thunk, T0>): void;
            };
            clone: () => Static<Thunk>['ES6'];
            is: (target: T.Any) => target is HKT<Thunk, T.Any>;
            hof: Thunk.HigherOrderFunctions;
            Y: <XX extends (...y: T.Any[]) => HKT<Thunk, T.Any>>(Gen: $.Y.Gen<XX>) => XX;
            Generator: this['Y'];
        }
        interface Constructor<Thunk extends Thunk.Kind> extends HKT.Static<Thunk> {
            <T0>(): $.Class<HKT<Thunk, T0>, [thunk: () => HKT.Maybe<Thunk, T0>]> & HKT.Static<Thunk>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'Thunk'> {
    }
    interface Constructor extends HKT.Constructor<'Thunk'> {
    }
    interface Class extends Constructor {
        Super: <Thunk extends Thunk.Kind, T0>() => $.Class<Thunk.Template.Super<Thunk, T0>, [thunk: () => HKT.Maybe<Thunk, T0>]>;
    }
}
declare namespace Thunk {
    interface Cont<T0> extends HKT.Cont<'Thunk', T0> {
    }
    interface Generator<TArgs extends T.Any[], TState, TAcc> extends HKT.Generator<'Thunk', TArgs, TState, TAcc> {
    }
}
declare let ThunkMixin: <Thunk extends keyof Thunk.KindToHKT<any>, T0>() => $.Mixin<Thunk.Template.Mixin<Thunk, T0>, Thunk.Template.Super<Thunk, T0>>;
declare let Thunk: Thunk.Class;
interface Thunk<T0 = T.Any> {
}
interface Thunk<T0> extends Thunk.Template<'Thunk', T0> {
}
export { Thunk, ThunkMixin };
export default Thunk;
declare module 'lib/Thunk/impl' {
    namespace Thunk {
        interface KindToHKT<T0> {
            'Thunk T0': Thunk<T0>;
            'Thunk': Thunk<T0>;
        }
    }
}
