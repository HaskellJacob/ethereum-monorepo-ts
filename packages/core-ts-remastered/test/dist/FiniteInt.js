"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var randomInt = (function (min, max) {
    if (max < min) {
        throw new Error('a valid pair of min and max is required.');
    }
    else if (min < max) {
        var n = max - min + 1;
        return min + Math.min(Math.floor(Math.random() * n), n - 1);
    }
    else {
        return min;
    }
});
var FiniteInt = lib_1.$.FiniteInt.clone().clone();
squareRoot();
function addition() {
    var range = 1e5;
    for (var i = 0; i ^ 1e2; i++) {
        var a0 = randomInt(0, range);
        var sign0 = randomInt(0, 1) ? 1 : -1;
        var a1 = randomInt(0, range);
        var sign1 = randomInt(0, 1) ? 1 : -1;
        a0 *= sign0;
        a1 *= sign1;
        var value0 = a0 + a1;
        var value1 = new FiniteInt(a0).add(new FiniteInt(a1)).value();
        if (value0 != value1)
            throw new Error;
        console.log({
            a0: a0,
            a1: a1,
            a2: value1,
        });
    }
}
function subtraction() {
    var range = 1e5;
    for (var i = 0; i ^ 1e2; i++) {
        var a0 = randomInt(0, range);
        var sign0 = randomInt(0, 1) ? 1 : -1;
        var a1 = randomInt(0, range);
        var sign1 = randomInt(0, 1) ? 1 : -1;
        a0 *= sign0;
        a1 *= sign1;
        var value0 = a0 - a1;
        var value1 = new FiniteInt(a0).sub(new FiniteInt(a1)).value();
        if (value0 != value1)
            throw new Error;
        console.log({
            a0: a0,
            a1: a1,
            a2: value1,
        });
    }
}
function multiplication() {
    var range = 1e2;
    for (var i = 0; i ^ 1e2; i++) {
        var a0 = randomInt(0, range);
        var sign0 = randomInt(0, 1) ? 1 : -1;
        var a1 = randomInt(0, range);
        var sign1 = randomInt(0, 1) ? 1 : -1;
        a0 *= sign0;
        a1 *= sign1;
        var value0 = a0 * a1;
        var value1 = new FiniteInt(a0).times(new FiniteInt(a1)).value();
        if (value0 != value1)
            throw new Error;
        console.log({
            a0: a0,
            a1: a1,
            a2: value1,
        });
    }
}
function division() {
    var range = 1e6;
    for (var i = 0; i ^ 1e2; i++) {
        var n = randomInt(0, range);
        var sign0 = randomInt(0, 1) ? 1 : -1;
        var d = randomInt(0, range);
        if (d == 0)
            continue;
        var sign1 = randomInt(0, 1) ? 1 : -1;
        n *= sign0;
        d *= sign1;
        var _a = new FiniteInt(n).div(new FiniteInt(d)), q = _a[0], r = _a[1];
        var n0 = q.times(d).plus(r);
        if (n0.neq(n))
            throw new Error;
        console.log({
            n: n,
            d: d,
            q: q.value(),
            r: r.value(),
            n0: n0.value()
        });
    }
}
function msb() {
    var n = FiniteInt.one.leftShift(25)
        .or(FiniteInt.one.leftShift(27))
        .or(FiniteInt.one.leftShift(23));
    var msb = n.msb32();
    console.log({
        n: n.toBinaryString(),
        msb: msb.toBinaryString(),
    });
}
function exponentiation() {
    var base = new FiniteInt(2);
    var power = new FiniteInt(7);
    var exponentiation = base.pow(power);
    console.log({
        base: base.value(),
        power: power.value(),
        exponentiation: exponentiation.value(),
    });
}
function squareRoot() {
    var n = 12453;
    console.log({
        n: n,
        _0: new FiniteInt(n).sqrt().value(),
        _1: Math.sqrt(n)
    });
}
function toBinaryString() {
    var n0 = new FiniteInt(6);
    var n1 = n0.bitwiseNegation();
    var str0 = n0.toBinaryString();
    var str1 = n1.toBinaryString();
    console.log({
        n0: n0.value(),
        n1: n1.value(),
        str0: str0,
        l0: str0.length,
        str1: str1,
        l1: str1.length,
    });
}
