import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { TokenLib } from "../TokenLib";
export declare class TokenLib__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): TokenLib;
}
