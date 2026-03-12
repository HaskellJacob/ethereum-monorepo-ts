// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./IWallet.sol";

interface IDecentralizedWallet is IWallet {
	function balanceOfETH_0(address sender_) external view returns (uint balance_);
	function balanceOf(uint identifier_) external view returns (uint balance_);

	event DepositEtherFromSender(address sender, uint amount, uint total);
}