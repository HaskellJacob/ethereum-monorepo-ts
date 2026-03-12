import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ModuleFactory } from "../ModuleFactory";
export declare class ModuleFactory__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ModuleFactory;
}
