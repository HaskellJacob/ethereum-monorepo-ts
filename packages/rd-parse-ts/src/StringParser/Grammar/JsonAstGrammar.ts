import Rule from 'lib/StringParser/Rule'
import {Y} from 'lib/Y'
import _Ast from 'lib/Ast'
import {
  T,
  $,
} from '@packages/core'

export import Ast = _Ast.Json;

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

let Json: <T0 = T.Any>() => Rule<T0, Ast.Json>;
Json = (
  () =>
  Y<Rule<T.Any, Ast.Json>>(Json => {
    let LineSpace = <T0 = T.Any>() => Plus(Char<T0>(" \t"));
    let Space = <T0 = T.Any>() => Plus(Char<T0>(" \t\n\r"));

    let keywordMap = {'true': true, 'false': false, 'null': null};
    let Keyword: <T0 = any>() => Rule<T0, Ast.BooleanLiteral | Ast.NullLiteral>;
    Keyword = <T0 = any>() => (
      Capture(
        Any(Constant<T0>("true"), Constant<T0>("false"), Constant<T0>("null")),
        (text, state) => {
          if ($.T.Object.hasKey(keywordMap, text)) {
            if (text === 'null') {
              return Ast.NullLiteral(keywordMap[text])
            } else {
              return Ast.BooleanLiteral(keywordMap[text])
            }
          }
          throw new Error();
        }
      )
    );
    let BooleanLiteralUnionNullLiteral = Keyword;

    let StringLiteral: <T0 = any>() => Rule<T0, Ast.StringLiteral>;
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

        let Content: (quote: string) => Rule<Ast.StringLiteral>;
        Content = (
          quote =>
          Y(Content => {
            let AnyChar = (
              Capture(
                NotChar<Ast.StringLiteral>(quote + "\\"),
                (text, state) => Ast.StringLiteral(state.value + text)
              )
            );
            let ControlChar = (
              All(
                Char<Ast.StringLiteral>("\\"),
                Capture(
                  NotChar<Ast.StringLiteral>(''),
                  (text, state) => Ast.StringLiteral(state.value + (controlCharMap[text] || text))
                )
              )
            );
            let AllChar = Any(AnyChar, ControlChar);
            return Any(All(AllChar, Content), AllChar);
          })
        );

        let SingleQuotedString: Rule<any, Ast.StringLiteral> = (
          Before(
            All(Char("'"), Optional(Content("'")), Char("'")), 
            () => Ast.StringLiteral('')
          )
        );
        let DoubleQuotedString: Rule<any, Ast.StringLiteral> = (
          Before(
            All(Char('"'), Optional(Content('"')), Char('"')), 
            () => Ast.StringLiteral('')
          )
        );
        StringLiteral = Any(SingleQuotedString, DoubleQuotedString);
        return StringLiteral;
      })
    );

    let Identifier: <T0 = any>() => Rule<T0, Ast.Identifier>;
    Identifier = (
      () => 
      Y(Identifier => {
        let Content: Rule<Ast.Identifier>;
        Content = Y(Content => {
          let AnyChar = (
            Capture(
              NotChar<Ast.Identifier>(`: "'`),
              (text, state) => Ast.Identifier(Ast.StringLiteral(state.name.value + text))
            )
          );
          return Any(All(AnyChar, Content), AnyChar);
        });
        Identifier = Before(Content, () => Ast.Identifier(Ast.StringLiteral('')))
        return Identifier;
      })
    );

    let ObjectLiteral: <T0 = any>() => Rule<T0, Ast.ObjectLiteral>;
    ObjectLiteral = (
      () => 
      Y(ObjectLiteral => {
        let Property: <T0 = any>() => Rule<T0, Ast.Property>;
        Property = () => (
          Before(
            All(
              After(Any(StringLiteral<Ast.Property>(), NumericLiteral<Ast.Property>(), Identifier<Ast.Property>()), (prop, key) => (prop.key = key, prop)),
              Char(':'),
              After(Json as Rule<Ast.Property, Ast.Json>, (prop, value) => (prop.value = value, prop))
            ),
            () => Ast.Property($.placeholder(), $.placeholder())
          )
        );
        let Properties: Rule<Ast.ObjectLiteral, Ast.ObjectLiteral>;
        Properties = Y(Properties => {
          let Seq = (
            After(
              Property<Ast.ObjectLiteral>(),
              (obj, {key, value}) => (obj.properties.push(Ast.Property(key, value)), obj)
            )
          );
          return Any(All(Seq, Char(','), Properties), Seq);
        });
        ObjectLiteral = (
          Before(
            All(Char('{'), Optional(Properties), Char('}')),
            () => Ast.ObjectLiteral([])
          )
        );
        return ObjectLiteral;
      })
    );

    let ArrayLiteral: <T0 = any>() => Rule<T0, Ast.ArrayLiteral>;
    ArrayLiteral = (
      () => 
      Y(ArrayLiteral => {
        let Seq: Rule<Ast.ArrayLiteral, Ast.ArrayLiteral>;
        Seq = Y(Seq => {
          let Item = After(Json as Rule<Ast.ArrayLiteral, Ast.Json>, (array, value) => Ast.ArrayLiteral(array.values.concat([value])));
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
            () => Ast.ArrayLiteral([])
          )
        );
        return ArrayLiteral;
      })
    );

    let NumericLiteral: <T0 = any>() => Rule<T0, Ast.NumericLiteral>;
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
            (text, state) => Ast.NumericLiteral(eval("(" + text + ")"))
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

export {Json as JsonAst}
export default Json