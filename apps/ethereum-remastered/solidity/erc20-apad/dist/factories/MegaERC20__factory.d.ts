import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { MegaERC20 } from "../MegaERC20";
export declare class MegaERC20__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): MegaERC20;
}
