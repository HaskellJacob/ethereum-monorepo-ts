import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ISTFactory } from "../ISTFactory";
export declare class ISTFactory__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ISTFactory;
}
