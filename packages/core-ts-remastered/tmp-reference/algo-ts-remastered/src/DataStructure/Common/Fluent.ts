import {Class} from 'lib/Common/Class'

const SymbolFluent = Symbol('Fluent');

declare namespace Fluent {
  interface Class {
    [SymbolFluent]: undefined;
  }
  interface Template<TFluent extends Fluent.Class> extends Fluent.Class, Fields.Template<TFluent>, Methods.Template<TFluent> {}

  namespace Fields {
    interface Template<TFluent extends Fluent.Class> {
      isFluent: true;
    }
  }
  interface Fields extends Fields.Template<Fluent> {}
  
  namespace Methods {
    interface Template<TFluent extends Fluent.Class> {
      fluent: <TArgs extends any[]>(this: TFluent, method: (...args: TArgs) => any) => (...args: TArgs) => TFluent;
    }
  }
  interface Methods extends Methods.Template<Fluent> {}
}
interface Fluent extends Fluent.Template<Fluent> {}
let Fluent = (function () {
  let Fluent = () => {
    let Fluent = Class.create(function (this: Fluent) {
      this.isFluent = true;
    });
    Fluent.prototype.fluent = function (this, method) {
      return (...args) => {
        method.apply(this, args);
        return this;
      };
    };
    return Fluent;
  };
  return Fluent;
})();

export default Fluent;
export {
  Fluent
}