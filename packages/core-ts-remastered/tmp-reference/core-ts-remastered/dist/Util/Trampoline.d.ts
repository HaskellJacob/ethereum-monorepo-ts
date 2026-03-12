declare namespace Trampoline {
    type Rec = <AS extends any[], B>(f: (..._: AS) => StateLike<B>, ..._: AS) => State<B>;
    interface State<T> {
        rec: Rec;
        thunk: () => StateLike<T>;
    }
    type StateLike<T> = T | State<T>;
    type Cont<T> = (acc: T) => StateLike<T>;
}
declare type StateLike<T> = Trampoline.StateLike<T>;
declare type Cont<T> = Trampoline.Cont<T>;
declare let trampoline_: <AS extends any[], B>(f: (s: (...as: AS) => StateLike<B>, ...as: AS) => StateLike<B>) => (...as: AS) => B;
declare let trampoline: <B>() => <AS extends any[]>(f: (...as: AS) => (s: (...as: AS) => StateLike<B>) => StateLike<B>) => (...as: AS) => B;
declare let contTrampoline: <AS extends any[], B>(f: (cont: Cont<B>, acc: B, ...as: AS) => (s: (cont: Cont<B>, acc: B, ...as: AS) => StateLike<B>) => StateLike<B>) => (cont: Cont<B>, acc: B, ...as: AS) => B;
export { Trampoline, trampoline_, trampoline, contTrampoline, };
