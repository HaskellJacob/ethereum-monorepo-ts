"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var Person;
Person = lib_1.TG.Lazy('Person', {
    name: function () { return lib_1.TG.String; },
    children: function () { return lib_1.TG.Optional(lib_1.TG.Array(Person)); }
}, 15);
console.log("".concat(Person));
