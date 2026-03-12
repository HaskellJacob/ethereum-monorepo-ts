import {
  tx
} from '../tx.js';
import {logger} from '../middleware/logger.js';

const store =
  logger(
    (...args) => args.forEach(_ => console.log(JSON.stringify(_, null, 2)))
  )(
    tx({ todos: [] })
  );

// Transaction
function ADD_TODO(task) {
  return ({ update }) => update('todos', todos => [...todos, { task }])
}

store.commit(ADD_TODO, 'Start using tinyX');
// prints
// [ADD_TODO]: Start using tinyX [ { path: [ 'todos' ], oldValue: [], newValue: [ [Object] ] } ]