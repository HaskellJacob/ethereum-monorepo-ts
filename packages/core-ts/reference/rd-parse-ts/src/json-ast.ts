import Grammar from './json-grammar'
import {Y} from './Y'
import {
  TP,
  $inferHasKey,
  $inferHasValue,
} from 'lib'

let parse: (ast: Grammar.AST) => any;
parse = Y(parse => ast => {
  if (ast.type === 'ObjectLiteral') {
    let obj = {};
    ast.properties.forEach(property => {
      if (property) {
        if (property.type === 'PropertyDefinition') {
          $inferHasValue(property)('shortNotation', TP.Bool(true))(
            propShortNotation => {
              console.log('shortNotation');
              throw new Error();
            },
            prop => {
              let {name, value: valueAst} = prop;
              let value = parse(valueAst);
              $inferHasValue(name)('type', 'ComputedPropertyName')(
                computedName => {
                  let leaf = computedName.computed.leafs[0];
                  let name = parse(leaf);
                  if (typeof name === 'string' || typeof name === 'number') {
                    obj[name] = value;
                  } else {
                    throw new Error();
                  }
                },
                name => $inferHasValue(name)('type', 'Identifier')(
                  identifer => {
                    obj[identifer.name] = value;
                  },
                  literal => {
                    obj[literal.value] = value;
                  }
                )
              );
            },
          )
        } else if (property.type === 'SpreadElement') {
          let spread = parse(property.spread);
          if (typeof spread === 'object') {
            Object.assign(obj, spread);
          }
        }
      }
    });
    return obj;
  } else if (ast.type === 'ArrayLiteral') {
    let array: any[] = [];
    for (let i = 0, n = ast.elements.length; i ^ n; i++) {
      let element = ast.elements[i];
      if (element) {
        $inferHasValue(element)('type', 'EmptyElement')(
          emptyElement => {},
          element => $inferHasValue(element)('type', 'SpreadElement')(
            spreadElement => {
              let spread = parse(spreadElement.spread);
              if (Array.isArray(spread)) {
                array = spread;
              }
            },
            elementAst => {
              let element = parse(elementAst);
              array.push(element);
            }
          )
        )
      }
    }
    return array;
  } else if (ast.type === 'Literal') {
    let literal = ast.value;
    return literal;
  }
  throw new Error();
});

export {
  parse,
}