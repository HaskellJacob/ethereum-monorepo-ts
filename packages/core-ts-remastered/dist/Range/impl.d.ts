import * as T from 'lib/type';
import * as $ from 'lib/$1';
import { CallMethod } from 'lib/data-structure/common';
interface RangeInternalKeys {
    readonly Range: unique symbol;
    readonly lt: unique symbol;
    readonly gt: unique symbol;
    readonly add: unique symbol;
}
declare const RangeInternalKeys: RangeInternalKeys;
declare let _: RangeInternalKeys;
type _ = typeof _;
declare namespace Range {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Range extends Range.Kind, T0> = KindToHKT<T0>[Range];
    interface Template<Range extends Range.Kind, T0> extends Range.Template.Super<Range, T0>, Range.Template.Mixin<Range, T0> {
    }
    namespace Template {
        interface Mixin<Range extends Range.Kind, T0> {
            [_.Range]: true;
            [_.lt]: (value0: T0, value: T0) => T.Bool;
            [_.gt]: (value0: T0, value: T0) => T.Bool;
            [_.add]: (value0: T0, value: T0) => T0;
            Range: CallMethod<(<TKey extends keyof Mixin<Range, T0>>(key: TKey) => Mixin<Range, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Range, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<Range, T0>;
            };
            constructor: $.Class<HKT<Range, T0>>;
            newRange: (min?: T0, max?: T0) => HKT<Range, T0>;
            /** overridden */
            new: (min?: T0, max?: T0) => HKT<Range, T0>;
            clone: () => HKT<Range, T0>;
            min?: T0;
            max?: T0;
            middleware: (value: T0) => T0;
            lt: (value: T0) => T.Bool;
            gt: (value: T0) => T.Bool;
            contain: (value: T0) => T.Bool;
            offset: (value: T0) => HKT<Range, T0>;
            setMin: (min?: T0) => HKT<Range, T0>;
            setMax: (max?: T0) => HKT<Range, T0>;
            toString: () => T.String;
        }
        interface Super<Range extends Range.Kind, T0> {
            ctorArgs: () => [min?: T0, max?: T0];
        }
    }
    namespace HKT {
        interface Static<Range extends Range.Kind, T0> {
            static: HKT.Static<Range, T0>;
            ES6: HKT.Static<Range, T0> & {
                new <T0>(min?: T0, max?: T0): HKT<Range, T0>;
                <T0>(min?: T0, max?: T0): void;
            };
            clone: () => Static<Range, T0>['ES6'];
            is: (target: T.Any) => target is HKT<Range, T.Any>;
            hof: Range.HigherOrderFunctions;
            lt: (value0: T0, value1: T0) => T.Bool;
            gt: (value0: T0, value1: T0) => T.Bool;
            add: (value0: T0, value1: T0) => T0;
        }
        interface Constructor<Range extends Range.Kind> extends HKT.Static<Range, T.Any> {
            <T0>(): $.Class<HKT<Range, T0>, [min?: T0, max?: T0]> & HKT.Static<Range, T0>;
        }
    }
    interface HigherOrderFunctions {
        offset: (<T0>(value: T0) => <TRange extends $.Class<HKT<Range.Kind, T0>>>(Range: TRange) => TRange);
    }
    interface Static extends HKT.Static<'Range', T.Any> {
    }
    interface Constructor extends HKT.Constructor<'Range'> {
    }
    interface Class extends Constructor {
        Super: <Range extends Range.Kind, T0>() => $.Class<Range.Template.Super<Range, T0>, [min?: T0, max?: T0]>;
    }
}
declare let RangeMixin: <Range extends keyof Range.KindToHKT<any>, T0>() => $.Mixin<Range.Template.Mixin<Range, T0>, Range.Template.Super<Range, T0>>;
declare let Range: Range.Class;
interface Range<T0 = T.Any> {
}
interface Range<T0> extends Range.Template<'Range', T0> {
}
export { Range, RangeMixin };
export default Range;
declare module 'lib/Range/impl' {
    namespace Range {
        interface KindToHKT<T0> {
            'Range T0': Range<T0>;
            'Range': Range<T0>;
            _: '';
        }
    }
}
