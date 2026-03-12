import { Rule } from './parser';
declare let JSON: <T0 = any>() => Rule<T0, JSON>;
declare type Type<T> = T;
interface ObjectLiteral {
    [key: StringLiteral | NumericLiteral]: JSON;
}
declare type Literal = NumericLiteral | StringLiteral | BooleanLiteral | NullLiteral;
interface ArrayLiteral extends Type<JSON[]> {
}
declare type JSON = Literal | ArrayLiteral | ObjectLiteral;
declare type StringLiteral = string;
declare type NumericLiteral = number;
declare type BooleanLiteral = boolean;
declare type NullLiteral = null;
export { JSON };
