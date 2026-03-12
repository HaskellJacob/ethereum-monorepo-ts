import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IModule } from "../IModule";
export declare class IModule__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IModule;
}
