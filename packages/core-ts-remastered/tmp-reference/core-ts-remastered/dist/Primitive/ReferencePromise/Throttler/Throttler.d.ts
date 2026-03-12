import { Promise } from 'lib/Primitive/ReferencePromise';
import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as D from 'lib/DataStructure';
interface ThrottlerSymbols {
    readonly Throttler: unique symbol;
    readonly availability: unique symbol;
    readonly concurrency: unique symbol;
    readonly taskQueue: unique symbol;
    readonly tryNext: unique symbol;
    readonly isAvailable: unique symbol;
}
declare const ThrottlerSymbols: ThrottlerSymbols;
declare let _: ThrottlerSymbols;
declare namespace Throttler {
    interface Class {
        [_.Throttler]: true;
    }
    interface Template<TThrottler extends Throttler.Class> extends Throttler.Class {
        call: (<TFunction extends T.Function>(this: TThrottler, fn: TFunction, args: T.Function.Args<TFunction>, thisArg?: T.Any) => T.Function.Ret<TFunction> extends infer TRet ? ({
            0: Promise<TRet>;
            1: TRet;
        }[T.Any.Extend<TRet, Promise>]) : never);
    }
    interface Constructor extends C.Class<Throttler, [concurrency: T.Int]> {
    }
    interface Task {
        resolve: (value: T.Any) => void;
        reject: (reason: T.Any) => void;
        fn: T.Function;
        args: T.Any[];
        thisArg: T.Any;
    }
}
interface Throttler extends Throttler.Template<Throttler> {
    [_.concurrency]: T.Int;
    [_.availability]: T.Int;
    [_.taskQueue]: D.CircularQueue<Throttler.Task>;
    [_.isAvailable]: (this: Throttler) => T.Bool;
    [_.tryNext]: (this: Throttler) => void;
}
declare let Throttler: Promise.Throttler.Constructor;
export { Throttler, ThrottlerSymbols };
