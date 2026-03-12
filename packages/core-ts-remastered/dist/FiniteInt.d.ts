import * as T from 'lib/type';
interface FiniteIntInternalKeys {
    readonly FiniteInt: unique symbol;
    readonly value: unique symbol;
}
declare const FiniteIntInternalKeys: FiniteIntInternalKeys;
declare let _: FiniteIntInternalKeys;
type _ = typeof _;
declare namespace FiniteInt {
    type Optional = T.Int | FiniteInt;
    interface Constructor {
        new (value: FiniteInt.Optional): FiniteInt;
        (value: FiniteInt.Optional): void;
        prototype: FiniteInt;
        clone: () => FiniteInt.Constructor;
        is: (target: T.Any) => target is FiniteInt;
        one: FiniteInt;
        zero: FiniteInt;
    }
}
interface FiniteInt {
    [_.FiniteInt]: true;
    [_.value]: T.Int;
    add: (rhs: FiniteInt.Optional) => FiniteInt;
    plus: this['add'];
    sub: (rhs: FiniteInt.Optional) => FiniteInt;
    subtract: this['sub'];
    minus: this['sub'];
    mul: (rhs: FiniteInt.Optional) => FiniteInt;
    multiply: this['mul'];
    times: this['mul'];
    div: (dividend: FiniteInt.Optional) => [quotient: FiniteInt, remainder: FiniteInt];
    pow: (exponent: FiniteInt.Optional) => FiniteInt;
    power: this['pow'];
    exponentiation: this['pow'];
    sq: () => FiniteInt;
    square: this['sq'];
    sqrt: () => FiniteInt;
    squareRoot: this['sqrt'];
    bitwiseAnd: (rhs: FiniteInt.Optional) => FiniteInt;
    and: this['bitwiseAnd'];
    bitwiseOr: (rhs: FiniteInt.Optional) => FiniteInt;
    or: this['bitwiseOr'];
    bitwiseXor: (rhs: FiniteInt.Optional) => FiniteInt;
    xor: this['bitwiseXor'];
    bitwiseNegation: () => FiniteInt;
    bitwiseLeftShift: (offset: T.Int) => FiniteInt;
    leftShift: this['bitwiseLeftShift'];
    bitwiseRightShift: (offset: T.Int) => FiniteInt;
    rightShift: this['bitwiseRightShift'];
    negate: () => FiniteInt;
    negation: this['negate'];
    lessThan: (rhs: FiniteInt.Optional) => T.Bool;
    lt: this['lessThan'];
    lte: (rhs: FiniteInt.Optional) => T.Bool;
    greaterThan: (rhs: FiniteInt.Optional) => T.Bool;
    gt: this['greaterThan'];
    gte: (rhs: FiniteInt.Optional) => T.Bool;
    equal: (rhs: FiniteInt.Optional) => T.Bool;
    eq: this['equal'];
    notEqual: (rhs: FiniteInt.Optional) => T.Bool;
    neq: this['notEqual'];
    isZero: () => T.Bool;
    isNegative: () => T.Bool;
    isPositive: () => T.Bool;
    msb32: () => FiniteInt;
    value: () => T.Int;
    toBinaryString: () => T.String;
    toBool: () => T.Bool;
    toString: () => T.String;
}
declare let FiniteInt: FiniteInt.Constructor;
export { FiniteInt, FiniteInt as SmallInt };
export default FiniteInt;
