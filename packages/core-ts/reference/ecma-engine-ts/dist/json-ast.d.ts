import { JSONGrammar } from './json-grammar-ast';
import { T } from 'lib';
declare let parse: (ast: JSONGrammar) => [json: T.Any][0];
export { parse };
