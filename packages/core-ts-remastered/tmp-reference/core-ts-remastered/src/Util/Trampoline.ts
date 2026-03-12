import {
  create,
  apply,
  apply_,
  X,
} from 'lib/Util/Common'

let rec: Rec = (f, ...as) => ({
	rec,
	thunk: () => f(...as),
});
let isState = <T>(state: any): state is State<T> => typeof state !== 'undefined' && state !== null && state.rec === rec;

declare namespace Trampoline {
  type Rec = <AS extends any[], B>(f: (..._: AS) => StateLike<B>, ..._: AS) => State<B>;

  interface State<T> {
		rec: Rec;
		thunk: () => StateLike<T>;
	}

  type StateLike<T> = T | State<T>;

  type Cont<T> = (acc: T) => StateLike<T>;
}
type Rec = Trampoline.Rec;
type State<T> = Trampoline.State<T>;
type StateLike<T> = Trampoline.StateLike<T>;
type Cont<T> = Trampoline.Cont<T>;

let trampoline_: <AS extends any[], B>(f: (s: (...as: AS) => StateLike<B>, ...as: AS) => StateLike<B>) => (...as: AS) => B = (
  <AS extends any[], B>(f: (s: (...as: AS) => StateLike<B>, ...as: AS) => StateLike<B>) => (...as: AS) => (
    apply(
      (x => x(x))(
        create<X<(...as: AS) => StateLike<B>>>(x => (...as) => (
          ((s = (...as: AS) => x(x)(...as)) => (
            rec(() => f(s, ...as))
          ))()
        ))
      )
    )
    (apply_(s => s(...as)))
    (state => {
      while (isState<B>(state)) {
        state = state.thunk();
      }
      return state;
    })
  )
);

let trampoline: <B>() => <AS extends any[]>(f: (...as: AS) => (s: (...as: AS) => StateLike<B>) => StateLike<B>) => (...as: AS) => B = (
  <B>() => <AS extends any[]>(f: (...as: AS) => (s: (...as: AS) => StateLike<B>) => StateLike<B>) => (...as: AS) => (
    apply(
      (x => x(x))(
        create<X<(...as: AS) => StateLike<B>>>(x => (...as) => (
          ((s = (...as: AS) => x(x)(...as)) => (
            rec(() => f(...as)(s))
          ))()
        ))
      )
    )
    (apply_(s => s(...as)))
    (state => {
      while (isState<B>(state)) {
        state = state.thunk();
      }
      return state;
    })
  )
);

let contTrampoline: <AS extends any[], B>(f: (cont: Cont<B>, acc: B, ...as: AS) => (s: (cont: Cont<B>, acc: B, ...as: AS) => StateLike<B>) => StateLike<B>) => (cont: Cont<B>, acc: B, ...as: AS) => B = (
  <AS extends any[], B>(f: (cont: Cont<B>, acc: B, ...as: AS) => (s: (cont: Cont<B>, acc: B, ...as: AS) => StateLike<B>) => StateLike<B>) => (cont: Cont<B>, acc: B, ...as: AS) => (
    trampoline<B>()<[...[Cont<B>, B], ...AS]>(f)(cont, acc, ...as)
  )
);

let contTrampoline_: <B>() => <AS extends [...any[], ...[cont: Cont<B>]]>(f: (...as: AS) => (s: (...as: AS) => StateLike<B>) => StateLike<B>) => (...as: AS) => B = (
  <B>() => <AS extends [...any[], ...[cont: Cont<B>]]>(f: (...as: AS) => (s: (...as: AS) => StateLike<B>) => StateLike<B>) => (...as: AS) => (
    trampoline<B>()<AS>(f)(...as)
  )
);

export {
  Trampoline,
  trampoline_,
  trampoline,
  contTrampoline,
}