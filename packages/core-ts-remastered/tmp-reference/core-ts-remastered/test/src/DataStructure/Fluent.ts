import * as D from 'lib/DataStructure'

let fluent = new D.Fluent();
console.log(D.Fluent.isCanonical(fluent));
console.log(fluent.Fluent('Fluent'))
fluent.fluent(fluent.Fluent('echoName'))().fluent(fluent.Fluent('echoName'))().bind(fluent.Fluent('echoName'))();