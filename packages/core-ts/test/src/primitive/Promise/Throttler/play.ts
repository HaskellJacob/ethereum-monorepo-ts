import {
  Promise, 
  Throttler,
  TP,
} from 'lib'

let throttler = new Throttler(1);

throttler.call((value: number) => (
  Promise.resolve(value)
    .then(value => console.log({value}))
    .then(() => Promise.await(3e3).then(() => value))
), [33])
  .then(value0 => console.log({value0}));


throttler.call(function (this: {a: number}, value: number) {
  return (
    Promise.resolve(value)
      .then(value => console.log({a: this.a, value}))
      .then(() => Promise.await(3e3).then(() => TP.Tuple(this.a * value)))
  );
}, [33], {a: 10})
  .then(value1 => console.log({value1}));