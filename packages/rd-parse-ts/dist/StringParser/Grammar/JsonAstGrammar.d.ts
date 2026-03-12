import Rule from 'lib/StringParser/Rule';
import _Ast from 'lib/Ast';
import { T } from '@packages/core';
export import Ast = _Ast.Json;
declare let Json: <T0 = T.Any>() => Rule<T0, Ast.Json>;
export { Json as JsonAst };
export default Json;
