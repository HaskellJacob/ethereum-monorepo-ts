import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IModuleRegistry } from "../IModuleRegistry";
export declare class IModuleRegistry__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IModuleRegistry;
}
