declare let TransactionPayloadTypeGuard: import("lib/type-guard/type").TypeGuard<{
    tx: import("lib/type/String").String<string>;
    user_id: import("lib/type/String").String<string>;
    user_name: import("lib/type/String").String<string>;
    user_email: import("lib/type/String").String<string>;
    status: import("lib/type/String").String<"new"> | import("lib/type/String").String<"pending"> | import("lib/type/String").String<"order_scheduled"> | import("lib/type/String").String<"paid">;
    time: import("lib/type/String").String<string>;
    a: import("lib/type/Number").Number<0>;
}>;
declare module 'lib' {
    namespace TG {
        let TransactionPayload: typeof TransactionPayloadTypeGuard;
    }
}
export {};
