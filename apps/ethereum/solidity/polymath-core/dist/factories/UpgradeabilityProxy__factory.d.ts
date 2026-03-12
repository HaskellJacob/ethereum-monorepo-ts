import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { UpgradeabilityProxy } from "../UpgradeabilityProxy";
export declare class UpgradeabilityProxy__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): UpgradeabilityProxy;
}
