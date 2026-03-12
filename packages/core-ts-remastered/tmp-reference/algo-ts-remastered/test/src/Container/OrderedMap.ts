import {OrderedMap} from 'lib/Container/OrderedMap'
import {AVLTreeAdaptor} from 'lib/Container/OrderedMap/Adaptor/AVLTreeAdaptor'
import * as T from 'lib/Common/Type'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'

//let orderedMap = new (OrderedMap<T.Int, T.String>(StrictWeakOrdering.less, AVLTreeAdaptor));
let orderedMap = new (OrderedMap<T.Int, T.String>(StrictWeakOrdering.less));
let keys = [33, 22, 44, 11, 1];
keys.forEach((key, i) => {
  orderedMap.put(key, `${key}-${i}`)
});
keys.forEach((key, i) => {
  orderedMap.put(key, `${key}-${i}`)
});
keys.forEach((key, i) => {
  let deletedValue = orderedMap.delete(key);
  if (deletedValue) {
    console.log({key, deletedValue});
  }
});
/*keys.forEach((key, i) => {
  orderedMap.put(key, `${key}-${i}`)
});*/
orderedMap.forEach((key, value) => {
  console.log({key, value});
});