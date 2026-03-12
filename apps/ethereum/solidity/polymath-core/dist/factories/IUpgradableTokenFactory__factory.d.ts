import { Signer } from "ethers";
import { Provider } from "@ethersproject/providers";
import type { IUpgradableTokenFactory } from "../IUpgradableTokenFactory";
export declare class IUpgradableTokenFactory__factory {
    static connect(address: string, signerOrProvider: Signer | Provider): IUpgradableTokenFactory;
}
