import {
  Subscriber,
  Unsubscriber,
  Updater,
  ValueDiff,
  SubscriptableStore,
  ReadableStore,
  WritableStore,
  DeepReadableStore,
  TinyxStore,
  Tinyx,
  Transaction,
  Mutation,
  Selector,
  produce,
  tx,
  select,
  derived,
} from '../../dist/tx'
import logger from '../../dist/middleware/logger';
import { 
  T,
  $create,
} from 'lib';

interface State {
  todos: {task: T.String}[];
}
const store = (
  logger(
    tx<State>({ todos: [] })
  )
);

let ADD_TODO: Transaction<State, [task: string][0]>;
ADD_TODO = task => (
  ({ update }) => update(['todos'], todos => (
    console.log({todos}),
    [...todos, { task }]
  ))
);

console.log(JSON.stringify({
  diffs: store.commit([], ADD_TODO, 'Start using tinyX')
}, null, 2));
console.log(JSON.stringify({
  diffs: store.commit(
    ['todos'], 
    $create<Transaction<{task: string}[], {task: string}[]>>(newTasks => ({update}) => {
      update([], tasks => [...tasks, ...newTasks])
    }),
    [{task: 'yo'}, {task: 'lol'}]
  )
}, null, 2));

console.log({
  todos: store.get(['todos'])
})
console.log({
  index1: select(store, state => ['todos']).get([1])
})