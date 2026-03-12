import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC20Header } from "../IERC20Header";
export declare class IERC20Header__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC20Header;
}
