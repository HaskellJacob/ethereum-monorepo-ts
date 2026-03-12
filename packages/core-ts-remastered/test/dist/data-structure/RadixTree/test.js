"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var Test_1 = require("@packages/unit-test/Test");
var RadixTreeES6 = (function () {
    var RadixTree = lib_1.DS.RadixTree().clone().clone();
    //RadixTree = DS.NAryTree.hof.reflect(RadixTree);
    RadixTree.prototype.new = function (value) { return new RadixTreeES6(lib_1.$.placeholder(value)); };
    return RadixTree;
})();
var RadixTree = RadixTreeES6;
new Test_1.Test()('RadixTree', function (_) {
    var root = new RadixTree('', null);
    _.guard(function () {
        var leaf = (root
            .insert('yo').insert('lol').insert('yo er').insert('yoer').insert('yo yre go')
            .insert('tes')
            .insert('te')
            .insert('lol')
            .insert('yo man')
            .insert('yoer')
            .insert('tester')
            .insert('tester goes')
            .insert('yo man yo')
            .insert('yoer is gone')
            .insert('yoer is dead')
            .insert('yo er go'));
        console.log(leaf.toString());
    });
    _.guard(function () {
        root.draw({}, function (accString, shouldSkipLine) {
            process.stdout.write(accString);
            if (shouldSkipLine) {
                process.stdout.write('\n');
            }
        });
    });
    _.test("leaf = root.find('yoer is dead')", function (_) {
        var leaf = root.find('yoer is dead');
        console.log(leaf === null || leaf === void 0 ? void 0 : leaf.toString());
        _.assert(leaf !== null, 'leaf should not be null.');
        lib_1.$.applyL(leaf)(function (leaf) {
            _.test("leaf.children.length == 0", function (_) {
                _.assert(leaf.RadixTree('_')('children').length == 0, "leaf cannot have children.");
            });
        });
    });
    _.test("leaf = root.find('yoer is')", function (_) {
        var leaf = root.find('yoer is');
        console.log(leaf === null || leaf === void 0 ? void 0 : leaf.toString());
        _.assert(leaf === null, 'leaf should be null.');
    });
    _.test("subtree = root.find_('yoer is')", function (_) {
        var subtree = root.find_('yoer is');
        console.log(subtree === null || subtree === void 0 ? void 0 : subtree.toString());
        _.assert(subtree !== null, 'subtree should not be null.');
        lib_1.$.applyL(subtree)(function (subtree) {
            _.test("subtree.children.length != 0", function (_) {
                _.assert(subtree.RadixTree('_')('children').length != 0, "subtree should have children.");
            });
        });
    });
    _.test("prefixMatches = root.findPrefixMatches('yoer is')", function (_) {
        var prefixMatches = root.findPrefixMatches('yoer is');
        console.log(prefixMatches);
        _.assert(prefixMatches.length == 2, 'prefixMatches.length == 2');
    });
    _.test("prefixMatches = root.findPrefixMatches('y', 4)", function (_) {
        var prefixMatches = root.findPrefixMatches('y', 4);
        console.log(prefixMatches);
        _.assert(prefixMatches.length != 0, 'prefixMatches.length != 0');
    });
    _.test("subtreeRemoved = root.remove('yoer')", function (_) {
        var subtreeRemoved = root.remove('yoer');
        _.log("subtreeRemoved.key = ".concat(subtreeRemoved === null || subtreeRemoved === void 0 ? void 0 : subtreeRemoved.computeKey()));
    });
    _.test("subtreeRemoved = root.remove('yoer is gone')", function (_) {
        var subtreeRemoved = root.remove('yoer is gone');
        _.log("subtreeRemoved.key = ".concat(subtreeRemoved === null || subtreeRemoved === void 0 ? void 0 : subtreeRemoved.computeKey()));
    });
    _.test("subtreeRemoved = root.remove('yo')", function (_) {
        var subtreeRemoved = root.remove('yo');
        _.log("subtreeRemoved.key = ".concat(subtreeRemoved === null || subtreeRemoved === void 0 ? void 0 : subtreeRemoved.computeKey()));
    });
    _.guard(function () {
        root.draw({}, function (accString, shouldSkipLine) {
            process.stdout.write(accString);
            if (shouldSkipLine) {
                process.stdout.write('\n');
            }
        });
    });
});
