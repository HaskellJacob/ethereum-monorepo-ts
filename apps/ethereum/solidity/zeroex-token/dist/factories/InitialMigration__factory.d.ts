import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { InitialMigration } from "../InitialMigration";
export declare class InitialMigration__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): InitialMigration;
}
