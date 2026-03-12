import * as T from 'lib/type'
import {Range} from 'lib/Range/impl'

let Range0 = Range<T.Number>();
Range0.prototype.Range.static.lt = (value0, value1) => {
  return value0 < value1;
};
Range0.static.add = (value0: T.Any, value1: T.Any) => {
  return value0 + value1;
};

let Range1 = Range0.hof.offset(-1)(Range0);
let Range2 = Range1.clone();
let Range3 = Range2.hof.offset(-1)(Range2);

let range0: Range<T.Number>, 
  range1: Range<T.Number>,
  range2: Range<T.Number>;
range0 = new Range0(3, 10);
range1 = new Range2(3, 10);
range2 = new Range3(3, 10);

console.log({
  'range0.contain(3)': range0.contain(3),
  'range0.contain(3.01)': range0.contain(3.01),
  'range0.contain(9.99)': range0.contain(9.99),
  'range0.contain(10)': range0.contain(10),
  'range0.contain(10.01)': range0.contain(10.01),
  'range1.contain(2)': range1.contain(2),
  'range1.contain(2.01)': range1.contain(2.01),
  'range1.contain(8.99)': range1.contain(8.99),
  'range1.contain(9)': range1.contain(9),
  'range1.contain(9.01)': range1.contain(9.01),
  'range2.contain(1)': range2.contain(1),
  'range2.contain(1.01)': range2.contain(1.01),
  'range2.contain(7.99)': range2.contain(7.99),
  'range2.contain(8)': range2.contain(8),
  'range2.contain(8.01)': range2.contain(8.01),
})