"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var StringES5 = function () {
    var String = lib_1.DS5.StringProxy().clone().clone();
    String = lib_1.DS5.String.toLowerCase()(String);
    //String = DS5.String.ignoreCharacter(char => char === '-')(String);
    return String;
};
var String = {
    1: StringES5()
}[1];
var string0 = new String('abcdefgETH').clone();
var string1 = string0.replace_(2, 5)(function (char) { return char.newString(char.String('_')('str').toUpperCase()); });
console.log({ prev: string0[0] });
var tmpString = string0[0] = new String('WTF-wtf-wtf');
console.log({ next: string0[0] });
var string2 = string1.concat(new String('lol.com'));
console.log({
    string0: string0.String('_')('str'),
    string1: string1.String('_')('str'),
    string2: string2.String('_')('str'),
    tmpString: tmpString.String('_')('str'),
    index: string0.indexOf(new String('-wtf')),
    lastIndex: string0.lastIndexOf(new String('-wtf')),
});
