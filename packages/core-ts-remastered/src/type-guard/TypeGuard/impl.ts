import * as T from '@jacob-haskell-curry/core/type'
import '@jacob-haskell-curry/core/type-plus'

declare namespace TypeGuard {
  type Tag = T.String;
  interface FullTag {
    (depth: T.Int): T.Any[];
  }
  interface Validate {
    (target: T.Any): 
    (resolve: (self: TypeGuard<T.Any>) => void, reject: (self: TypeGuard<T.Any>, err?: Error) => void, trNext: (next: () => void) => [next: () => void][0]) => 
    void;
  }
  interface StackTrace {
    guard: TypeGuard<T.Any>;
    err?: Error;
  }
  type TValue<TTypeGuard> = TTypeGuard extends TypeGuard<infer TValue> ? TValue : never;
}
interface TypeGuard<T0 = T.Any> {}
class TypeGuard<T0> {
  validate: TypeGuard.Validate;
  tag: TypeGuard.Tag;
  fullTag: TypeGuard.FullTag;
  parent: TypeGuard<T.Any> | null;
  constructor(
    validate: (self: TypeGuard<T0>) => TypeGuard.Validate,
    tag: TypeGuard.Tag,
    fullTag: TypeGuard.FullTag
  ) {
    this.validate = validate(this);
    this.tag = tag;
    this.fullTag = fullTag;
    this.parent = null;
  }
  exec(target: T.Any): (resolve: () => void, reject: (stackTrace: TypeGuard.StackTrace) => void) => void {
    let {validate} = this;
    return (resolve, reject) => {
      validate(target)(
        resolve, 
        (guard, err) => reject({guard, err}),
        next => () => queueMicrotask(next)
      );
    };
  }
  guard(target: T.Any): target is T0 {
    let isValid = false;
    this.validate(target)(
      () => {isValid = true},
      () => {},
      next => next
    );
    return isValid;
  }
  asyncGuard(target: T.Any) {
    return (
      onResolve: (target: T0) => void,
      onReject: (stackTrace: TypeGuard.StackTrace) => void
    ): void =>
    this.exec(target)(
      () => onResolve(target),
      onReject
    );
  }
  path(): TypeGuard.Tag[] {
    let guard = this as TypeGuard<T.Any>;
    let path: TypeGuard.Tag[] = [guard.tag];
    while (guard.parent) {
      guard = guard.parent;
      path.push(guard.tag);
    }
    path.reverse();
    return path;
  }
  toString() {
    return JSON.stringify(this.fullTag(0), null, 2);
  }
  belong(parent: TypeGuard): this {
    this.parent = parent;
    return this;
  }
  own(...children: TypeGuard[]): this {
    let current = this;
    children.forEach(child => {
      child.parent = current;
    });
    return this;
  }
}

export {TypeGuard}
export default TypeGuard