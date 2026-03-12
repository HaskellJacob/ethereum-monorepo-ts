import * as $ from 'lib/$1';
import * as T from 'lib/type';
interface BigIntegerInternalKeys {
    readonly BigInteger: unique symbol;
    readonly d: unique symbol;
    readonly s: unique symbol;
}
declare const BigIntegerInternalKeys: BigIntegerInternalKeys;
declare let _: BigIntegerInternalKeys;
type _ = typeof _;
interface BigInteger {
    [_.d]: T.Int[];
    [_.s]: T.Int;
    valueOf: () => T.Int;
    toString: (base?: T.Int) => T.String;
    add: (rhs: BigInteger.Optional) => BigInteger;
    plus: this['add'];
    subtract: (rhs: BigInteger.Optional) => BigInteger;
    sub: this['subtract'];
    minus: this['subtract'];
    multiply: (rhs: BigInteger.Optional) => BigInteger;
    multiplyKaratsuba: this['multiply'];
    mul: this['multiply'];
    times: this['multiply'];
    negate: () => BigInteger;
    compareAbs: (rhs: BigInteger.Optional) => T.Int;
    compare: (rhs: BigInteger.Optional) => T.Int;
    abs: () => BigInteger;
    square: () => BigInteger;
    sq: this['square'];
    divRemSmall: (rhs: T.Int) => [quotient: BigInteger, remainder: BigInteger];
    divRem: (rhs: BigInteger.Optional) => [quotient: BigInteger, remainder: BigInteger];
    divMod: this['divRem'];
    div: (divisor: BigInteger.Optional) => [quotient: BigInteger][0];
    mod: (divisor: BigInteger.Optional) => [remainder: BigInteger][0];
    quotient: (divisor: BigInteger.Optional) => [quotient: BigInteger][0];
    remainder: (divisor: BigInteger.Optional) => [remainder: BigInteger][0];
    isUnit: () => T.Bool;
    multiplySingleDigit: (n: T.Int) => BigInteger;
    identity: () => BigInteger;
    squareRoot: () => BigInteger;
    squareRootBinarySearch: this['squareRoot'];
    sqrt: this['squareRoot'];
    lt: (rhs: BigInteger.Optional) => T.Bool;
    gt: (rhs: BigInteger.Optional) => T.Bool;
    lte: (rhs: BigInteger.Optional) => T.Bool;
    gte: (rhs: BigInteger.Optional) => T.Bool;
    eq: (rhs: BigInteger.Optional) => T.Bool;
    isEven: () => T.Bool;
    isOdd: () => T.Bool;
    isPositive: () => T.Bool;
    isNegative: () => T.Bool;
    pow: (rhs: BigInteger.Optional) => BigInteger;
    modPow: (exponent: BigInteger.Optional, modulus: BigInteger.Optional) => BigInteger;
    shiftLeft: (offset: BigInteger.Optional) => BigInteger;
    shiftRight: (offset: BigInteger.Optional) => BigInteger;
    higherBits: (n: BigInteger.Optional) => BigInteger;
    lowerBits: (n: BigInteger.Optional) => BigInteger;
    length: () => BigInteger;
    max: (rhs: BigInteger.Optional) => BigInteger;
    min: (rhs: BigInteger.Optional) => BigInteger;
    increment: () => BigInteger;
    inc: this['increment'];
    decrement: () => BigInteger;
    dec: this['decrement'];
}
declare namespace BigInteger {
    type Optional = BigInteger | T.String | T.Int;
    interface Class extends $.Class<BigInteger, [n: BigInteger.Optional, base?: T.Int]> {
        _: $.Class<BigInteger, [d?: T.Int[], s?: T.Int]>;
        is: (target: T.Any) => target is BigInteger;
        parse: (s: T.Any, base?: T.Int) => BigInteger;
        base: T.Int;
        base_log10: T.Int;
        ZERO: BigInteger;
        ONE: BigInteger;
        M_ONE: BigInteger;
        MAX_EXP: BigInteger;
        digits: T.String[];
        small: BigInteger[];
    }
}
declare let BigInteger: BigInteger.Class;
export { BigInteger };
export default BigInteger;
