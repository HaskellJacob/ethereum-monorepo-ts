import {T} from '@jacob-haskell-curry/core'

let promisify: <T>(promise: globalThis.Promise<T>) => T.Promise<T>;
promisify = promise => new T.Promise.ES6((r0, r1) => promise.then(r0, r1));

let randInt: (min: T.Int, max: T.Int) => T.Int;
randInt = (min, max) => {
  let chosen = min + Math.min(max - min, Math.floor(Math.random() * (max - min + 1)));
  return chosen;
};

export {
  promisify,
  randInt,
}