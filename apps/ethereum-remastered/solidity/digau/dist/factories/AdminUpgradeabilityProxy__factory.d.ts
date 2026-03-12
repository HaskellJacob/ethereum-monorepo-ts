import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { AdminUpgradeabilityProxy } from "../AdminUpgradeabilityProxy";
export declare class AdminUpgradeabilityProxy__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): AdminUpgradeabilityProxy;
}
