let test = require('test-module');
let a = require('test-module/src/a');
let b = require('test-module/src/0/b');

console.log({
  0: test.test0,
  1: a.test0,
  2: b.test1,
  3: b.a.test0,
})