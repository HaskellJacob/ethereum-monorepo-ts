import {
  T, DS
} from 'lib'

let Task = DS.Task.clone().ES6;

f0();

function f0() {
  new Task<number, 1>((resolve, reject) => {
    setTimeout(() => resolve(3), 1e3);
  })
    .map(value => [value * 2])
    .fork(
      value => console.log({value0: value}),
      value => console.error(value)
    )
    .flatMap(value0 => (
      new Task<number, 2>((resolve, reject) => {
        setTimeout(() => resolve(4), 1e3);
        //reject(2);
      })
        .map(value1 => `${value0[0] * value1}`)
    ))
    .fork(
      value => console.log({value1: value}),
      value => console.error(value)
    )
    .flatMap(value1 => (
      new Task<number, 3 | 4>((resolve, reject) => {
        resolve(new Task<number, 3>((resolve, reject) => {
          setTimeout(() => resolve(6), 3e3);
        }));
      })
        .map(value2 => {
          if (value2 != 6) {throw 4}
          return parseInt(value1) + value2;
        })
    ))
    .fork(
      value => console.log({value2: value}),
      value => console.error(value)
    )
}

function f1() {
  let task =
    new Task<number, 1>((resolve, reject) => {
      setTimeout(() => resolve(3), 1e3);
    })
      .map(value => [value * 2]);

  task
    .fork(
      value => console.log({value1: value}),
      value => console.error(value)
    )
    .fork(
      value => console.log({value0: value}),
      value => console.error(value)
    );

}