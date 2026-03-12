export * from 'lib/data-structure/CircularQueue/impl'
import {CircularQueue} from 'lib/data-structure/CircularQueue/impl'
import * as T from 'lib/type'

interface CircularQueueES6<T0> extends CircularQueue<T0> {}
class CircularQueueES6<T0> {
  constructor(capacity?: T.Int) {
    return new (CircularQueue<T0>())(capacity);
  }
}

export {CircularQueueES6, CircularQueueES6 as CircularQueue}