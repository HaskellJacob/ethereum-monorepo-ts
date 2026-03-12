import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { GeneralTransferManagerStorage } from "../GeneralTransferManagerStorage";
export declare class GeneralTransferManagerStorage__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): GeneralTransferManagerStorage;
}
