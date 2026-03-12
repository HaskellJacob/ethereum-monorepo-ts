import {
  Rule,
} from './parser'
import {Y} from './Y'
import {
  T,
  TP,
  $create,
  $placeholder,
} from 'lib'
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

let JSON: <T0 = any>() => Rule<T0, JSON>;
JSON = (
  () => 
  Y<Rule<any, JSON>>(JSON => {
    let LineSpace = <T0 = any>() => Plus(Char<T0>(" \t"));
    let Space = <T0 = any>() => Plus(Char<T0>(" \t\n\r"));

    let keywordMap = {'true': true, 'false': false, 'null':null};
    let Keyword = <T0 = any>() => (
      Capture(
        Any(Constant<T0>("true"), Constant<T0>("false"), Constant<T0>("null")),
        (text, state) => {
          if (TP.Object.ownKey(keywordMap, text)) {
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
        type Tuple = [key: Key, value: JSON];
        let Tuple: <T0 = any>() => Rule<T0, Tuple>;
        Tuple = () => (
          Before(
            All(
              After(Any(StringLiteral<Tuple>(), NumericLiteral<Tuple>(), Identifier<Tuple>()), (tuple, key) => (tuple[0] = key, tuple)),
              Char(':'),
              After(JSON as Rule<Tuple, JSON>, (tuple, value) => (tuple[1] = value, tuple))
            ),
            () => [$placeholder(), $placeholder()] as Tuple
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
          let Item = After(JSON as Rule<ArrayLiteral, JSON>, (array, value) => array.concat([value]));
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
    
    let Grammar: typeof JSON = (
      GlobalIgnore(Space())(
        Any(BooleanLiteralUnionNullLiteral(), StringLiteral(), NumericLiteral(), ArrayLiteral(), ObjectLiteral())
      )
    );
    return Grammar;
  })
);

type Type<T> = T;
interface ObjectLiteral {
  [key: StringLiteral | NumericLiteral]: JSON;
}
type Literal = NumericLiteral | StringLiteral | BooleanLiteral | NullLiteral;
interface ArrayLiteral extends Type<JSON[]> {}
type JSON = Literal | ArrayLiteral | ObjectLiteral;
type StringLiteral = string;
type NumericLiteral = number;
type BooleanLiteral = boolean;
type NullLiteral = null;

export {JSON}