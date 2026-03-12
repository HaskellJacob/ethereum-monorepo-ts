import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { ReclaimTokens } from "../ReclaimTokens";
export declare class ReclaimTokens__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): ReclaimTokens;
}
