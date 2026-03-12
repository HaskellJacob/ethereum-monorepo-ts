import * as T from 'lib/type'
import * as $ from 'lib/common'

declare namespace Constructor {
  type TArgs<TConstructor> = TConstructor extends (new (...args: infer TArgs) => T.Any) ? TArgs : never;
  type TThis<TConstructor> = TConstructor extends (new (...args: T.Any[]) => infer TThis) ? TThis : never;
}
let Constructor: 
  <TConstructor extends new (...args: T.Any[]) => T.Any>(
    ctor: 
      (this: Constructor.TThis<TConstructor>, ...args: Constructor.TArgs<TConstructor>) => 
      void | Constructor.TThis<TConstructor>
  ) => TConstructor;
Constructor = (
  ctor => 
  $.placeholder(Object.assign(
    ctor,
    {prototype: {}}
  ))
);

export {Constructor}
export default Constructor;