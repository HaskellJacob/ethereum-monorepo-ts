import * as CT from 'lib/Container'
import * as T from 'lib/Type'
import * as C from 'lib/Common'

let orderedMap = new CT.OrderedMultimapES6<T.Int, T.String>();
let keys = [33, 22, 44, 11, 1];
keys.forEach((key, i) => {
  orderedMap.put(key, `${key}-${i}`)
});
console.log({size: orderedMap.size()});
keys.forEach((key, i) => {
  orderedMap.put(key, `${key}-${i}`)
});
console.log({size: orderedMap.size()});
keys.forEach((key, i) => {
  let deletedValue = orderedMap.delete(key);
  if (deletedValue) {
    console.log({key, deletedValue});
  }
});
/*keys.forEach((key, i) => {
  let deletedValue = orderedMap.delete(key);
  if (deletedValue) {
    console.log({key, deletedValue});
  }
});*/
console.log({size: orderedMap.size()});

console.log('forEach');
orderedMap.forEach((key, value) => {
  console.log({key, value});
});
console.log();

keys.forEach((key, i) => {
  orderedMap.put(key, `${key}-${i}`)
});
keys.forEach((key, i) => {
  orderedMap.put(key, `${key}-${i}`)
});
keys.forEach((key, i) => {
  orderedMap.put(key, `${key}-${i}`)
});
console.log({size: orderedMap.size()});

console.log('forEach');
orderedMap.forEach((key, value) => {
  console.log({key, value});
});
console.log();
