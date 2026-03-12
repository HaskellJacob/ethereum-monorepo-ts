import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC1400TokensSender } from "../IERC1400TokensSender";
export declare class IERC1400TokensSender__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC1400TokensSender;
}
