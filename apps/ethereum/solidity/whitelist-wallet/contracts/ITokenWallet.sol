// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

interface ITokenWallet {
	function token() external view returns (address);
	function onDeposit(uint amount) external;
}