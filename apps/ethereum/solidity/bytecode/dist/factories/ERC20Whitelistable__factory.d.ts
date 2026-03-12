import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC20Whitelistable } from "../ERC20Whitelistable";
export declare class ERC20Whitelistable__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC20Whitelistable;
}
