import * as StringParser from './'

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
  Rename,
} = Rule;

let Space = Plus(Char(" \t\n\r")());
Space = Rename(Rule.alias('Space'))(Space);
let dummyPattern0 = '_dummytag0_';
let dummyPattern1 = '_dummytag1_';
let DummyTag0 = Plus(Constant(dummyPattern0)());
DummyTag0 = Rename(Rule.alias('DummyTag0'))(DummyTag0);
let DummyTag1 = Plus(Constant(dummyPattern1)());
DummyTag1 = Rename(Rule.alias('DummyTag1'))(DummyTag1);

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
            "less"shittypi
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

let json = (
  Rule.parse(
    GlobalIgnore(
      Any(
        Space,
        DummyTag0,
        DummyTag1,
      )
    )(
      All(
        Char('(')(),
        Grammar.Json,
        Char(')')()
      )
    ),
    str,//`( {a: "ab\n\bs${dummyPattern0} ",'b':"123"${dummyPattern0}, c: {d:['lol',"hi",{a:""},],e:{}${dummyPattern0}${dummyPattern1}  ${dummyPattern0}${dummyPattern0}}}${dummyPattern0})`,
    null
  )
);

console.log(JSON.stringify(json, null, 2));