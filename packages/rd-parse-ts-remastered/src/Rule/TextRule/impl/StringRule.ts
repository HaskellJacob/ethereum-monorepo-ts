import {T, $} from '@jacob-haskell-curry/core'
import {CallMethod, callMethod} from '@jacob-haskell-curry/core/data-structure/common'

interface RuleInternalKeys {
  readonly Rule: unique symbol;
  readonly fn: unique symbol;
  readonly id: unique symbol;
  readonly parentRule: unique symbol;
  readonly childRules: unique symbol;
  readonly init: unique symbol;
}
const RuleInternalKeys = {
  Rule: Symbol(),
  fn: Symbol(),
  id: Symbol(),
  parentRule: Symbol(),
  childRules: Symbol(),
  init: Symbol(),
} as RuleInternalKeys;
let _ = RuleInternalKeys;
type _ = typeof _;

declare namespace Rule {
  interface KindToHKT<T0, T1> {}
  type Kind = keyof KindToHKT<T.Any, T.Any>;
  type HKT<Rule extends Rule.Kind, T0 = T.Any, T1 = T.Any> = KindToHKT<T0, T1>[Rule];

  namespace HKT {
    interface Context<
      Rule extends Rule.Kind
    > {
      ignoreRules: HKT<Rule>[];
    }

    interface Function<
      Rule extends Rule.Kind,
      T0, T1
    > {
      (text: T.String, state: T0, $: HKT.Context<Rule>): [text: T.String, state: T1, $: HKT.Context<Rule>] | null;
    }

    interface Identifier<
      Rule extends Rule.Kind
    > {
      method: T.String;
      args: T.Any[];
    }
  }

  interface Template<
    Rule extends Rule.Kind,
    T0, T1
  > extends
  Rule.Template.Super<Rule, T0, T1>,
  Rule.Template.Mixin<Rule, T0, T1> {}

  namespace Template {
    interface Mixin<
      Rule extends Rule.Kind,
      T0, T1
    > {
      [_.Rule]: true;
      [_.fn]: HKT.Function<Rule, T0, T1>;
      [_.id]: HKT.Identifier<Rule>;
      [_.parentRule]: HKT<Rule> | null;
      [_.childRules]: HKT<Rule>[];
      [_.init]: () => void;
      Rule: 
        CallMethod<
          <TKey extends keyof Mixin<Rule, T0, T1>>(key: TKey) => Mixin<Rule, T0, T1>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Rule, T0, T1>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<Rule, T0, T1>};
      constructor: $.Class<HKT<Rule, T0, T1>>;
      newRule: (id: HKT.Identifier<Rule>, fn: HKT.Function<Rule, T0, T1>, childRules?: HKT<Rule>[]) => HKT<Rule, T0, T1>;
      /** overridden */
      new: (id: HKT.Identifier<Rule>, fn: HKT.Function<Rule, T0, T1>, childRules?: HKT<Rule>[]) => HKT<Rule, T0, T1>;
      clone: () => HKT<Rule, T0, T1>;

