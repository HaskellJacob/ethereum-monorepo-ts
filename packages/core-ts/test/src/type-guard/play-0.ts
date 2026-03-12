import {
  T,
  TG,
} from 'lib'

let guard = TG.Object({
  a: TG.Object({
    b: TG.Number._(3)
  }),
  c: TG.Int,
  d: TG.Object({
    e: TG.Array(TG.Object({
      t: TG.String,
      b: TG.Tuple(
        TG.Number._(22.1), 
        TG.Array(TG.Union(TG.String, TG.Number._(1234))),
        TG.Union(TG.Number.Range(11, 13), TG.String, TG.Number.Range(21, 23)),
        TG.Intersection(TG.Object({b: TG.Number.Range(11, 13)}), TG.Object({a: TG.String}))
      )
    }))
  })
});
let o: any = {
  a: {
    b: 3
  },
  c: 4,
  d: {
    e: [{
      t: 'sd',
      b: [22.1, [123], 23, Object.assign({b:11}, {a:''})]
    }]
  }
};

try {
  let oo = TG.guard(guard)(o);
  let ooo = oo.d.e[0].b[3]
  console.log(JSON.stringify(oo,null,2))
} catch (stackTrace) {
  console.log(JSON.stringify(stackTrace,null,2))
}
/*if (guard(o)) {
  o
} else {
  console.log('er')
}*/