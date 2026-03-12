let {
  parse, Parser,
  Rule: {All, Any, Capture, Char, NotChar, Optional, EOF, Terminator, Before, After, Plus, Constant}, 
} = require('./parser');
let {JSONGrammar} = require('./json-grammar');

let spaceRule = Char(" \t\n\r");
let dummyPattern = '_dummytag_'
let dummyTagRule = Constant(dummyPattern);
let str = `${dummyPattern}${dummyPattern}
{${dummyPattern}
  "a": [
    1,
    3,
    [
      "run1",
      "run0",
      {
        "spread": 1,
        "run2": "yo",
        "run3": [
          1,
          "str"
        ],
        "ddd": 2,
        "dummytagh": 3
      },
      {
        "dd": {
          "ee": [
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
  }
}
`;

let parser = Parser(
  JSONGrammar(Any(spaceRule, dummyTagRule))
);

console.log(JSON.stringify(
  parse(parser, str)
  ,null,2
))