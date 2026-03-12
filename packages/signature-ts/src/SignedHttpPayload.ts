import * as V from '@packages/core/validator'
import {Class} from '@packages/core/common/Class'
import {create, create_} from '@packages/core/common'
import {JsonSignerHMAC_SHA256, MessageSignature} from './common'

type Nonce = V.Int | V.String;

interface HttpPayload<
  TMethod extends V.String = V.String,
  TPath extends V.String = V.String,
  TBody extends {} = {}
> {
  nonce: Nonce;
  method: TMethod;
  path: TPath;
  body: TBody;
}
declare namespace HttpPayload {
  interface BaseSigner<TSigner> {
    signingKey: V.String;
    sign: 
    <TMethod extends V.String, 
    TPath extends V.String, 
    TBody extends {}
    >(this: TSigner, nonce: Nonce, method: TMethod, path: TPath, body: TBody) => SignedHttpPayload<HttpPayload<TMethod, TPath, TBody>>;
  }
  namespace BaseSigner {
    interface Constructor<TSigner extends BaseSigner<TSigner>> {
      new (signingKey: V.String): TSigner;
    }
  }

  interface Signer extends HttpPayload.BaseSigner<Signer> {
    jsonSigner: JsonSignerHMAC_SHA256;
  }
  namespace Signer {
    interface Constructor extends HttpPayload.BaseSigner.Constructor<HttpPayload.Signer> {}
  }

  type Method<THttpPayload> = THttpPayload extends HttpPayload<infer TMethod, any, any> ? TMethod : never;
  type Path<THttpPayload> = THttpPayload extends HttpPayload<any, infer TPath, any> ? TPath : never;
  type Body<THttpPayload> = THttpPayload extends HttpPayload<any, any, infer TBody> ? TBody : never;
}
let HttpPayloadSigner = (function (): HttpPayload.Signer.Constructor {
  let HttpPayloadSigner = Class.create(function (this: HttpPayload.Signer, signingKey: V.String) {
    this.jsonSigner = new JsonSignerHMAC_SHA256(this.signingKey = signingKey);
  });
  HttpPayloadSigner.prototype.sign = function (this, nonce, method, path, body) {
    let payload = create_<HttpPayload>()({nonce, method, path, body});
    let signedPayload = this.jsonSigner.sign(payload);
    return create_<SignedHttpPayload>()({payload, signedPayload});
  };
  return HttpPayloadSigner;
})();

interface SignedHttpPayload<THttpPayload extends HttpPayload = HttpPayload> {
  payload: THttpPayload;
  signedPayload: MessageSignature;
}

export {
  HttpPayload,
  SignedHttpPayload,
  HttpPayloadSigner,
}