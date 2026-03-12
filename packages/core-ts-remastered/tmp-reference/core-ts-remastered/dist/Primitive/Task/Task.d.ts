import * as T from 'lib/Type';
import { Class as ClassConstructor } from 'lib/Common/Class';
interface TaskSymbols {
    readonly Task: unique symbol;
    readonly TResolved: unique symbol;
    readonly TRejected: unique symbol;
    readonly fork: unique symbol;
}
declare const TaskSymbols: TaskSymbols;
declare namespace Task {
    interface Class<TResolved = T.Any, TRejected = T.Any> {
        [TaskSymbols.Task]: true;
        [TaskSymbols.TResolved]: TResolved;
        [TaskSymbols.TRejected]: TRejected;
    }
    namespace Class {
        type Able<TResolved = T.Any, TRejected = T.Any> = Task.Class<TResolved, TRejected> | TResolved;
    }
    interface Template<TResolved, TRejected, TTask extends Task.Class<TResolved, TRejected>> extends Task.Class<TResolved, TRejected> {
        fork: ((this: TTask, resolve: (value: TResolved) => void, reject: (value: TRejected) => void) => TTask);
        map: (<T0Resolved, T0Rejected = never>(this: TTask, morphism: (value: TResolved) => T0Resolved) => Task.Class<T0Resolved, TRejected | T0Rejected>);
    }
    type TResolved<TTask> = TTask extends Task<infer TResolved, T.Any> ? TResolved : never;
    type TRejected<TTask> = TTask extends Task<T.Any, infer TRejected> ? TRejected : never;
    interface Constructor {
        <TResolved = T.Any, TRejected = T.Any>(): ClassConstructor<Task<TResolved, TRejected>, [
            fork: Task<TResolved, TRejected>[TaskSymbols['fork']]
        ]>;
    }
    interface Static {
        isCanonical: (target: any) => target is Task;
    }
    type Able<TResolved = T.Any, TRejected = T.Any> = Task<TResolved, TRejected> | TResolved;
}
interface Task<TResolved = T.Any, TRejected = T.Any> extends Task.Template<TResolved, TRejected, Task<TResolved, TRejected>> {
    [TaskSymbols.fork]: ((resolve: (value: Task.Able<TResolved, TRejected>) => void, reject: (value: TRejected) => void) => void);
    resolve: (value: Task.Able<TResolved, TRejected>) => void;
    reject: (value: TRejected) => void;
    fork: ((this: Task<TResolved, TRejected>, resolve: (value: TResolved) => void, reject: (value: TRejected) => void) => Task<TResolved, TRejected>);
    map: (<T0Resolved, T0Rejected = never>(this: Task<TResolved, TRejected>, morphism: (value: TResolved) => T0Resolved) => Task<T0Resolved, TRejected | T0Rejected>);
    flatMap: (<T0Resolved, T0Rejected>(this: Task<TResolved, TRejected>, morphism: (value: TResolved) => Task<T0Resolved, T0Rejected>) => Task<T0Resolved, TRejected | T0Rejected>);
}
declare let Task: Task.Constructor & Task.Static;
export { Task, TaskSymbols };
