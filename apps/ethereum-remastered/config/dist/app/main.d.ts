import { T, TG } from '@jacob-haskell-curry/core';
declare let configTG: TG.TypeGuard<{
    nonce: string;
    secretKey: string;
    jsonRpcProviderUrl: string;
    jsonRpcProviderUrls: string[];
    privateKeyOperator: string;
    nonceExpiryTime: number;
    pollGasPricePeriod: number;
    deployExpiryTime: number;
    deployGasLimit: number;
    tokenDecimals: number;
    addressToken: string;
    addressController: string;
    privateKeyWallet: string;
    entropy: string;
    signingKey: string;
    httpBasePath: string;
    port: number;
    cache: {
        block: number;
        blockStep: number;
    };
    apex: {
        ws: {
            gatewayUrl: string;
            auth: {
                apiKey: string;
                signature: string;
                userId: string;
                nonce: string;
            };
        };
        wsPublic: {
            gatewayUrl: string;
            auths: {
                apiKey: string;
                signature: string;
                userId: string;
                nonce: string;
            }[];
        };
        ProductId: number;
        AccountProviderId: number;
        TicketStep: number;
        FindTicketPeriod: number;
        MinTicketNumber: number;
    };
}>;
type Config = TG.TypeGuard.TValue<typeof configTG>;
declare let parseConfig: () => Config;
declare let config: () => Config & {
    httpPath: (relPath: T.String) => T.String;
};
declare let updateConfig: (partialConfig: T.Object.DeepPartial<Config>) => Config;
export { parseConfig, config, updateConfig, };
