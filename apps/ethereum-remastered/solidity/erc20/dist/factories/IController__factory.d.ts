import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IController } from "../IController";
export declare class IController__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IController;
}
