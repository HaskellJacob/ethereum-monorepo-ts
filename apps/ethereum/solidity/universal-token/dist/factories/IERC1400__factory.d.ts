import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC1400 } from "../IERC1400";
export declare class IERC1400__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC1400;
}
