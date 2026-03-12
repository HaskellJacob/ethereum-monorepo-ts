import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ModuleStorage } from "../ModuleStorage";
export declare class ModuleStorage__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ModuleStorage;
}
