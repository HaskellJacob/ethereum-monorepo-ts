import Rule from 'lib/StringParser/Rule';
declare let Json: <T0 = any>() => Rule<T0, Json>;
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
export { Json };
export default Json;
