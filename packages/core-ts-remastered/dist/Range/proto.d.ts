import * as $ from 'lib/$0';
import * as T from 'lib/type';
declare namespace Range { }
interface Range<T> {
    constructor: typeof Range;
}
declare class Range<T> {
    min?: T;
    max?: T;
    constructor(min?: T, max?: T);
    protected middleware(value: T): T;
    contain(value: T): T.Bool;
    offset(value: T): Range<T>;
    toString(): T.String;
    protected lt(value0: T, value1: T): T.Bool;
    protected gt(value0: T, value1: T): T.Bool;
    protected add(value0: T, value1: T): T;
    static lt<T>(value0: T, value1: T): T.Bool;
    static gt<T>(value0: T, value1: T): T.Bool;
    static add<T>(value0: T, value1: T): T;
    static hof: {
        offset: <T_1>(value: T_1) => <TRange extends $.ClassES6<Range<T_1>>>(Range: TRange) => TRange;
    };
}
export { Range };
export default Range;
