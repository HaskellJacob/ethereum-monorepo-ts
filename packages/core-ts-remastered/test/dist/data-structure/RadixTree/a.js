"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var RadixTreeES6 = (function () {
    var RadixTree = lib_1.DS.RadixTree().clone().clone();
    //RadixTree = DS.NAryTree.hof.reflect(RadixTree);
    RadixTree.prototype.new = function (value) { return new RadixTreeES6(lib_1.$.placeholder(value)); };
    return RadixTree;
})();
var RadixTree = RadixTreeES6;
var log = (function () {
    var msgs = [];
    return Object.assign(function (msg) {
        msgs.push(msg);
    }, {
        flush: function () {
            console.log(msgs.join(''));
            msgs = [];
        }
    });
})();
function drawNAryTree_(node, conf, drawNode) {
    var _a = conf.depth, depth = _a === void 0 ? 10 : _a, _b = conf.stringChildLink, stringChildLink = _b === void 0 ? '+---' : _b, _c = conf.stringDepthHead, stringDepthHead = _c === void 0 ? "|" + " " + " " + " " : _c, _d = conf.stringDepthTail, stringDepthTail = _d === void 0 ? " " + " " + " " + " " : _d;
    var flags = [];
    for (var iDepth = 0; iDepth ^ depth; iDepth++) {
        flags[iDepth] = true;
    }
    var msgs = [];
    var draw = (function () {
        return function (node, shouldSkipLine) {
            if (shouldSkipLine === void 0) { shouldSkipLine = true; }
            var ret;
            return (ret = drawNode(node, msgs.join(''), shouldSkipLine), msgs = [], ret);
        };
    })();
    return ((function drawNAryTree(node, flags, depth, isLast) {
        if (depth === void 0) { depth = 0; }
        if (isLast === void 0) { isLast = false; }
        for (var i_1 = 1; i_1 < depth; ++i_1) {
            if (flags[i_1]) {
                msgs.push(stringDepthHead);
            }
            else {
                msgs.push(stringDepthTail);
            }
        }
        if (depth == 0) {
            draw(node);
        }
        else {
            if (isLast) {
                flags[depth] = false;
            }
            msgs.push(stringChildLink);
            draw(node);
        }
        var i = 0, n = node.RadixTree('_')('children').length;
        for (var iChild in node.RadixTree('_')('children')) {
            var childNode = node.RadixTree('_')('children')[iChild];
            drawNAryTree(childNode, flags, depth + 1, i++ == n - 1);
        }
        flags[depth] = true;
    })(node, flags));
}
var root = new RadixTree('test');
root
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
    .insert('yo er go');
/*drawNAryTree_(root.getRoot(), {}, (node, acc, shouldSkipLine) => {
  log(`${acc}'${node.keyPrefix}'`);
  if (shouldSkipLine) {
    log.flush();
  }
});
drawNAryTree_(root.getRoot(), {}, (node, acc, shouldSkipLine) => {
  process.stdout.write(`${acc}'${node.keyPrefix}'`);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});*/
root.getRoot().draw({}, function (accString, shouldSkipLine) {
    process.stdout.write(accString);
    if (shouldSkipLine) {
        process.stdout.write('\n');
    }
});
var subtree = root.getRoot().find('yoer');
console.log(subtree);
