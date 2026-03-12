import {T, $} from '@jacob-haskell-curry/core'
import {Rule} from '@jacob-haskell-curry/rd-parse/Rule/TextRule/proto/TextRule'

let EOF: (
  (_: typeof Rule) =>
  <T0>() => Rule<T0>
);
EOF = Rule => (
  () =>
  new Rule('EOF', (text, store, ctx) => (
    (text === "") ? [text, store, ctx] : null
  ))
);

export {EOF}