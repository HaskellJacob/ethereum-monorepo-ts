import { CircularQueue } from 'lib/DataStructure/CircularQueue/CircularQueue';
import { Fluent } from 'lib/DataStructure/Fluent';
import * as T from 'lib/Type';
declare namespace CircularQueueES6 {
    interface Template<TValue, TCircularQueue extends CircularQueue.Class<TValue> & Fluent.Class> extends CircularQueue.Template<TValue, TCircularQueue>, CircularQueue.Base.Template<TValue, TCircularQueue>, Fluent.Template<TCircularQueue>, Fluent.Base.Template<TCircularQueue> {
    }
}
interface CircularQueueES6<TValue = T.Any> extends CircularQueueES6.Template<TValue, CircularQueueES6<TValue>> {
}
declare class CircularQueueES6<TValue> {
    constructor(capacity?: T.Int);
    static clone: () => typeof CircularQueueES6;
    static mutate: (callback: (_: typeof CircularQueueES6) => void) => typeof CircularQueueES6;
}
export * from 'lib/DataStructure/CircularQueue/CircularQueue';
export { CircularQueueES6 };
