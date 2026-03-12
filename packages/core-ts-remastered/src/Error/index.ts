class AbstractMethodError extends Error {
  constructor() {
    super('This abstract method has to be defined.');
  }
}

export {
  AbstractMethodError as AbstractMethod
}