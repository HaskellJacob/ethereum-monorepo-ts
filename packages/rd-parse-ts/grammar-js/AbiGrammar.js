let StringParser = require('lib/StringParser').default; 
let Ast = require('lib/Ast').default;
let {Y} = require('lib/Y');

let {Rule} = StringParser;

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
${dummyPattern0}${dummyPattern0}
  (address,(string,(bytes ${dummyPattern0}[],  string[33][51][123],(address,(bytes,string,))[][][])),bytes,(address),(),((string,(bytes))[3][111]))
)`;

let Grammar = Y(Grammar => {
  let Address = Capture(Constant('address'), t => t);
  let Bytes = Capture(Constant('bytes'), t => t);
  let String = Capture(Constant('string'), t => t);
  let Digit = Capture(Char('0123456789'), t => parseInt(t));
  let Digits = Capture(
    Y(Digits => (
      Any(All(Digit, Digits), Digit)
    )),
    t => parseInt(t)
  );
  let Tuple = Y(() => {
    let Elem = After(Grammar, (s, t) => [...s, t]);
    Elem = All(Elem, Optional(Constant(',')));
    let ElemList = 
      Optional(Y(ElemList => (
        Any(All(Elem, ElemList), Elem)
      )));
    ElemList = Star(Elem);
    return (
      Before(
        All(
          Constant('('),
          ElemList,
          Constant(')')
        ),
        () => []
      )
    );
  });
  let Primitive = Any(Address, Bytes, String, Tuple);
  let DynamicArray = Y(() => (
    All(
      Primitive,
      Capture(Plus(Constant('[]')), (t, s) => {
        return ['T[]', t.length >>> 1, s];
      })
    )
  ));
  let SimpleStaticArray = Y(() => (
    All(
      Primitive,
      After(All(Constant('['), Digits, Constant(']')), (s, n) => {
        return [`T[${n}]`, s];
      })
    )
  ));
  let StaticArray = Y(() => {
    let Index = All(Constant('['), Digits, Constant(']'));
    let CurrentIndex = After(Index, (indices, index) => indices.concat([index]));
    let Indices = Before(
      Y(Indices => (
        Any(All(CurrentIndex, Indices), CurrentIndex)
      )),
      () => []
    );
    return All(
      Primitive,
      After(Indices, (s, indices) => {
        return [`T${indices.map(index => `[${index}]`).join('')}`, s];
      })
    );
  });
  return Any(DynamicArray, StaticArray, Primitive);
});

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
        Grammar,
        Char(')')
      )
    ),
    str,
    null
  )
);

console.log(JSON.stringify(ast, null, 2));