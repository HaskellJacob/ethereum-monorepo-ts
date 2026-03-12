import * as V from '@packages/core/validator';
interface MessageSignature {
    message: V.String;
    messageDigest: V.String;
}
declare let encodeJson: (delimiter?: V.String, keyValueMerger?: (key: V.String, stringifiedValue: V.String) => V.String) => (json: object) => V.String;
declare let signJson: (sign: (message: V.String) => MessageSignature) => (delimiter?: V.String, keyValueMerger?: (key: V.String, stringifiedValue: V.String) => V.String) => (json: object) => MessageSignature;
interface JsonSigner<TSigner> {
    sign: (this: TSigner, json: object) => MessageSignature;
    signingKey: V.String;
    delimiter: V.String;
    keyValueMerger: (key: V.String, stringifiedValue: V.String) => V.String;
}
declare namespace JsonSigner {
    interface Constructor<TSigner extends JsonSigner<TSigner>> {
        new (signingKey: V.String, delimiter?: V.String, keyValueMerger?: (key: V.String, stringifiedValue: V.String) => V.String): TSigner;
    }
}
interface JsonSignerHMAC_SHA256 extends JsonSigner<JsonSignerHMAC_SHA256> {
}
declare namespace JsonSignerHMAC_SHA256 {
    interface Constructor extends JsonSigner.Constructor<JsonSignerHMAC_SHA256> {
    }
}
declare let JsonSignerHMAC_SHA256: JsonSignerHMAC_SHA256.Constructor;
export { MessageSignature, encodeJson, signJson, JsonSigner, JsonSignerHMAC_SHA256, };
