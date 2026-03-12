import {Class} from 'lib/Common/Class'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Vector} from 'lib/DataStructure/Vector'

const SymbolTuple = Symbol('Tuple<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace Tuple {
  interface Class<TValue> extends Vector.Class<TValue> {
    [SymbolTuple]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TArray extends TValue[], TTuple extends Tuple.Class<TValue>> 
  extends 
  Tuple.Class<TValue>, Tuple.Fields.Template<TValue, TArray, TTuple>, Tuple.Methods.Template<TValue, TArray, TTuple>
  {}

  namespace Fields {
    interface Template<TValue, TArray extends TValue[], TTuple extends Tuple.Class<TValue>> extends Vector.Fields.Template<TValue, TTuple> {
      array: TArray;
    }
  }

  namespace Methods {
    interface Template<TValue, TArray extends TValue[], TTuple extends Tuple.Class<TValue>> extends Vector.Methods.Template<TValue, TTuple> {}
  }

  interface Constructor {
    <TValue>(): <TArray extends TValue[]>(...array: TArray) => Class.Constructor<Tuple<TValue, TArray>, []>;
  }
}
interface Tuple<TValue, TArray extends TValue[] = TValue[]> 
extends
Tuple.Template<TValue, TArray, Tuple<TValue, TArray>>, Fluent.Template<Tuple<TValue, TArray>> {
  [index: number]: TValue;
  map: <TNewValue>(this: Tuple<TValue, TArray>, fn: (value: TValue, index: number, vector: Tuple<TValue, TArray>) => TNewValue) => Tuple<TNewValue>;
}
let Tuple = (function (): Tuple.Constructor {
  let Tuple = <TValue>() => <TArray extends TValue[]>(...array: TArray) => {
    let Tuple = Class.create(function (this: Tuple<TValue, TArray>) {
      return new (Vector(array));
    });
    return Tuple;
  };
  return Tuple;
})();

export {Tuple}