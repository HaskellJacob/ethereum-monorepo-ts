import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ModuleRegistry } from "../ModuleRegistry";
export declare class ModuleRegistry__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ModuleRegistry;
}
