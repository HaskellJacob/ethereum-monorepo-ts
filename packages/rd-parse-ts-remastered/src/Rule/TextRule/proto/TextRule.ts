import {T, $, DS} from '@jacob-haskell-curry/core'
import {Y} from '@jacob-haskell-curry/rd-parse/Rule/TextRule/proto/Y'
import {Y_} from '@jacob-haskell-curry/rd-parse/Rule/TextRule/proto/Y_'
import {Char} from '@jacob-haskell-curry/rd-parse/Rule/TextRule/proto/Char'
import {NotChar} from '@jacob-haskell-curry/rd-parse/Rule/TextRule/proto/NotChar'
import {EOF} from '@jacob-haskell-curry/rd-parse/Rule/TextRule/proto/EOF'

declare namespace Rule {
  type State<T> = [text: T.String, store: T, ctx: Context];
  interface Function<T0, T1> {
    (...state: State<T0>): State<T1> | null;
  }
  interface Context {
    ignoredList: Rule[];
  }
  interface ErrorSnapshot {
    rules: Rule[];
    state: State<T.Any>;
  }
}
interface Rule<T0 = T.Any, T1 = T0> {}
class Rule<T0, T1> {
  tag: T.String;
  /** readonly */
  parent: Rule | null;
  /** readonly */
  children: Rule[];
  /** readonly */
  fn: Rule.Function<T0, T1>;
  errorSnapshot: Rule.ErrorSnapshot | null;
  constructor(tag: T.String, fn: Rule.Function<T0, T1>, children?: Rule[]) {
    this.parent = null;
    this.children = [];
    this.tag = tag;
    //
    fn = $.applyL(fn)(fn => (text, store, ctx) => {
      if (ctx.ignoredList.length != 0) {
        let didIgnore = true;
        while (didIgnore) {
          didIgnore = false;
          for (let i = 0, n = ctx.ignoredList.length; i ^ n; i++) {
            let ignored = ctx.ignoredList[i];
            let state = ignored.fn(text, store, {ignoredList: []});
            if (state) {
              text = state[0];
              store = state[1];
              didIgnore = true;
              break;
            }
          }
        }
      }
      return fn(text, store, ctx);
    });
    fn = $.applyL(fn)(fn => (text, store, ctx) => {
      let state = fn(text, store, ctx);
      if (state) {
        return state;
      }
      let {errorSnapshot} = this;
      
      if (!errorSnapshot || text.length < errorSnapshot.state[0].length) {
        let rules: Rule[] = [];
        let parent: Rule = this;
        while (parent.parent) {
          rules.push(parent);
          if (parent.parent)
            parent = parent.parent;
          else
            break;
        }
        rules.push(parent);
        if (!errorSnapshot || rules.length > errorSnapshot.rules.length)
          errorSnapshot = {rules, state: [text, store, ctx]};
        errorSnapshot.state[0] = text;
        errorSnapshot.state[1] = state;
        errorSnapshot.state[2] = ctx;
        this.errorSnapshot = errorSnapshot;
      }
      return state;
    });
    //
    this.fn = fn;

    if (children) {
      children.forEach(child => {
        child.parent = this;
        this.children.push(child);
      });
    }
  }
  parse(text: T.String, store: T0): [store: T1][0] {
    let state = this.fn(text, store, {ignoredList: []});
    if (state) {
      return state[1];
    }
    let showErrorStack = () => {
      let {errorSnapshot} = this;
      if (errorSnapshot) {
        let {rules, state} = errorSnapshot;
        console.error(JSON.stringify([rules.map(stringify), state], null, 2));
      }
    }
    showErrorStack();
    this.errorSnapshot = null;
    throw new Error('The text cannot be parsed.');
  }
  stringify(): T.String {
    return stringify(this);
  }
  static Y = Y(Rule);
  static Y_ = Y_(Rule);
  static Char = Char(Rule);
  static NotChar = NotChar(Rule);
  static EOF = EOF(Rule);
}

let stringify = (
  (rule: Rule):
  T.String => {
  let {children/* = []*/} = rule;
    if (children.length == 0)
      return 0 ||
      rule.tag;
    return 0 ||
    `${rule.tag}[${children.map(childRule => stringify(childRule)).join(',')}]`;
  }
);

export {
  Rule,
  Rule as TextRule
}