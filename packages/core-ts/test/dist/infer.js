"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var a = 1;
var e0 = (0, lib_1.$infer)(a)('c');
var e1 = (0, lib_1.$infer)(a)('b');
var e2 = (0, lib_1.$inferHasValue)(a)('a', 2);
var e3 = (0, lib_1.$ifHasType)(a)('a', function (a) { return a == 1; });
