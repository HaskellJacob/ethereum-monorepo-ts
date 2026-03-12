import * as $ from 'lib/common'

interface X<A> {
	(x: X<A>): A;
}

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
import Rec = Trampoline.Rec;
import State = Trampoline.State;
import StateLike = Trampoline.StateLike;
import Cont = Trampoline.Cont;

let trampoline: 
  <AS extends any[], B>(f: (s: (...as: AS) => StateLike<B>, ...as: AS) => StateLike<B>) => 
  (...as: AS) => 
  B;
trampoline = (
  <AS extends any[], B>(f: (s: (...as: AS) => StateLike<B>, ...as: AS) => StateLike<B>) => 
  (...as: AS) =>
  $.applyL
  ((x => x(x))(
    $.create<X<(...as: AS) => StateLike<B>>>(x => (...as) => (
      ((s = (...as: AS) => x(x)(...as)) => (
        rec(() => f(s, ...as))
      ))()
    ))
  ))
  ($.applyR(s => s(...as)))
  (state => {
    while (isState<B>(state)) {
      state = state.thunk();
    }
    return state;
  })
)

let trampoline_: 
  <B>() => 
  <AS extends any[]>(f: (...as: AS) => (s: (...as: AS) => StateLike<B>) => StateLike<B>) => 
  (...as: AS) => 
  B;
trampoline_ = (
  <B>() => 
  <AS extends any[]>(f: (...as: AS) => (s: (...as: AS) => StateLike<B>) => StateLike<B>) => 
  (...as: AS) => 
  $.applyL
  ((x => x(x))(
    $.create<X<(...as: AS) => StateLike<B>>>(x => (...as) => (
      ((s = (...as: AS) => x(x)(...as)) => (
        rec(() => f(...as)(s))
      ))()
    ))
  ))
  ($.applyR(s => s(...as)))
  (state => {
    while (isState<B>(state)) {
      state = state.thunk();
    }
    return state;
  })
);

let contTrampoline: 
  <AS extends any[], B>(f: (cont: Cont<B>, acc: B, ...as: AS) => (s: (cont: Cont<B>, acc: B, ...as: AS) => StateLike<B>) => StateLike<B>) => 
  (cont: Cont<B>, acc: B, ...as: AS) => 
  B;
contTrampoline = (
  <AS extends any[], B>(f: (cont: Cont<B>, acc: B, ...as: AS) => (s: (cont: Cont<B>, acc: B, ...as: AS) => StateLike<B>) => StateLike<B>) => 
  (cont: Cont<B>, acc: B, ...as: AS) => 
  trampoline_<B>()<[...[Cont<B>, B], ...AS]>(f)(cont, acc, ...as)
);

let contTrampoline_: <B>() => <AS extends [...any[], ...[cont: Cont<B>]]>(f: (...as: AS) => (s: (...as: AS) => StateLike<B>) => StateLike<B>) => (...as: AS) => B = (
  <B>() => <AS extends [...any[], ...[cont: Cont<B>]]>(f: (...as: AS) => (s: (...as: AS) => StateLike<B>) => StateLike<B>) => (...as: AS) => (
    trampoline_<B>()<AS>(f)(...as)
  )
);

export {
  Trampoline,
  trampoline_,
  trampoline,
}