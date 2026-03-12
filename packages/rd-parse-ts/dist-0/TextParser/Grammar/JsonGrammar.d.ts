import { T } from '@packages/core';
import { Rule } from '../Rule';
declare type Type<T> = T;
interface ObjectLiteral {
    [key: StringLiteral | NumericLiteral]: Json;
}
declare type Literal = NumericLiteral | StringLiteral | BooleanLiteral | NullLiteral;
interface ArrayLiteral extends Type<Json[]> {
}
declare type Json = Literal | ArrayLiteral | ObjectLiteral;
declare type StringLiteral = string;
declare type NumericLiteral = number;
declare type BooleanLiteral = boolean;
declare type NullLiteral = null;
declare let Json: Rule<T.Any, Json>;
export { Json };
export default Json;
