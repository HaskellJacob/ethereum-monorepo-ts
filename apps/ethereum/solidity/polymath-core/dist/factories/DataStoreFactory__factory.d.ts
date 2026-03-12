import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { DataStoreFactory } from "../DataStoreFactory";
export declare class DataStoreFactory__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): DataStoreFactory;
}
