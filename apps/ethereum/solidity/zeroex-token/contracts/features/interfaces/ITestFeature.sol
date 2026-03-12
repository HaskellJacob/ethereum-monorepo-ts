// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

interface ITestFeature {
	function echo() external pure returns (string memory);
	function repeatString(string memory data) external pure returns (string memory);
	function keccak256Bytes4(string memory data) external pure returns (bytes4);
	function testMessage() external view returns (string memory _msg);
	function setTestMessage(string memory _msg) external;
}