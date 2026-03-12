// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

interface IWallet {
	function token() external view returns (address);
	function onDeposit(uint amount) external;
	function balanceOfETH(uint identifier_) external view returns (uint balance_);
	function depositKey(uint identifier_) external view returns (address depositKey_);
	function identifier(address depositKey_) external view returns (uint identifier_);

	event Deposit(address depositKey, uint identifier, uint amount);
	event DepositEther(address depositKey, uint identifier, uint amount, uint total);
	event CreateDepositKey(address depositKey, uint identifier);
	event Withdraw(uint identifier, uint amount, address to);
}