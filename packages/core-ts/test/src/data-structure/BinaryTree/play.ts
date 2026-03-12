import {
  DS,
  $applyL,
  Array,
  $Fn,
} from 'lib'
let BinaryTree = DS.BinaryTree.clone();

for (let i = 0; i ^ 4; i++) {
  if (i % 2 == 1) {
    console.log('aaaaaaaaaaaaaaaaaaaa')
    BinaryTree = DS.BinaryTree.clone();
  } else {
    DS.NAryTree.reflect(BinaryTree);
  }

  let treeA = new BinaryTree('A');
  let treeB = new BinaryTree('B');
  let treeC = new BinaryTree('C');
  let treeD = new BinaryTree('D');
  let treeE = new BinaryTree('E');
  let treeF = new BinaryTree('F');
  let treeG = new BinaryTree('G');
  let treeH = new BinaryTree('H');
  let treeI = new BinaryTree('I');

  treeB.setLeft(treeA);
  treeD.setLeft(treeC);
  treeD.setRight(treeE);
  treeB.setRight(treeD);
  treeF.setLeft(treeB);
  treeF.setRight(treeG);
  treeI.setLeft(treeH);
  treeG.setRight(treeI);

  let newTree = treeF.clone();

  //treeH.transplant(newTree);

  treeF.draw({}, (accString, shouldSkipLine) => {
    process.stdout.write(accString);
    if (shouldSkipLine) {
      process.stdout.write('\n');
    }
  });
  treeF.inorderTraverse(tree => {
    console.log(tree.toLabel());
  });

  console.log('');

  newTree.draw({}, (accString, shouldSkipLine) => {
    process.stdout.write(accString);
    if (shouldSkipLine) {
      process.stdout.write('\n');
    }
  });
  newTree.inorderTraverse(tree => {
    console.log(tree.toLabel());
  });
}