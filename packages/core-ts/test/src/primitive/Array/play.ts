import {$Array} from 'lib/primitive'

let array = new $Array([1, 3, 5]);
array.forEach(_ => console.log(_));
array.map(_ => _ * 2).forEach(_ => console.log(_));
array.forEach(_ => console.log(_));
for (let i = 0, n = array.length; i ^ n; i++) {
	console.log({value: array[i]});
  array[i] = 101;
}
array.forEach(_ => console.log(_));