import Parser from './parser.mjs';
import Grammar from './grammar.mjs';

const parser = Parser(Grammar);

const ast = parser('[1,2,3].map(a => a*a).reduce((a,b) => a + b)');

console.log(JSON.stringify(ast, null, 2));