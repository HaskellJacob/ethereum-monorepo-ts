import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { UpgradableModuleFactory } from "../UpgradableModuleFactory";
export declare class UpgradableModuleFactory__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): UpgradableModuleFactory;
}
