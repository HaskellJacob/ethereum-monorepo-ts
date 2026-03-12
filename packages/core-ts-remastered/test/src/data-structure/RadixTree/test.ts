import {
  T, DS, $,
} from 'lib'
import {Test} from '@packages/unit-test/Test'

let RadixTreeES6 = (function () {
  let RadixTree = DS.RadixTree().clone().clone();
  //RadixTree = DS.NAryTree.hof.reflect(RadixTree);
  RadixTree.prototype.new = value => new RadixTreeES6($.placeholder(value));
  return RadixTree;
})();

let RadixTree = RadixTreeES6;
type RadixTree = typeof RadixTree;

new Test()('RadixTree', _ => {
  let root = new RadixTree('', null);
  _.guard(() => {
    let leaf = (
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
        .insert('yo er go')
    );
    console.log(leaf.toString());
  });
  _.guard(() => {
    root.draw({}, (accString, shouldSkipLine) => {
      process.stdout.write(accString);
      if (shouldSkipLine) {
        process.stdout.write('\n');
      }
    });
  });

  _.test(`leaf = root.find('yoer is dead')`, _ => {
    let leaf = root.find('yoer is dead');
    console.log(leaf?.toString());
    _.assert(leaf !== null, 'leaf should not be null.');

    $.applyL(leaf!)
    (leaf => {
      _.test(`leaf.children.length == 0`, _ => {
        _.assert(leaf.RadixTree('_')('children').length == 0, `leaf cannot have children.`);
      });
    });
  });

  _.test(`leaf = root.find('yoer is')`, _ => {
    let leaf = root.find('yoer is');
    console.log(leaf?.toString());
    _.assert(leaf === null, 'leaf should be null.');
  });
  
  _.test(`subtree = root.find_('yoer is')`, _ => {
    let subtree = root.find_('yoer is');
    console.log(subtree?.toString());
    _.assert(subtree !== null, 'subtree should not be null.');

    $.applyL(subtree!)
    (subtree => {
      _.test(`subtree.children.length != 0`, _ => {
        _.assert(subtree.RadixTree('_')('children').length != 0, `subtree should have children.`);
      });
    });
  });

  _.test(`prefixMatches = root.findPrefixMatches('yoer is')`, _ => {
    let prefixMatches = root.findPrefixMatches('yoer is');
    console.log(prefixMatches);
    _.assert(prefixMatches.length == 2, 'prefixMatches.length == 2');
  });
  
  _.test(`prefixMatches = root.findPrefixMatches('y', 4)`, _ => {
    let prefixMatches = root.findPrefixMatches('y', 4);
    console.log(prefixMatches);
    _.assert(prefixMatches.length != 0, 'prefixMatches.length != 0');
  });

  _.test(`subtreeRemoved = root.remove('yoer')`, _ => {
    let subtreeRemoved = root.remove('yoer');
    _.log(`subtreeRemoved.key = ${subtreeRemoved?.computeKey()}`);
  });
  
  _.test(`subtreeRemoved = root.remove('yoer is gone')`, _ => {
    let subtreeRemoved = root.remove('yoer is gone');
    _.log(`subtreeRemoved.key = ${subtreeRemoved?.computeKey()}`);
  });
  
  _.test(`subtreeRemoved = root.remove('yo')`, _ => {
    let subtreeRemoved = root.remove('yo');
    _.log(`subtreeRemoved.key = ${subtreeRemoved?.computeKey()}`);
  });
  
  _.guard(() => {
    root.draw({}, (accString, shouldSkipLine) => {
      process.stdout.write(accString);
      if (shouldSkipLine) {
        process.stdout.write('\n');
      }
    });
  });
});