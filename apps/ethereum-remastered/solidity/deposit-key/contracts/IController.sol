// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

interface IController {
	function token() external view returns (address);
	function wallet() external view returns (address);
	function onDeposit(uint amount) external;
	function createDepositKey(uint index) external;
	function getDepositKey(uint index) external view returns (address);
	//function balanceOf(uint index) external view returns (uint balance);

	event Deposit(address depositKey, uint index, uint amount);
	event CreateDepositKey(address depositKey, uint index);
}