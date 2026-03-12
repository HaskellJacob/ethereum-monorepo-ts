import {OrderedMap} from 'lib/Container/OrderedMap/OrderedMap'
import {AVLTree} from 'lib/DataStructure/AVLTree'
import {Class} from 'lib/Common/Class'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import * as T from 'lib/Common/Type'
import {create, placeholder} from 'lib/Util/Common'

const SymbolAVLTreeAdaptor = Symbol('AVLTreeAdaptor<TKey,TValue>');
const SymbolTKey = Symbol('TKey');
const SymbolTValue = Symbol('TValue');

declare namespace AVLTreeAdaptor {
  interface Class<TKey, TValue> extends OrderedMap.Adaptor.Class<TKey, TValue> {
    [SymbolAVLTreeAdaptor]: undefined;
    [SymbolTKey]: TKey;
    [SymbolTValue]: TValue;
  }
  interface Template<TKey, TValue, TAdaptor extends AVLTreeAdaptor.Class<TKey, TValue>>
  extends
  AVLTreeAdaptor.Class<TKey, TValue>, Fields.Template<TKey, TValue, TAdaptor>, Methods.Template<TKey, TValue, TAdaptor>,
  OrderedMap.Adaptor.Template<TKey, TValue, TAdaptor>
  {}

  namespace Fields {
    interface Template<TKey, TValue, TAdaptor extends AVLTreeAdaptor.Class<TKey, TValue>> {
      tree: AVLTree<Pair<TKey, TValue>> | null;
      _size: T.Int;
    }
  }
  
  namespace Methods {
    interface Template<TKey, TValue, TAdaptor extends AVLTreeAdaptor.Class<TKey, TValue>> {}
  }

  interface Constructor extends OrderedMap.Adaptor.Constructor {
    <TKey, TValue>(less: StrictWeakOrdering<TKey>): Class.Constructor<AVLTreeAdaptor<TKey, TValue>, []>;
  }

  interface Pair<TKey, TValue> {
    key: TKey;
    value: TValue;
  }
}
interface AVLTreeAdaptor<TKey, TValue> extends AVLTreeAdaptor.Template<TKey, TValue, AVLTreeAdaptor<TKey, TValue>> {}
let AVLTreeAdaptor = (function (): AVLTreeAdaptor.Constructor {
  let AVLTreeAdaptor = <TKey, TValue>(less: StrictWeakOrdering<TKey>) => (
    (function (less) {
      let AVLTreeAdaptor = Class.create(function (this: AVLTreeAdaptor<TKey, TValue>) {
        this.tree = null;
        this._size = 0;
      });
      AVLTreeAdaptor.prototype.put = function (this, key, value) {
        if (this.tree) {
          this.tree.insert({key, value});
          this._size++;
        } else {
          this.tree = new (AVLTree(less))({key, value});
          this._size = 1;
        }
      }
      AVLTreeAdaptor.prototype.get = function (this, key) {
        if (!this.tree) {
          throw new Error('No key is insered yet.');
        }
        let tree = this.tree.find({key, value: placeholder()});
        if (!tree) {
          throw new Error(`No key is found for key=${key}.`);
        }
        return tree.value.value;
      };
      AVLTreeAdaptor.prototype.delete = function (this, key) {
        if (!this.tree) {
          return null;
        } else {
          let tree: AVLTree<AVLTreeAdaptor.Pair<TKey, TValue>> | null = null;
          if (this._size ^ 1) {
            tree = this.tree.find({key, value: placeholder()});
          } else {
            tree = this.tree.remove({key, value: placeholder()});
          }
          if (tree) {
            if (--this._size == 0) {
              this.tree = null;
            }
            return tree.value.value;
          } else {
            return null;
          }
        }
      };
      AVLTreeAdaptor.prototype.size = function (this) {
        return this._size;
      };
      AVLTreeAdaptor.prototype.forEach = function (this, callback) {
        if (this.tree) {
          this.tree.inorderTraverse(tree => {
            let {key, value} = tree.value;
            callback(key, value);
          });
        }
      };
      return AVLTreeAdaptor;
    })(create<StrictWeakOrdering<AVLTreeAdaptor.Pair<TKey, TValue>>>((a, b) => less(a.key, b.key)))
  );
  return AVLTreeAdaptor;
})();

export {AVLTreeAdaptor}