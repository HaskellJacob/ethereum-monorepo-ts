import {
  TG,
} from 'lib'

let TransactionPayloadTypeGuard = TG.Object({
  "tx": TG.String,
  "user_id": TG.String,
  "user_name": TG.String,
  "user_email": TG.String,
  "status": TG.Union(
    TG.String._('new'),
    TG.String._('pending'),
    TG.String._('order_scheduled'),
    TG.String._('paid'),
  ),
  "time": TG.String,
  a: TG.Number._(0)
});
declare module 'lib' {
  namespace TG {
    let TransactionPayload: typeof TransactionPayloadTypeGuard;
  }
}
TG.TransactionPayload = TransactionPayloadTypeGuard;

console.log(`${TG.TransactionPayload}`);