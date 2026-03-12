import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { RaribleToken } from "../RaribleToken";
export declare class RaribleToken__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): RaribleToken;
}
