import {Grammar} from 'lib/StringParser/Grammar'
import {Rule} from 'lib/StringParser/Rule'

let {
  Char,
  NotChar,
  EOF,
  Terminator,
  Optional,
  Any,
  All,
  Capture,
  Before,
  After,
  Plus,
  Star,
  Ignore,
  GlobalIgnore,
  Constant,
} = Rule;

let Space = Plus(Char(" \t\n\r"));
let dummyPattern0 = '_dummytag0_';
let dummyPattern1 = '_dummytag1_';
let DummyTag0 = Plus(Constant(dummyPattern0));
let DummyTag1 = Plus(Constant(dummyPattern1));

let Placeholder = (
  Rule.new('Placeholder', (text, state, $) => (
    [text, state, $]
  ))
);

let str = `(
${dummyPattern0}${dummyPattern0}
  (address,(string,(bytes ${dummyPattern0}[],  string[33][51][123],(address,(bytes,string,))[][][])),bytes,(address),(),((string,(bytes))[3][111]))
)`;

let ast = (
  Rule.parse(
    GlobalIgnore(
      Any(
        Space,
        DummyTag0,
        DummyTag1,
      )
    )(
      All(
        Char('('),
        Grammar.Abi,
        Char(')')
      )
    ),
    str,
    null
  )
);

console.log(JSON.stringify(ast, null, 2));