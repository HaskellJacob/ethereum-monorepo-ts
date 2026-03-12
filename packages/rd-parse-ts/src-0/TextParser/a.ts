import {Rule} from './Rule'

let {Plus, Star, Char, Alias, Node, Repeat_n0_n1} = Rule;

let R = Star(Char('123')<{}>());
R = Repeat_n0_n1(4, 11)(Char('123')<{}>());
console.log(R)

console.log({
  str: Rule.stringify(R)
});