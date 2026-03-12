import * as T from 'lib/Type';
import { Task, TaskSymbols } from 'lib/Primitive/Task/Task';
interface TaskAlias<TResolved = T.Any, TRejected = T.Any> extends Task<TResolved, TRejected> {
}
declare class TaskAlias<TResolved, TRejected> {
    constructor(fork: Task<TResolved, TRejected>[TaskSymbols['fork']]);
    static isCanonical: (target: any) => target is Task<any, any>;
}
declare namespace TaskAlias { }
export { TaskAlias as Task, TaskSymbols };
