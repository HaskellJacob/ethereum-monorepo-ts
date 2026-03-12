let {BigInteger} = require('./lib/impl/array');

var a = BigInteger('123456789');
var b = BigInteger('10000000000');
var c = BigInteger('987654321');

console.log(a.multiply(b).add(c)); // '1234567890987654321'