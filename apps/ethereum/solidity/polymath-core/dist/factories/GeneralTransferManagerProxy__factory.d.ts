import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { GeneralTransferManagerProxy } from "../GeneralTransferManagerProxy";
export declare class GeneralTransferManagerProxy__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): GeneralTransferManagerProxy;
}
