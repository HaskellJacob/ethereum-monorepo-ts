import {
  T,
  $placeholder
} from 'lib'

type KeyPaths<TState> = T.Tuple.Paths<TState>;
type Value<TState, TKeyPath> = (
  TKeyPath extends T.Key[] ?
  T.Object.Value<TState, TKeyPath> :
  never
);
interface Subscriber<T> {
  (value: T): void;
}
interface Unsubscriber {
  (): void;
}
interface Updater<T> {
  (value: T): [newValue: T][0];
}
interface ValueDiff<T> {
  keyPath: T.Key[];
  oldValue: T;
  newValue?: T;
}
declare namespace ValueDiff {
  interface Recorder<T> {
    (diff: ValueDiff<T>): void;
  }
}
interface SubscriptableStore<TState> {
  subscribe: (subscriber: Subscriber<TState>) => Unsubscriber;
}
interface ReadableStore<TState> extends SubscriptableStore<TState> {
  get: () => TState;
}
interface WritableStore<TState> extends ReadableStore<TState> {
	set: (value: TState) => T.Bool;
	update: (updater: Updater<TState>) => T.Bool;
}
interface DeepReadableStore<TState> extends SubscriptableStore<TState> {
  get: <TKeyPath extends KeyPaths<TState>>(keyPath: TKeyPath) => Value<TState, TKeyPath>;
}
type Mutation<TState, Depth extends T.Int = 10> = (
  Depth extends 0 ?
  never : {
    (contract: Mutation.Contract<TState, Depth>): void;
  }
);
declare namespace Mutation {
  interface Contract<TState, Depth extends T.Int> {
    get: <TKeyPath extends KeyPaths<TState>>(keyPath: TKeyPath) => [subState: Value<TState, TKeyPath>][0];
    set: <TKeyPath extends KeyPaths<TState>>(keyPath: TKeyPath, value: Value<TState, TKeyPath>) => [state: TState][0];
    update: <TKeyPath extends KeyPaths<TState>>(keyPath: TKeyPath, updater: Updater<Value<TState, TKeyPath>>) => [state: TState][0];
    remove: <TKeyPath extends KeyPaths<TState>>(keyPath: TKeyPath) => [state: TState][0];
    apply: <TKeyPath extends KeyPaths<TState>, TInnerMutation extends Mutation<Value<TState, TKeyPath>, T.Int.Prev[Depth]>>(keyPath: TKeyPath, innerMutation: TInnerMutation) => [state: TState][0];
  }
}
interface Transaction<TState, TPayload> {
  (payload: TPayload): Mutation<TState, T.Int>;
}
interface TinyxStore<TState> extends DeepReadableStore<TState> {
  commit: (
    <TKeyPath extends KeyPaths<TState>, TPayload>(keyPath: TKeyPath, transaction: Transaction<Value<TState, TKeyPath>, TPayload>, payload: TPayload) =>
    [diffs: ValueDiff<T.Any>[]][0]
  );
}
type Tinyx<TState, Depth extends T.Int = 10> = (
  Depth extends 0 ?
  never :
  TinyxStore<TState>
);
declare namespace Tinyx {
  interface Middleware {
    <TState>(store: Tinyx<TState>): Tinyx<TState>;
  }
}
interface Selector<TState, TKeyPath extends KeyPaths<TState> = KeyPaths<TState>> {
  (state: TState): TKeyPath;
}
declare namespace Selector {
  //type KeyPath<TSelector> = TSelector extends Selector<T.Any, infer TKeyPath> ? TKeyPath : never;
  type KeyPath<TSelector extends Selector<T.Any, T.Any>> = T.Fn.Ret<TSelector>;
}

let $getIn: (o: T.Any, keyPath: T.Key[]) => [value: T.Any][0];
$getIn = (o, keyPath) => {
  if (keyPath.length == 0)
    return o;
  if (o === null || o === undefined) {
    return undefined;
  }
  let [key, ...path] = keyPath;
  return $getIn(o[key], path);
};
let getIn: <TState, TKeyPath extends KeyPaths<TState>>(o: TState, keyPath: TKeyPath) => [value: Value<TState, TKeyPath>][0];
getIn = $getIn;

