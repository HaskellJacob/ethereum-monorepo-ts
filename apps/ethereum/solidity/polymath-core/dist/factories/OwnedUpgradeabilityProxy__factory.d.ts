import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { OwnedUpgradeabilityProxy } from "../OwnedUpgradeabilityProxy";
export declare class OwnedUpgradeabilityProxy__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): OwnedUpgradeabilityProxy;
}
