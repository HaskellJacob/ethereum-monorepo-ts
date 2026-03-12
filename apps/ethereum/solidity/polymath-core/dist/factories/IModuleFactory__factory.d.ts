import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IModuleFactory } from "../IModuleFactory";
export declare class IModuleFactory__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IModuleFactory;
}
