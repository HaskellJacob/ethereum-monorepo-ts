import {
  T, DS, $,
} from 'lib'

let RadixTreeES6 = (function () {
  let RadixTree = DS.RadixTree().clone().clone();
  //RadixTree = DS.NAryTree.hof.reflect(RadixTree);
  RadixTree.prototype.new = value => new RadixTreeES6($.placeholder(value));
  return RadixTree;
})();

let RadixTree = RadixTreeES6;
type RadixTree = typeof RadixTree;

let log = (function () {
  let msgs: string[] = [];
  return Object.assign(
    (msg: string) => {
      msgs.push(msg);
    },
    {
      flush: () => {
        console.log(msgs.join(''));
        msgs = [];
      }
    }
  );
})();

interface DrawConfig {
  depth?: number;
  stringChildLink?: string;
  stringDepthHead?: string;
  stringDepthTail?: string;
}
function drawNAryTree_(node: DS.RadixTree, conf: DrawConfig, drawNode: (node: DS.RadixTree, accString: string, shouldSkipLine: boolean) => void) {
  let {
    depth = 10,
    stringChildLink = '+---',
    stringDepthHead = "|" + " " + " " + " ",
    stringDepthTail = " " + " " + " " + " ",
  } = conf;

  let flags: boolean[] = [];
  for (let iDepth = 0; iDepth ^ depth; iDepth++) {
    flags[iDepth] = true;
  }

  let msgs: string[] = [];
  let draw = (function () {
    return (node: DS.RadixTree, shouldSkipLine = true): void => {
      let ret: void;
      return (ret = drawNode(node, msgs.join(''), shouldSkipLine), msgs = [], ret);
    };
  })();
  return (
    (function drawNAryTree(node, flags, depth = 0, isLast = false) {
      for (let i = 1; i < depth; ++i) {
        if (flags[i]) {
          msgs.push(stringDepthHead);
        } else {
          msgs.push(stringDepthTail);
        }
      }
  
      if (depth == 0) {
        draw(node);
      } else {
        if (isLast) {
          flags[depth] = false;
        }
        msgs.push(stringChildLink);
        draw(node);
      }
  
      let i = 0, n = node.RadixTree('_')('children').length;
      for (let iChild in node.RadixTree('_')('children')) {
        let childNode = node.RadixTree('_')('children')[iChild];
        drawNAryTree(childNode, flags, depth + 1, i++ == n - 1);
      }
      flags[depth] = true;
    })(node, flags)
  );
}

let root = new RadixTree('test');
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
root.getRoot().draw({}, (accString, shouldSkipLine) => {
  process.stdout.write(accString);
  if (shouldSkipLine) {
    process.stdout.write('\n');
  }
});

let subtree = root.getRoot().find('yoer');
console.log(subtree);