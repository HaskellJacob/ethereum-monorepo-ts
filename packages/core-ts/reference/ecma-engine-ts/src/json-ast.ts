import {JSONGrammar} from './json-grammar-ast'
import {Y} from './Y'
import {
  T,
  TP,
  $ifHasKey,
  $ifHasType,
  $ifHasValue,
  $ifHasValues,
} from 'lib'

let parse: (ast: JSONGrammar) => [json: T.Any][0];
parse = Y(parse => (ast) => {
  let json: T.Any;
  $ifHasValues(ast)('type', 'BooleanLiteral', 'NullLiteral', 'StringLiteral', 'NumericLiteral')(
    literal => {
      json = literal.value;
    },
    ast => (
      $ifHasValue(ast)('type', 'ArrayLiteral')(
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
            $ifHasValue(property.key)('type', 'Identifier')(
              identifier => {
                obj[identifier.name.value] = parse(property.value);
              },
              key => (
                $ifHasValue(key)('type', 'NumericLiteral')(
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

export {parse}