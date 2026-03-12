import * as ethers from 'ethers'
import {ControllerAbi} from '@solidity/deposit-key/abi/Controller'
import {ControllerBin} from '@solidity/deposit-key/bin/Controller'
import {CoinAbi} from '@solidity/erc20/abi/Coin'
import {CoinBin} from '@solidity/erc20/bin/Coin'
import {KVPMegaERC20Abi} from '@solidity/erc20-apad/abi/KVPMegaERC20'
import {KVPMegaERC20Bin} from '@solidity/erc20-apad/bin/KVPMegaERC20'
import {KSGEMSAbi} from '@solidity/erc20-apad/abi/KSGEMS'
import {KSGEMSBin} from '@solidity/erc20-apad/bin/KSGEMS'
import {AdminUpgradeabilityProxyAbi} from '@solidity/digau/abi/AdminUpgradeabilityProxy'
import {AdminUpgradeabilityProxyBin} from '@solidity/digau/bin/AdminUpgradeabilityProxy'
import {DIGauImplementationV2Abi} from '@solidity/digau/abi/DIGauImplementationV2'
import {DIGauImplementationV2Bin} from '@solidity/digau/bin/DIGauImplementationV2'
import {STBUAbi} from '@solidity/STBU/abi/STBU'
import {STBUBin} from '@solidity/STBU/bin/STBU'
import {GreenXPlatformTokenAbi} from '@solidity/STBU/abi/GreenXPlatformToken'
import {GreenXPlatformTokenBin} from '@solidity/STBU/bin/GreenXPlatformToken'

let DepositKey = {
  Controller: (signer: ethers.Signer) => new ethers.ContractFactory(ControllerAbi(), ControllerBin(), signer),
};

let ERC20 = {
  Coin: (signer: ethers.Signer) => new ethers.ContractFactory(CoinAbi(), CoinBin(), signer),
};

let ERC20Apad = {
  KVPMegaERC20: (signer: ethers.Signer) => new ethers.ContractFactory(KVPMegaERC20Abi(), KVPMegaERC20Bin(), signer),
  KSGEMS: (signer: ethers.Signer) => new ethers.ContractFactory(KSGEMSAbi(), KSGEMSBin(), signer),
};

let DIGAU = {
  AdminUpgradeabilityProxy: (signer: ethers.Signer) => new ethers.ContractFactory(AdminUpgradeabilityProxyAbi(), AdminUpgradeabilityProxyBin(), signer),
  DIGauImplementationV2: (signer: ethers.Signer) => new ethers.ContractFactory(DIGauImplementationV2Abi(), DIGauImplementationV2Bin(), signer),
};

let StoboxUtility = {
  STBU: (signer: ethers.Signer) => new ethers.ContractFactory(STBUAbi(), STBUBin(), signer),
  GreenXPlatformToken: (signer: ethers.Signer) => new ethers.ContractFactory(GreenXPlatformTokenAbi(), GreenXPlatformTokenBin(), signer),
};

export {
  DepositKey,
  ERC20,
  ERC20Apad,
  DIGAU,
  StoboxUtility,
}