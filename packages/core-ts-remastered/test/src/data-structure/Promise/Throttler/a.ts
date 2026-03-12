import {
  DS, T,
} from 'lib'

let Promise = DS.Promise.clone();
let Throttler = DS.Throttler.clone();

let throttler = new Throttler(1);

throttler.call((value: number) => (
  Promise.resolve(value)
    .then(value => console.log({value}))
    .then(() => Promise.await(r => setTimeout(r, 3e3)).then(() => value))
), [33])
  .then(value0 => console.log({value0}));


throttler.call(function (this: {a: number}, value: number) {
  return (
    Promise.resolve(value)
      .then(value => console.log({a: this.a, value}))
      .then(() => Promise.await(r => setTimeout(r, 3e3)).then(() => [this.a * value]))
  );
}, [33], {a: 10})
  .then(value1 => console.log({value1}));