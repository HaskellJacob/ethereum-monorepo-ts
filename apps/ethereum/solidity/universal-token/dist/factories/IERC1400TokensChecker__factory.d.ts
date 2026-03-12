import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC1400TokensChecker } from "../IERC1400TokensChecker";
export declare class IERC1400TokensChecker__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC1400TokensChecker;
}
