import {
  T,
  $,
} from '@packages/core'
import {Rule} from '../Rule'

let {
  alias,
  Y,
  Char,
  NotChar,
  EOF,
  Terminator,
  Optional,
  Any,
  All,
  Capture,
  Before,
  After,
  Plus,
  Star,
  Ignore,
  GlobalIgnore,
  Constant,
  Placeholder_1,
  Rename,
  Define,
  Node,
  Alias,
} = Rule;

type Type<T> = T;
interface ObjectLiteral {
  [key: StringLiteral | NumericLiteral]: Json;
}
type Literal = NumericLiteral | StringLiteral | BooleanLiteral | NullLiteral;
interface ArrayLiteral extends Type<Json[]> {}
type Json = Literal | ArrayLiteral | ObjectLiteral;
type StringLiteral = string;
type NumericLiteral = number;
type BooleanLiteral = boolean;
type NullLiteral = null;
type Key = StringLiteral | NumericLiteral;
type Tuple = [key: Key, value: Json];

let LineSpace = 
  <T0>():
  Rule<T0> =>
  $.applyL
  (Plus(Char(" \t")()) as Rule<T0>)
  (LineSpace => Rename(alias('LineSpace'))(LineSpace)); 
let Space =
  <T0>():
  Rule<T0> =>
  $.applyL
  (Plus(Char(" \t\n\r")()) as Rule<T0>)
  (Space => Rename(alias('Space'))(Space));

