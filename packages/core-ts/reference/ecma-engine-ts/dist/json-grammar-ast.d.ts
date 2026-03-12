import { Rule } from './parser';
import { T } from 'lib';
declare let JSON: <T0 = T.Any>() => Rule<T0, JSON>;
interface StringLiteral {
    type: 'StringLiteral';
    value: T.String;
}
interface NumericLiteral {
    type: 'NumericLiteral';
    value: T.Number;
}
interface BooleanLiteral {
    type: 'BooleanLiteral';
    value: T.Bool;
}
interface NullLiteral {
    type: 'NullLiteral';
    value: T.Null;
}
declare type Literal = StringLiteral | NumericLiteral | BooleanLiteral | NullLiteral;
declare type JSON = Literal | ArrayLiteral | ObjectLiteral;
interface ArrayLiteral {
    type: 'ArrayLiteral';
    values: JSON[];
}
interface ObjectLiteral {
    type: 'ObjectLiteral';
    properties: Property[];
}
interface Identifier {
    type: 'Identifier';
    name: StringLiteral;
}
declare type PropertyKey = StringLiteral | NumericLiteral | Identifier;
interface Property {
    type: 'Property';
    key: PropertyKey;
    value: JSON;
}
export { JSON, JSON as JSONGrammar, };
