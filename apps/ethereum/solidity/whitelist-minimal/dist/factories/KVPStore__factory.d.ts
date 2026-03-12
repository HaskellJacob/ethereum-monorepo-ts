import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { KVPStore } from "../KVPStore";
export declare class KVPStore__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): KVPStore;
}
