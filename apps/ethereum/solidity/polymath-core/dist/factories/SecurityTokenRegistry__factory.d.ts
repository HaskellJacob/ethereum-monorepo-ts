import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { SecurityTokenRegistry } from "../SecurityTokenRegistry";
export declare class SecurityTokenRegistry__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): SecurityTokenRegistry;
}
