import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC1410 } from "../IERC1410";
export declare class IERC1410__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC1410;
}
