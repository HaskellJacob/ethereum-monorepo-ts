import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { Controller } from "../Controller";
export declare class Controller__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): Controller;
}