      parse: (text: string, state: T0) => T1;
      stringify: () => T.String;
    }
    interface Super<
      Rule extends Rule.Kind,
      T0, T1
    > {
      ctorArgs: () => [id: HKT.Identifier<Rule>, fn: HKT.Function<Rule, T0, T1>, childRules?: HKT<Rule>[]];
    }
  }
  
  namespace HKT {
    interface Static<
      Rule extends Rule.Kind,
      T0 = T.Any, T1 = T.Any
    > {
      static: HKT.Static<Rule, T0, T1>;
      ES6: HKT.Static<Rule, T0, T1> & {
        new <T0, T1>(id: HKT.Identifier<Rule>, fn: HKT.Function<Rule, T0, T1>, childRules?: HKT<Rule>[]): HKT<Rule, T0, T1>;
        <T0, T1>(id: HKT.Identifier<Rule>, fn: HKT.Function<Rule, T0, T1>, childRules?: HKT<Rule>[]): void;
      };
      clone: () => Static<Rule, T0, T1>['ES6'];
      is: (target: T.Any) => target is HKT<Rule>;
      hof: Rule.HigherOrderFunctions;
    }
    interface Constructor<
      Rule extends Rule.Kind
    > extends HKT.Static<Rule> {
      <T0, T1>(): 
      $.Class<HKT<Rule, T0, T1>, [id: HKT.Identifier<Rule>, fn: HKT.Function<Rule, T0, T1>, childRules?: HKT<Rule>[]]> &
      HKT.Static<Rule, T0, T1>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'StringRule'> {}
  interface Constructor extends HKT.Constructor<'StringRule'> {}
  interface Class extends Constructor {
    Super: 
      <Rule extends Rule.Kind, T0, T1>() => 
      $.Class<Rule.Template.Super<Rule, T0, T1>, [id: HKT.Identifier<Rule>, fn: HKT.Function<Rule, T0, T1>, childRules?: HKT<Rule>[]]>;
  }
}

let RuleMixin = (
  <Rule extends Rule.Kind, T0, T1>() =>
  new $.Mixin<Rule.Template.Mixin<Rule, T0, T1>, Rule.Template.Super<Rule, T0, T1>>(
    new $.Class(function (this) {
      let rule = this as HKT<'StringRule', T0, T1>;
      let [id, fn, childRules] = rule.ctorArgs();
      this[_.Rule] = true;
      this[_.id] = id;
      this[_.parentRule] = null;
      this[_.childRules] = [];
      if (childRules) {
        childRules.forEach(childRule => {
          childRule[_.parentRule] = rule;
          rule[_.childRules].push(childRule);
        });
      }
      fn = $.applyL(fn)(fn => (text, state, $) => (
        ($.ignoreRules.length == 0) ?
        fn(text, state, $) :
        (function () {
          let didIgnore = true;
          while (didIgnore) {
            didIgnore = false;
            for (let i = 0, n = $.ignoreRules.length; i ^ n; i++) {
              let ignoreRule = $.ignoreRules[i] as HKT<'StringRule'>;
              let r = ignoreRule[_.fn](text, state, {ignoreRules: []});
              if (r) {
                text = r[0];
                state = r[1];
                didIgnore = true;
                break;
              }
            }
          }
          return fn(text, state, $);
        })()
      ));
      this[_.fn] = fn as HKT.Function<Rule, T0, T1>;
      this[_.init]();
    }),
    Rule => {
      Rule.prototype.Rule = callMethod(Rule, _) as typeof Rule['prototype']['Rule'];

      let Static = Rule.prototype.Rule.static;
      Static = Rule.prototype.Rule.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<Rule> => 
        target !== undefined && target !== null && target[_.Rule] === true
      );
      let isRule = Static.is as Rule.Static['is'];

      let errorStack: [rules: HKT<Rule>[], text: T.String, state: T.Any, $: HKT.Context<Rule>] | null = null;
      Rule.prototype[_.init] = function (this: HKT<'StringRule', T0, T1>) {
        this[_.fn] = $.applyL(this[_.fn])(fn => (text, state, $) => {
          let r = fn(text, state, $);
          if (r) {
            return r;
          }
          if (!errorStack || text.length < errorStack[1].length) {
            let rules: HKT<Rule>[] = [];
            let parentRule = this as HKT<Rule>;
            let nextParentRule: HKT<Rule> | null;
            while (nextParentRule = parentRule[_.parentRule]) {
              rules.push(parentRule);
              if (nextParentRule = parentRule[_.parentRule])
                parentRule = nextParentRule;
              else
                break;
            }
            rules.push(parentRule);
            if (!errorStack || rules.length > errorStack[0].length)
              errorStack = [rules, text, state, $ as HKT.Context<Rule>];
            errorStack[1] = text;
            errorStack[2] = state;
            errorStack[3] = $ as HKT.Context<Rule>;
          }
          return r;
        });
      };
      Rule.prototype.parse = function (this: HKT<'StringRule', T0, T1>, text, state) {
        let stringify = (
          (rule: HKT<Rule, T0, T1>):
          T.String =>
          (rule as HKT<'StringRule', T0, T1>).stringify()
        );
        let r = this[_.fn](text, state, {ignoreRules: []});
        if (r) {
          return r[1];
        }
        let showErrorStack = () => {
          if (errorStack) {
            let [rules, ...args] = errorStack;
            console.error(JSON.stringify([rules.map(stringify), ...args], null, 2));
          }
        }
        showErrorStack();
        errorStack = null;
        throw new Error('The text cannot be parsed.');
      };
      Rule.prototype.stringify = function (this: HKT<'StringRule', T0, T1>) {
        let {[_.childRules]: childRules/* = []*/} = this;
        if (childRules.length == 0)
          return 0 ||
          `${this[_.id].method}(${this[_.id].args})`;
        return 0 ||
        `${this[_.id].method}(${this[_.id].args})[${childRules.map(childRule => childRule.stringify()).join(',')}]`;
      };
      return Rule;
    }
  )
);

interface Rule<T0 = T.Any, T1 = T.Any> {}
interface Rule<T0, T1>
extends
Rule.Template<'StringRule', T0, T1> {}

export {
  Rule,
  Rule as StringRule,
  RuleMixin
}
export default Rule;

import HKT = Rule.HKT;
let newRule = (
  <T0, T1>(thisArg: HKT<'StringRule', T.Any, T.Any>, id: HKT.Identifier<'StringRule'>, fn: HKT.Function<'StringRule', T0, T1>, childRules?: HKT<'StringRule'>[]): 
  HKT<'StringRule', T0, T1> => 
  new (thisArg.constructor/* || Rule<T0, T1>()*/)(id, fn, childRules)
);

declare module '@jacob-haskell-curry/rd-parse/Rule/String/impl' {
  namespace Rule  {
    interface KindToHKT<T0, T1> {
      'StringRule T0': Rule<T0, T1>;
      'StringRule': Rule<T0, T1>;
      _: 0;
    }
  }
}