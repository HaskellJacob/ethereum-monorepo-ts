import * as P from 'lib/Primitive'

let throttler = new P.ReferencePromise.Throttler(1+1);

throttler.call((value: number) => (
  P.ReferencePromise.resolve(value)
    .then(value => console.log({value}))
    .then(() => P.ReferencePromise.await(3e3).then(() => value))
), [33])
  .then(value0 => console.log({value0}));


throttler.call(function (this: {a: number}, value: number) {
  return (
    P.ReferencePromise.resolve(value)
      .then(value => console.log({a: this.a, value}))
      .then(() => P.ReferencePromise.await(3e3).then(() => P.Tuple(this.a * value)))
  );
}, [33], {a: 10})
  .then(value1 => console.log({value1}));