let f0 = (store, next) => {
  store.a = 3;
  next('haha');
};
let f1 = (store, next) => {
  store.a = 13;
  next('ru');
};
let f2 = (store, next) => {
  store.a = 23;
  next('ass');
};
let Any = (...fs) => (
  (store, next) => {
    ;(function loop(i = 0, errs = []) {
      if (i < fs.length) {
        new Promise((resolve, reject) => {
          let next = (err) => (
            typeof err === 'undefined' ?
            resolve() :
            (errs.push(err), reject(err))
          );
          try {
            fs[i](store, next);
          } catch (err) {
            errs.push(err);
            reject(err);
          }
        })
          .then(
            () => next(),
            () => loop(i + 1, errs)
          );
      } else {
        next(errs);
      }
    })();
  }
)

let store = {};
let next = (err) => {
  console.log({
    err,
    store,
  })
};
Any(f0, f1, f2)(store, next);