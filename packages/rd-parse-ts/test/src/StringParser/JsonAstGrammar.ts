import StringParser from 'lib/StringParser'
import Ast from 'lib/Ast'

let {Rule, Grammar} = StringParser;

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

let str = `(
{${dummyPattern0}${dummyPattern0}
  "a": [
    1,
    3,
    [${dummyPattern0} ${dummyPattern1}${dummyPattern1}
      'run1',
      "run0",
      {
        "spread": 1,
        "run2": "yo",
        'run3': [
          1,
          "str"
        ],
        ddd: 2,
        "dummytagh": 3
      },
      {
        "dd": {
          "ee": [${dummyPattern1}  ${dummyPattern0}
            1,
            3,
            5,
            4,
            "less"
          ]
        }
      },
      [
        null,
        true
      ],
      4
    ],
    5
  ],
  "b": {
    "c": [
      {
        "d": 123
      }
    ]
  }${dummyPattern0}${dummyPattern0}
}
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
        Grammar.JsonAst(),
        Char(')')
      )
    ),
    str,//`( {a: "ab\n\bs${dummyPattern0} ",'b':"123"${dummyPattern0}, c: {d:['lol',"hi",{a:""},],e:{}${dummyPattern0}${dummyPattern1}  ${dummyPattern0}${dummyPattern0}}}${dummyPattern0})`,
    null
  )
);

console.log(JSON.stringify(ast, null, 2));
console.log(JSON.stringify({
  v: Ast.Json.Json.parse(ast)
}, null, 2))