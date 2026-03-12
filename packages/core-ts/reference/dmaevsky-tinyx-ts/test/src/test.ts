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
  readable,
} from '../../dist/tx'
import logger from '../../dist/middleware/logger'
import { 
  T,
  $create,
} from 'lib'

interface Task {
  name: T.String;
  difficulty: 'easy' | 'hard';
}
interface State {
  manualState: {
    tasks: Task[];
    id: T.Int;
  };
  autoState: {
    numEasyTasks: T.Int;
    numHardTasks: T.Int;
  };
}

let store = logger(tx<State>({
  manualState: {
    tasks: [],
    id: 0,
  },
  autoState: {
    numEasyTasks: 0,
    numHardTasks: 0,
  }
}));

let UPDATE_NUM_EASY_TASKS: Transaction<State, [numNewEasyTasks: T.Int][0]>;
UPDATE_NUM_EASY_TASKS = (numNewEasyTasks: T.Int) => ({update}) => {
  update(['autoState', 'numEasyTasks'], numTasks => numTasks + numNewEasyTasks)
};

let UPDATE_NUM_HARD_TASKS: Transaction<State['autoState']['numHardTasks'], [numNewHardTasks: T.Int][0]>;
UPDATE_NUM_HARD_TASKS = (numNewHardTasks: T.Int) => ({update}) => {
  update([], numTasks => numTasks + numNewHardTasks)
};

let ADD_TASKS: Transaction<State, [newTasks: Task[]][0]>;
ADD_TASKS = newTasks => ({update, apply}) => {
  let numEasyTasks = 0;
  let numHardTasks = 0;
  update(['manualState', 'tasks'], tasks => {
    let nextTasks: Task[] = [...tasks];
    newTasks.forEach(task => {
      nextTasks.push(task);
      if (task.difficulty === 'easy')
        numEasyTasks++;
      else if (task.difficulty === 'hard')
        numHardTasks++;
    });
    return nextTasks;
  });
  apply(['autoState', 'numHardTasks'], UPDATE_NUM_HARD_TASKS(numHardTasks));
  apply([], UPDATE_NUM_EASY_TASKS(numEasyTasks));
};

let REMOVE_TASKS: Transaction<State, [names: T.String[]][0]>;
REMOVE_TASKS = names => ({get, update, apply}) => {
  let nextNumEasyTasks = 0;
  let nextNumHardTasks = 0;
  update(['manualState', 'tasks'], tasks => (
    tasks.filter(task => {
      let shouldInclude = names.every(name => name !== task.name);
      if (shouldInclude) {
        if (task.difficulty === 'easy')
          nextNumEasyTasks++;
        else if (task.difficulty === 'hard')
          nextNumHardTasks++;
      }
      return shouldInclude;
    })
  ));
  let {numEasyTasks, numHardTasks} = get(['autoState']);
  apply(['autoState', 'numHardTasks'], UPDATE_NUM_HARD_TASKS(nextNumHardTasks - numHardTasks));
  apply([], UPDATE_NUM_EASY_TASKS(nextNumEasyTasks - numEasyTasks));
};

let easyTask = (name: T.String): Task => ({difficulty: 'easy', name});
let hardTask = (name: T.String): Task => ({difficulty: 'hard', name});
let log = (value: T.Any) => console.log(JSON.stringify(value, null, 2));

let unsubscribe0 = select(store, () => ['autoState', 'numEasyTasks']).subscribe(numEasyTasks => {
  console.log('Subscription ------------------------');
  log({numEasyTasks});
});
select(store, () => ['autoState', 'numHardTasks']).subscribe(numHardTasks => {
  console.log('Subscription ------------------------');
  log({numHardTasks});
});

let diffs = store.commit([], ADD_TASKS, [easyTask('a'), hardTask('b'), hardTask('c'), hardTask('d')]);

let state = store.get([]);
log({state});
let state1 = (
  select(store, state => ['manualState', 'tasks', state.autoState.numHardTasks - 1])
    .get([])
);
log({state1});

store.commit([], ADD_TASKS, [easyTask('e'), easyTask('f'), hardTask('g'), hardTask('h')]);

state = store.get([]);
log({state});

store.commit([], REMOVE_TASKS, ['a', 'e']);

state = store.get([]);
log({state});

let newTransaction: <TState, TPayload>(gen: Transaction<TState, TPayload>) => Transaction<TState, TPayload>;
newTransaction = gen => gen;
select(store, () => ['manualState']).commit([], newTransaction((payload: T.Int) => ({set}) => {
  set(['id'], payload);
}), 321)

state = store.get([]);
log({state});