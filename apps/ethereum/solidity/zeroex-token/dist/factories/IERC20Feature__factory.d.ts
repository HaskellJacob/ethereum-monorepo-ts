import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC20Feature } from "../IERC20Feature";
export declare class IERC20Feature__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC20Feature;
}
