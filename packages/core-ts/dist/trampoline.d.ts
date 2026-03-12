declare namespace $Trampoline {
    type Rec = <AS extends any[], B>(f: (..._: AS) => StateLike<B>, ..._: AS) => State<B>;
    interface State<T> {
        rec: Rec;
        thunk: () => StateLike<T>;
    }
    type StateLike<T> = T | State<T>;
    type Cont<T> = (acc: T) => StateLike<T>;
}
type StateLike<T> = $Trampoline.StateLike<T>;
declare let $trampoline: <AS extends any[], B>(f: (s: (...as: AS) => StateLike<B>, ...as: AS) => StateLike<B>) => (...as: AS) => B;
declare let $trampoline_: <B>() => <AS extends any[]>(f: (...as: AS) => (s: (...as: AS) => StateLike<B>) => StateLike<B>) => (...as: AS) => B;
export { $Trampoline, $trampoline_, $trampoline, };
