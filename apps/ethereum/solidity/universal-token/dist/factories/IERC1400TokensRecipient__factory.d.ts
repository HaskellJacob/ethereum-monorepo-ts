import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IERC1400TokensRecipient } from "../IERC1400TokensRecipient";
export declare class IERC1400TokensRecipient__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IERC1400TokensRecipient;
}
