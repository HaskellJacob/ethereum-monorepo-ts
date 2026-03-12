import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IWhitelistable } from "../IWhitelistable";
export declare class IWhitelistable__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IWhitelistable;
}
