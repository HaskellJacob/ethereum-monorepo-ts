import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { GeneralTransferManager } from "../GeneralTransferManager";
export declare class GeneralTransferManager__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): GeneralTransferManager;
}
