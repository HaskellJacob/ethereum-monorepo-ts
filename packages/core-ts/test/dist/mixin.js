"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var CMixin = new lib_1.$Mixin(new lib_1.$Class(function () {
    this.c = this.a * 2;
}));
var A = new lib_1.$Class(function () {
    this.a = 3;
});
var B = (lib_1.$Class.extend(A)(new lib_1.$Class(function (text) {
    this.b = 2;
    console.log(text);
}))(function () { return []; }));
var BC = CMixin(B);
var bc = new BC('msg');
console.log(bc);
