// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

interface IWhitelistable {
	// add to whitelist
	function whitelist(address target) external;
	function batchWhitelist(address[] memory targets) external;
	function dewhitelist(address target) external;
	// remove from whitelist
	function batchDehitelist(address[] memory targets) external;
	function isWhitelisted(address target) external view returns (bool);

	event Whitelist(address sender, address target);
	event Dewhitelist(address sender, address target);
}