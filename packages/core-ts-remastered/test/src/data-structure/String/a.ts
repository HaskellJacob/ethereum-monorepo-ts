import {
  T, DS5, DS, $
} from 'lib'

let StringES5 = () => {
  let String = DS5.StringProxy().clone().clone();
  String = DS5.String.toLowerCase()(String);
  //String = DS5.String.ignoreCharacter(char => char === '-')(String);
  return String;
};

let String = {
  1: StringES5()
}[1];

let string0 = new String('abcdefgETH').clone();

let string1 = string0.replace_(2, 5)(char => char.newString(char.String('_')('str').toUpperCase()));
console.log({prev: string0[0]});
let tmpString = string0[0] = new String('WTF-wtf-wtf');
console.log({next: string0[0]});
let string2 = string1.concat(new String('lol.com'));

console.log({
  string0: string0.String('_')('str'),
  string1: string1.String('_')('str'),
  string2: string2.String('_')('str'),
  tmpString: tmpString.String('_')('str'),
  index: string0.indexOf(new String('-wtf')),
  lastIndex: string0.lastIndexOf(new String('-wtf')),
})