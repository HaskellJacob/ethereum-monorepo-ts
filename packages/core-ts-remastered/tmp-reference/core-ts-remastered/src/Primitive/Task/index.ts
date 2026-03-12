import * as T from 'lib/Type'
import {Task, TaskSymbols} from 'lib/Primitive/Task/Task'

interface TaskAlias<TResolved = T.Any, TRejected = T.Any> extends Task<TResolved, TRejected> {}
class TaskAlias<TResolved, TRejected> {
  constructor(fork: Task<TResolved, TRejected>[TaskSymbols['fork']]) {
    return new (Task<TResolved, TRejected>())(fork);
  }
  static isCanonical = Task.isCanonical;
}
declare namespace TaskAlias {}

export {TaskAlias as Task, TaskSymbols}