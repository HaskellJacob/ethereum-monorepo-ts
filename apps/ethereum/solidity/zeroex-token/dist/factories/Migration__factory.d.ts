import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { Migration } from "../Migration";
export declare class Migration__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): Migration;
}
