import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { SecurityTokenProxy } from "../SecurityTokenProxy";
export declare class SecurityTokenProxy__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): SecurityTokenProxy;
}
