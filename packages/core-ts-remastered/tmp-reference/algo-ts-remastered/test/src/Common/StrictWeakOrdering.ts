import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {Test} from '@packages/unit-test/Test'
import * as V from '@packages/core/validator'

new Test()('StrictWeakOrdering', _ => {
  let min = StrictWeakOrdering.min<V.Int>((a, b) => a < b);
  let max = StrictWeakOrdering.max<V.Int>((a, b) => a < b);
  let as: V.Int[] = [3, 1, 11, 2];
  let min0 = min(...as);
  let max0 = max(...as);
  _.log('as =');
  console.log(as);
  _.log('min0 =');
  console.log(min0);
  _.log('max0 =');
  console.log(max0);
  _.assert(min0 == 1, 'min0 == 1');
  _.assert(max0 == 11, 'max0 == 11');
});