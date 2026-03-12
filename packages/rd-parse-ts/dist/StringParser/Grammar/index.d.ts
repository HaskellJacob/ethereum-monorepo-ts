import { Json } from 'lib/StringParser/Grammar/JsonGrammar';
import { Abi } from 'lib/StringParser/Grammar/AbiGrammar';
declare let Grammar: {
    Json: <T0 = any>() => import("../Rule").Rule<T0, Json>;
    JsonAst: <T0_1 = any>() => import("../Rule").Rule<T0_1, import("../../Ast/JsonAst").Json>;
    Abi: import("../Rule").Rule<any, Abi>;
};
export { Grammar };
export default Grammar;
