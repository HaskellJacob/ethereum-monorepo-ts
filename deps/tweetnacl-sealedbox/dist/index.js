"use strict";
const util_1 = require("./util");
let extend;
extend = nacl => {
    nacl.box.seal = nacl.sealedbox = Object.assign(util_1.seal, {
        open: util_1.open,
        overheadLength: util_1.overheadLength,
    });
    return nacl;
};
module.exports = extend;
