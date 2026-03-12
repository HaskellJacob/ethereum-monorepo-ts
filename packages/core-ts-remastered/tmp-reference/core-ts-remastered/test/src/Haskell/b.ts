import * as U from 'lib/Util'

console.log(
  U.h('fix')<number>(sum => n => (
    n == 0 ?
    0 :
    n + sum(n - 1)
  ))(1e3)
)