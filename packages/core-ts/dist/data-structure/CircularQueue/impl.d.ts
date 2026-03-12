import * as T from 'lib/type';
import { $Class } from 'lib/class';
import { $Mixin } from 'lib/mixin';
import { Array } from 'lib/primitive/ArrayProxy';
import { $Fluent_1 } from 'lib/primitive/Fluent/impl';
interface CircularQueueSymbols {
    readonly CircularQueue: unique symbol;
    readonly T0: unique symbol;
    readonly array: unique symbol;
    readonly capacity: unique symbol;
    readonly size: unique symbol;
    readonly iFront: unique symbol;
    readonly wrapIndex: unique symbol;
}
declare const CircularQueueSymbols: CircularQueueSymbols;
declare let _: CircularQueueSymbols;
declare module 'lib/data-structure/CircularQueue/impl' {
    namespace CircularQueue {
        interface KindToHKT<T0> {
            'CircularQueue': CircularQueue<T0>;
            'CircularQueue T0': CircularQueue<T0>;
        }
    }
}
declare module 'lib/primitive/Fluent/impl' {
    namespace $Fluent_1 {
        interface KindToHKT<T0> {
            'CircularQueue': CircularQueue<T0>;
            'CircularQueue T0': CircularQueue<T0>;
        }
    }
}
declare namespace CircularQueue {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<CircularQueue extends CircularQueue.Kind, T0> = KindToHKT<T0>[CircularQueue];
    interface Template<CircularQueue extends CircularQueue.Kind, T0> {
        [_.CircularQueue]: true;
        [_.T0]: T0;
        [_.array]: Array<T0>;
        [_.capacity]: T.Int;
        [_.size]: T.Int;
        [_.iFront]: T.Int;
        [_.wrapIndex]: (i: T.Int) => [iWrapped: T.Int][0];
        CircularQueue: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => HKT<CircularQueue, T0>[(typeof _)[TPrivateKey]];
        enqueue: (value: T0) => void;
        enqueueSome: (...values: T0[]) => void;
        dequeue: () => [value: T0][0];
        resize: (capacity: T.Int) => [didResize: T.Bool][0];
        size: () => T.Int;
        isEmpty: () => T.Bool;
    }
    namespace Super {
        interface Template<CircularQueue extends CircularQueue.Kind, T0> {
            capacity: () => T.Int;
            newCircularQueue: <T0>(capacity?: T.Int) => HKT<CircularQueue, T0>;
        }
    }
    namespace Sub {
        interface Template<CircularQueue extends CircularQueue.Kind, T0> extends CircularQueue.Super.Template<CircularQueue, T0>, CircularQueue.Template<CircularQueue, T0> {
        }
    }
    interface Static {
        Super: <CircularQueue extends CircularQueue.Kind, T0>() => $Class<CircularQueue.Super.Template<CircularQueue, T0>, [capacity?: T.Int]>;
    }
}
declare let CircularQueue: (<T0>() => $Class<CircularQueue<T0>, [capacity?: T.Int]>) & $CircularQueue.Static;
interface CircularQueue<T0> extends $Fluent_1.Sub.Template<'CircularQueue', T0>, CircularQueue.Sub.Template<'CircularQueue', T0> {
}
declare let CircularQueueMixin: <CircularQueue extends keyof $CircularQueue.KindToHKT<any>, T0>() => $Mixin<$CircularQueue.Template<CircularQueue, T0>, $CircularQueue.Super.Template<CircularQueue, T0>>;
import $CircularQueue = CircularQueue;
export { CircularQueue, CircularQueueMixin, CircularQueueSymbols };
