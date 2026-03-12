import {T, $} from '@jacob-haskell-curry/core'
import {Rule} from '@jacob-haskell-curry/rd-parse/Rule/TextRule/proto/TextRule'

let Char: (
  (_: typeof Rule) =>
  <T0>(alphabet: string) => Rule<T0>
);
Char = Rule => (
  alphabet =>
  new Rule(`Char("${alphabet}")`, (text, store, ctx) => (
    (text.length > 0 && alphabet.indexOf(text.charAt(0)) > -1) ? 
    [text.substr(1), store, ctx] : 
    null
  ))
);

export {Char}