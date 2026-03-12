import * as T from 'lib/type';
interface RangeInternalKeys {
    readonly minValue: unique symbol;
    readonly maxValue: unique symbol;
}
declare const RangeInternalKeys: RangeInternalKeys;
declare let _: RangeInternalKeys;
type _ = typeof _;
interface Range<T0> {
    [_.minValue]: T0 | null;
    [_.maxValue]: T0 | null;
    min: () => T0 | null;
    max: () => T0 | null;
    setMin: (value: T0 | null) => [thisArg: Range<T0>][0];
    setMax: (value: T0 | null) => [thisArg: Range<T0>][0];
    contain: (value: T0) => T.Bool;
    lt: (minValue: T0, value: T0) => T.Bool;
    gt: (maxValue: T0, value: T0) => T.Bool;
    toString: () => T.String;
}
declare namespace Range {
    interface Constructor {
        new <T0>(minValue: T0 | null, maxValue: T0 | null): Range<T0>;
        static: {
            lt: <T0>(minValue: T0, value: T0) => T.Bool;
            offset: <T0>(value: T0, offset: T0) => [newValue: T0][0];
        };
        clone: () => Constructor;
        offset: (offset: T.Any) => (Range: Constructor) => Constructor;
    }
}
declare let Range: Range.Constructor;
export { Range };
export default Range;