let $setIn: (o: T.Any, keyPath: T.Key[], value: T.Any) => [o: T.Any][0];
$setIn = (o, keyPath, value) => {
  if (o === null || o === undefined)
    return o;
  if (keyPath.length == 0)
    return value;
  let [key, ...path] = keyPath;
  o[key] = $setIn(o[key], path, value);
  return o;
};
let setIn: <TState, TKeyPath extends KeyPaths<TState>>(o: TState, keyPath: TKeyPath, value: Value<TState, TKeyPath>) => [o: TState][0];
setIn = $setIn;

let $updateIn: (o: T.Any, keyPath: T.Key[], updater: Updater<T.Any>) => [o: T.Any][0];
$updateIn = (o, keyPath, updater) => {
  let oldValue = $getIn(o, keyPath);
  let value = updater(oldValue);
  return $setIn(o, keyPath, value);
};
let updateIn: <TState, TKeyPath extends KeyPaths<TState>>(o: TState, keyPath: TKeyPath, updater: Updater<Value<TState, TKeyPath>>) => [o: TState][0];
updateIn = $updateIn;

let $deleteIn: (o: T.Any, keyPath: T.Key[]) => [o: T.Any][0];
$deleteIn = (o, keyPath) => {
  if (keyPath.length == 0)
    return o;
  let [key, ...path] = keyPath;
  if (path.length == 0) {
    delete o[key];
    return o;
  }
  return $setIn(o, [key], $deleteIn(o[key], path));
};
let deleteIn: <TState, TKeyPath extends KeyPaths<TState>>(o: TState, keyPath: TKeyPath) => [o: TState][0];
deleteIn = $deleteIn;

let prepend: <T = T.Any>(record: ValueDiff.Recorder<T>, prefixKeyPath: T.Key[]) => ValueDiff.Recorder<T>;
prepend = (record, prefixKeyPath) => ({keyPath, ...rest}) => record({keyPath: [...prefixKeyPath, ...keyPath], ...rest});

let produce: (
  <TState, Depth extends T.Int>(mutation: Mutation<TState, Depth>, record?: ValueDiff.Recorder<T.Any>, equals?: <TState>(a: TState, b: TState) => T.Bool) =>
  Updater<TState>
);
produce = (
  <TState, Depth extends T.Int>(
    mutation: Mutation<TState, Depth>, 
    record: ValueDiff.Recorder<T.Any> = () => {}, 
    equals: <TState>(a: TState, b: TState) => T.Bool = (a, b) => a === b
  ) =>
  (state: TState) => {
    let contract: Mutation.Contract<TState, Depth> = $placeholder({});
    contract.get = (keyPath) => getIn(state, keyPath);
    contract.set = (keyPath, newValue) => {
      let oldValue = contract.get(keyPath);
      /*if (equals(newValue, oldValue))
        return state;*/
      record({newValue, oldValue, keyPath});
      return state = setIn(state, keyPath, newValue);
    }
    contract.update = (keyPath, updater) => {
      let oldValue = contract.get(keyPath);
      let newValue = updater(oldValue);
      return state = contract.set(keyPath, newValue);
    };
    contract.remove = keyPath => {
      let oldValue = contract.get(keyPath);
      record({keyPath, oldValue});
      return state = deleteIn(state, keyPath);
    };
    contract.apply = (keyPath, innerMutation) => (
      state = updateIn(state, keyPath, produce(innerMutation, prepend(record, keyPath)))
    );
    mutation(contract);
    return state;
  }
);

let writable: (
  <TState>(initialState: TState, equals?: (a: TState, b: TState) => T.Bool) =>
  [store: WritableStore<TState>][0]
);
writable = (
  <TState>(state: TState, equals: (a: TState, b: TState) => T.Bool = (a, b) => a === b) => {
    let store = {} as WritableStore<TState>;
    let subscribers = new Set<Subscriber<TState>>();
    store.get = () => state;
    store.set = newState => {
      /*if (equals(newState, state)) 
        return false;*/
      state = newState;
      subscribers.forEach(subscriber => subscriber(state));
      return true;
    };
    store.update = updater => store.set(updater(state))
    store.subscribe = subscriber => {
      subscribers.add(subscriber);
      subscriber(state);
      return () => subscribers.delete(subscriber);
    };
    return store;
  }
);

