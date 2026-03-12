import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC1594 } from "../IERC1594";
export declare class IERC1594__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC1594;
}
