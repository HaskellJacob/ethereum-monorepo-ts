import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { HasSecondarySaleFees } from "../HasSecondarySaleFees";
export declare class HasSecondarySaleFees__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): HasSecondarySaleFees;
}
