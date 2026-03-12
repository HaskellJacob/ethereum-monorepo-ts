import {CircularQueue} from 'lib/DataStructure/CircularQueue/CircularQueue'
import {Fluent} from 'lib/DataStructure/Fluent'
import * as T from 'lib/Type'
import * as C from 'lib/Common'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'

declare namespace CircularQueueES6 {
  interface Template<TValue, TCircularQueue extends CircularQueue.Class<TValue> & Fluent.Class>
  extends
  CircularQueue.Template<TValue, TCircularQueue>, CircularQueue.Base.Template<TValue, TCircularQueue>,
  Fluent.Template<TCircularQueue>, Fluent.Base.Template<TCircularQueue> {
  }
}
interface CircularQueueES6<TValue = T.Any> extends CircularQueueES6.Template<TValue, CircularQueueES6<TValue>>{}
class CircularQueueES6<TValue> {
  constructor(capacity?: T.Int) {
    new C.Fn(CircularQueue<TValue>()).apply(this, [capacity]);
  }
  static clone: () => typeof CircularQueueES6 = (
    () => class extends CircularQueueES6 {}
  );
  static mutate: (callback: (_: typeof CircularQueueES6) => void) => typeof CircularQueueES6 = (
    callback => (
      U.apply(CircularQueueES6.clone())
      (_ => {
        callback(_);
        return _;
      })
    )
  );
}
P.Object.deepMerge(CircularQueueES6.prototype, CircularQueue().prototype);

export * from 'lib/DataStructure/CircularQueue/CircularQueue'
export {CircularQueueES6}