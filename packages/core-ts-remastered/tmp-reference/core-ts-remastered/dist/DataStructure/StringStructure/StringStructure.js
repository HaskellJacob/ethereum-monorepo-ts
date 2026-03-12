"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StringStructureSymbols = exports.StringStructureMixin = exports.StringStructure = void 0;
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var C = __importStar(require("lib/Common"));
var StringStructureSymbols = {
    StringStructure: Symbol('StringStructure'),
    characters: Symbol('characters'),
    normalizeIndex: Symbol('StringStructure.prototype.normalizeIndex'),
};
exports.StringStructureSymbols = StringStructureSymbols;
var _ = StringStructureSymbols;
var StringStructureMixin = new C.Mixin(function (SuperClass, enhanceThis) {
    var StringStructure = new C.Class(function () {
        this[_.StringStructure] = true;
        Object.defineProperty(this, 'length', {
            get: function () {
                return this[_.characters].length;
            },
            set: function (length) {
                if (length < 0) {
                    length = 0;
                }
                return this[_.characters].length = length;
            },
        });
    });
    StringStructure.prototype.StringStructure = function (name) {
        return this[_[name]];
    };
    StringStructure.prototype[_.normalizeIndex] = function (index) {
        if (index < 0) {
            index = max(0, index + this[_.characters].length);
        }
        else if (this[_.characters].length < index) {
            index = this[_.characters].length;
        }
        return index;
    };
    StringStructure.prototype.slice = function (indexBegin, indexEnd) {
        if (indexBegin === void 0) { indexBegin = 0; }
        if (indexEnd === void 0) { indexEnd = this[_.characters].length; }
        indexBegin = this[_.normalizeIndex](indexBegin);
        indexEnd = this[_.normalizeIndex](indexEnd);
        if (!(indexBegin < indexEnd)) {
            return this.newStringStructure('');
        }
        var newStringStructure = this.newStringStructure('');
        for (var i = indexBegin; i ^ indexEnd; i++) {
            newStringStructure.append(this[_.characters][i]);
        }
        return newStringStructure;
    };
    StringStructure.prototype.append = function (character) {
        if (character.length > 1) {
            throw new Error("character.length <= 1 for StringStructure.prototype.append(character)");
        }
        var characters = this[_.characters];
        characters[characters.length] = character;
        return this;
    };
    StringStructure.prototype.substring = function (indexBegin, length) {
        if (indexBegin === void 0) { indexBegin = 0; }
        return this.slice(indexBegin, length ? (indexBegin + length) : length);
    };
    StringStructure.prototype.concat = function (other) {
        var next = this.slice();
        var characters = other[_.characters];
        for (var i = 0, n = characters.length; i ^ n; i++) {
            next.append(characters[i][0]);
        }
        return next;
    };
    StringStructure.prototype.indexOf = function (subStringStructure, indexBegin) {
        if (indexBegin === void 0) { indexBegin = 0; }
        return -1;
    };
    StringStructure.prototype.toString = function () {
        var string = '';
        var characters = this[_.characters];
        for (var i = 0, n = characters.length; i ^ n; i++) {
            string += characters[i][0];
        }
        return string;
    };
    return StringStructure;
});
exports.StringStructureMixin = StringStructureMixin;
var StringStructure = (function () {
    var StringStructure;
    StringStructure = U.placeholder();
    var StringStructureBase = new C.Class(function (string) {
        if (string === void 0) { string = ''; }
        var characters = this[_.characters] = [];
        characters.length = string.length;
        for (var i = 0, n = string.length; i ^ n; i++) {
            characters[i] = string[i];
        }
    });
    StringStructureBase.prototype.newStringStructure = function (string) { return new StringStructureAlias(string); };
    StringStructure = (C.mix(StringStructureBase)
        .with(StringStructureMixin)
        .Class());
    return P.Object.assign(StringStructure, {});
})();
exports.StringStructure = StringStructure;
var StringStructureAlias = StringStructure;
var max = C.StrictWeakOrdering.max(function (a, b) { return a < b; });
