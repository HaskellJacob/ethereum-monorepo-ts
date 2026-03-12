import * as T from 'lib/Type'
import * as api from 'lib/Primitive/Tuple/api'
import * as U from 'lib/Util'
import {Object} from 'lib/Primitive/Object'

let Tuple: <TTuple extends T.Tuple>(...tuple: TTuple) => TTuple;
Tuple = (...tuple) => tuple;

let TupleAlias = Object.assign(Tuple, {
  splitLast: api.splitLast,
});

export {TupleAlias as Tuple}