import Rule from 'lib/StringParser/Rule'
import {Y} from 'lib/Y'
import _Ast from 'lib/Ast'
import {
  T,
  $,
} from '@packages/core'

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

type Type<T> = T;
type Address = 'address';
type Bytes = 'bytes';
type String = 'string';
type Tuple = Abi[];
type Primitive = Address | Bytes | String | Tuple;
type Abi = DynamicArray | StaticArray | Primitive;
interface DynamicArray extends Type<[T.String, T.Int, Primitive]> {}
interface StaticArray extends Type<[T.String, Primitive]> {}

let Abi: Rule<T.Any, Abi>;
Abi = Y<Rule<T.Any, Abi>>(Abi => {
  let Address: <T0>() => Rule<T0, Address>;
  Address = <T0>() =>
    Capture(Constant<T0>('address'), t => t) as Rule<T0, Address>;

  let Bytes: <T0>() => Rule<T0, Bytes>;
  Bytes = <T0>() => 
    Capture(Constant<T0>('bytes'), t => t) as Rule<T0, Bytes>;

  let String: <T0>() => Rule<T0, String>;
  String = <T0>() =>
    Capture(Constant<T0>('string'), t => t) as Rule<T0, String>;
  
  let Digit: <T0>() => Rule<T0, T.Int>;
  Digit = <T0>() => 
    Capture(Char<T0>('0123456789'), t => parseInt(t));
  let Digits: <T0>() => Rule<T0, T.Int>;
  Digits = () =>
    Before(
      Capture(
        Y<Rule<T.Int>>(Digits => (
          Any(All(Digit<T.Int>(), Digits), Digit<T.Int>())
        )),
        t => parseInt(t)
      ),
      () => 0
    );

  let Tuple: <T0>() => Rule<T0, Tuple>;
  Tuple = <T0>() => Y<Rule<T0, Tuple>>(() => {
    let Elem: Rule<Tuple>;
    Elem = After(Abi, (tuple, abi) => tuple.concat([abi]));
    Elem = All(Elem, Optional(Constant(',')));

    let ElemList = 
      Optional(Y<Rule<Tuple>>(ElemList => (
        Any(All(Elem, ElemList), Elem)
      )));
    ElemList = Star(Elem);

    return 0 ||
    Before(
      All(
        Constant('('),
        ElemList,
        Constant(')')
      ),
      () => [] as Tuple
    );
  });
  let Primitive = <T0>() => 
    Any(Address<T0>(), Bytes<T0>(), String<T0>(), Tuple<T0>());

  let DynamicArray: <T0>() => Rule<T0, DynamicArray>;
  DynamicArray = <T0>() => Y<Rule<T0, DynamicArray>>(() => (
    All(
      Primitive<T0>(),
      Capture(Plus(Constant('[]')), (t, s) => ['T[]', t.length >>> 1, s])
    )
  ));
  
  let StaticArray: <T0>() => Rule<T0, StaticArray>;
  StaticArray = <T0>() => Y<Rule<T0, StaticArray>>(() => {
    let Index: <T0>() => Rule<T0, T.Int>;
    Index = <T0>() => All(Constant<T0>('['), Digits<T0>(), Constant(']'));

    let CurrentIndex: Rule<T.Int[]>;
    CurrentIndex = After(Index<T.Int[]>(), (indices, index) => indices.concat([index]));

    let Indices: <T0>() => Rule<T0, T.Int[]>;
    Indices = () => (
      Before(
        Y<Rule<T.Int[]>>(Indices => (
          Any(All(CurrentIndex, Indices), CurrentIndex)
        )),
        () => [] as T.Int[]
      )
    );

    return 0 ||
    All(
      Primitive<T0>(),
      After(Indices<Primitive>(), (s, indices) => (
        [`T${indices.map(index => `[${index}]`).join('')}`, s]
      ))
    );
  });

  return 0 ||
  Any(DynamicArray(), StaticArray(), Primitive());
});

export {Abi}
export default Abi