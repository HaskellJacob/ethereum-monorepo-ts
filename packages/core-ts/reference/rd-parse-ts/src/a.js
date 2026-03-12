let Y = gen => (x => x(x))(x => gen((...as) => x(x)(...as)));
let s = Y(s => (a, b) => {
    if (a > 0) {
        return s(a - 1, b + a);
    }
    return b;
});

console.log(s(10,10))