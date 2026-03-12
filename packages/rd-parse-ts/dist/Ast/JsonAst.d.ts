import { T } from '@packages/core';
declare type Json = Literal | ArrayLiteral | ObjectLiteral;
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
interface ArrayLiteral {
    type: 'ArrayLiteral';
    values: Json[];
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
    value: Json;
}
declare let StringLiteral: (value: T.String) => StringLiteral;
declare let NumericLiteral: (value: T.Number) => NumericLiteral;
declare let BooleanLiteral: (value: T.Bool) => BooleanLiteral;
declare let NullLiteral: (value: T.Null) => NullLiteral;
declare let ArrayLiteral: (values: Json[]) => ArrayLiteral;
declare let ObjectLiteral: (properties: Property[]) => ObjectLiteral;
declare let Identifier: (name: StringLiteral) => Identifier;
declare let Property: (key: PropertyKey, value: Json) => Property;
declare let Json: {
    parse: (ast: Json) => [json: T.Any][0];
};
export { Json, StringLiteral, NumericLiteral, BooleanLiteral, NullLiteral, Literal, ArrayLiteral, ObjectLiteral, Identifier, PropertyKey, Property, };
