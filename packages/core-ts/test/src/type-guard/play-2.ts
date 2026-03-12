import {
  T,
  TG,
} from 'lib'

type Person = {
  name: T.String;
  children?: Person[];
}
let Person: TG.TypeGuard<Person>;
Person = TG.Lazy('Person', {
  name: () => TG.String,
  children: () => TG.Optional(TG.Array(Person))
}, 15);

console.log(`${Person}`)