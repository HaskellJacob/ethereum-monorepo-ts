import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { Whitelistable } from "../Whitelistable";
export declare class Whitelistable__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): Whitelistable;
}
