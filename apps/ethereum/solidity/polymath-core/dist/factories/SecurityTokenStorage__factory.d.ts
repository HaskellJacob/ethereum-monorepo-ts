import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { SecurityTokenStorage } from "../SecurityTokenStorage";
export declare class SecurityTokenStorage__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): SecurityTokenStorage;
}
