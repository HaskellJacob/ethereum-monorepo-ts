import Rule from '@packages/rd-parse/StringParser/Rule'
import {Y} from '@packages/rd-parse/Y'
import * as _Ast from '../../Ast'
import {
  T, $
} from '@packages/core'

export import Ast = _Ast.Abi;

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

let Abi: Rule<T.Any, Ast.Abi>;
Abi = (
  Y<Rule<T.Any, Ast.Abi>>(Abi => {
    let Space = <T0 = T.Any>() => Plus(Char<T0>(" \t\n\r"));

    let Address: <T0 = any>() => Rule<T0, Ast.Address>;
    Address = (
      <T0 = any>() => 
      Capture(
        Constant<T0>('address'),
        (text, state) => Ast.Address,
      )
    );
    
    let Bytes: <T0 = any>() => Rule<T0, Ast.Bytes>;
    Bytes = (
      <T0 = any>() => 
      Capture(
        Constant<T0>('bytes'),
        (text, state) => Ast.Bytes,
      )
    );

    let String: <T0 = any>() => Rule<T0, Ast.String>;
    String = $.placeholder();

    let Tuple: <T0 = any>() => Rule<T0, Ast.Abi>;
    Tuple = (
      <T0 = any>() => 
      Y<Rule<T0, Ast.Abi>>(Tuple => {
        let Elem = After(Abi, (a, b) => b);
        Tuple = All(
          Constant<T0>('('), 
          Capture(
            Plus(All(Elem, Optional(Constant(',')))),
            (t) => (
              console.log({t}),
              Ast.Address
            ),
          ),
          //Star(All(Abi, Optional(Constant<T.Any>(',')))), 
          Constant<T.Any>(')')
        );
        return Tuple;
      })
    );

    Abi = (
      Any(Address(), Bytes(), Tuple())
    );
    return GlobalIgnore(Space())(Abi);
  })
);

export {Abi as AbiAst}
export default Abi