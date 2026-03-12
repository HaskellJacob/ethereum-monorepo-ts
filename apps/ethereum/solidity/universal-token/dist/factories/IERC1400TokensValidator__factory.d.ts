import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC1400TokensValidator } from "../IERC1400TokensValidator";
export declare class IERC1400TokensValidator__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC1400TokensValidator;
}
