import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { FixinERC20 } from "../FixinERC20";
export declare class FixinERC20__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): FixinERC20;
}
