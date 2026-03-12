import * as T from '@jacob-haskell-curry/core/type';
import * as $ from 'lib/$1';
import { CallMethod } from 'lib/data-structure/common';
interface IteratorInternalKeys {
    readonly Iterator: unique symbol;
    readonly thunk: unique symbol;
}
declare const IteratorInternalKeys: IteratorInternalKeys;
declare let _: IteratorInternalKeys;
type _ = typeof _;
declare namespace Iterator {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Iterator extends Iterator.Kind, T0> = KindToHKT<T0>[Iterator];
    namespace HKT {
        type Maybe<Iterator extends Iterator.Kind, T0> = T0 | HKT<Iterator, T0>;
        interface Resolve<T0 = void> {
            (value: T0): void;
        }
        interface Reject {
            (reason: T.Any): void;
        }
        interface Next {
            (): void;
        }
        interface Cont<Iterator extends Iterator.Kind, T0> {
            (acc: T0): HKT.Maybe<Iterator, T0>;
        }
        interface Generator<Iterator extends Iterator.Kind, TArgs extends T.Any[], TState, TAcc> {
            (..._: [...TArgs, [state: TState][0]?, [acc: TAcc][0]?, [cont: HKT.Cont<Iterator, TAcc>][0]?, [brk: T.Bool][0]?]): HKT<Iterator, TAcc>;
        }
    }
    interface Template<Iterator extends Iterator.Kind, T0> extends Iterator.Template.Super<Iterator, T0>, Iterator.Template.Mixin<Iterator, T0> {
    }
    namespace Template {
        interface Mixin<Iterator extends Iterator.Kind, T0> {
            [_.Iterator]: true;
            [_.thunk]: () => Iterator.HKT.Maybe<Iterator, T0>;
            value: T0;
            shouldSkip: T.Bool;
            Iterator: CallMethod<(<TKey extends keyof Mixin<Iterator, T0>>(key: TKey) => Mixin<Iterator, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Iterator, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<Iterator>;
            };
            constructor: $.Class<HKT<Iterator, T0>>;
            newIterator: (thunk: () => HKT.Maybe<Iterator, T0>, value: T0) => HKT<Iterator, T0>;
            /** overridden */
            new: (thunk: () => HKT.Maybe<Iterator, T0>, value: T0) => HKT<Iterator, T0>;
            clone: () => HKT<Iterator, T0>;
            skip: () => HKT<Iterator, T0>;
            transplant: (next: HKT<Iterator, T0>) => void;
            begin: () => HKT.Maybe<Iterator, T0>;
            evaluate: () => HKT.Maybe<Iterator, T0>;
            next: this['evaluate'];
            evaluateAll: ((args: {
                resolve: HKT.Resolve<T0>;
                reject: HKT.Reject;
                onNext: (next: HKT.Next, reject: HKT.Reject, value: T0) => void;
                onResolve: (resolve: HKT.Resolve, reject: HKT.Reject, value: T0) => void;
            }) => void);
            end: this['evaluateAll'];
        }
        interface Super<Iterator extends Iterator.Kind, T0> {
            ctorArgs: () => [thunk: () => HKT.Maybe<Iterator, T0>, value: T0];
        }
    }
    namespace HKT {
        interface Static<Iterator extends Iterator.Kind> {
            static: HKT.Static<Iterator>;
            ES6: HKT.Static<Iterator> & {
                new <T0>(thunk: () => HKT.Maybe<Iterator, T0>, value: T0): HKT<Iterator, T0>;
                <T0>(thunk: HKT.Maybe<Iterator, T0>, value: T0): void;
            };
            clone: () => Static<Iterator>['ES6'];
            is: (target: T.Any) => target is HKT<Iterator, T.Any>;
            hof: Iterator.HigherOrderFunctions;
            Y: <XX extends (...y: T.Any[]) => HKT<Iterator, T.Any>>(Gen: $.Y.Gen<XX>) => XX;
            Generator: this['Y'];
        }
        interface Constructor<Iterator extends Iterator.Kind> extends HKT.Static<Iterator> {
            <T0>(): $.Class<HKT<Iterator, T0>, [thunk: () => HKT.Maybe<Iterator, T0>, value: T0]> & HKT.Static<Iterator>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'Iterator'> {
    }
    interface Constructor extends HKT.Constructor<'Iterator'> {
    }
    interface Class extends Constructor {
        Super: <Iterator extends Iterator.Kind, T0>() => $.Class<Iterator.Template.Super<Iterator, T0>, [thunk: () => HKT.Maybe<Iterator, T0>, value: T0]>;
    }
}
declare namespace Iterator {
    interface Cont<T0> extends HKT.Cont<'Iterator', T0> {
    }
    interface Generator<TArgs extends T.Any[], TState, TAcc> extends HKT.Generator<'Iterator', TArgs, TState, TAcc> {
    }
}
declare let IteratorMixin: <Iterator extends keyof Iterator.KindToHKT<any>, T0>() => $.Mixin<Iterator.Template.Mixin<Iterator, T0>, Iterator.Template.Super<Iterator, T0>>;
declare let Iterator: Iterator.Class;
interface Iterator<T0 = T.Any> {
}
interface Iterator<T0> extends Iterator.Template<'Iterator', T0> {
}
export { Iterator, IteratorMixin };
export default Iterator;
declare module '@jacob-haskell-curry/core/Iterator/impl' {
    namespace Iterator {
        interface KindToHKT<T0> {
            'Iterator T0': Iterator<T0>;
            'Iterator': Iterator<T0>;
        }
    }
}
