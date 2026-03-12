"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpPayloadSigner = void 0;
var Class_1 = require("@packages/core/common/Class");
var common_1 = require("@packages/core/common");
var common_2 = require("./common");
var HttpPayloadSigner = (function () {
    var HttpPayloadSigner = Class_1.Class.create(function (signingKey) {
        this.jsonSigner = new common_2.JsonSignerHMAC_SHA256(this.signingKey = signingKey);
    });
    HttpPayloadSigner.prototype.sign = function (nonce, method, path, body) {
        var payload = (0, common_1.create_)()({ nonce: nonce, method: method, path: path, body: body });
        var signedPayload = this.jsonSigner.sign(payload);
        return (0, common_1.create_)()({ payload: payload, signedPayload: signedPayload });
    };
    return HttpPayloadSigner;
})();
exports.HttpPayloadSigner = HttpPayloadSigner;
