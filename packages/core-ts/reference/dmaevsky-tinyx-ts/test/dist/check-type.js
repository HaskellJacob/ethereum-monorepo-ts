"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var tx_1 = require("../../dist/tx");
var o = (0, lib_1.$placeholder)();
var mutation;
mutation = function (contract) {
    contract.apply(['a', 'c'], function (contract) {
        contract.get(['d']);
    });
};
var updater = (0, tx_1.produce)(mutation);
var transaction = (0, lib_1.$placeholder)();
/*let transaction: Transaction<O, 'word'> = $placeholder();
transaction = paylaod => contract => {
  contract.apply([], c => {
    c.update([], o => (o.f = paylaod, o))
  })
};*/
(0, tx_1.tx)(o).commit(['a', 'c'], transaction(function (state) { }), 'word');
var e = (0, tx_1.select)((0, tx_1.select)((0, tx_1.tx)(o), function (state) { return ['a']; }), function (o) { return ['c', 'd']; });
