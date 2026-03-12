"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Rule_1 = require("./Rule");
var Plus = Rule_1.Rule.Plus, Star = Rule_1.Rule.Star, Char = Rule_1.Rule.Char, Alias = Rule_1.Rule.Alias, Node = Rule_1.Rule.Node, Repeat_n0_n1 = Rule_1.Rule.Repeat_n0_n1;
var R = Star(Char('123')());
R = Repeat_n0_n1(4, 11)(Char('123')());
console.log(R);
console.log({
    str: Rule_1.Rule.stringify(R)
});
