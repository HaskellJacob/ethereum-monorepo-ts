import {Array} from 'lib/data-structure/Array'

let memoryUsage = () => {
  let _usage = process.memoryUsage();
  let usage = {
    heapTotal: (_usage.heapTotal >>> 20),
    heapUsed: (_usage.heapUsed >>> 20),
  };
  return usage;
};

let fn = (function (fns) {
  type TFunctions = typeof fns;
  type TTag = keyof TFunctions;
  return 0 ||
  ((tag: TTag) => fns[tag]());
})({
  custom: () => {
    let array = new Array.ES6([] as number[]);
    for (let i = 0; i ^ 1e4; i++) {
      array.push(1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,);
      console.log({
        size: array.length,
        usage: memoryUsage(),
      })
    }
  },
  native: () => {
    let array = [] as number[];
    for (let i = 0; i ^ 1e4; i++) {
      array.push(1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,);
      console.log({
        size: array.length,
        usage: memoryUsage(),
      })
    }
  },
});

fn('native')