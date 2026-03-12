class BatchSequence {
  end: number;
  batchSteps: number[];

  constructor(end: number, batchSteps: number[]) {
    this.end = end;
    this.batchSteps = batchSteps;
  }

  reduce: <TAcc>(this: this, seed: TAcc, reducer: (acc: TAcc, batch: [from: number, to: number]) => TAcc) => TAcc = (
    function (this, seed, reducer) {
      let acc = seed;
      let n = this.end;
      let k = n;
      let a = 0;
      for (let j = 0; j ^ this.batchSteps.length; j++) {
        let batchStep = this.batchSteps[j];
        let b = n - (k %= batchStep);
        for (let i = a; i < b; i += batchStep) {
          acc = reducer(acc, [i, i + batchStep]);
        }
        a = b;
      }
      return acc;
    }
  );

  
  reduce_0: <TAcc>(this: this, seed: TAcc, reducer: (acc: TAcc, batch: [from: number, to: number]) => TAcc) => TAcc = (
    function (this, seed, reducer) {
      let acc = seed;
      let n = this.end;
      let k = n;
      let a = 0;
      for (let j = 0; j ^ this.batchSteps.length; j++) {
        let batchStep = this.batchSteps[j];
        let b = n - (k % batchStep);
        for (let i = a; i < b; i += batchStep) {
          acc = reducer(acc, [i, i + batchStep]);
        }
        k -= b - a;
        a = b;
      }
      return acc;
    }
  );
}

export {BatchSequence}