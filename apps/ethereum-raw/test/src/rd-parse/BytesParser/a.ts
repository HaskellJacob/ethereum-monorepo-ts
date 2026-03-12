import {Rule} from 'lib/rd-parse/BytesParser/Rule'
import * as hex from 'lib/util/hex'
import * as fs from 'fs'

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
} = Rule;

//let data = hex.decode(fs.readFileSync('ctor-args-0.txt', 'utf8').split('\n').map(_ => _.trim()).join(''));
let bytes = hex.decode('01ff00ab');
let parsed = (
  Rule.parse(
    Capture(
      All(
        Constant(hex.decode('01ff')),
        Constant(hex.decode('0x00')),
        Constant(hex.decode('ab'))
      ),
      bytes => bytes
    ),
    bytes,
    null
  )
);
console.log(hex.encode(parsed));