import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { HasTokenURI } from "../HasTokenURI";
export declare class HasTokenURI__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): HasTokenURI;
}
