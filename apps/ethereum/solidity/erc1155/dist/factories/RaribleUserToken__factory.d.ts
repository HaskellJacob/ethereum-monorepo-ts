import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { RaribleUserToken } from "../RaribleUserToken";
export declare class RaribleUserToken__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): RaribleUserToken;
}
