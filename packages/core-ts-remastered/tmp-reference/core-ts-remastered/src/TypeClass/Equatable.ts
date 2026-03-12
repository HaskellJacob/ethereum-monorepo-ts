import {
  Kind0, HKT0, Kind, HKT
} from 'lib/TypeClass/Common/HKT'
import * as T from 'lib/Type'


interface Equatable<F extends Kind> {
  equal: <T0, T1>(this: HKT<F, T0, T1>, other: HKT0<F>) => T.Bool;
  notEqual: (this: HKT0<F>, other: HKT0<F>) => T.Bool;
}

interface Equatable0<F extends Kind0> {
  equal: (this: HKT0<F>, other: HKT0<F>) => T.Bool;
  notEqual: (this: HKT0<F>, other: HKT0<F>) => T.Bool;
}

export {Equatable0}