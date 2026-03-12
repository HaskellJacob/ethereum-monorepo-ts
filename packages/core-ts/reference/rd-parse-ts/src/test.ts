import {Parser, parse} from './parser';
import Grammar from './json-grammar'
import * as AST from './json-ast'
import {Y} from './Y'
import {
  TP,
  $inferHasKey,
  $inferHasValue,
} from 'lib'

let parseGrammar = parse(Grammar);
const parser = new Parser(Grammar)

const ast = parser.parse(`\ndummytag
{
  a: [
    1,3, 
    [dummytag
      "run1", 'run0', 
      {
        "spread": 1,
        ...{run2: 'yo',run3: [1, "str"]},
        ['ddd',"eer"]: 2,
        dummytagh: 3
      }, 
      {dd: {ee: [...[1, 3, 5],4, 'less']}}, 
      [null, true], 
      4
    ], 
    5
  ], b: dummytag{
    c: [...[{d: 123}]]
  }
} 
`);

let obj = AST.parse(ast);
console.log(JSON.stringify(obj,null,2));
console.log(JSON.stringify(ast, null, 2));