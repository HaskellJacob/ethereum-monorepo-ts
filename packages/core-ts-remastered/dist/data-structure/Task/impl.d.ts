import * as T from 'lib/type';
import * as $ from 'lib/$';
import { CallMethod } from 'lib/data-structure/common';
interface TaskInternalKeys {
    readonly Task: unique symbol;
    readonly fork: unique symbol;
}
declare const TaskInternalKeys: TaskInternalKeys;
declare let _: TaskInternalKeys;
type _ = typeof _;
/**
 * T0 = TResolved,
 * T1 = TRejected
 */
declare namespace Task {
    interface KindToHKT<T0, T1> {
    }
    type Kind = keyof KindToHKT<T.Any, T.Any>;
    type HKT<Task extends Task.Kind, T0, T1> = KindToHKT<T0, T1>[Task];
    interface Template<Task extends Task.Kind, T0, T1> extends Task.Template.Super<Task, T0, T1>, Task.Template.Mixin<Task, T0, T1> {
    }
    namespace Template {
        interface Mixin<Task extends Task.Kind, T0, T1> {
            [_.Task]: true;
            [_.fork]: ((resolve: (value: HKT.Optional<Task, T0, T1>) => void, reject: (value: T1) => void) => void);
            Task: CallMethod<(<TKey extends keyof Mixin<Task, T0, T1>>(key: TKey) => Mixin<Task, T0, T1>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Task, T0, T1>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<Task, T0, T1>;
            };
            constructor: $.Class<HKT<Task, T0, T1>>;
            /** abstract */
            new: <T0, T1>(fork: HKT.Fork<Task, T0, T1>) => HKT<Task, T0, T1>;
            newTask: <T0, T1>(fork: HKT.Fork<Task, T0, T1>) => HKT<Task, T0, T1>;
            clone: () => HKT<Task, T0, T1>;
            resolve: (value: HKT.Optional<Task, T0, T1>) => void;
            reject: (value: T1) => void;
            fork: ((resolve: (value: T0) => void, reject: (value: T1) => void) => HKT<Task, T0, T1>);
            map: (<T2, T3 = never>(morphism: (value: T0) => T2) => HKT<Task, T2, T1 | T3>);
            flatMap: (<T2, T3>(morphism: (value: T0) => HKT<Task, T2, T3>) => HKT<Task, T2, T1 | T3>);
        }
        interface Super<Task extends Task.Kind, T0, T1> {
            ctorArgs: () => [fork: HKT.Fork<Task, T0, T1>];
        }
    }
    namespace HKT {
        interface Static<Task extends Task.Kind, T0 = T.Any, T1 = T.Any> {
            static: Static<Task, T0, T1>;
            ES6: HKT.Static<Task, T0, T1> & {
                new <T0, T1>(fork: HKT.Fork<Task, T0, T1>): HKT<Task, T0, T1>;
                <T0, T1>(fork: HKT.Fork<Task, T0, T1>): void;
            };
            clone: () => Static<Task, T0, T1>['ES6'];
            is: (target: T.Any) => target is HKT<Task, T.Any, T.Any>;
            hof: Task.HigherOrderFunctions;
        }
        interface Constructor<Task extends Task.Kind> extends HKT.Static<Task> {
            <T0, T1>(): $.Class<HKT<Task, T0, T1>, [fork: HKT.Fork<Task, T0, T1>]> & HKT.Static<Task, T0, T1>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'Task'> {
    }
    interface Constructor extends HKT.Constructor<'Task'> {
    }
    interface Class extends Constructor {
        Super: <Task extends Task.Kind, T0, T1>() => $.Class<Task.Template.Super<Task, T0, T1>, [fork: HKT.Fork<Task, T0, T1>]>;
    }
    namespace HKT {
        type TResolved<Task extends Task.Kind, TOptional> = TOptional extends HKT<Task, infer TResolved, T.Any> ? TResolved : never;
        type TRejected<Task extends Task.Kind, TOptional> = TOptional extends HKT<Task, T.Any, infer TRejected> ? TRejected : never;
        type Optional<Task extends Task.Kind, T0, T1 = unknown> = T0 | HKT<Task, T0, T1>;
        namespace Optional {
            type TResolved<Task extends Task.Kind, TOptional> = TOptional extends HKT.Optional<Task, infer TResolved, T.Any> ? TResolved : never;
            type TRejected<Task extends Task.Kind, TOptional> = {
                0: never;
                1: HKT.TRejected<Task, TOptional>;
            }[T.Any.Extend<TOptional, HKT<Task, T.Any, T.Any>>];
        }
        interface Resolve<Task extends Task.Kind, T0, T1> {
            (value: HKT.Optional<Task, T0, T1>): void;
        }
        interface Fork<Task extends Task.Kind, T0, T1> {
            (resolve: HKT.Resolve<Task, T0, T1>, reject: Task.Reject<T1>): void;
        }
    }
    interface Reject<T1> {
        (reason: T1): void;
    }
    interface ResolveReaction<T0> {
        (value: T0): void;
    }
    interface RejectReation<T1> {
        (reason: T1): void;
    }
    type Optional<T0, T1> = HKT.Optional<'Task', T0, T1>;
}
declare let TaskMixin: <Task extends keyof Task.KindToHKT<any, any>, T0, T1>() => $.Mixin<Task.Template.Mixin<Task, T0, T1>, Task.Template.Super<Task, T0, T1>>;
declare let Task: Task.Class;
interface Task<TResolved = T.Any, TRejected = T.Any> {
}
interface Task<TResolved, TRejected> extends Task.Template<'Task', TResolved, TRejected> {
}
export { Task, TaskMixin };
export default Task;
declare module 'lib/data-structure/Task/impl' {
    namespace Task {
        interface KindToHKT<T0, T1> {
            'Task T0 T1': Task<T0, T1>;
            'Task T1 T0': Task<T1, T0>;
            'Task': Task<T0, T1>;
            '_': {
                a: 1;
            };
        }
    }
}
