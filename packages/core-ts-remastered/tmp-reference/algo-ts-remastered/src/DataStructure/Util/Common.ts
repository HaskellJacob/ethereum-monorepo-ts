let listMethods: <TDataStructure>() => <TMethods extends (keyof TDataStructure)[]>(...methods: TMethods) => TMethods = (
  () => (...methods) => methods
);

export {
  listMethods,
}