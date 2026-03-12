import Rule from 'lib/StringParser/Rule'
import {Y} from 'lib/Y'
import {
  T,
  $,
} from '@packages/core'

let {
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
} = Rule;

let Json: <T0 = any>() => Rule<T0, Json>;
Json = (
  () => 
  Y<Rule<any, Json>>(Json => {
    let LineSpace = <T0 = any>() => Plus(Char<T0>(" \t"));
    let Space = <T0 = any>() => Plus(Char<T0>(" \t\n\r"));

    let keywordMap = {'true': true, 'false': false, 'null':null};
    let Keyword = <T0 = any>() => (
      Capture(
        Any(Constant<T0>("true"), Constant<T0>("false"), Constant<T0>("null")),
        (text, state) => {
          if ($.T.Object.hasKey(keywordMap, text)) {
            return keywordMap[text];
          }
          throw new Error();
        }
      )
    );
    let BooleanLiteralUnionNullLiteral = Keyword;

    let StringLiteral: <T0 = any>() => Rule<T0, StringLiteral>;
    StringLiteral = (
      () => 
      Y(StringLiteral => {
        let controlCharMap = {
          "b": "\b",
          "f": "\f",
          "n": "\n",
          "r": "\r",
          "t": "\t"
        };

        let Content: (quote: string) => Rule<StringLiteral>;
        Content = (
          quote =>
          Y(Content => {
            let AnyChar = (
              Capture(
                NotChar<StringLiteral>(quote + "\\"),
                (text, state) => state + text
              )
            );
            let ControlChar = (
              All(
                Char<StringLiteral>("\\"),
                Capture(
                  NotChar<StringLiteral>(''),
                  (text, state) => state + (controlCharMap[text] || text)
                )
              )
            );
            let AllChar = Any(AnyChar, ControlChar);
            return Any(All(AllChar, Content), AllChar);
          })
        );

        let SingleQuotedString: Rule<any, StringLiteral> = (
          Before(
            All(Char("'"), Optional(Content("'")), Char("'")), 
            () => '' as StringLiteral
          )
        );
        let DoubleQuotedString: Rule<any, StringLiteral> = (
          Before(
            All(Char('"'), Optional(Content('"')), Char('"')), 
            () => '' as StringLiteral
          )
        );
        StringLiteral = Any(SingleQuotedString, DoubleQuotedString);
        return StringLiteral;
      })
    );

    let Identifier: <T0 = any>() => Rule<T0, StringLiteral>;
    Identifier = (
      () => 
      Y(Identifier => {
        let Content: Rule<StringLiteral>;
        Content = Y(Content => {
          let AnyChar = (
            Capture(
              NotChar<StringLiteral>(`: "'`),
              (text, state) => text + state
            )
          );
          return Any(All(AnyChar, Content), AnyChar);
        });
        Identifier = Before(Content, () => '')
        return Identifier;
      })
    );

    let ObjectLiteral: <T0 = any>() => Rule<T0, ObjectLiteral>;
    ObjectLiteral = (
      () => 
      Y(ObjectLiteral => {
        type Key = StringLiteral | NumericLiteral;
        type Tuple = [key: Key, value: Json];
        let Tuple: <T0 = any>() => Rule<T0, Tuple>;
        Tuple = () => (
          Before(
            All(
              After(Any(StringLiteral<Tuple>(), NumericLiteral<Tuple>(), Identifier<Tuple>()), (tuple, key) => (tuple[0] = key, tuple)),
              Char(':'),
              After(Json as Rule<Tuple, Json>, (tuple, value) => (tuple[1] = value, tuple))
            ),
            () => [$.placeholder(), $.placeholder()] as Tuple
          )
        );
        let Tuples: Rule<ObjectLiteral, ObjectLiteral>;
        Tuples = Y(Tuples => {
          let Seq = (
            After(
              Tuple<ObjectLiteral>(),
              (obj, [key, value]) => (obj[key] = value, obj)
            )
          );
          return Any(All(Seq, Char(','), Tuples), Seq);
        });
        ObjectLiteral = (
          Before(
            All(Char('{'), Optional(Tuples), Char('}')),
            () => ({} as ObjectLiteral)
          )
        );
        return ObjectLiteral;
      })
    );

    let ArrayLiteral: <T0 = any>() => Rule<T0, ArrayLiteral>;
    ArrayLiteral = (
      () => 
      Y(ArrayLiteral => {
        let Seq: Rule<ArrayLiteral, ArrayLiteral>;
        Seq = Y(Seq => {
          let Item = After(Json as Rule<ArrayLiteral, Json>, (array, value) => array.concat([value]));
          let Ret: typeof Seq = Any(All(Item, Char(','), Seq), Item);
          return Ret;
        })
        ArrayLiteral = (
          Before(
            All(
              Char('['),
              Optional(Seq),
              Optional(Char(',')),
              Char(']')
            ),
            () => [] as ArrayLiteral
          )
        );
        return ArrayLiteral;
      })
    );

    let NumericLiteral: <T0 = any>() => Rule<T0, NumericLiteral>;
    NumericLiteral = (
      () => 
      Y(NumericLiteral => {
        let Zero = <T0 = any>() => Char<T0>("0");
        let Digit19 = <T0 = any>() => Char<T0>("123456789");
        let Digit = <T0 = any>() => Char<T0>("1234567890");
        let Sign = <T0 = any>() => Char<T0>("+-");
        let Exp = <T0 = any>() => Char<T0>("eE");
        let Digits: <T0 = any>() => Rule<T0>;
        Digits = (
          <T0>() => 
          Y<Rule<T0>>(Digits => (
            Any(All(Digit<T0>(), Digits), Digit<T0>())
          ))
        );
        let Integer: <T0 = any>() => Rule<T0>;
        Integer = <T0>() => Any(Zero<T0>(), All(Digit19<T0>(), Optional(Digits<T0>())));
        let Exponent: <T0 = any>() => Rule<T0>;
        Exponent = <T0>() => All(Exp<T0>(), Optional(Sign<T0>()), Digits<T0>());
        let Floating: <T0 = any>() => Rule<T0>;
        Floating = <T0>() => All(Char<T0>("."), Digits<T0>(), Optional(Exponent<T0>()));
        let Unsigned: <T0 = any>() => Rule<T0>;
        Unsigned = <T0>() => All(Integer<T0>(), Optional(Floating<T0>()));
        NumericLiteral =(
          Capture(
            All(Optional(Sign()), Unsigned()),
            (text, state) => eval("(" + text + ")") as NumericLiteral
          )
        );
        return NumericLiteral;
      })
    );
    
    let Grammar: typeof Json = (
      GlobalIgnore(Space())(
        Any(BooleanLiteralUnionNullLiteral(), StringLiteral(), NumericLiteral(), ArrayLiteral(), ObjectLiteral())
      )
    );
    return Grammar;
  })
);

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

export {Json}
export default Json