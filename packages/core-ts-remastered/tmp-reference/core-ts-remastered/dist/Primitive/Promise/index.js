"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Promise = void 0;
var Promise_1 = require("lib/Primitive/Promise/Promise");
var PromiseAlias = /** @class */ (function () {
    function PromiseAlias(callback) {
        return new ((0, Promise_1.Promise)())(callback);
    }
    PromiseAlias.resolve = Promise_1.Promise.resolve;
    PromiseAlias.reject = (Promise_1.Promise.reject);
    PromiseAlias.await = Promise_1.Promise.await;
    PromiseAlias.all = Promise_1.Promise.all;
    return PromiseAlias;
}());
exports.Promise = PromiseAlias;
(function (PromiseAlias) {
    var Capability = /** @class */ (function () {
        function Capability() {
            return new (Promise_1.Promise.Capability());
        }
        return Capability;
    }());
    PromiseAlias.Capability = Capability;
})(PromiseAlias || (PromiseAlias = {}));
exports.Promise = PromiseAlias;
