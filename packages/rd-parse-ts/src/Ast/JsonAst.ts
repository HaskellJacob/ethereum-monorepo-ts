import Rule from 'lib/StringParser/Rule'
import {Y} from 'lib/Y'
import {
  T,
  $,
} from '@packages/core'

type Json = Literal | ArrayLiteral | ObjectLiteral;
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
type Literal = StringLiteral | NumericLiteral | BooleanLiteral | NullLiteral;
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
type PropertyKey = StringLiteral | NumericLiteral | Identifier;
interface Property {
  type: 'Property';
  key: PropertyKey;
  value: Json;
}

let StringLiteral = (value: T.String): StringLiteral => ({
  type: 'StringLiteral',
  value,
});
let NumericLiteral = (value: T.Number): NumericLiteral => ({
  type: 'NumericLiteral',
  value,
});
let BooleanLiteral = (value: T.Bool): BooleanLiteral => ({
  type: 'BooleanLiteral',
  value,
});
let NullLiteral = (value: T.Null): NullLiteral => ({
  type: 'NullLiteral',
  value,
});
let ArrayLiteral = (values: Json[]): ArrayLiteral => ({
  type: 'ArrayLiteral',
  values,
});
let ObjectLiteral = (properties: Property[]): ObjectLiteral => ({
  type: 'ObjectLiteral',
  properties,
});
let Identifier = (name: StringLiteral): Identifier => ({
  type: 'Identifier',
  name,
});
let Property = (key: PropertyKey, value: Json): Property => ({
  type: 'Property',
  key,
  value,
});

let parse: (ast: Json) => [json: T.Any][0];
parse = Y(parse => (ast) => {
  let json: T.Any;
  $.ifHasValues(ast)('type', 'BooleanLiteral', 'NullLiteral', 'StringLiteral', 'NumericLiteral')(
    literal => {
      json = literal.value;
    },
    ast => (
      $.ifHasValue(ast)('type', 'ArrayLiteral')(
        arrayLiteral => {
          let array: T.Any[] = [];
          arrayLiteral.values.forEach(value => {
            array.push(parse(value));
          });
          json = array;
        },
        objectLiteral => {
          let obj: T.Any = {};
          objectLiteral.properties.forEach(property => {
            $.ifHasValue(property.key)('type', 'Identifier')(
              identifier => {
                obj[identifier.name.value] = parse(property.value);
              },
              key => (
                $.ifHasValue(key)('type', 'NumericLiteral')(
                  numericLiteral => {
                    obj[`${numericLiteral.value}`] = parse(property.value);
                  },
                  stringLiteral => {
                    obj[stringLiteral.value] = parse(property.value);
                  }
                )
              )
            );
          });
          json = obj;
        }
      )
    ),
  )
  return json;
});

let Json = {parse};

export {
  Json,
  StringLiteral,
  NumericLiteral,
  BooleanLiteral,
  NullLiteral,
  Literal,
  ArrayLiteral,
  ObjectLiteral,
  Identifier,
  PropertyKey,
  Property,
}