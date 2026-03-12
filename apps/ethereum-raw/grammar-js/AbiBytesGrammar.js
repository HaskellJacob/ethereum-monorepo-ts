let {Rule} = require('lib/rd-parse/BytesParser/Rule');
let {Y, Y_} = require('@packages/rd-parse/Y');
let hex = require('lib/util/hex');

let {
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
  Zero,
  One,
  Map,
  Repeat,
  Repeat_n,
  Repeat_n0_n1,
  Placeholder_0,
  Placeholder_1,
  Placeholder,
  LPad,
  RPad,
} = Rule;

let Bytes = n => Rename(`Bytes${n}`)(Capture(Placeholder(n), bytes => bytes));
let Bytes20 = Bytes(20);
let Address = Rename('Address')(Bytes20);
let ChecksumAddress =
  All(
    Bytes20,
    Map(Placeholder_0(), (bytes, state, $) => (
      state.eq(hex.decode('b3018d7c912f88e8ee2a9a937a769cbe0a568cff')) ?
      [bytes, state, $] :
      null
    ))
  );
let AbiAddress = All(Repeat(12)(Zero()), Address);

let Abi = {
  Address: AbiAddress,
};
let bytes = (
  new Uint8Array()
    .concat(hex.decode('000000000000000000000000b3018d7c912f88e8ee2a9a937a769cbe0a568cff'))
    .concat(hex.decode('a2018d7c912f88e8ee2a9a937a769cbe0a568cff000000000000000000000000'))
);
let parsed = (
  Rule.parse(
    All(
      Abi.Address,
      After(RPad(32)(Bytes(20)), (s0, s1) => s0.concat(s1)),
      //After(Capture(Constant('11'), b => b), (s0, s1) => s0.concat(s1)),
    ),
    bytes,
    null
  )
);
hex.prettyPrint(parsed, 20);