let tx: (
  <TState>(initialState: TState, equals?: <TState>(a: TState, b: TState) => T.Bool) =>
  [store: Tinyx<TState>][0]
);
tx = (
  <TState>(initialState: TState, equals: <TState>(a: TState, b: TState) => T.Bool = (a, b) => a === b) => {
    let {subscribe, get, update} = writable(initialState, equals);
    let store = {} as Tinyx<TState>;
    store.subscribe = subscribe;
    store.get = keyPath => getIn(get(), keyPath);
    store.commit = (keyPath, transaction, payload) => {
      let diffs: ValueDiff<T.Any>[] = [];
      update(state => (
        updateIn(state, keyPath, produce(transaction(payload), prepend(diff => diffs.push(diff), keyPath), equals))
      ));
      return diffs;
    };
    return store;
  }
);

let derived: (
  <T0State, T1State>(store: ReadableStore<T0State>, selector: (state: T0State) => T1State, equals?: (a: T1State, b: T1State) => T.Bool) =>
  DeepReadableStore<T1State>
);
derived = (
  <T0State, T1State>({subscribe, get}: ReadableStore<T0State>, selector: (state: T0State) => T1State, equals?: (a: T1State, b: T1State) => T.Bool) => {
    let store = {} as DeepReadableStore<T1State>;
    let derivedStore = writable($placeholder<T1State>(), equals);
    let compute: (state: T0State) => T.Bool;
    compute = state => derivedStore.set(selector(state));

    compute(get());

    let subscriberCount = 0;
    let stop: Unsubscriber = () => {};

    store.get = keyPath => (
      getIn(derivedStore.get(), keyPath)
    );
    store.subscribe = subscriber => {
      if (subscriberCount++ == 0) {
        stop = subscribe(compute);
      }
      let unsubscriber = derivedStore.subscribe(subscriber);
      return () => {
        unsubscriber();
        if (--subscriberCount == 0) 
          stop();
      };
    };
    return store;
  }
);

let $select: (
  <TState, Depth extends T.Int, TRootKeyPath extends KeyPaths<TState>>(store: Tinyx<TState, Depth>, selector: Selector<TState, TRootKeyPath>) =>
  [derivedStore: Tinyx<Value<TState, TRootKeyPath>, T.Int.Prev[Depth]>][0]
);
$select = (
  <TState, Depth extends T.Int, TRootKeyPath extends KeyPaths<TState>>({subscribe, get, commit}: Tinyx<TState, Depth>, selector: Selector<TState, TRootKeyPath>) => {
    let readableStore = readable<TState>({subscribe, get});
    let selectorCommit: (
      <TKeyPath extends KeyPaths<Value<TState, TRootKeyPath>>, TPayload>(rootKeyPath: TRootKeyPath, keyPath: TKeyPath, transaction: Transaction<Value<Value<TState, TRootKeyPath>, TKeyPath>, TPayload>, payload: TPayload) =>
      [diffs: ValueDiff<T.Any>[]][0]
    );
    selectorCommit = (rootKeyPath, keyPath, transaction, payload) => (
      commit.call(null, [...rootKeyPath, ...keyPath], transaction, payload)
    );
    let derivedStore = derived(readableStore, state => get(selector(state)));
    let store = {...derivedStore} as Tinyx<Value<TState, TRootKeyPath>, T.Int.Prev[Depth]>;
    store.commit = (keyPath, transaction, payload) => {
      let rootKeyPath = selector(readableStore.get());
      return (
        selectorCommit(rootKeyPath, keyPath, transaction, payload)
          .map(({ keyPath, ...rest }) => ({ keyPath: keyPath.slice(rootKeyPath.length), ...rest }))
      );
    };
    return store;
  }
);
let select: (
  <TState, Depth extends T.Int, TSelector extends Selector<TState>>(store: Tinyx<TState, Depth>, selector: TSelector) =>
  [derivedStore: Tinyx<Value<TState, Selector.KeyPath<TSelector>>, T.Int.Prev[Depth]>][0]
);
select = $placeholder($select);

let readable: <TState>(store: DeepReadableStore<TState>) => ReadableStore<TState>;
readable = (
  <TState>(store: DeepReadableStore<TState>) => {
    let nextStore = {} as ReadableStore<TState>;
    nextStore.subscribe = store.subscribe;
    nextStore.get = () => store.get([] as KeyPaths<TState>) as TState;
    return nextStore;
  }
);

export {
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
}