import {
  T,
  $placeholder,
  $applyL
} from 'lib'
import {
  Tinyx,
} from '../tx'

let logger: (
  (print?: (...values: T.Any[]) => void) =>
  Tinyx.Middleware
);
logger = (
  (print = (...values) => values.forEach(value => console.log(JSON.stringify(value, null, 2)))) =>
  store => {
    store = {...store};
    store.commit = $applyL(store.commit)(commit => (
      (keyPath, transaction, payload) => {
        let diffs = commit(keyPath, transaction, payload);
        let msg = keyPath.length ? keyPath.join('.') + ' [' : '[';
        msg += transaction.name + ']';
        if (transaction.length) 
          print(msg + ':', payload, diffs);
        else 
          print(msg, diffs);
        return diffs;
      }
    ))
    return store;
  }
);

export {logger}
export default logger()