import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC1643 } from "../IERC1643";
export declare class IERC1643__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC1643;
}
