import * as T from 'lib/Type';
import * as C from 'lib/Common';
interface CircularQueueSymbols {
    readonly CircularQueue: unique symbol;
    readonly TValue: unique symbol;
    readonly array: unique symbol;
    readonly capacity: unique symbol;
    readonly size: unique symbol;
    readonly iFront: unique symbol;
    readonly wrapIndex: unique symbol;
}
declare const CircularQueueSymbols: CircularQueueSymbols;
declare let _: CircularQueueSymbols;
declare namespace CircularQueue {
    interface Class<TValue> {
        [_.CircularQueue]: true;
        [_.TValue]: TValue;
    }
    interface Template<TValue, TCircularQueue extends CircularQueue.Class<TValue>> extends CircularQueue.Class<TValue> {
        CircularQueue: <TName extends keyof (typeof _)>(this: CircularQueue<TValue>, name: TName) => CircularQueue<TValue>[(typeof _)[TName]];
        /** size <= capacity = array.length */
        [_.array]: TValue[];
        [_.capacity]: T.Int;
        [_.size]: T.Int;
        [_.iFront]: T.Int;
        [_.wrapIndex]: (this: CircularQueue<TValue>, index: T.Int) => [wrappedIndex: T.Int][0];
        enqueue: (this: TCircularQueue, value: TValue) => void;
        enqueueSome: (this: TCircularQueue, ...values: TValue[]) => void;
        dequeue: (this: TCircularQueue) => [value: TValue][0];
        resize: (this: TCircularQueue, capacity: T.Int) => [didResize: T.Bool][0];
        size: (this: TCircularQueue) => T.Int;
        isEmpty: (this: TCircularQueue) => T.Bool;
    }
    interface Constructor {
        <TValue = T.Any>(): C.Class<CircularQueue<TValue>, [capacity?: T.Int]>;
    }
    interface Static {
        [_.wrapIndex]: (capacity: T.Int) => (index: T.Int) => [wrappedIndex: T.Int][0];
    }
    namespace Base {
        interface Template<TValue, TCircularQueue extends CircularQueue.Class<TValue>> {
        }
    }
}
interface CircularQueue<TValue = T.Any> extends CircularQueue.Template<TValue, CircularQueue<TValue>> {
}
declare let CircularQueue: CircularQueue.Constructor & CircularQueue.Static;
export { CircularQueue, CircularQueueSymbols };
