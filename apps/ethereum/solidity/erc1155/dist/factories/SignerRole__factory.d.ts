import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { SignerRole } from "../SignerRole";
export declare class SignerRole__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): SignerRole;
}
