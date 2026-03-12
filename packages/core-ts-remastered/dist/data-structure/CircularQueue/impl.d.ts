import * as T from 'lib/type';
import * as $ from 'lib/$';
import { CallMethod } from 'lib/data-structure/common';
interface CircularQueueInternalKeys {
    readonly CircularQueue: unique symbol;
    readonly array: unique symbol;
    readonly capacity: unique symbol;
    readonly size: unique symbol;
    readonly indexFront: unique symbol;
    readonly wrapIndex: unique symbol;
}
declare const CircularQueueInternalKeys: CircularQueueInternalKeys;
declare let _: CircularQueueInternalKeys;
type _ = typeof _;
declare namespace CircularQueue {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<CircularQueue extends CircularQueue.Kind, T0> = KindToHKT<T0>[CircularQueue];
    interface Template<CircularQueue extends CircularQueue.Kind, T0> extends CircularQueue.Template.Super<CircularQueue, T0>, CircularQueue.Template.Mixin<CircularQueue, T0> {
    }
    namespace Template {
        interface Mixin<CircularQueue extends CircularQueue.Kind, T0> {
            [_.CircularQueue]: true;
            [_.array]: T0[];
            [_.capacity]: T.Int;
            [_.size]: T.Int;
            [_.indexFront]: T.Int;
            [_.wrapIndex]: (index: T.Int) => [indexWrapped: T.Int][0];
            CircularQueue: CallMethod<(<TKey extends keyof Mixin<CircularQueue, T0>>(key: TKey) => Mixin<CircularQueue, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<CircularQueue, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<CircularQueue, T0>;
            };
            constructor: $.Class<HKT<CircularQueue, T0>>;
            newCircularQueue: (capacity?: T.Int) => HKT<CircularQueue, T0>;
            /** overridden */
            new: (capacity?: T.Int) => HKT<CircularQueue, T0>;
            clone: () => HKT<CircularQueue, T0>;
            enqueue: (value: T0) => void;
            enqueueSome: (...values: T0[]) => void;
            dequeue: () => [value: T0][0];
            resize: (capacity: T.Int) => [didResize: T.Bool][0];
            size: () => T.Int;
            isEmpty: () => T.Bool;
            updateAt: (f: (value: T0, index: T.Int, thisArg: HKT<CircularQueue, T0>) => T0, index: T.Int) => void;
            update: (f: (value: T0, index: T.Int, thisArg: HKT<CircularQueue, T0>) => T0, indexFrom?: T.Int, indexTo?: T.Int) => void;
            forEach: (f: (value: T0, index: T.Int, thisArg: HKT<CircularQueue, T0>) => void, indexFrom?: T.Int, indexTo?: T.Int) => void;
            iterator: () => $.Iterator<T0>;
        }
        interface Super<CircularQueue extends CircularQueue.Kind, T0> {
            ctorArgs: () => [capacity?: T.Int];
        }
    }
    namespace HKT {
        interface Static<CircularQueue extends CircularQueue.Kind, T0 = T.Any> {
            static: Static<CircularQueue, T0>;
            ES6: HKT.Static<CircularQueue, T0> & {
                new <T0>(capacity?: T.Int): HKT<CircularQueue, T0>;
                (capacity?: T.Int): void;
            };
            clone: () => Static<CircularQueue, T0>['ES6'];
            is: (target: T.Any) => target is HKT<CircularQueue, T.Any>;
            hof: CircularQueue.HigherOrderFunctions;
            capacity: T.Int;
            wrapIndex: (capacity: T.Int) => (index: T.Int) => [indexWrapped: T.Int][0];
        }
        interface Constructor<CircularQueue extends CircularQueue.Kind> extends HKT.Static<CircularQueue> {
            <T0>(): $.Class<HKT<CircularQueue, T0>, [capacity?: T.Int]> & HKT.Static<CircularQueue, T0>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'CircularQueue'> {
    }
    interface Constructor extends HKT.Constructor<'CircularQueue'> {
    }
    interface Class extends Constructor {
        Super: <CircularQueue extends CircularQueue.Kind, T0>() => $.Class<CircularQueue.Template.Super<CircularQueue, T0>, [capacity?: T.Int]>;
    }
}
declare let CircularQueueMixin: <CircularQueue extends keyof CircularQueue.KindToHKT<any>, T0>() => $.Mixin<CircularQueue.Template.Mixin<CircularQueue, T0>, CircularQueue.Template.Super<CircularQueue, T0>>;
declare let CircularQueue: CircularQueue.Class;
interface CircularQueue<T0 = T.Any> {
}
interface CircularQueue<T0> extends CircularQueue.Template<'CircularQueue', T0> {
}
export { CircularQueue, CircularQueueMixin };
export default CircularQueue;
declare module 'lib/data-structure/CircularQueue/impl' {
    namespace CircularQueue {
        interface KindToHKT<T0> {
            'CircularQueue T0': CircularQueue<T0>;
            'CircularQueue': CircularQueue<T0>;
        }
    }
}
