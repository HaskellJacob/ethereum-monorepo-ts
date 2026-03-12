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
  TP,
} from 'lib'

let DummyTag = /^dummytag\b/;
let Whitespace = /^\s+/;
let IgnoreAll = (IgnoreRule: Rule.Maybe) => <TRule extends Rule.Maybe>(Rule: TRule) => Ignore(IgnoreRule, Rule);

let StringToken = Any(
  /^('[^'\\]*(?:\\.[^'\\]*)*')/,  // single-quoted
  /^("[^"\\]*(?:\\.[^"\\]*)*")/,  // double-quoted
);

let NumericToken = Any(
  /^((?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[eE][-+]?[0-9]+)?)\b/,   // decimal
  /^(0[xX][0-9a-fA-F]+)\b/                                   // hex
);

let NullToken = /^(null)\b/;

let BooleanToken = /^(true|false)\b/;

let IdentifierToken = /^([a-zA-Z_$][a-zA-Z0-9_$]*)/;

let Expression: Rule<Expression>;
Expression = $ => Grammar($);

let Identifier: Rule<Identifier> = Node(IdentifierToken, ([name]) => ({ type: 'Identifier', name }));
let StringLiteral: Rule<StringLiteral> = Node(StringToken, ([raw]) => ({ type: 'Literal', value: eval(raw as string), raw }));
let NumericLiteral: Rule<NumericLiteral> = Node(NumericToken, ([raw]) => ({ type: 'Literal', value: +raw, raw }));
let NullLiteral: Rule<NullLiteral> = Node(NullToken, ([raw]) => ({ type: 'Literal', value: null, raw }));
let BooleanLiteral: Rule<BooleanLiteral> = Node(BooleanToken, ([raw]) => ({ type: 'Literal', value: raw === 'true', raw }));
let Literal: Rule<Literal> = Any(StringLiteral, NumericLiteral, NullLiteral, BooleanLiteral);

let EmptyElement: Rule<EmptyElement> = Node(',', () => ({ type: 'EmptyElement', empty: true }));
let Elision: Rule<Elision> = All(',', Star(EmptyElement));
let SpreadElement: Rule<SpreadElement> = Node(All('...', Expression), ([spread]) => ({ type: 'SpreadElement', spread }));
let Element: Rule<Element> = Any(SpreadElement, Expression);
let ElementList: Rule<ElementList> = All(Star(EmptyElement), Element, Star(All(Elision, Element)));
let ArrayLiteral: Rule<ArrayLiteral> =	Node(
  All(
    '[', 
    Any(
      All(Star(EmptyElement), ']'),
      All(ElementList, Optional(Elision), ']'),
    )
  ), 
  elements => ({ type: 'ArrayLiteral', elements })
);

let CompoundExpression: Rule<CompoundExpression> = Node(
  All(Expression, Star(All(',', Expression))),
  leafs => ({ type: 'CompoundExpression', leafs })
);

let ShortNotation: Rule<ShortNotation> = Node(Identifier, ([expr]) => ({ ...expr, shortNotation: true }));
let ComputedPropertyName: Rule<ComputedPropertyName> = Node(All('[', CompoundExpression, ']'), ([computed]) => ({ type: 'ComputedPropertyName', computed }));
let PropertyName: Rule<PropertyName> = Any(Identifier, StringLiteral, NumericLiteral, ComputedPropertyName);
let PropertyDefinition: Rule<PropertyDefinition> = Node(
  Any(All(PropertyName, ':', Expression), ShortNotation, SpreadElement),
  ([semantic0, semantic1]) => {
    return (
      $inferHasValue(semantic0)('type', 'SpreadElement')(
        semantic0 => semantic0,
        semantic0 => $inferHasValue(semantic0)('type', 'Identifier')(
          semantic0 => $inferHasKey(semantic0)('shortNotation')(
            semantic0 => ({ 
              type: 'PropertyDefinition',
              shortNotation: TP.Bool(true),
              name: semantic0.name, 
              value: semantic0 
            }),
            semantic0 => ({ 
              type: 'PropertyDefinition',
              shortNotation: TP.Bool(false),
              name: semantic0, 
              value: semantic1 as Expression[0]
            })
          ),
          semantic0 => ({ 
            type: 'PropertyDefinition',
            shortNotation: TP.Bool(false),
            name: semantic0, 
            value: semantic1 as Expression[0]
          })
        )
      )
    );
  }
);
let PropertyDefinitions: Rule<PropertyDefinitions> = All(PropertyDefinition, Star(All(',', PropertyDefinition)));
let PropertyDefinitionList: Rule<PropertyDefinitionList> = Optional(All(PropertyDefinitions, Optional(',')));
let ObjectLiteral: Rule<ObjectLiteral> = Node(All('{', PropertyDefinitionList, '}'), properties => ({ type: 'ObjectLiteral', properties}));

let Grammar: Rule<Grammar> = Any(Literal, ArrayLiteral, ObjectLiteral);
Grammar = IgnoreAll(
  Any(Whitespace, DummyTag)
)(Grammar);

export {
  Grammar
}
export default Grammar

type Repeat<T extends any[]> = T[number][];
//type Optional<T> = { [P in keyof T]?: T[P] | undefined; };
type Optional<T extends any[]> = Star<T>;
//type Star<T extends any[]> = Optional<Repeat<T>>;
type Star<T extends any[]> = Repeat<T>;

type Identifier = [{
  type: 'Identifier';
  name: string;
}];

type StringLiteral = [{
  type: 'Literal';
  value: string;
  raw: string;
}];

type NumericLiteral = [{
  type: 'Literal';
  value: number;
  raw: string;
}];

type NullLiteral = [{
  type: 'Literal';
  value: null;
  raw: string;
}];

type BooleanLiteral = [{
  type: 'Literal';
  value: boolean;
  raw: string;
}];

type Literal = StringLiteral | NumericLiteral | NullLiteral | BooleanLiteral;

type EmptyElement = [{
  type: 'EmptyElement';
  empty: true;
}];

type Elision = [...Star<EmptyElement>];

type SpreadElement = [{
  type: 'SpreadElement';
  spread: [...Expression][0];
}];

type Element = SpreadElement | Expression;

type ElementList = [
  ...Star<EmptyElement>,
  ...Element,
  ...Star<[...Elision, ...Element]>
];

type ArrayLiteral = [{
  type: 'ArrayLiteral';
  elements: Star<EmptyElement> | [...ElementList, ...Optional<Elision>];
}];

type CompoundExpression = [{
  type: 'CompoundExpression';
  leafs: [...Expression, ...Star<[...Expression]>];
}];

type ShortNotation = [Identifier[0] & {
  shortNotation: true;
}];

type ComputedPropertyName = [{
  type: 'ComputedPropertyName';
  computed: [...CompoundExpression][0];
}];

type PropertyName = Identifier | StringLiteral | NumericLiteral | ComputedPropertyName;

type PropertyDefinition = [
  SpreadElement[0] |
  {
    type: 'PropertyDefinition';
    shortNotation: true;
    name: ShortNotation[0]['name'];
    value: ShortNotation[0];
  } |
  {
    type: 'PropertyDefinition';
    shortNotation: false;
    name: PropertyName[0];
    value: Expression[0];
  }
];

type PropertyDefinitions = [
  ...PropertyDefinition,
  ...Star<[...PropertyDefinition]>
];

type PropertyDefinitionList = Optional<[...PropertyDefinitions]>;

type ObjectLiteral = [{
  type: 'ObjectLiteral';
  properties: [...PropertyDefinitionList];
}];

type Grammar = Literal | ArrayLiteral | ObjectLiteral;
declare namespace Grammar {
  type AST = Grammar[0];
}

type Expression = Grammar;