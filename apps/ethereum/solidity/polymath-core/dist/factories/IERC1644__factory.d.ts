import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC1644 } from "../IERC1644";
export declare class IERC1644__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC1644;
}
