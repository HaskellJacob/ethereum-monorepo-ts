import {
  T,
  $placeholder
} from 'lib'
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

interface O {
  a: {
    b: 1[];
    c: {
      d: 2[];
      g: number
    }
  };
  f: string;
}
let o: O = $placeholder();
let mutation: Mutation<O, 3>;
mutation = contract => {
  contract.apply(['a', 'c'], contract => {
    contract.get(['d'])
  })
}
let updater = produce(mutation);
let transaction: <TState>(f?: (state: TState) => void) => Transaction<TState, 'word'> = $placeholder();
/*let transaction: Transaction<O, 'word'> = $placeholder();
transaction = paylaod => contract => {
  contract.apply([], c => {
    c.update([], o => (o.f = paylaod, o))
  })
};*/
tx(o).commit(['a', 'c'], transaction(state => {}), 'word')

let e = select(
  select(tx(o), state => ['a']),
  o => ['c', 'd']
)
