import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { DataStoreProxy } from "../DataStoreProxy";
export declare class DataStoreProxy__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): DataStoreProxy;
}
