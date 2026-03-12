import * as D from 'lib/DataStructure'
import {Test} from '@packages/unit-test/Test'
/*
let vector = new (Vector<number>())([1, 2]);
console.log(vector);
console.log(vector.push_)
vector.push_(3, 5, 4);
vector.forEach(v => console.log({v}))
*/

new Test()('Vector', _ => {
  let vector0 = new D.VectorES6([1, 3, 5]);
  let vector1 = vector0.slice();
  _.log(`vector0: ${vector0}`);
  _.log(`vector1: ${vector1}`);
  _.assert(vector0.equal(vector1), `vector0 "${vector0}" and vector1 "${vector1}" are not equal.`);

  _.test('vector0.push_(9, 11, 13)', _ => {
    let num0 = vector0.fluent(vector0.push)(7).push_(9, 11, 13);
    _.assert(num0 == 3, `num0 is not equal to 3`);
    _.guard(() => {
      _.log(`vector0: ${vector0}`);
      _.log(`vector1: ${vector1}`);
    });

    _.test('vector1.push_(7, 9)', _ => {
      let num0 = vector1.push_(7, 9);
      _.assert(num0 == 2, `num0 is not equal to 2`);
      _.log(`vector0: ${vector0}`);
      _.log(`vector1: ${vector1}`);
    });
  });

  let vector2 = vector0.map(_ => _);
  _.log(`vector2: ${vector2}`);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.test('vector3 = vector2.splice(1, 1)', _ => {
    let vector3 = vector2.splice(1, 1);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([1,5,7,9,11,13])), `vector2 should equal "${[1,5,7,9,11,13]}".`);
    _.assert(vector3.equal(new D.VectorES6([3])), `vector3 should equal "${[3]}".`);
  });

  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector3 = vector2.splice(1, 1, -1, -3)', _ => {
    let vector2 = vector0.map(_ => _);
    let vector3 = vector2.splice(1, 1, -1, -3);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([1,-1,-3,5,7,9,11,13])), `vector2 should equal "${[1,-1,-3,5,7,9,11,13]}".`);
    _.assert(vector3.equal(new D.VectorES6([3])), `vector3 should equal "${[3]}".`);
  });

  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector3 = vector2.splice(1, 3, -11, -33)', _ => {
    let vector2 = vector0.map(_ => _);
    let vector3 = vector2.splice(1, 3, -11, -33);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([1,-11,-33,9,11,13])), `vector2 should equal "${[1,-11,-33,9,11,13]}".`);
    _.assert(vector3.equal(new D.VectorES6([3, 5, 7])), `vector3 should equal "${[3, 5, 7]}".`);
  });

  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector3 = vector2.splice(0, 100)', _ => {
    let vector2 = vector0.map(_ => _);
    let vector3 = vector2.splice(0, 100);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([])), `vector2 should equal "${[]}".`);
    _.assert(vector3.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector3 should equal "${[1,3,5,7,9,11,13]}".`);
  });

  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector3 = vector2.splice(2, 100)', _ => {
    let vector2 = vector0.map(_ => _);
    let vector3 = vector2.splice(2, 100);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([1,3])), `vector2 should equal "${[1,3]}".`);
    _.assert(vector3.equal(new D.VectorES6([5,7,9,11,13])), `vector3 should equal "${[5,7,9,11,13]}".`);
  });

  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector3 = vector2.splice(2, 100, 100, 101, 200, 202)', _ => {
    let vector2 = vector0.map(_ => _);
    let vector3 = vector2.splice(2, 100, 100, 101, 200, 202);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([1,3,100,101,200,202])), `vector2 should equal "${[1,3,100,101,200,202]}".`);
    _.assert(vector3.equal(new D.VectorES6([5,7,9,11,13])), `vector3 should equal "${[5,7,9,11,13]}".`);
  });

  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector3 = vector2.splice(0, 0, 100, 101, 200, 202)', _ => {
    let vector2 = vector0.map(_ => _);
    let vector3 = vector2.splice(0, 0, 100, 101, 200, 202);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([100,101,200,202,1,3,5,7,9,11,13])), `vector2 should equal "${[100,101,200,202,1,3,5,7,9,11,13]}".`);
    _.assert(vector3.equal(new D.VectorES6([])), `vector3 should equal "${[]}".`);
  });
  
  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector3 = vector2.splice(1, 0, 100, 101, 200, 202)', _ => {
    let vector2 = vector0.map(_ => _);
    let vector3 = vector2.splice(1, 0, 100, 101, 200, 202);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([1,100,101,200,202,3,5,7,9,11,13])), `vector2 should equal "${[1,100,101,200,202,3,5,7,9,11,13]}".`);
    _.assert(vector3.equal(new D.VectorES6([])), `vector3 should equal "${[]}".`);
  });
  
  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector3 = vector2.splice(6, 0, 100, 101, 200, 202)', _ => {
    let vector2 = vector0.map(_ => _);
    let vector3 = vector2.splice(6, 0, 100, 101, 200, 202);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,100,101,200,202,13])), `vector2 should equal "${[1,3,5,7,9,11,100,101,200,202,13]}".`);
    _.assert(vector3.equal(new D.VectorES6([])), `vector3 should equal "${[]}".`);
  });

  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector3 = vector2.splice(6, 5, 100, 101, 200, 202)', _ => {
    let vector2 = vector0.map(_ => _);
    let vector3 = vector2.splice(6, 5, 100, 101, 200, 202);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,100,101,200,202])), `vector2 should equal "${[1,3,5,7,9,11,100,101,200,202]}".`);
    _.assert(vector3.equal(new D.VectorES6([13])), `vector3 should equal "${[13]}".`);
  });
  
  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector3 = vector2.splice(5, 5, 100, 101, 200, 202)', _ => {
    let vector2 = vector0.map(_ => _);
    let vector3 = vector2.splice(5, 5, 100, 101, 200, 202);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,100,101,200,202])), `vector2 should equal "${[1,3,5,7,9,100,101,200,202]}".`);
    _.assert(vector3.equal(new D.VectorES6([11,13])), `vector3 should equal "${[11,13]}".`);
  });
   
  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector3 = vector2.splice(100, 0, 100, 101, 200, 202)', _ => {
    let vector2 = vector0.map(_ => _);
    let vector3 = vector2.splice(100, 0, 100, 101, 200, 202);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.log(`vector3: ${vector3}`);
    _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13,100,101,200,202])), `vector2 should equal "${[1,3,5,7,9,11,13,100,101,200,202]}".`);
    _.assert(vector3.equal(new D.VectorES6([])), `vector3 should equal "${[]}".`);
  });
    
  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector2.reverse()', _ => {
    let vector2 = vector0.map(_ => _);
    vector2.reverse();
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.assert(vector2.equal(new D.VectorES6([13,11,9,7,5,3,1])), `vector2 should equal "${[13,11,9,7,5,3,1]}".`);
  });

  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector2.shiftN(3)', _ => {
    let vector2 = vector0.map(_ => _);
    vector2.shiftN(3);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.assert(vector2.equal(new D.VectorES6([7,9,11,13])), `vector2 should equal "${[7,9,11,13]}".`);
  });
  
  vector2 = vector0.map(_ => _);
  _.assert(vector2.equal(new D.VectorES6([1,3,5,7,9,11,13])), `vector2 should equal "${[1,3,5,7,9,11,13]}".`);
  _.log(`vector2: ${vector2}`);
  _.test('vector2.shiftN(-3)', _ => {
    let vector2 = vector0.map(_ => _);
    vector2.shiftN(-3);
    _.log(`vector0: ${vector0}`);
    _.log(`vector1: ${vector1}`);
    _.log(`vector2: ${vector2}`);
    _.assert(vector2.equal(new D.VectorES6([1,3,5,7])), `vector2 should equal "${[1,3,5,7]}".`);
  });
});