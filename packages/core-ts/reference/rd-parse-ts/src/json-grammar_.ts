import {
  Rule,
  Context,
  newContext,
  Parser,
  RegexToken,
  Use,
  Ignore,
  All,
  Any,
  Plus,
  Optional,
  Node,
  Star,
} from './parser'
import {
  T,
  $inferHasKey,
  $inferHasValue,
  $placeholder,
  TP,
} from 'lib'

type Type<T> = T;
type Repeat<TNodes extends any[]> = TNodes[number][];
type Optional<TNodes extends any[]> = Star<TNodes>;
type Star<TNodes extends any[]> = Repeat<TNodes>;

declare namespace Semantics {
  type Node = any;
  interface Stack<TNodes extends Node[]> extends Type<{
    nodes: TNodes;
  }> {}
  type All<TStacks extends Node[][], TNodes extends Node[] = []> = (
    TStacks['length'] extends 0 ?
    TNodes :
    All<T.Any.Cast<T.Tuple.Tail<TStacks>, Node[][]>, T.Tuple.Concat<TNodes, T.Tuple.Head<TStacks>>>
  );
}

interface Identifier extends Semantics.Stack<[{
  type: 'Identifier';
  name: string;
}]> {}

interface StringLiteral extends Semantics.Stack<[{
  type: 'Literal';
  value: string;
  raw: string;
}]> {}

interface NumericLiteral extends Semantics.Stack<[{
  type: 'Literal';
  value: number;
  raw: string;
}]> {}

interface NullLiteral extends Semantics.Stack<[{
  type: 'Literal';
  value: null;
  raw: string;
}]> {}

type BooleanLiteral = [{
  type: 'Literal';
  value: boolean;
  raw: string;
}]

interface Literal extends Semantics.Stack<
  StringLiteral['nodes'] |
  NumericLiteral['nodes']
> {}

interface S extends Semantics.Stack<Semantics.All<[
  NullLiteral['nodes'],
  Identifier['nodes']
]>> {}

let id: S['nodes'] = $placeholder();
