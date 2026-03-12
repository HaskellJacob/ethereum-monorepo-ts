import * as hex from '../util/hex'
import * as abi from '../util/abi-decode'
import {Abi} from '../util/abi'
import * as fs from 'fs'
import '../polyfill/Uint8Array'

function f0() {
  let data = hex.decode(fs.readFileSync('ctor-args-0.txt', 'utf8').split('\n').map(_ => _.trim()).join(''));
  console.log(
    abi.decode(['string', 'string', 'uint256', 'bytes', 'address'], data).map(_ => ({..._, data: hex.encode(_.data)}))
  )
  console.log(
    abi.decode_(['string', 'string', 'uint256', 'bytes', 'address'], data, _ => ({..._, data: hex.encode(_.data)}))
  )
}

function f1() {
  let Args = Abi.Tuple(
    Abi._.Address,
    Abi.Tuple(
      Abi.Bytes('0xff77'),
      Abi.Uint('18'),
    ),
    Abi.Bytes('0x11de'),
  );
  let encoded = Abi.encode(Args);
  hex.chunkify(encoded, hex.encode).forEach(_ => console.log(_));
  let decoded = abi.decode_(
    ['address', ['bytes', 'uint256'], 'bytes'], 
    encoded, _ => ({..._, data: hex.encode(_.data)})
  );
  console.log(decoded);
}

function f2() {
  
}

f1();