let Json: Rule<T.Any, Json> =
  Y(Json => {
    let Keyword = (function () {
      let keywordMap = {'true': true, 'false': false, 'null': null};
      return 0 || (
      <T0>():
      Rule<T0, BooleanLiteral | NullLiteral> =>
      $.applyL
      (Any(Constant("true")<T0>(), Constant("false")<T0>(), Constant("null")<T0>()))
      ($.applyR(Keyword => (
        Capture(Keyword, (text, state) => {
          if ($.T.Object.hasKey(keywordMap, text)) {
            return keywordMap[text];
          }
          throw new Error();
        })
      )))
      (Keyword => Rename(alias('Keyword'))(Keyword)));
    })();
    let BooleanLiteralUnionNullLiteral = Keyword;
    let StringLiteral =
      <T0>():
      Rule<T0, StringLiteral> =>
      Rename(alias('StringLiteral'))(
        Y(StringLiteral => {
          let controlCharMap = {
            "b": "\b",
            "f": "\f",
            "n": "\n",
            "r": "\r",
            "t": "\t"
          };
          let Content = 
            (quote: string): 
            Rule<StringLiteral> =>
            Rename(alias('StringContent'))(
              Y(Content => {
                let AnyChar =
                  Capture(
                    NotChar(quote + "\\")<StringLiteral>(),
                    (text, state) => state + text
                  );
                AnyChar = Rename(alias('AnyChar'))(AnyChar);
                let ControlChar =
                  All(
                    Char("\\")<StringLiteral>(),
                    Capture(
                      NotChar('')<StringLiteral>(),
                      (text, state) => state + (controlCharMap[text] || text)
                    )
                  );
                ControlChar = Rename(alias('ControlChar'))(ControlChar)
                let AllChar = Any(AnyChar, ControlChar);
                return 0 ||
                Any(All(AllChar, Content), AllChar);
              })
            );
          let SingleQuotedString =
            <T0>():
            Rule<T0, StringLiteral> =>
            $.applyL
            (Before(
              All(Char("'")<StringLiteral>(), Optional(Content("'")), Char("'")<StringLiteral>()), 
              () => '' as StringLiteral
            ) as Rule<T0, StringLiteral>)
            (SingleQuotedString => Rename(alias('SingleQuotedString'))(SingleQuotedString));
          let DoubleQuotedString =
            <T0>():
            Rule<T0, StringLiteral> =>
            $.applyL
            (Before(
              All(Char('"')<StringLiteral>(), Optional(Content('"')), Char('"')<StringLiteral>()), 
              () => '' as StringLiteral
            ) as Rule<T0, StringLiteral>)
            (DoubleQuotedString => Rename(alias('DoubleQuotedString'))(DoubleQuotedString));
          return 0 ||
          Any(SingleQuotedString<T0>(), DoubleQuotedString<T0>());
        })
      );
    let Identifier = 
      <T0>():
      Rule<T0, StringLiteral> =>
      Rename(alias('Identifier'))(
        Y(Identifier => {
          let Content: Rule<StringLiteral> = 
            Rename(alias('IdentifierContent'))(
              Y(Content => {
                let AnyChar = (
                  Capture(
                    NotChar(`: "'`)<StringLiteral>(),
                    (text, state) => text + state
                  )
                );
                return Any(All(AnyChar, Content), AnyChar);
              })
            );
          return 0 ||
          Before(Content, () => '');
        })
      );
    let NumericLiteral = 
      <T0>():
      Rule<T0, NumericLiteral> =>
      Rename(alias('NumericLiteral'))(
        Y(NumericLiteral => {
          let Zero = Char("0");
          let Digit19 = Char("123456789");
          let Digit = Char("1234567890");
          let Sign = Char("+-");
          let Exp = Char("eE");
          let Digits =
            <T0>():
            Rule<T0> =>
            Y(Digits => (
              Any(All(Digit<T0>(), Digits), Digit<T0>())
            ));
          let Integer = <T0>() => Any(Zero<T0>(), All(Digit19<T0>(), Optional(Digits<T0>())));
          let Exponent = <T0>() => All(Exp<T0>(), Optional(Sign<T0>()), Digits<T0>());
          let Floating = <T0>() => All(Char(".")<T0>(), Digits<T0>(), Optional(Exponent<T0>()));
          let Unsigned = <T0>() => All(Integer<T0>(), Optional(Floating<T0>()));
          return 0 ||
          Capture(
            All(Optional(Sign()), Unsigned()),
            (text, state) => eval("(" + text + ")") as NumericLiteral
          );
        })
      );
    let ObjectLiteral = 
      <T0>():
      Rule<T0, ObjectLiteral> =>
      Rename(alias('ObjectLiteral'))(
        Y(ObjectLiteral => {
          let Tuple = 
            <T0>():
            Rule<T0, Tuple> =>
            Rename(alias('Tuple'))(
              Before(
                All(
                  After(
                    Any(StringLiteral<Tuple>(), NumericLiteral<Tuple>(), Identifier<Tuple>()), 
                    (tuple, key) => (tuple[0] = key, tuple)
                  ),
                  Char(':')(),
                  After(
                    Json as Rule<Tuple, Json>, 
                    (tuple, value) => (tuple[1] = value, tuple)
                  )
                ),
                () => [$.placeholder(), $.placeholder()] as Tuple
              )
            );
          let Tuples: Rule<ObjectLiteral, ObjectLiteral> =
            Rename(alias('Tuples'))(
              Y(Tuples => {
                let Seq =
                  After(
                    Tuple<ObjectLiteral>(),
                    (obj, [key, value]) => (obj[key] = value, obj)
                  );
                return Any(All(Seq, Char(',')(), Tuples), Seq);
              })
            );
          return 0 ||
          Before(
            All(Char('{')<ObjectLiteral>(), Optional(Tuples), Char('}')<ObjectLiteral>()),
            () => ({} as ObjectLiteral)
          );
        })
      );
    let ArrayLiteral =
      <T0 >():
      Rule<T0, ArrayLiteral> =>
      Rename(alias('ArrayLiteral'))(
        Y(ArrayLiteral => {
          let Seq: Rule<ArrayLiteral> =
            Rename(alias('ArrayLiteralElementList'))(
              Y(Seq => {
                let Item = After(Json as Rule<ArrayLiteral, Json>, (array, value) => array.concat([value]));
                return 0 ||
                Any(All(Item, Char(',')(), Seq), Item);
              })
            );
          return 0 ||
          Before(
            All(
              Char('[')<ArrayLiteral>(),
              Optional(Seq),
              Optional(Char(',')<ArrayLiteral>()),
              Char(']')<ArrayLiteral>()
            ),
            () => [] as ArrayLiteral
          );
        })
      );
    
    return 0 ||
    Any(BooleanLiteralUnionNullLiteral(), StringLiteral(), NumericLiteral(), ArrayLiteral(), ObjectLiteral());
});
Json = GlobalIgnore(Space())(Json);

export {Json}
export default Json;