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

let JSON: <T0 = T.Any>() => Rule<T0, JSON>;
JSON = (
  () =>
  Y<Rule<T.Any, JSON>>(JSON => {
    let LineSpace = <T0 = T.Any>() => Plus(Char<T0>(" \t"));
    let Space = <T0 = T.Any>() => Plus(Char<T0>(" \t\n\r"));

    let keywordMap = {'true': true, 'false': false, 'null': null};
    let Keyword: <T0 = any>() => Rule<T0, BooleanLiteral | NullLiteral>;
    Keyword = <T0 = any>() => (
      Capture(
        Any(Constant<T0>("true"), Constant<T0>("false"), Constant<T0>("null")),
        (text, state) => {
          if (TP.Object.ownKey(keywordMap, text)) {
            if (text === 'null') {
              return newNullLiteral(keywordMap[text])
            } else {
              return newBooleanLiteral(keywordMap[text])
            }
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
                (text, state) => newStringLiteral(state.value + text)
              )
            );
            let ControlChar = (
              All(
                Char<StringLiteral>("\\"),
                Capture(
                  NotChar<StringLiteral>(''),
                  (text, state) => newStringLiteral(state.value + (controlCharMap[text] || text))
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
            () => newStringLiteral('')
          )
        );
        let DoubleQuotedString: Rule<any, StringLiteral> = (
          Before(
            All(Char('"'), Optional(Content('"')), Char('"')), 
            () => newStringLiteral('')
          )
        );
        StringLiteral = Any(SingleQuotedString, DoubleQuotedString);
        return StringLiteral;
      })
    );

    let Identifier: <T0 = any>() => Rule<T0, Identifier>;
    Identifier = (
      () => 
      Y(Identifier => {
        let Content: Rule<Identifier>;
        Content = Y(Content => {
          let AnyChar = (
            Capture(
              NotChar<Identifier>(`: "'`),
              (text, state) => newIdentifier(newStringLiteral(state.name.value + text))
            )
          );
          return Any(All(AnyChar, Content), AnyChar);
        });
        Identifier = Before(Content, () => newIdentifier(newStringLiteral('')))
        return Identifier;
      })
    );

    let ObjectLiteral: <T0 = any>() => Rule<T0, ObjectLiteral>;
    ObjectLiteral = (
      () => 
      Y(ObjectLiteral => {
        let Property: <T0 = any>() => Rule<T0, Property>;
        Property = () => (
          Before(
            All(
              After(Any(StringLiteral<Property>(), NumericLiteral<Property>(), Identifier<Property>()), (prop, key) => (prop.key = key, prop)),
              Char(':'),
              After(JSON as Rule<Property, JSON>, (prop, value) => (prop.value = value, prop))
            ),
            () => newProperty($placeholder(), $placeholder())
          )
        );
        let Properties: Rule<ObjectLiteral, ObjectLiteral>;
        Properties = Y(Properties => {
          let Seq = (
            After(
              Property<ObjectLiteral>(),
              (obj, {key, value}) => (obj.properties.push(newProperty(key, value)), obj)
            )
          );
          return Any(All(Seq, Char(','), Properties), Seq);
        });
        ObjectLiteral = (
          Before(
            All(Char('{'), Optional(Properties), Char('}')),
            () => newObjectLiteral([])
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
          let Item = After(JSON as Rule<ArrayLiteral, JSON>, (array, value) => newArrayLiteral(array.values.concat([value])));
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
            () => newArrayLiteral([])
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
            (text, state) => newNumericLiteral(eval("(" + text + ")"))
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

interface StringLiteral {
  type: 'StringLiteral';
  value: T.String;
}
interface NumericLiteral {
  type: 'NumericLiteral';
  value: T.Number;
}
interface BooleanLiteral {
  type: 'BooleanLiteral';
  value: T.Bool;
}
interface NullLiteral {
  type: 'NullLiteral';
  value: T.Null;
}
type Literal = StringLiteral | NumericLiteral | BooleanLiteral | NullLiteral;
type JSON = Literal | ArrayLiteral | ObjectLiteral;
interface ArrayLiteral {
  type: 'ArrayLiteral';
  values: JSON[];
}
interface ObjectLiteral {
  type: 'ObjectLiteral';
  properties: Property[];
}
interface Identifier {
  type: 'Identifier';
  name: StringLiteral;
}
type PropertyKey = StringLiteral | NumericLiteral | Identifier;
interface Property {
  type: 'Property';
  key: PropertyKey;
  value: JSON;
}

let newStringLiteral = (value: T.String): StringLiteral => ({
  type: 'StringLiteral',
  value,
});
let newNumericLiteral = (value: T.Number): NumericLiteral => ({
  type: 'NumericLiteral',
  value,
});
let newBooleanLiteral = (value: T.Bool): BooleanLiteral => ({
  type: 'BooleanLiteral',
  value,
});
let newNullLiteral = (value: T.Null): NullLiteral => ({
  type: 'NullLiteral',
  value,
});
let newArrayLiteral = (values: JSON[]): ArrayLiteral => ({
  type: 'ArrayLiteral',
  values,
});
let newObjectLiteral = (properties: Property[]): ObjectLiteral => ({
  type: 'ObjectLiteral',
  properties,
});
let newIdentifier = (name: StringLiteral): Identifier => ({
  type: 'Identifier',
  name,
});
let newProperty = (key: PropertyKey, value: JSON): Property => ({
  type: 'Property',
  key,
  value,
});

export {
  JSON,
  JSON as JSONGrammar,
}