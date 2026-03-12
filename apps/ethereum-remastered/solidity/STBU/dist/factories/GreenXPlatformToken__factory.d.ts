import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { GreenXPlatformToken } from "../GreenXPlatformToken";
export declare class GreenXPlatformToken__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): GreenXPlatformToken;
}
