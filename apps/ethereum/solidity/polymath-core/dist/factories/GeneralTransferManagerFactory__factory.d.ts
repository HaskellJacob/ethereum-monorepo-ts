import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { GeneralTransferManagerFactory } from "../GeneralTransferManagerFactory";
export declare class GeneralTransferManagerFactory__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): GeneralTransferManagerFactory;
}
