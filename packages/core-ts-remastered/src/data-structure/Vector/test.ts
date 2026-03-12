import {Vector} from 'lib/data-structure/Vector'

let Vector0 = Vector.ES6;
Vector0 = Vector.hof.map<number>(a => a * 10)(Vector0);

let vector = new Vector0([1, 6, 9])//.newVector([2, 4, 6]);

vector.forEach(value => {
  console.log({value});
})