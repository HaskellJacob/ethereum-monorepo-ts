import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ERC20Decimals } from "../ERC20Decimals";
export declare class ERC20Decimals__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ERC20Decimals;
}
