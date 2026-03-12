import {abi, keccak256, bytes} from '../util/abi'
import {decodeHex, encodeHex, prettyPrintHex} from '../util/hex'
import bigInt from 'big-integer'
import * as ethers from 'ethers'
import * as fs from 'fs'
import {decode_} from '../util/abi-decode'

let abi_ = new ethers.utils.AbiCoder;

f4();

function f0() {
  prettyPrintHex(
    decodeHex('0xabcdef12').concat(
      abi.encode(
        abi.Tuple(
          abi.Bytes('0xab4412'),
          abi.Bytes('22'),
        )
      )
    )
  );
}

function f1() {
  let utf8FunctionSignature = 'sam(bytes,bool,uint256[])';
  let args = ['dave', true, [1, 2, 3]];
  prettyPrintHex(
    decodeHex('0xa5643bf2').concat(
      abi.encode(
        abi.Tuple(
          abi.Bytes(encodeHex(Buffer.from('dave', 'utf8'))),
          abi.Bool(true),
          abi.DynamicArray(
            ...[1, 2, 3].map(_ => abi.Uint(bigInt(_)))
          )
        )
      )
    )
  );
}

function f2() {
  let utf8FunctionSignature = 'f(uint256,uint32[],bytes10,bytes)';
  let args = ['0x123', ['0x456', '0x789'], '1234567890', 'Hello, world!'];
  
  prettyPrintHex(
    abi.encodeFunctionSignature(
      'f',
      abi.Tuple(
        abi.Uint(bigInt('123', 16)),
        abi.DynamicArray(
          ...['0x456', '0x789'].map(_ => abi.Uint_B(32)(_))
        ),
        abi.Bytes_B(10)(encodeHex(Buffer.from('1234567890', 'utf8'))),
        abi.Bytes(encodeHex(Buffer.from('Hello, world!'))),
      )
    )
  );
}


function f3() {
  prettyPrintHex(
    abi.encode(
      abi.Tuple(
        abi.Uint(bigInt('123', 16)),
        abi.DynamicArray(
          ...['0x456', '0x789'].map(_ => abi.Uint_B(32)(_))
        ),
        abi.Tuple(
          abi.Bytes(encodeHex(Buffer.from('Hello, world!'))),
          abi.Bytes_B(8)('0x12')
        ),
        abi.Bytes_B(10)(encodeHex(Buffer.from('1234567890', 'utf8'))),
        abi.Bytes(encodeHex(Buffer.from('Hello, world!'))),
      )
    )
  );
}

/** https://ethereum.stackexchange.com/questions/150765/abi-calldata-encoding-nested-structs-find-a-way */
function f4() {
  let Uint8 = abi._.Uint_B(8);
  let Uint256 = abi._.Uint;
  let Address = abi._.Address;
  let Bytes32 = abi._.Bytes_B(32);
  let Signature = abi.Bytes(encodeHex(new Uint8Array(65).fill(0xff)));
  let ItemType = Uint8;
  let OrderType = Uint8;
  let OfferItem = abi.Tuple(
    ItemType,
    Address,
    Uint256,
    Uint256,
    Uint256,
  );
  let ConsiderationItem = abi.Tuple(
    ItemType,
    Address,
    Uint256,
    Uint256,
    Uint256,
    Address,
  );
  let OrderParameters = abi.Tuple(
    Address,
    Address,
    abi.DynamicArray(OfferItem),
    abi.EmptyDynamicArray(ConsiderationItem),
    OrderType,
    Uint256,
    Uint256,
    Bytes32,
    Uint256,
    Bytes32,
    Uint256,
  );
  let Order = abi.Tuple(
    OrderParameters,
    Signature,
  );
  let Args = abi.Tuple(
    Order,
    Bytes32,
  );
  let abiString = Args.toAbiString();
  let sig = abi.encodeFunctionSignature(
    'fulfillOrder',
    Args
  );
  console.log({
    abiString: `fulfillOrder${abiString}`,
    sig: encodeHex(sig),
  });
  prettyPrintHex(sig);
  let encoded = abi.encode(Args);
  let decoded = decode_(
    [[['address', 'address', ['uint8','address','uint256','uint256','uint256'], 'uint8,address,uint256,uint256,uint256,address', 'uint8', 'uint256', 'uint256', 'bytes32', 'uint256', 'bytes32', 'uint256'], 'bytes'], 'bytes32'], 
    encoded, _ => ({..._, data: encodeHex(_.data)})
  );
  let e = ethers.utils.defaultAbiCoder.decode(
    ['tuple(tuple(address,address,tuple(uint8,address,uint256,uint256,uint256)[],tuple(uint8,address,uint256,uint256,uint256,address)[],uint8,uint256,uint256,bytes32,uint256,bytes32,uint256),bytes)', 'bytes32'],
    encoded
  );
  console.log(JSON.stringify(decoded, null, 2));
  console.log(JSON.stringify(e, null, 2));
}

function f5() {
  let data = decodeHex(fs.readFileSync('ctor-args-0.txt', 'utf8').split('\n').map(_ => _.trim()).join(''));
  console.log(
    //encodeHex(data)
    ethers.utils.defaultAbiCoder.decode(['string', 'string', 'uint256', 'bytes', 'address'], encodeHex(data))
  )
}