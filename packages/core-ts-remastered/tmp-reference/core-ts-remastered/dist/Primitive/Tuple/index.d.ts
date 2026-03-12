declare let TupleAlias: (<TTuple extends any[]>(...tuple: TTuple) => TTuple) & {
    splitLast: <TTuple_1 extends any[]>(tuple: TTuple_1) => TTuple_1 extends [...infer THeads, infer TLast] ? [heads: THeads, last: TLast] : never;
};
export { TupleAlias as Tuple };
