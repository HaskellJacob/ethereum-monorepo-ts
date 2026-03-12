import { Rule, Optional, Star } from './parser';
declare let Expression: Rule<Expression>;
declare let Identifier: Rule<Identifier>;
declare let StringLiteral: Rule<StringLiteral>;
declare let NumericLiteral: Rule<NumericLiteral>;
declare let NullLiteral: Rule<NullLiteral>;
declare let BooleanLiteral: Rule<BooleanLiteral>;
declare let Literal: Rule<Literal>;
declare let EmptyElement: Rule<EmptyElement>;
declare let Elision: Rule<Elision>;
declare let SpreadElement: Rule<SpreadElement>;
declare let Element: Rule<Element>;
declare let ElementList: Rule<ElementList>;
declare let ArrayLiteral: Rule<ArrayLiteral>;
declare let CompoundExpression: Rule<CompoundExpression>;
declare let ShortNotation: Rule<ShortNotation>;
declare let ComputedPropertyName: Rule<ComputedPropertyName>;
declare let PropertyName: Rule<PropertyName>;
declare let PropertyDefinition: Rule<PropertyDefinition>;
declare let PropertyDefinitions: Rule<PropertyDefinitions>;
declare let PropertyDefinitionList: Rule<PropertyDefinitionList>;
declare let ObjectLiteral: Rule<ObjectLiteral>;
declare let Grammar: Rule<Grammar>;
export { Grammar };
export default Grammar;
declare type Repeat<T extends any[]> = T[number][];
declare type Optional<T extends any[]> = Star<T>;
declare type Star<T extends any[]> = Repeat<T>;
declare type Identifier = [
    {
        type: 'Identifier';
        name: string;
    }
];
declare type StringLiteral = [
    {
        type: 'Literal';
        value: string;
        raw: string;
    }
];
declare type NumericLiteral = [
    {
        type: 'Literal';
        value: number;
        raw: string;
    }
];
declare type NullLiteral = [
    {
        type: 'Literal';
        value: null;
        raw: string;
    }
];
declare type BooleanLiteral = [
    {
        type: 'Literal';
        value: boolean;
        raw: string;
    }
];
declare type Literal = StringLiteral | NumericLiteral | NullLiteral | BooleanLiteral;
declare type EmptyElement = [
    {
        type: 'EmptyElement';
        empty: true;
    }
];
declare type Elision = [...Star<EmptyElement>];
declare type SpreadElement = [
    {
        type: 'SpreadElement';
        spread: [...Expression][0];
    }
];
declare type Element = SpreadElement | Expression;
declare type ElementList = [
    ...Star<EmptyElement>,
    ...Element,
    ...Star<[...Elision, ...Element]>
];
declare type ArrayLiteral = [
    {
        type: 'ArrayLiteral';
        elements: Star<EmptyElement> | [...ElementList, ...Optional<Elision>];
    }
];
declare type CompoundExpression = [
    {
        type: 'CompoundExpression';
        leafs: [...Expression, ...Star<[...Expression]>];
    }
];
declare type ShortNotation = [
    Identifier[0] & {
        shortNotation: true;
    }
];
declare type ComputedPropertyName = [
    {
        type: 'ComputedPropertyName';
        computed: [...CompoundExpression][0];
    }
];
declare type PropertyName = Identifier | StringLiteral | NumericLiteral | ComputedPropertyName;
declare type PropertyDefinition = [
    SpreadElement[0] | {
        type: 'PropertyDefinition';
        shortNotation: true;
        name: ShortNotation[0]['name'];
        value: ShortNotation[0];
    } | {
        type: 'PropertyDefinition';
        shortNotation: false;
        name: PropertyName[0];
        value: Expression[0];
    }
];
declare type PropertyDefinitions = [
    ...PropertyDefinition,
    ...Star<[...PropertyDefinition]>
];
declare type PropertyDefinitionList = Optional<[...PropertyDefinitions]>;
declare type ObjectLiteral = [
    {
        type: 'ObjectLiteral';
        properties: [...PropertyDefinitionList];
    }
];
declare type Grammar = Literal | ArrayLiteral | ObjectLiteral;
declare namespace Grammar {
    type AST = Grammar[0];
}
declare type Expression = Grammar;
