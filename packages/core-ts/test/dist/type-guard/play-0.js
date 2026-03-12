"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var guard = lib_1.TG.Object({
    a: lib_1.TG.Object({
        b: lib_1.TG.Number._(3)
    }),
    c: lib_1.TG.Int,
    d: lib_1.TG.Object({
        e: lib_1.TG.Array(lib_1.TG.Object({
            t: lib_1.TG.String,
            b: lib_1.TG.Tuple(lib_1.TG.Number._(22.1), lib_1.TG.Array(lib_1.TG.Union(lib_1.TG.String, lib_1.TG.Number._(1234))), lib_1.TG.Union(lib_1.TG.Number.Range(11, 13), lib_1.TG.String, lib_1.TG.Number.Range(21, 23)), lib_1.TG.Intersection(lib_1.TG.Object({ b: lib_1.TG.Number.Range(11, 13) }), lib_1.TG.Object({ a: lib_1.TG.String })))
        }))
    })
});
var o = {
    a: {
        b: 3
    },
    c: 4,
    d: {
        e: [{
                t: 'sd',
                b: [22.1, [123], 23, Object.assign({ b: 11 }, { a: '' })]
            }]
    }
};
try {
    var oo = lib_1.TG.guard(guard)(o);
    var ooo = oo.d.e[0].b[3];
    console.log(JSON.stringify(oo, null, 2));
}
catch (stackTrace) {
    console.log(JSON.stringify(stackTrace, null, 2));
}
/*if (guard(o)) {
  o
} else {
  console.log('er')
}*/ 
