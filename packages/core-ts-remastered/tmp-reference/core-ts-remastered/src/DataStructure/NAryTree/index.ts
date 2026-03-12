import {NAryTree} from 'lib/DataStructure/NAryTree/NAryTree'
import {Fluent} from 'lib/DataStructure/Fluent'
import * as T from 'lib/Type'
import * as C from 'lib/Common'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'

declare namespace NAryTreeES6 {
  interface Template<TNAryTree extends NAryTree.Class & Fluent.Class> 
  extends 
  NAryTree.Template<TNAryTree>, NAryTree.Base.Template<TNAryTree>, 
  Fluent.Template<TNAryTree>, Fluent.Base.Template<TNAryTree> {}
}
interface NAryTreeES6 extends NAryTreeES6.Template<NAryTreeES6> {}
class NAryTreeES6 {
  constructor() {
    new C.Fn(NAryTree).apply(this, []);
  }
  static clone: () => typeof NAryTreeES6 = (
    () => class extends NAryTreeES6 {}
  );
  static mutate: (callback: (NAryTree: typeof NAryTreeES6) => void) => typeof NAryTreeES6 = (
    callback => (
      U.apply(NAryTreeES6.clone())
      (NAryTreeES6 => {
        callback(NAryTreeES6);
        return NAryTreeES6;
      })
    )
  );
  static reflect: <TNAryTreeClass extends C.Constructor<NAryTree.Template>>(NAryTree: TNAryTreeClass) => TNAryTreeClass = (
    _ => U.placeholder(NAryTree.reflect(U.placeholder(_)))
  );
}
P.Object.deepMerge(NAryTreeES6.prototype, NAryTree.prototype);

export * from 'lib/DataStructure/NAryTree/NAryTree'
export {NAryTreeES6}