"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lib_1 = require("lib");
var randomInt = (function (min, max) {
    if (max < min) {
        throw new Error('a valid pair of min and max is required.');
    }
    else if (min < max) {
        var n = max - min + 1;
        return min + Math.min(Math.floor(Math.random() * n), n - 1);
    }
    else {
        return min;
    }
});
var memoryUsage = function () {
    var _usage = process.memoryUsage();
    var usage = {
        heapTotal: (_usage.heapTotal >>> 20),
        heapUsed: (_usage.heapUsed >>> 20),
    };
    return usage;
};
var AVLTreeES6 = (function () {
    var AVLTree = lib_1.DS.AVLTree().clone().clone();
    AVLTree = lib_1.DS.NAryTree.hof.reflect()(AVLTree);
    return AVLTree;
})();
var AVLTree = AVLTreeES6;
var drawTree = function (tree) {
    /*tree.drawThunk({depth: 20}, (accString, shouldSkipLine) => {
      process.stdout.write(accString);
      if (shouldSkipLine) {
        process.stdout.write('\n');
      }
    }).end(
      () => {},
      console.error,
      (next, reject) => {
        next()
      },
      (resolve, value, reject) => {
        resolve();
      }
    )*/
    return 0 ||
        new Promise(function (resolve, reject) {
            tree.drawThunk({ depth: 20 }, function (accString, shouldSkipLine) {
                process.stdout.write(accString);
                if (shouldSkipLine) {
                    process.stdout.write('\n');
                }
            }).end({
                resolve: resolve,
                reject: reject,
                onNext: function (next, reject) {
                    new Promise(function (r) { return setTimeout(r, 1); })
                        .then(next, reject);
                },
                onResolve: function (resolve, reject, value) {
                    resolve();
                }
            });
        });
};
var tree = new AVLTree(50);
var i = 0;
var nInsert = 0;
for (var i_1 = 0, n = 1e3; i_1 ^ n; i_1++) {
    var value = randomInt(0, n);
    console.log("insert ".concat(value, "------"));
    console.log({
        i: i_1,
        usage: memoryUsage(),
    });
    var subtree = tree.insert(value);
    if (subtree.isNewlyInserted())
        nInsert++;
}
console.log({ nInsert: nInsert });
var treeParent;
while (treeParent = tree.BinaryTree('_')('parent')) {
    tree = treeParent;
}
console.log({ tree________________________: tree.toLabel() });
var newTree = tree.clone();
console.log({
    validateBST_naive: tree.validateBST('naive'),
    validateBST_efficient_lowerUpperLimits: tree.validateBST('efficient_lowerUpperLimits'),
    validateBST_efficient_inorderTraverse: tree.validateBST('efficient_inorderTraverse'),
});
console.log('tree=');
drawTree(tree);
