import {
  DS
} from 'lib'
import {
  T,
} from 'lib'
import {Test} from '@packages/unit-test/Test'

let Array = (function () {
  let Array = DS.Array.clone().clone();
  Array = DS.Array.hof.map(_ => (console.log('ES6---------'),_))(Array);
  Array = Array.clone().clone();
  return Array;
})();

let Array0 = Array.clone().ES6;

/*let Array0 = DS5.ArrayProxy<number>().clone();
//let Array = Array0.clone();
Array0 = DS5.Array.map<number>(_ => (console.log('yo---------'),_))(Array0);
let Array = Array0.clone();*/

new Test()('Vector', _ => {
  let array0 = new Array0([1, 3, 5]);
  let array1 = array0.slice();
  _.log(`array0: ${array0}`);
  _.log(`array1: ${array1}`);
  _.assert(array0.equal(array1), `array0 "${array0}" and array1 "${array1}" are not equal.`);

  _.test('array0.push_(9, 11, 13)', _ => {
    array0.push(7);
    let num0 = array0.push(9, 11, 13);
    _.assert(num0 == 3, `num0 is not equal to 3`);
    _.guard(() => {
      _.log(`array0: ${array0}`);
      _.log(`array1: ${array1}`);
    });

    _.test('array1.push_(7, 9)', _ => {
      let num0 = array1.push(7, 9);
      _.assert(num0 == 2, `num0 is not equal to 2`);
      _.log(`array0: ${array0}`);
      _.log(`array1: ${array1}`);
    });
  });
  
  let array2 = array0.map(_ => _);
  _.log(`array2: ${array2}`);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.test('vector3 = array2.splice(1, 1)', _ => {
    let vector3 = array2.splice(1, 1);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([1,5,7,9,11,13])), `array2 should equal "${[1,5,7,9,11,13]}".`);
    _.assert(vector3.equal(new Array([3])), `vector3 should equal "${[3]}".`);
  });

  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('vector3 = array2.splice(1, 1, -1, -3)', _ => {
    let array2 = array0.map(_ => _);
    let vector3 = array2.splice(1, 1, -1, -3);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([1,-1,-3,5,7,9,11,13])), `array2 should equal "${[1,-1,-3,5,7,9,11,13]}".`);
    _.assert(vector3.equal(new Array([3])), `vector3 should equal "${[3]}".`);
  });

  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('vector3 = array2.splice(1, 3, -11, -33)', _ => {
    let array2 = array0.map(_ => _);
    let vector3 = array2.splice(1, 3, -11, -33);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([1,-11,-33,9,11,13])), `array2 should equal "${[1,-11,-33,9,11,13]}".`);
    _.assert(vector3.equal(new Array([3, 5, 7])), `vector3 should equal "${[3, 5, 7]}".`);
  });

  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('vector3 = array2.splice(0, 100)', _ => {
    let array2 = array0.map(_ => _);
    let vector3 = array2.splice(0, 100);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([])), `array2 should equal "${[]}".`);
    _.assert(vector3.equal(new Array([1,3,5,7,9,11,13])), `vector3 should equal "${[1,3,5,7,9,11,13]}".`);
  });

  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('vector3 = array2.splice(2, 100)', _ => {
    let array2 = array0.map(_ => _);
    let vector3 = array2.splice(2, 100);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([1,3])), `array2 should equal "${[1,3]}".`);
    _.assert(vector3.equal(new Array([5,7,9,11,13])), `vector3 should equal "${[5,7,9,11,13]}".`);
  });

  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('vector3 = array2.splice(2, 100, 100, 101, 200, 202)', _ => {
    let array2 = array0.map(_ => _);
    let vector3 = array2.splice(2, 100, 100, 101, 200, 202);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([1,3,100,101,200,202])), `array2 should equal "${[1,3,100,101,200,202]}".`);
    _.assert(vector3.equal(new Array([5,7,9,11,13])), `vector3 should equal "${[5,7,9,11,13]}".`);
  });

  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('vector3 = array2.splice(0, 0, 100, 101, 200, 202)', _ => {
    let array2 = array0.map(_ => _);
    let vector3 = array2.splice(0, 0, 100, 101, 200, 202);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([100,101,200,202,1,3,5,7,9,11,13])), `array2 should equal "${[100,101,200,202,1,3,5,7,9,11,13]}".`);
    _.assert(vector3.equal(new Array([])), `vector3 should equal "${[]}".`);
  });
  
  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('vector3 = array2.splice(1, 0, 100, 101, 200, 202)', _ => {
    let array2 = array0.map(_ => _);
    let vector3 = array2.splice(1, 0, 100, 101, 200, 202);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([1,100,101,200,202,3,5,7,9,11,13])), `array2 should equal "${[1,100,101,200,202,3,5,7,9,11,13]}".`);
    _.assert(vector3.equal(new Array([])), `vector3 should equal "${[]}".`);
  });
  
  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('vector3 = array2.splice(6, 0, 100, 101, 200, 202)', _ => {
    let array2 = array0.map(_ => _);
    let vector3 = array2.splice(6, 0, 100, 101, 200, 202);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([1,3,5,7,9,11,100,101,200,202,13])), `array2 should equal "${[1,3,5,7,9,11,100,101,200,202,13]}".`);
    _.assert(vector3.equal(new Array([])), `vector3 should equal "${[]}".`);
  });

  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('vector3 = array2.splice(6, 5, 100, 101, 200, 202)', _ => {
    let array2 = array0.map(_ => _);
    let vector3 = array2.splice(6, 5, 100, 101, 200, 202);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([1,3,5,7,9,11,100,101,200,202])), `array2 should equal "${[1,3,5,7,9,11,100,101,200,202]}".`);
    _.assert(vector3.equal(new Array([13])), `vector3 should equal "${[13]}".`);
  });
  
  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('vector3 = array2.splice(5, 5, 100, 101, 200, 202)', _ => {
    let array2 = array0.map(_ => _);
    let vector3 = array2.splice(5, 5, 100, 101, 200, 202);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([1,3,5,7,9,100,101,200,202])), `array2 should equal "${[1,3,5,7,9,100,101,200,202]}".`);
    _.assert(vector3.equal(new Array([11,13])), `vector3 should equal "${[11,13]}".`);
  });
   
  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('vector3 = array2.splice(100, 0, 100, 101, 200, 202)', _ => {
    let array2 = array0.map(_ => _);
    let vector3 = array2.splice(100, 0, 100, 101, 200, 202);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(array2.equal(new Array([1,3,5,7,9,11,13,100,101,200,202])), `array2 should equal "${[1,3,5,7,9,11,13,100,101,200,202]}".`);
    _.assert(vector3.equal(new Array([])), `vector3 should equal "${[]}".`);
  });
    
  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('array2.reverse()', _ => {
    let array2 = array0.map(_ => _);
    array2.reverse();
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.assert(array2.equal(new Array([13,11,9,7,5,3,1])), `array2 should equal "${[13,11,9,7,5,3,1]}".`);
  });

  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('array2.shiftN(3)', _ => {
    let array2 = array0.map(_ => _);
    let shiftedArray = array2.shiftN(3);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`shiftedArray: ${shiftedArray}`);
    _.assert(array2.equal(new Array([7,9,11,13])), `array2 should equal "${[7,9,11,13]}".`);
  });
  
  array2 = array0.map(_ => _);
  _.assert(array2.equal(new Array([1,3,5,7,9,11,13])), `array2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`array2: ${array2}`);
  _.test('array2.shiftN(-3)', _ => {
    let array2 = array0.map(_ => _);
    let shiftedArray = array2.shiftN(-3);
    _.log(`array0: ${array0}`);
    _.log(`array1: ${array1}`);
    _.log(`array2: ${array2}`);
    _.log(`shiftedArray: ${shiftedArray}`);
    _.assert(array2.equal(new Array([1,3,5,7])), `array2 should equal "${[1,3,5,7]}".`);
  });
});