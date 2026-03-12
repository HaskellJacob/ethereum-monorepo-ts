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
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VectorES6 = void 0;
var Vector_1 = require("lib/DataStructure/Vector/Vector");
var U = __importStar(require("lib/Util"));
var P = __importStar(require("lib/Primitive"));
/* deprecated
class VectorAlias<TValue> {
  constructor(array?: TValue[]) {
    return new (Vector<TValue>())(array);
  }
}
*/
var VectorES6 = /** @class */ (function () {
    function VectorES6(array) {
        if (array === void 0) { array = []; }
        this[Vector_1.VectorSymbols.Vector] = true;
        this[Vector_1.VectorSymbols.TValue] = U.placeholder();
        this[Vector_1.VectorSymbols.array] = array;
        Object.defineProperty(this, 'length', {
            get: function () {
                return this[Vector_1.VectorSymbols.array].length;
            },
            set: function (length) {
                if (length < 0) {
                    length = 0;
                }
                return this[Vector_1.VectorSymbols.array].length = length;
            },
        });
    }
    return VectorES6;
}());
P.Object.deepMerge(VectorES6.prototype, (0, Vector_1.Vector)().prototype);
var VectorES6Proxy = /** @class */ (function () {
    function VectorES6Proxy(array) {
        if (array === void 0) { array = []; }
        return new Proxy(new VectorES6(array), {
            get: function (target, prop) {
                var index;
                if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                    return target[Vector_1.VectorSymbols.array][index];
                }
                return target[prop];
            },
            set: function (target, prop, value) {
                var index;
                if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
                    target[Vector_1.VectorSymbols.array][index] = value;
                    return true;
                }
                target[prop] = value;
                return true;
            }
        });
    }
    return VectorES6Proxy;
}());
exports.VectorES6 = VectorES6Proxy;
P.Object.deepMerge(VectorES6Proxy.prototype, (0, Vector_1.Vector)().prototype);
__exportStar(require("lib/DataStructure/Vector/Vector"), exports);
