import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { HasContractURI } from "../HasContractURI";
export declare class HasContractURI__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): HasContractURI;
}
