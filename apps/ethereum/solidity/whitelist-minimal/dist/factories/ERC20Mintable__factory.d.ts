import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC20Mintable } from "../ERC20Mintable";
export declare class ERC20Mintable__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC20Mintable;
}
