"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.NAryTreeES6 = void 0;
var NAryTree_1 = require("lib/DataStructure/NAryTree/NAryTree");
var C = __importStar(require("lib/Common"));
var P = __importStar(require("lib/Primitive"));
var U = __importStar(require("lib/Util"));
var NAryTreeES6 = /** @class */ (function () {
    function NAryTreeES6() {
        new C.Fn(NAryTree_1.NAryTree).apply(this, []);
    }
    NAryTreeES6.clone = (function () { return /** @class */ (function (_super) {
        __extends(class_1, _super);
        function class_1() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return class_1;
    }(NAryTreeES6)); });
    NAryTreeES6.mutate = (function (callback) { return (U.apply(NAryTreeES6.clone())(function (NAryTreeES6) {
        callback(NAryTreeES6);
        return NAryTreeES6;
    })); });
    NAryTreeES6.reflect = (function (_) { return U.placeholder(NAryTree_1.NAryTree.reflect(U.placeholder(_))); });
    return NAryTreeES6;
}());
exports.NAryTreeES6 = NAryTreeES6;
P.Object.deepMerge(NAryTreeES6.prototype, NAryTree_1.NAryTree.prototype);
__exportStar(require("lib/DataStructure/NAryTree/NAryTree"), exports);
